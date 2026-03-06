'use client'

import { useState, useRef, useMemo } from 'react'
import type { QuizSoalWithPilihan, QuizSubmitResult } from '@/types/app'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { QuizQuestion } from './QuizQuestion'
import { QuizResult } from './QuizResult'
import { CheckCircle2, ChevronRight } from 'lucide-react'

type QuizState = 'start' | 'answering' | 'feedback' | 'result'

interface QuizContainerProps {
  soalList: QuizSoalWithPilihan[]
  topikId: string
  topikTitle: string
  onComplete?: (result: QuizSubmitResult) => void
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function QuizContainer({ soalList, topikId, topikTitle, onComplete }: QuizContainerProps) {
  const [state, setState] = useState<QuizState>('start')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [result, setResult] = useState<QuizSubmitResult | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Use ref to avoid stale closure when submitting
  const answersRef = useRef<Record<string, string>>({})

  // Shuffle soal order once per session (recalculated on retry via key)
  const [sessionKey, setSessionKey] = useState(0)
  const shuffledSoal = useMemo(
    () => shuffleArray(soalList),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sessionKey]
  )

  const currentSoal = shuffledSoal[currentIndex]
  const isLast = currentIndex === shuffledSoal.length - 1
  const progress = ((currentIndex + (state === 'feedback' ? 1 : 0)) / shuffledSoal.length) * 100

  function handleSelectAnswer(pilihanId: string) {
    if (state !== 'answering') return
    setSelectedAnswer(pilihanId)
  }

  function handleConfirm() {
    if (!selectedAnswer) return
    // Write to ref immediately — not affected by React state batching
    answersRef.current = { ...answersRef.current, [currentSoal.id]: selectedAnswer }
    setState('feedback')
  }

  async function handleNext() {
    if (isLast) {
      await handleSubmit()
    } else {
      setCurrentIndex((i) => i + 1)
      setSelectedAnswer(null)
      setState('answering')
    }
  }

  async function handleSubmit() {
    setSubmitting(true)
    try {
      const response = await fetch('/api/quiz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Read from ref — always has the latest answers regardless of render cycle
        body: JSON.stringify({ topik_id: topikId, answers: answersRef.current }),
      })
      const data: QuizSubmitResult = await response.json()
      setResult(data)
      setState('result')
      onComplete?.(data)
    } catch {
      // fallback: just show result without server data
    } finally {
      setSubmitting(false)
    }
  }

  function handleRetry() {
    answersRef.current = {}
    setState('start')
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setResult(null)
    setSessionKey((k) => k + 1) // triggers new shuffle
  }

  if (state === 'result' && result) {
    return <QuizResult result={result} soalList={shuffledSoal} onRetry={handleRetry} />
  }

  if (state === 'start') {
    return (
      <div className="bg-white rounded-2xl border border-[#dde3f8] p-8 text-center">
        <div className="text-5xl mb-4">🧠</div>
        <h3 className="font-display font-900 text-[#2d3561] text-2xl mb-2">Quiz: {topikTitle}</h3>
        <p className="text-[#8b95b8] mb-6">
          {soalList.length} soal · Skor 70% untuk lulus · Kamu bisa coba ulang
        </p>
        <Button onClick={() => setState('answering')} size="lg">
          Mulai Quiz
          <ChevronRight size={18} />
        </Button>
      </div>
    )
  }

  const isCorrect =
    state === 'feedback' &&
    currentSoal.quiz_pilihan.find((p) => p.is_correct)?.id === selectedAnswer

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-[#8b95b8]">
          Soal {currentIndex + 1} dari {soalList.length}
        </span>
        {state === 'feedback' && (
          <span className={`text-sm font-bold ${isCorrect ? 'text-[#2ec97a]' : 'text-[#ff4d6a]'}`}>
            {isCorrect ? '✓ Benar!' : '✗ Salah'}
          </span>
        )}
      </div>
      <ProgressBar value={progress} color={state === 'feedback' ? (isCorrect ? 'success' : 'danger') : 'primary'} />

      {/* Question */}
      <QuizQuestion
        soal={currentSoal}
        selectedAnswer={selectedAnswer}
        onSelect={handleSelectAnswer}
        showFeedback={state === 'feedback'}
      />

      {/* Explanation */}
      {state === 'feedback' && (
        <div className={`p-4 rounded-xl border ${isCorrect ? 'bg-[#e0faf0] border-[#2ec97a]/30' : 'bg-[#fff0f2] border-[#ff4d6a]/30'}`}>
          <p className="text-sm text-[#2d3561]">
            <strong>Penjelasan:</strong> {currentSoal.explanation}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-2">
        {state === 'answering' && (
          <Button onClick={handleConfirm} disabled={!selectedAnswer}>
            Konfirmasi
            <CheckCircle2 size={16} />
          </Button>
        )}
        {state === 'feedback' && (
          <Button onClick={handleNext} loading={submitting}>
            {isLast ? 'Lihat Hasil' : 'Soal Berikutnya'}
            <ChevronRight size={16} />
          </Button>
        )}
      </div>
    </div>
  )
}
