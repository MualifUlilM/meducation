import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getProfile } from '@/lib/queries/profile'
import { getFaseWithUserProgress } from '@/lib/queries/fase'
import { XPBar } from '@/components/dashboard/XPBar'
import { StreakCounter } from '@/components/dashboard/StreakCounter'
import { FaseProgress } from '@/components/dashboard/FaseProgress'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { FaseCard } from '@/components/belajar/FaseCard'
import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const [profile, faseList] = await Promise.all([
    getProfile(user.id),
    getFaseWithUserProgress(user.id),
  ])

  if (!profile) redirect('/auth/login')

  // Get recent activity (last 5 progress items with topik + fase)
  const { data: recentRaw } = await supabase
    .from('user_progress')
    .select('*, topik(*, fase(*))')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })
    .limit(5)

  const recentActivity = (recentRaw ?? []) as Parameters<typeof RecentActivity>[0]['activities']

  // Find last in-progress topik
  const lastTopik = faseList
    .flatMap((f) => f.topik.map((t) => ({ ...t, fase: f })))
    .find((t) => t.status === 'in_progress')

  const greeting = getGreeting()

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display font-900 text-[#2d3561] text-3xl mb-1">
          {greeting}, {profile.name?.split(' ')[0] ?? 'Pelajar'}! 👋
        </h1>
        <p className="text-[#8b95b8]">Yuk, lanjutkan perjalanan belajarmu hari ini.</p>
      </div>

      {/* Continue learning banner */}
      {lastTopik && (
        <Link href={`/belajar/${lastTopik.fase.slug}/${lastTopik.slug}`}>
          <div className="bg-[#4f80ff] rounded-2xl p-5 mb-6 flex items-center justify-between cursor-pointer hover:bg-[#3a62d4] transition-colors duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">
                {lastTopik.icon}
              </div>
              <div>
                <div className="text-white/80 text-xs font-bold mb-0.5">Lanjutkan belajar</div>
                <div className="text-white font-display font-800 text-base">{lastTopik.title}</div>
              </div>
            </div>
            <ArrowRight className="text-white shrink-0" />
          </div>
        </Link>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <XPBar profile={profile} />
        <StreakCounter profile={profile} />
      </div>

      {/* Fase cards */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-800 text-[#2d3561] text-xl">Fase Pembelajaran</h2>
          <Link href="/belajar" className="text-[#4f80ff] text-sm font-bold hover:underline flex items-center gap-1">
            Lihat semua <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {faseList.map((fase) => (
            <FaseCard key={fase.id} fase={fase} />
          ))}
        </div>
      </div>

      {/* Progress + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FaseProgress faseList={faseList} />
        <RecentActivity activities={recentActivity} />
      </div>
    </div>
  )
}

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 10) return 'Selamat pagi'
  if (hour < 15) return 'Selamat siang'
  if (hour < 18) return 'Selamat sore'
  return 'Selamat malam'
}
