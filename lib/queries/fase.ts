import { createClient } from '@/lib/supabase/server'
import type { FaseWithProgress } from '@/types/app'

export async function getAllFase() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('fase')
    .select('*, topik(count)')
    .eq('is_active', true)
    .order('order_num')

  if (error) throw new Error(error.message)
  return data ?? []
}

export async function getFaseBySlug(slug: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('fase')
    .select('*, topik(*)')
    .eq('slug', slug)
    .eq('is_active', true)
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function getFaseWithUserProgress(userId: string): Promise<FaseWithProgress[]> {
  const supabase = await createClient()

  const { data: faseData, error: faseError } = await supabase
    .from('fase')
    .select('*, topik(*, user_progress(*))')
    .eq('is_active', true)
    .order('order_num')

  if (faseError) throw new Error(faseError.message)

  return (faseData ?? []).map((fase) => {
    const topikList = (fase.topik ?? []).map((topik: Record<string, unknown>) => {
      const progressList = (topik.user_progress as Array<Record<string, unknown>>) ?? []
      const progress = progressList.find((p) => p.user_id === userId) ?? null
      return {
        ...topik,
        progress,
        status: !progress
          ? 'not_started'
          : progress.is_completed
          ? 'completed'
          : 'in_progress',
      }
    })

    const completedCount = topikList.filter((t: { status: string }) => t.status === 'completed').length
    const totalCount = topikList.length
    const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

    return {
      ...fase,
      topik: topikList,
      progress_percent: progressPercent,
      completed_count: completedCount,
      total_count: totalCount,
    }
  })
}
