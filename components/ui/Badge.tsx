import { cn } from '@/lib/utils'
import { type HTMLAttributes } from 'react'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'danger' | 'warning' | 'primary'
}

export function Badge({ className, variant = 'default', children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold',
        {
          'bg-[#e8eeff] text-[#4f80ff]': variant === 'primary',
          'bg-[#e0faf0] text-[#2ec97a]': variant === 'success',
          'bg-[#fff0f2] text-[#ff4d6a]': variant === 'danger',
          'bg-[#fff8e0] text-[#ffaa00]': variant === 'warning',
          'bg-[#f0f4ff] text-[#8b95b8]': variant === 'default',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
