import Link from 'next/link'
import type { FaseWithProgress } from '@/types/app'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { CheckCircle2, Circle, Lock } from 'lucide-react'

interface SidebarProps {
  faseList: FaseWithProgress[]
  currentFaseSlug?: string
  currentTopikSlug?: string
}

export function Sidebar({ faseList, currentFaseSlug, currentTopikSlug }: SidebarProps) {
  return (
    <aside className="hidden lg:block w-72 shrink-0">
      <div className="bg-white rounded-2xl border border-[#dde3f8] p-4 sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto">
        <h3 className="font-display font-800 text-[#2d3561] text-sm mb-4 px-2">Kurikulum</h3>
        <nav className="space-y-1">
          {faseList.map((fase) => {
            const isActive = fase.slug === currentFaseSlug
            return (
              <div key={fase.id}>
                <Link
                  href={`/belajar/${fase.slug}`}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-[#e8eeff] text-[#4f80ff]'
                      : 'text-[#8b95b8] hover:text-[#2d3561] hover:bg-[#f0f4ff]'
                  }`}
                >
                  <span className="text-lg">{fase.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold truncate">{fase.title}</div>
                    <ProgressBar value={fase.progress_percent} size="sm" className="mt-1" />
                  </div>
                  <span className="text-xs text-[#8b95b8] shrink-0">
                    {fase.completed_count}/{fase.total_count}
                  </span>
                </Link>

                {/* Topik list if this fase is active */}
                {isActive && (
                  <div className="ml-4 mt-1 space-y-0.5">
                    {fase.topik.map((topik) => {
                      const isTopikActive = topik.slug === currentTopikSlug
                      return (
                        <Link
                          key={topik.id}
                          href={`/belajar/${fase.slug}/${topik.slug}`}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                            isTopikActive
                              ? 'bg-[#4f80ff] text-white'
                              : topik.status === 'completed'
                              ? 'text-[#2ec97a] hover:bg-[#e0faf0]'
                              : 'text-[#8b95b8] hover:text-[#2d3561] hover:bg-[#f0f4ff]'
                          }`}
                        >
                          {topik.status === 'completed' ? (
                            <CheckCircle2 size={14} />
                          ) : topik.status === 'in_progress' ? (
                            <Circle size={14} className="text-[#ffaa00]" />
                          ) : (
                            <Lock size={14} />
                          )}
                          <span className="truncate">{topik.title}</span>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}
