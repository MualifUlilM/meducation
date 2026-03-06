import { createClient } from '@/lib/supabase/server'
import type { QuizSoalWithPilihan, QuizSubmitResult } from '@/types/app'
import { calculateLevel } from '@/lib/utils'

export async function getSoalByTopik(topikId: string): Promise<QuizSoalWithPilihan[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('quiz_soal')
    .select('*, quiz_pilihan(*)')
    .eq('topik_id', topikId)
    .eq('is_active', true)
    .order('order_num')

  if (error) throw new Error(error.message)
  return (data ?? []).map((soal) => ({
    ...soal,
    quiz_pilihan: (soal.quiz_pilihan ?? []).sort(
      (a: { order_num: number }, b: { order_num: number }) => a.order_num - b.order_num
    ),
  })) as QuizSoalWithPilihan[]
}

export async function submitQuiz(
  userId: string,
  topikId: string,
  answers: Record<string, string>
): Promise<QuizSubmitResult> {
  const supabase = await createClient()

  // Get all soal with correct answers
  const soalList = await getSoalByTopik(topikId)

  let correctCount = 0
  const answersDetail = soalList.map((soal) => {
    const userAnswer = answers[soal.id] ?? ''
    const correctPilihan = soal.quiz_pilihan.find((p) => p.is_correct)
    const isCorrect = correctPilihan?.id === userAnswer
    if (isCorrect) correctCount++
    return {
      soal_id: soal.id,
      pilihan_id: userAnswer,
      is_correct: isCorrect,
      correct_pilihan_id: correctPilihan?.id ?? '',
      explanation: soal.explanation,
    }
  })

  const totalCount = soalList.length
  const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0

  let xpEarned = 0
  if (score === 100) xpEarned = 50
  else if (score >= 70) xpEarned = 30
  else xpEarned = 10

  // Get current profile xp
  const { data: profile } = await supabase
    .from('profiles')
    .select('xp, level')
    .eq('id', userId)
    .single()

  const oldLevel = profile?.level ?? 1
  const newXp = (profile?.xp ?? 0) + xpEarned
  const newLevel = calculateLevel(newXp)

  // Save attempt
  await supabase.from('quiz_attempt').insert({
    user_id: userId,
    topik_id: topikId,
    score,
    xp_earned: xpEarned,
    answers: answers as Record<string, string>,
  })

  // Add XP via DB function
  await supabase.rpc('add_xp', { p_user_id: userId, p_xp: xpEarned })

  // Update progress
  const { data: existing } = await supabase
    .from('user_progress')
    .select('id, quiz_score, attempts')
    .eq('user_id', userId)
    .eq('topik_id', topikId)
    .single()

  if (existing) {
    await supabase
      .from('user_progress')
      .update({
        is_completed: score >= 70,
        quiz_score: Math.max(existing.quiz_score ?? 0, score),
        xp_earned: xpEarned,
        attempts: (existing.attempts ?? 0) + 1,
        completed_at: score >= 70 ? new Date().toISOString() : null,
      })
      .eq('id', existing.id)
  } else {
    await supabase.from('user_progress').insert({
      user_id: userId,
      topik_id: topikId,
      is_completed: score >= 70,
      quiz_score: score,
      xp_earned: xpEarned,
      attempts: 1,
      completed_at: score >= 70 ? new Date().toISOString() : null,
    })
  }

  return {
    score,
    xp_earned: xpEarned,
    correct_count: correctCount,
    total_count: totalCount,
    level_up: newLevel > oldLevel,
    new_level: newLevel,
    answers_detail: answersDetail,
  }
}
