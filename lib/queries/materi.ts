import { createClient } from '@/lib/supabase/server'
import type { Materi } from '@/types/database'

export async function getMateriByTopik(topikId: string): Promise<Materi | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('materi')
    .select('*')
    .eq('topik_id', topikId)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null // not found
    throw new Error(error.message)
  }
  return data
}
