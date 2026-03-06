'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, LayoutDashboard, User } from 'lucide-react'

export function MobileNav() {
  const pathname = usePathname()

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/belajar', label: 'Belajar', icon: BookOpen },
    { href: '/profile', label: 'Profil', icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-[#dde3f8] px-4 py-2">
      <div className="flex justify-around">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-all duration-200 ${
                active ? 'text-[#4f80ff]' : 'text-[#8b95b8]'
              }`}
            >
              <Icon size={22} />
              <span className="text-xs font-bold">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
