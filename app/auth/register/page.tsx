'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { z } from 'zod'

const registerSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
})

export default function RegisterPage() {
  const supabase = createClient()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const result = registerSchema.safeParse({ name, email, password })
    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    setLoading(true)
    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    })
    setLoading(false)

    if (authError) {
      setError(authError.message)
      return
    }

    setSuccess(true)
  }

  async function handleGoogleLogin() {
    setGoogleLoading(true)
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    setGoogleLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f0f4ff] px-4">
        <div className="bg-white rounded-2xl border border-[#dde3f8] shadow-sm p-10 text-center max-w-md w-full">
          <div className="text-5xl mb-4">📬</div>
          <h1 className="font-display font-900 text-[#2d3561] text-2xl mb-3">Cek Email Kamu!</h1>
          <p className="text-[#8b95b8] text-sm mb-6">
            Kami kirim link konfirmasi ke <strong className="text-[#2d3561]">{email}</strong>.
            Klik link tersebut untuk mengaktifkan akun.
          </p>
          <Link href="/auth/login">
            <Button variant="secondary" className="w-full">
              Kembali ke Login
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f0f4ff] px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex flex-col items-center gap-2">
            <span className="text-5xl">🩺</span>
            <span className="font-display font-900 text-[#2d3561] text-3xl">Meducation</span>
            <span className="text-[#8b95b8] text-sm">Belajar baca tubuhmu sendiri</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-[#dde3f8] shadow-sm p-8">
          <h1 className="font-display font-900 text-[#2d3561] text-2xl mb-6 text-center">
            Buat akun gratis
          </h1>

          {/* Google OAuth */}
          <Button
            variant="secondary"
            className="w-full mb-4"
            onClick={handleGoogleLogin}
            loading={googleLoading}
          >
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/>
              <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z"/>
              <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z"/>
              <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z"/>
            </svg>
            Daftar dengan Google
          </Button>

          <div className="relative flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-[#dde3f8]" />
            <span className="text-xs text-[#8b95b8] font-bold">atau</span>
            <div className="flex-1 h-px bg-[#dde3f8]" />
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            {error && (
              <div className="p-3 bg-[#fff0f2] border border-[#ff4d6a]/30 rounded-xl text-[#ff4d6a] text-sm font-bold">
                {error}
              </div>
            )}
            <div>
              <label className="block text-sm font-bold text-[#2d3561] mb-1.5">Nama Lengkap</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama kamu"
                className="w-full px-4 py-3 rounded-xl border-2 border-[#dde3f8] text-[#2d3561] placeholder-[#8b95b8] focus:outline-none focus:border-[#4f80ff] transition-colors duration-200"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#2d3561] mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full px-4 py-3 rounded-xl border-2 border-[#dde3f8] text-[#2d3561] placeholder-[#8b95b8] focus:outline-none focus:border-[#4f80ff] transition-colors duration-200"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#2d3561] mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full px-4 py-3 rounded-xl border-2 border-[#dde3f8] text-[#2d3561] placeholder-[#8b95b8] focus:outline-none focus:border-[#4f80ff] transition-colors duration-200"
                required
              />
            </div>
            <Button type="submit" className="w-full" loading={loading}>
              Buat Akun
            </Button>
          </form>

          <p className="text-center text-sm text-[#8b95b8] mt-5">
            Sudah punya akun?{' '}
            <Link href="/auth/login" className="text-[#4f80ff] font-bold hover:underline">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
