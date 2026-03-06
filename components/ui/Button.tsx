import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-xl font-bold transition-all duration-200 spring cursor-pointer select-none',
          'disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none',
          'hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]',
          {
            'bg-[#4f80ff] text-white hover:bg-[#3a62d4] shadow-[0_4px_12px_rgba(79,128,255,0.3)]':
              variant === 'primary',
            'bg-white text-[#2d3561] border border-[#dde3f8] hover:bg-[#e8eeff] hover:border-[#4f80ff]':
              variant === 'secondary',
            'bg-transparent text-[#4f80ff] hover:bg-[#e8eeff]': variant === 'ghost',
            'bg-[#ff4d6a] text-white hover:bg-[#e03055] shadow-[0_4px_12px_rgba(255,77,106,0.3)]':
              variant === 'danger',
            'bg-[#2ec97a] text-white hover:bg-[#25a464] shadow-[0_4px_12px_rgba(46,201,122,0.3)]':
              variant === 'success',
          },
          {
            'px-3 py-1.5 text-sm': size === 'sm',
            'px-5 py-2.5 text-base': size === 'md',
            'px-7 py-3.5 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {loading && (
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        )}
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'

export { Button }
