import { redirect, notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getTopikBySlug } from '@/lib/queries/topik'
import { getMateriByTopik } from '@/lib/queries/materi'
import { getSoalByTopik } from '@/lib/queries/quiz'
import { getProgressByTopik, markTopikStarted } from '@/lib/queries/progress'
import { MateriRenderer } from '@/components/belajar/MateriRenderer'
import { QuizContainer } from '@/components/quiz/QuizContainer'
import { BodyMap } from '@/components/belajar/BodyMap'
import { Badge } from '@/components/ui/Badge'
import Link from 'next/link'
import { ChevronLeft, Clock, Star, CheckCircle2 } from 'lucide-react'

interface Props {
  params: Promise<{ faseSlug: string; topikSlug: string }>
}

export default async function TopikDetailPage({ params }: Props) {
  const { faseSlug, topikSlug } = await params
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  let topik
  try {
    topik = await getTopikBySlug(faseSlug, topikSlug)
  } catch {
    notFound()
  }

  const [materi, soalList, progress] = await Promise.all([
    getMateriByTopik(topik.id),
    getSoalByTopik(topik.id),
    getProgressByTopik(user.id, topik.id),
  ])

  // Mark as started if not already
  if (!progress) {
    await markTopikStarted(user.id, topik.id)
  }

  // Get bodymap data for fase-1 anatomi topik
  let bodymapZona = null
  if (topik.slug === 'anatomi-fungsional') {
    const { data } = await supabase
      .from('bodymap_zona')
      .select('*, bodymap_organ(*), bodymap_gejala(*), bodymap_redflag(*), bodymap_referred_pain(*)')
      .order('order_num')
    bodymapZona = data ?? []
  }

  const isCompleted = progress?.is_completed ?? false

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[#8b95b8] mb-6">
        <Link href="/belajar" className="hover:text-[#4f80ff] transition-colors font-bold">
          Belajar
        </Link>
        <span>/</span>
        <Link href={`/belajar/${faseSlug}`} className="hover:text-[#4f80ff] transition-colors font-bold">
          {topik.fase.title}
        </Link>
        <span>/</span>
        <span className="text-[#2d3561] font-bold">{topik.title}</span>
      </div>

      {/* Topik header */}
      <div className="bg-white rounded-2xl border border-[#dde3f8] p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#e8eeff] flex items-center justify-center text-3xl shrink-0">
            {topik.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h1 className="font-display font-900 text-[#2d3561] text-2xl">{topik.title}</h1>
              {isCompleted && (
                <Badge variant="success">
                  <CheckCircle2 size={10} />
                  Selesai
                </Badge>
              )}
            </div>
            <p className="text-[#8b95b8] text-sm mb-3">{topik.description}</p>
            <div className="flex items-center gap-4 text-xs text-[#8b95b8]">
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {topik.duration}
              </span>
              <span className="flex items-center gap-1">
                <Star size={12} className="text-[#ffaa00]" />
                {topik.xp_reward} XP
              </span>
              {progress?.quiz_score !== null && progress?.quiz_score !== undefined && (
                <span className="text-[#2ec97a] font-bold">Skor terbaik: {progress.quiz_score}%</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Materi */}
      {materi ? (
        <div className="bg-white rounded-2xl border border-[#dde3f8] p-6 mb-6">
          <h2 className="font-display font-900 text-[#2d3561] text-xl mb-5">Materi</h2>
          <MateriRenderer content={materi.content} />
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#dde3f8] p-6 mb-6 text-center text-[#8b95b8]">
          Materi belum tersedia.
        </div>
      )}

      {/* BodyMap (only for anatomi-fungsional) */}
      {bodymapZona && bodymapZona.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#dde3f8] p-6 mb-6">
          <h2 className="font-display font-900 text-[#2d3561] text-xl mb-5">Peta Tubuh Interaktif</h2>
          <BodyMap zonaList={bodymapZona} activeTopikId={topik.id} />
        </div>
      )}

      {/* Quiz */}
      {soalList.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#dde3f8] p-6">
          <h2 className="font-display font-900 text-[#2d3561] text-xl mb-5">Quiz</h2>
          <QuizContainer
            soalList={soalList}
            topikId={topik.id}
            topikTitle={topik.title}
          />
        </div>
      )}
    </div>
  )
}
