import type { Profile } from '@/types/database'

interface StreakCounterProps {
  profile: Profile
}

export function StreakCounter({ profile }: StreakCounterProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#dde3f8] p-5 flex items-center gap-4">
      <div className="w-14 h-14 rounded-2xl bg-[#fff8e0] flex items-center justify-center">
        <span className="text-2xl">🔥</span>
      </div>
      <div>
        <div className="font-display font-900 text-[#2d3561] text-2xl">{profile.streak}</div>
        <div className="text-[#8b95b8] text-sm">Hari berturut-turut</div>
        {profile.longest_streak > 0 && (
          <div className="text-xs text-[#ffaa00] font-bold">
            Rekor: {profile.longest_streak} hari
          </div>
        )}
      </div>
    </div>
  )
}
