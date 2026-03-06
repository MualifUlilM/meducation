import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value: number
  max?: number
  className?: string
  barClassName?: string
  showLabel?: boolean
  color?: 'primary' | 'success' | 'warning' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

export function ProgressBar({
  value,
  max = 100,
  className,
  barClassName,
  showLabel,
  color = 'primary',
  size = 'md',
}: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, Math.round((value / max) * 100)))

  return (
    <div className={cn('w-full', className)}>
      <div
        className={cn('w-full rounded-full bg-[#f0f4ff] overflow-hidden', {
          'h-1.5': size === 'sm',
          'h-2.5': size === 'md',
          'h-4': size === 'lg',
        })}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500 ease-out',
            {
              'bg-[#4f80ff]': color === 'primary',
              'bg-[#2ec97a]': color === 'success',
              'bg-[#ffaa00]': color === 'warning',
              'bg-[#ff4d6a]': color === 'danger',
            },
            barClassName
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-[#8b95b8] mt-1 inline-block">{percent}%</span>
      )}
    </div>
  )
}
