import Link from 'next/link'
import { ProgressBar } from '@/components/ui/ProgressBar'
import type { FaseWithProgress } from '@/types/app'

interface FaseProgressProps {
  faseList: FaseWithProgress[]
}

export function FaseProgress({ faseList }: FaseProgressProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#dde3f8] p-5">
      <h3 className="font-display font-800 text-[#2d3561] text-base mb-4">Progress Fase</h3>
      <div className="space-y-3">
        {faseList.map((fase) => (
          <Link key={fase.id} href={`/belajar/${fase.slug}`}>
            <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#f0f4ff] transition-colors duration-200 group cursor-pointer">
              <span className="text-2xl">{fase.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between text-xs font-bold text-[#8b95b8] mb-1">
                  <span className="text-[#2d3561] group-hover:text-[#4f80ff] truncate transition-colors">
                    {fase.title}
                  </span>
                  <span>{fase.completed_count}/{fase.total_count}</span>
                </div>
                <ProgressBar
                  value={fase.progress_percent}
                  color={fase.progress_percent === 100 ? 'success' : 'primary'}
                  size="sm"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
