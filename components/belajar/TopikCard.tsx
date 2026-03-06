import Link from 'next/link'
import { Clock, Star, CheckCircle2, Circle, Lock } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import type { TopikWithProgress } from '@/types/app'

interface TopikCardProps {
  topik: TopikWithProgress
  faseSlug: string
}

export function TopikCard({ topik, faseSlug }: TopikCardProps) {
  const statusConfig = {
    completed: { icon: CheckCircle2, color: 'text-[#2ec97a]', badge: 'success' as const, label: 'Selesai' },
    in_progress: { icon: Circle, color: 'text-[#ffaa00]', badge: 'warning' as const, label: 'Sedang dipelajari' },
    not_started: { icon: Lock, color: 'text-[#8b95b8]', badge: 'default' as const, label: 'Belum dimulai' },
  }

  const config = statusConfig[topik.status]
  const StatusIcon = config.icon

  return (
    <Link href={`/belajar/${faseSlug}/${topik.slug}`}>
      <div className="bg-white rounded-2xl border border-[#dde3f8] p-5 hover:-translate-y-1 hover:shadow-md transition-all duration-200 spring cursor-pointer">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#e8eeff] flex items-center justify-center text-2xl shrink-0">
            {topik.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display font-800 text-[#2d3561] text-base leading-tight">
                {topik.title}
              </h3>
              <Badge variant={config.badge}>
                <StatusIcon size={10} />
                {config.label}
              </Badge>
            </div>
            <p className="text-[#8b95b8] text-sm leading-relaxed mb-3">{topik.description}</p>
            <div className="flex items-center gap-4 text-xs text-[#8b95b8]">
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {topik.duration}
              </span>
              <span className="flex items-center gap-1">
                <Star size={12} className="text-[#ffaa00]" />
                {topik.xp_reward} XP
              </span>
              {topik.progress?.quiz_score !== null && topik.progress?.quiz_score !== undefined && (
                <span className="text-[#2ec97a] font-bold">
                  Skor: {topik.progress.quiz_score}%
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
