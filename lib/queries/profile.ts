import { createClient } from '@/lib/supabase/server'
import type { Profile } from '@/types/database'
import type { UserProfileWithStats } from '@/types/app'
import { getLevelName, getXPProgressPercent, getXPForNextLevel } from '@/lib/utils'

export async function getProfile(userId: string): Promise<UserProfileWithStats | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(error.message)
  }

  const profile = data as Profile
  return {
    ...profile,
    level_name: getLevelName(profile.level),
    xp_to_next_level: getXPForNextLevel(profile.xp),
    xp_progress_percent: getXPProgressPercent(profile.xp),
  }
}

export async function updateProfile(
  userId: string,
  updates: { name?: string; avatar_url?: string }
): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)

  if (error) throw new Error(error.message)
}

export async function getLeaderboard(): Promise<Profile[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('xp', { ascending: false })
    .limit(10)

  if (error) throw new Error(error.message)
  return data ?? []
}
