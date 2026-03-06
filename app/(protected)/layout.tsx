import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/Navbar'
import { MobileNav } from '@/components/layout/MobileNav'
import { getProfile } from '@/lib/queries/profile'

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const profile = await getProfile(user.id)

  // Update streak on each visit
  await supabase.rpc('update_streak', { p_user_id: user.id })

  return (
    <div className="min-h-screen bg-[#f0f4ff]">
      <Navbar userName={profile?.name ?? null} userAvatar={profile?.avatar_url ?? null} />
      <main className="pt-16 pb-20 md:pb-0">
        {children}
      </main>
      <MobileNav />
    </div>
  )
}
