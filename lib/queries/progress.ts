import { createClient } from '@/lib/supabase/server'
import type { UserProgress } from '@/types/database'

export async function getUserProgress(userId: string): Promise<UserProgress[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('user_progress')
    .select('*')
    .eq('user_id', userId)

  if (error) throw new Error(error.message)
  return data ?? []
}

export async function getProgressByTopik(
  userId: string,
  topikId: string
): Promise<UserProgress | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('user_progress')
    .select('*')
    .eq('user_id', userId)
    .eq('topik_id', topikId)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(error.message)
  }
  return data
}

export async function markTopikStarted(userId: string, topikId: string): Promise<void> {
  const supabase = await createClient()
  await supabase.from('user_progress').upsert(
    {
      user_id: userId,
      topik_id: topikId,
      is_completed: false,
    },
    { onConflict: 'user_id,topik_id', ignoreDuplicates: true }
  )
}

export async function markTopikCompleted(
  userId: string,
  topikId: string,
  xpEarned: number
): Promise<void> {
  const supabase = await createClient()
  const { data: existing } = await supabase
    .from('user_progress')
    .select('id')
    .eq('user_id', userId)
    .eq('topik_id', topikId)
    .single()

  if (existing) {
    await supabase
      .from('user_progress')
      .update({
        is_completed: true,
        xp_earned: xpEarned,
        completed_at: new Date().toISOString(),
      })
      .eq('id', existing.id)
  } else {
    await supabase.from('user_progress').insert({
      user_id: userId,
      topik_id: topikId,
      is_completed: true,
      xp_earned: xpEarned,
      completed_at: new Date().toISOString(),
    })
  }

  // Add XP
  await supabase.rpc('add_xp', { p_user_id: userId, p_xp: xpEarned })
}
