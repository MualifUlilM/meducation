import { ProgressBar } from '@/components/ui/ProgressBar'
import { formatXP } from '@/lib/utils'
import type { UserProfileWithStats } from '@/types/app'

interface XPBarProps {
  profile: UserProfileWithStats
}

export function XPBar({ profile }: XPBarProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#dde3f8] p-5">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="font-display font-900 text-[#2d3561] text-lg">
            Level {profile.level} · {profile.level_name}
          </div>
          <div className="text-[#8b95b8] text-sm">
            {formatXP(profile.xp)}{' '}
            {profile.xp_to_next_level !== Infinity && (
              <span>/ {formatXP(profile.xp_to_next_level)}</span>
            )}
          </div>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-[#e8eeff] flex items-center justify-center">
          <span className="text-2xl">⭐</span>
        </div>
      </div>
      <ProgressBar value={profile.xp_progress_percent} size="lg" />
    </div>
  )
}
