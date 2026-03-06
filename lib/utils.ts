import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { LEVEL_THRESHOLDS } from '@/types/app'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateLevel(xp: number): number {
  if (xp < 100) return 1
  if (xp < 250) return 2
  if (xp < 500) return 3
  if (xp < 1000) return 4
  return 5
}

export function getLevelName(level: number): string {
  const info = LEVEL_THRESHOLDS.find((t) => t.level === level)
  return info?.name ?? 'Pemula'
}

export function formatXP(xp: number): string {
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}k XP`
  return `${xp} XP`
}

export function getXPForNextLevel(xp: number): number {
  if (xp < 100) return 100
  if (xp < 250) return 250
  if (xp < 500) return 500
  if (xp < 1000) return 1000
  return Infinity
}

export function getXPProgressPercent(xp: number): number {
  const current = LEVEL_THRESHOLDS.find((t) => xp >= t.min_xp && (t.max_xp === null || xp <= t.max_xp))
  if (!current || current.max_xp === null) return 100
  const range = current.max_xp - current.min_xp + 1
  const progress = xp - current.min_xp
  return Math.min(100, Math.round((progress / range) * 100))
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(dateString))
}
