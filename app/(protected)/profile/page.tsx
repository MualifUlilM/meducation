'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Badge } from '@/components/ui/Badge'
import { XPBar } from '@/components/dashboard/XPBar'
import { StreakCounter } from '@/components/dashboard/StreakCounter'
import type { UserProfileWithStats } from '@/types/app'
import type { UserProgress } from '@/types/database'
import { getLevelName, getXPProgressPercent, getXPForNextLevel } from '@/lib/utils'
import { CheckCircle2, BookOpen, Edit2, Save, X } from 'lucide-react'

interface ProgressWithTopik extends UserProgress {
  topik: {
    title: string
    icon: string
    slug: string
    fase: { title: string; slug: string }
  }
}

export default function ProfilePage() {
  const supabase = createClient()
  const [profile, setProfile] = useState<UserProfileWithStats | null>(null)
  const [progressList, setProgressList] = useState<ProgressWithTopik[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const [{ data: profileData }, { data: progressData }] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).single(),
        supabase
          .from('user_progress')
          .select('*, topik(title, icon, slug, fase(title, slug))')
          .eq('user_id', user.id)
          .order('updated_at', { ascending: false }),
      ])

      if (profileData) {
        const pd = profileData as import('@/types/database').Profile
        const p: UserProfileWithStats = {
          ...pd,
          level_name: getLevelName(pd.level),
          xp_to_next_level: getXPForNextLevel(pd.xp),
          xp_progress_percent: getXPProgressPercent(pd.xp),
        }
        setProfile(p)
        setName(pd.name ?? '')
      }
      setProgressList((progressData as ProgressWithTopik[]) ?? [])
      setLoading(false)
    }
    load()
  }, [supabase])

  async function handleSaveName() {
    if (!profile) return
    setSaving(true)
    await supabase.from('profiles').update({ name }).eq('id', profile.id)
    setProfile((prev) => prev ? { ...prev, name } : prev)
    setEditing(false)
    setSaving(false)
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-[#e8eeff] rounded-xl w-40" />
          <div className="h-32 bg-[#e8eeff] rounded-2xl" />
          <div className="h-32 bg-[#e8eeff] rounded-2xl" />
        </div>
      </div>
    )
  }

  if (!profile) return null

  const completedCount = progressList.filter((p) => p.is_completed).length

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <h1 className="font-display font-900 text-[#2d3561] text-3xl">Profil</h1>

      {/* Profile card */}
      <div className="bg-white rounded-2xl border border-[#dde3f8] p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-[#4f80ff] flex items-center justify-center text-white text-2xl font-display font-900 shrink-0">
            {profile.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.avatar_url} alt={profile.name ?? ''} className="w-full h-full rounded-2xl object-cover" />
            ) : (
              profile.name?.[0]?.toUpperCase() ?? 'U'
            )}
          </div>
          <div className="flex-1">
            {editing ? (
              <div className="flex items-center gap-2">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-3 py-2 rounded-xl border-2 border-[#4f80ff] text-[#2d3561] font-bold focus:outline-none"
                />
                <button
                  onClick={handleSaveName}
                  disabled={saving}
                  className="p-2 rounded-xl bg-[#4f80ff] text-white hover:bg-[#3a62d4] transition-colors"
                >
                  <Save size={16} />
                </button>
                <button
                  onClick={() => { setEditing(false); setName(profile.name ?? '') }}
                  className="p-2 rounded-xl bg-[#f0f4ff] text-[#8b95b8] hover:bg-[#e8eeff] transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <h2 className="font-display font-900 text-[#2d3561] text-xl">{profile.name}</h2>
                <button
                  onClick={() => setEditing(true)}
                  className="p-1.5 rounded-lg text-[#8b95b8] hover:text-[#4f80ff] hover:bg-[#e8eeff] transition-colors"
                >
                  <Edit2 size={14} />
                </button>
              </div>
            )}
            <Badge variant="primary" className="mt-1">
              Level {profile.level} · {profile.level_name}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#dde3f8]">
          <div className="text-center">
            <div className="font-display font-900 text-[#2d3561] text-2xl">{profile.xp}</div>
            <div className="text-[#8b95b8] text-xs">Total XP</div>
          </div>
          <div className="text-center">
            <div className="font-display font-900 text-[#2d3561] text-2xl">{completedCount}</div>
            <div className="text-[#8b95b8] text-xs">Topik selesai</div>
          </div>
          <div className="text-center">
            <div className="font-display font-900 text-[#2d3561] text-2xl">{profile.streak}</div>
            <div className="text-[#8b95b8] text-xs">Hari streak</div>
          </div>
        </div>
      </div>

      {/* XP & Streak */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <XPBar profile={profile} />
        <StreakCounter profile={profile} />
      </div>

      {/* Progress list */}
      <div className="bg-white rounded-2xl border border-[#dde3f8] p-6">
        <h3 className="font-display font-800 text-[#2d3561] text-lg mb-4">Riwayat Belajar</h3>
        {progressList.length === 0 ? (
          <div className="text-center py-8">
            <BookOpen size={32} className="text-[#dde3f8] mx-auto mb-2" />
            <p className="text-[#8b95b8] text-sm">Belum ada riwayat belajar.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {progressList.map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-[#f0f4ff]">
                <span className="text-xl">{item.topik.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-[#2d3561] text-sm truncate">{item.topik.title}</div>
                  <div className="text-[#8b95b8] text-xs">{item.topik.fase.title}</div>
                </div>
                <div className="text-right shrink-0">
                  {item.is_completed ? (
                    <Badge variant="success">
                      <CheckCircle2 size={10} />
                      Selesai
                    </Badge>
                  ) : (
                    <Badge variant="warning">Dalam proses</Badge>
                  )}
                  {item.quiz_score !== null && (
                    <div className="text-xs text-[#8b95b8] mt-1">Skor: {item.quiz_score}%</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
