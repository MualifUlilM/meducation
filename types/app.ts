import type { Fase, Topik, UserProgress, Profile, QuizSoal, QuizPilihan, BodymapZona, BodymapOrgan, BodymapGejala, BodymapRedflag, BodymapReferredPain } from './database'

// ============================================================
// ENRICHED / JOINED TYPES
// ============================================================

export interface FaseWithTopikCount extends Fase {
  topik_count: number
}

export interface FaseWithTopik extends Fase {
  topik: Topik[]
}

export interface FaseWithProgress extends Fase {
  topik: TopikWithProgress[]
  progress_percent: number
  completed_count: number
  total_count: number
}

export interface TopikWithProgress extends Topik {
  progress: UserProgress | null
  status: 'not_started' | 'in_progress' | 'completed'
}

export interface TopikWithFase extends Topik {
  fase: Fase
}

export interface QuizSoalWithPilihan extends QuizSoal {
  quiz_pilihan: QuizPilihan[]
}

export interface BodymapZonaFull extends BodymapZona {
  bodymap_organ: BodymapOrgan[]
  bodymap_gejala: BodymapGejala[]
  bodymap_redflag: BodymapRedflag[]
  bodymap_referred_pain: BodymapReferredPain[]
}

export interface UserProfileWithStats extends Profile {
  level_name: string
  xp_to_next_level: number
  xp_progress_percent: number
}

// ============================================================
// QUIZ
// ============================================================

export interface QuizAnswer {
  soal_id: string
  pilihan_id: string
}

export interface QuizSubmitResult {
  score: number
  xp_earned: number
  correct_count: number
  total_count: number
  level_up: boolean
  new_level: number
  answers_detail: {
    soal_id: string
    pilihan_id: string
    is_correct: boolean
    correct_pilihan_id: string
    explanation: string
  }[]
}

// ============================================================
// API RESPONSE
// ============================================================

export interface ApiResponse<T = void> {
  data?: T
  error?: string
}

// ============================================================
// LEVEL INFO
// ============================================================

export interface LevelInfo {
  level: number
  name: string
  min_xp: number
  max_xp: number | null
}

export const LEVEL_THRESHOLDS: LevelInfo[] = [
  { level: 1, name: 'Pemula', min_xp: 0, max_xp: 99 },
  { level: 2, name: 'Penjelajah', min_xp: 100, max_xp: 249 },
  { level: 3, name: 'Pendeteksi', min_xp: 250, max_xp: 499 },
  { level: 4, name: 'Triage Expert', min_xp: 500, max_xp: 999 },
  { level: 5, name: 'Dokter Keluarga', min_xp: 1000, max_xp: null },
]
