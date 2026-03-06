import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getFaseWithUserProgress } from '@/lib/queries/fase'
import { FaseCard } from '@/components/belajar/FaseCard'

export default async function BelajarPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const faseList = await getFaseWithUserProgress(user.id)

  const totalTopik = faseList.reduce((acc, f) => acc + f.total_count, 0)
  const completedTopik = faseList.reduce((acc, f) => acc + f.completed_count, 0)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display font-900 text-[#2d3561] text-3xl mb-1">Materi Pembelajaran</h1>
        <p className="text-[#8b95b8]">
          {completedTopik} dari {totalTopik} topik selesai
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {faseList.map((fase) => (
          <FaseCard key={fase.id} fase={fase} />
        ))}
      </div>
    </div>
  )
}
