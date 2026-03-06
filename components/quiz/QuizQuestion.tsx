'use client'

import { cn } from '@/lib/utils'
import type { QuizSoalWithPilihan } from '@/types/app'
import { CheckCircle2, XCircle } from 'lucide-react'

interface QuizQuestionProps {
  soal: QuizSoalWithPilihan
  selectedAnswer: string | null
  onSelect: (pilihanId: string) => void
  showFeedback: boolean
}

export function QuizQuestion({ soal, selectedAnswer, onSelect, showFeedback }: QuizQuestionProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#dde3f8] p-6">
      <h3 className="font-display font-800 text-[#2d3561] text-lg mb-5 leading-snug">
        {soal.question}
      </h3>
      <div className="space-y-3">
        {soal.quiz_pilihan.map((pilihan) => {
          const isSelected = selectedAnswer === pilihan.id
          const isCorrect = pilihan.is_correct

          let stateClass = ''
          if (!showFeedback) {
            stateClass = isSelected
              ? 'border-[#4f80ff] bg-[#e8eeff] text-[#4f80ff]'
              : 'border-[#dde3f8] hover:border-[#4f80ff] hover:bg-[#f0f4ff] cursor-pointer'
          } else {
            if (isCorrect) {
              stateClass = 'border-[#2ec97a] bg-[#e0faf0] text-[#2ec97a]'
            } else if (isSelected && !isCorrect) {
              stateClass = 'border-[#ff4d6a] bg-[#fff0f2] text-[#ff4d6a]'
            } else {
              stateClass = 'border-[#dde3f8] text-[#8b95b8] opacity-60'
            }
          }

          return (
            <button
              key={pilihan.id}
              onClick={() => onSelect(pilihan.id)}
              disabled={showFeedback}
              className={cn(
                'w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all duration-200',
                stateClass
              )}
            >
              <div
                className={cn(
                  'w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 text-xs font-bold',
                  showFeedback && isCorrect
                    ? 'border-[#2ec97a] bg-[#2ec97a] text-white'
                    : showFeedback && isSelected && !isCorrect
                    ? 'border-[#ff4d6a] bg-[#ff4d6a] text-white'
                    : isSelected
                    ? 'border-[#4f80ff] bg-[#4f80ff] text-white'
                    : 'border-[#dde3f8]'
                )}
              >
                {showFeedback && isCorrect && <CheckCircle2 size={14} />}
                {showFeedback && isSelected && !isCorrect && <XCircle size={14} />}
              </div>
              <span className="font-bold text-sm leading-snug">{pilihan.text}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
