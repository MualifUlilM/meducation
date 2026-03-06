import Link from 'next/link'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Badge } from '@/components/ui/Badge'
import type { FaseWithProgress } from '@/types/app'

interface FaseCardProps {
  fase: FaseWithProgress
}

export function FaseCard({ fase }: FaseCardProps) {
  const isCompleted = fase.progress_percent === 100
  const hasStarted = fase.completed_count > 0

  return (
    <Link href={`/belajar/${fase.slug}`}>
      <div className="bg-white rounded-2xl border border-[#dde3f8] p-6 hover:-translate-y-1 hover:shadow-md transition-all duration-200 spring cursor-pointer h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="w-14 h-14 rounded-2xl bg-[#e8eeff] flex items-center justify-center text-3xl">
            {fase.icon}
          </div>
          <Badge variant={isCompleted ? 'success' : hasStarted ? 'warning' : 'default'}>
            {isCompleted ? 'Selesai' : hasStarted ? 'Dalam proses' : 'Belum dimulai'}
          </Badge>
        </div>
        <h3 className="font-display font-800 text-[#2d3561] text-lg mb-1">{fase.title}</h3>
        <p className="text-[#8b95b8] text-sm leading-relaxed mb-4 line-clamp-2">
          {fase.description}
        </p>
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold text-[#8b95b8]">
            <span>{fase.completed_count}/{fase.total_count} topik</span>
            <span>{fase.progress_percent}%</span>
          </div>
          <ProgressBar value={fase.progress_percent} color={isCompleted ? 'success' : 'primary'} />
        </div>
      </div>
    </Link>
  )
}
