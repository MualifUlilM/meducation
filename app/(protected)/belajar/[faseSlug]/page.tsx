import { redirect, notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getFaseBySlug } from '@/lib/queries/fase'
import { getTopikWithProgress } from '@/lib/queries/topik'
import { TopikCard } from '@/components/belajar/TopikCard'
import { ProgressBar } from '@/components/ui/ProgressBar'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import type { TopikWithProgress } from '@/types/app'
import type { Fase, Topik } from '@/types/database'

interface Props {
  params: Promise<{ faseSlug: string }>
}

export default async function FaseDetailPage({ params }: Props) {
  const { faseSlug } = await params
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  let faseRaw: (Fase & { topik: Topik[] }) | null = null
  try {
    faseRaw = (await getFaseBySlug(faseSlug)) as Fase & { topik: Topik[] }
  } catch {
    return notFound()
  }
  if (!faseRaw) return notFound()
  const fase = faseRaw

  const topikList = await getTopikWithProgress(user.id, fase.id)
  const completed = topikList.filter((t: TopikWithProgress) => t.status === 'completed').length
  const progress = topikList.length > 0 ? Math.round((completed / topikList.length) * 100) : 0

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <Link
        href="/belajar"
        className="inline-flex items-center gap-1 text-[#8b95b8] hover:text-[#4f80ff] text-sm font-bold mb-6 transition-colors"
      >
        <ChevronLeft size={16} />
        Semua Fase
      </Link>

      {/* Fase header */}
      <div className="bg-white rounded-2xl border border-[#dde3f8] p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#e8eeff] flex items-center justify-center text-4xl shrink-0">
            {fase.icon}
          </div>
          <div className="flex-1">
            <h1 className="font-display font-900 text-[#2d3561] text-2xl mb-1">{fase.title}</h1>
            <p className="text-[#8b95b8] text-sm mb-4">{fase.description}</p>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-[#8b95b8]">
                <span>{completed}/{topikList.length} topik selesai</span>
                <span>{progress}%</span>
              </div>
              <ProgressBar value={progress} size="md" color={progress === 100 ? 'success' : 'primary'} />
            </div>
          </div>
        </div>
      </div>

      {/* Topik list */}
      <div className="space-y-3">
        {topikList.map((topik: TopikWithProgress) => (
          <TopikCard key={topik.id} topik={topik} faseSlug={faseSlug} />
        ))}
      </div>
    </div>
  )
}
