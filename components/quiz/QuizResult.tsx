'use client'

import type { QuizSubmitResult, QuizSoalWithPilihan } from '@/types/app'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { CheckCircle2, XCircle, RefreshCcw, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface QuizResultProps {
  result: QuizSubmitResult
  soalList: QuizSoalWithPilihan[]
  onRetry: () => void
}

export function QuizResult({ result, soalList, onRetry }: QuizResultProps) {
  const passed = result.score >= 70
  const scoreColor = passed ? 'success' : result.score >= 40 ? 'warning' : 'danger'

  return (
    <div className="space-y-6">
      {/* Score card */}
      <div className={`rounded-2xl p-8 text-center ${passed ? 'bg-[#e0faf0]' : 'bg-[#fff0f2]'}`}>
        <div className="text-5xl mb-3">{passed ? '🎉' : '😅'}</div>
        <h2 className="font-display font-900 text-[#2d3561] text-3xl mb-1">
          {result.score}%
        </h2>
        <p className="text-[#8b95b8] mb-4">
          {result.correct_count} dari {result.total_count} soal benar
        </p>
        <ProgressBar value={result.score} color={scoreColor} size="lg" className="max-w-xs mx-auto" />
        {passed ? (
          <p className="mt-4 font-bold text-[#2ec97a]">Selamat! Kamu lulus topik ini.</p>
        ) : (
          <p className="mt-4 font-bold text-[#ff4d6a]">Butuh 70% untuk lulus. Coba lagi ya!</p>
        )}
        {result.xp_earned > 0 && (
          <div className="mt-3 inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
            <span className="text-[#ffaa00]">⭐</span>
            <span className="font-bold text-[#2d3561]">+{result.xp_earned} XP didapat!</span>
            {result.level_up && (
              <span className="text-[#4f80ff] font-bold">Level naik ke {result.new_level}!</span>
            )}
          </div>
        )}
      </div>

      {/* Answer review */}
      <div className="space-y-3">
        <h3 className="font-display font-800 text-[#2d3561] text-lg">Review Jawaban</h3>
        {soalList.map((soal, idx) => {
          const detail = result.answers_detail.find((d) => d.soal_id === soal.id)
          if (!detail) return null
          return (
            <div
              key={soal.id}
              className={`p-4 rounded-xl border ${detail.is_correct ? 'border-[#2ec97a]/30 bg-[#e0faf0]' : 'border-[#ff4d6a]/30 bg-[#fff0f2]'}`}
            >
              <div className="flex items-start gap-2 mb-2">
                {detail.is_correct ? (
                  <CheckCircle2 size={16} className="text-[#2ec97a] mt-0.5 shrink-0" />
                ) : (
                  <XCircle size={16} className="text-[#ff4d6a] mt-0.5 shrink-0" />
                )}
                <p className="font-bold text-[#2d3561] text-sm">
                  {idx + 1}. {soal.question}
                </p>
              </div>
              <p className="text-[#8b95b8] text-xs pl-6">{soal.explanation}</p>
            </div>
          )
        })}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="secondary" onClick={onRetry} className="flex-1">
          <RefreshCcw size={16} />
          Coba Lagi
        </Button>
        <Link href="/belajar" className="flex-1">
          <Button className="w-full">
            Lanjut Belajar
            <ArrowRight size={16} />
          </Button>
        </Link>
      </div>
    </div>
  )
}
