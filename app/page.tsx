import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/Button'
import { ArrowRight, BookOpen, Brain, Shield, Zap } from 'lucide-react'

async function getStats() {
  try {
    const supabase = await createClient()
    const [{ count: topikCount }, { count: userCount }] = await Promise.all([
      supabase.from('topik').select('*', { count: 'exact', head: true }).eq('is_active', true),
      supabase.from('profiles').select('*', { count: 'exact', head: true }),
    ])
    return { topikCount: topikCount ?? 0, userCount: userCount ?? 0 }
  } catch {
    return { topikCount: 0, userCount: 0 }
  }
}

export default async function LandingPage() {
  const { topikCount, userCount } = await getStats()

  const features = [
    {
      icon: Brain,
      title: 'Belajar Seperti Dokter',
      desc: 'Pelajari cara bertanya yang tepat, kenali gejala per sistem tubuh, dan pahami kapan harus waspada.',
    },
    {
      icon: BookOpen,
      title: 'Konten Terstruktur',
      desc: '4 fase pembelajaran dari fondasi anatomi sampai triage mandiri. Runtut, terarah, dan mudah dipahami.',
    },
    {
      icon: Zap,
      title: 'Gamifikasi',
      desc: 'Kumpulkan XP, naik level, jaga streak harian. Belajar terasa fun dan progresif.',
    },
    {
      icon: Shield,
      title: 'Informasi Terpercaya',
      desc: 'Konten berbasis prinsip klinis yang sudah disederhanakan untuk orang awam. Bukan untuk diagnosis, tapi untuk triage.',
    },
  ]

  const phases = [
    { icon: '🧬', title: 'Fondasi', desc: 'Anatomi, sistem imun, virus vs bakteri' },
    { icon: '🩺', title: 'Membaca Gejala', desc: '7 pertanyaan klinis, red flags, gejala per sistem' },
    { icon: '💊', title: 'Farmakologi OTC', desc: 'Obat bebas, dosis, kontraindikasi' },
    { icon: '🚦', title: 'Triage Framework', desc: 'Traffic light system, decision tree' },
  ]

  return (
    <div className="min-h-screen bg-[#f0f4ff]">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#dde3f8]">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🩺</span>
            <span className="font-display font-900 text-[#2d3561] text-xl">Meducation</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/auth/login">
              <Button variant="ghost" size="sm">Masuk</Button>
            </Link>
            <Link href="/auth/register">
              <Button size="sm">Mulai Gratis</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          {(userCount > 0 || topikCount > 0) && (
            <div className="inline-flex items-center gap-2 bg-[#e8eeff] text-[#4f80ff] px-4 py-2 rounded-full text-sm font-bold mb-6">
              <span>🎉</span>
              {userCount > 0 && <span>{userCount.toLocaleString('id-ID')} pelajar bergabung</span>}
              {userCount > 0 && topikCount > 0 && <span>·</span>}
              {topikCount > 0 && <span>{topikCount} topik tersedia</span>}
            </div>
          )}
          <h1 className="font-display font-900 text-[#2d3561] text-5xl md:text-6xl leading-tight mb-6">
            Belajar Baca
            <br />
            <span className="text-[#4f80ff]">Tubuhmu Sendiri</span>
          </h1>
          <p className="text-[#8b95b8] text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            Meducation mengajarkan kamu cara triage mandiri: kapan bisa ditangani sendiri,
            kapan harus ke dokter. Berbasis prinsip klinis, ditulis untuk orang awam.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/auth/register">
              <Button size="lg">
                Mulai Belajar Gratis
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="secondary" size="lg">
                Sudah punya akun
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Phases */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-900 text-[#2d3561] text-3xl text-center mb-4">
            4 Fase Pembelajaran
          </h2>
          <p className="text-[#8b95b8] text-center mb-10 max-w-xl mx-auto">
            Dari fondasi anatomi dasar hingga triage framework yang bisa langsung dipakai.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {phases.map((phase, i) => (
              <div
                key={i}
                className="bg-[#f0f4ff] rounded-2xl p-5 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl mb-3 shadow-sm">
                  {phase.icon}
                </div>
                <div className="font-display font-800 text-[#2d3561] text-base mb-1">
                  Fase {i + 1}: {phase.title}
                </div>
                <div className="text-[#8b95b8] text-sm">{phase.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-900 text-[#2d3561] text-3xl text-center mb-10">
            Kenapa Meducation?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#dde3f8] p-6 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#e8eeff] flex items-center justify-center shrink-0">
                  <Icon size={24} className="text-[#4f80ff]" />
                </div>
                <div>
                  <h3 className="font-display font-800 text-[#2d3561] text-base mb-1">{title}</h3>
                  <p className="text-[#8b95b8] text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto bg-[#4f80ff] rounded-3xl p-10 text-center">
          <h2 className="font-display font-900 text-white text-3xl mb-3">
            Siap mulai belajar?
          </h2>
          <p className="text-white/80 mb-8">
            Gratis selamanya. Tidak perlu kartu kredit.
          </p>
          <Link href="/auth/register">
            <Button
              variant="secondary"
              size="lg"
              className="!bg-white !text-[#4f80ff] hover:!bg-[#f0f4ff] shadow-lg"
            >
              Buat Akun Gratis
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-[#8b95b8] text-sm border-t border-[#dde3f8] bg-white">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-xl">🩺</span>
          <span className="font-display font-800 text-[#2d3561]">Meducation</span>
        </div>
        <p>Bukan pengganti dokter. Untuk triage dan edukasi kesehatan mandiri.</p>
      </footer>
    </div>
  )
}
