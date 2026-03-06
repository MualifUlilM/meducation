import Link from 'next/link'
import type { UserProgress } from '@/types/database'
import type { Topik, Fase } from '@/types/database'
import { CheckCircle2, BookOpen, Star } from 'lucide-react'

interface ActivityItem extends UserProgress {
  topik: Topik & { fase: Fase }
}

interface RecentActivityProps {
  activities: ActivityItem[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  if (activities.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#dde3f8] p-5">
        <h3 className="font-display font-800 text-[#2d3561] text-base mb-3">Aktivitas Terbaru</h3>
        <div className="text-center py-8">
          <BookOpen size={32} className="text-[#dde3f8] mx-auto mb-2" />
          <p className="text-[#8b95b8] text-sm">Belum ada aktivitas. Mulai belajar sekarang!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-[#dde3f8] p-5">
      <h3 className="font-display font-800 text-[#2d3561] text-base mb-4">Aktivitas Terbaru</h3>
      <div className="space-y-3">
        {activities.map((item) => (
          <Link
            key={item.id}
            href={`/belajar/${item.topik.fase.slug}/${item.topik.slug}`}
          >
            <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#f0f4ff] transition-colors duration-200 cursor-pointer">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  item.is_completed ? 'bg-[#e0faf0]' : 'bg-[#e8eeff]'
                }`}
              >
                {item.is_completed ? (
                  <CheckCircle2 size={16} className="text-[#2ec97a]" />
                ) : (
                  <BookOpen size={16} className="text-[#4f80ff]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-[#2d3561] text-sm truncate">{item.topik.title}</div>
                <div className="text-[#8b95b8] text-xs">{item.topik.fase.title}</div>
              </div>
              {item.xp_earned > 0 && (
                <div className="flex items-center gap-1 text-xs font-bold text-[#ffaa00] shrink-0">
                  <Star size={12} />
                  +{item.xp_earned}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
