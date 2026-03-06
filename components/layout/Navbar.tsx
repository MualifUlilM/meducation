'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, LayoutDashboard, User, LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface NavbarProps {
  userName: string | null
  userAvatar: string | null
}

export function Navbar({ userName, userAvatar }: NavbarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/belajar', label: 'Belajar', icon: BookOpen },
    { href: '/profile', label: 'Profil', icon: User },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#dde3f8]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="text-2xl">🩺</span>
          <span className="font-display font-900 text-[#2d3561] text-xl">Meducation</span>
        </Link>

        {/* Nav Links (desktop) */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                pathname.startsWith(href)
                  ? 'bg-[#e8eeff] text-[#4f80ff]'
                  : 'text-[#8b95b8] hover:text-[#2d3561] hover:bg-[#f0f4ff]'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>

        {/* User */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2">
            {userAvatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={userAvatar} alt={userName ?? 'User'} className="w-8 h-8 rounded-full" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#4f80ff] flex items-center justify-center text-white text-sm font-bold">
                {userName?.[0]?.toUpperCase() ?? 'U'}
              </div>
            )}
            <span className="text-sm font-bold text-[#2d3561]">{userName ?? 'User'}</span>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold text-[#8b95b8] hover:text-[#ff4d6a] hover:bg-[#fff0f2] transition-all duration-200"
          >
            <LogOut size={16} />
            <span className="hidden md:inline">Keluar</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
