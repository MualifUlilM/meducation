import { createClient } from '@/lib/supabase/server'
import type { TopikWithProgress, TopikWithFase } from '@/types/app'

export async function getTopikByFase(faseId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('topik')
    .select('*')
    .eq('fase_id', faseId)
    .eq('is_active', true)
    .order('order_num')

  if (error) throw new Error(error.message)
  return data ?? []
}

export async function getTopikBySlug(faseSlug: string, topikSlug: string): Promise<TopikWithFase> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('topik')
    .select('*, fase!inner(*)')
    .eq('slug', topikSlug)
    .eq('fase.slug', faseSlug)
    .eq('is_active', true)
    .single()

  if (error) throw new Error(error.message)
  return data as unknown as TopikWithFase
}

export async function getTopikWithProgress(userId: string, faseId: string): Promise<TopikWithProgress[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('topik')
    .select('*, user_progress(*)')
    .eq('fase_id', faseId)
    .eq('is_active', true)
    .order('order_num')

  if (error) throw new Error(error.message)

  return (data ?? []).map((topik) => {
    const progressList = (topik.user_progress as Array<Record<string, unknown>>) ?? []
    const progress = progressList.find((p) => p.user_id === userId) ?? null
    return {
      ...topik,
      progress: progress as TopikWithProgress['progress'],
      status: !progress
        ? 'not_started'
        : (progress.is_completed as boolean)
        ? 'completed'
        : 'in_progress',
    } as TopikWithProgress
  })
}
