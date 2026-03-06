export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

// ============================================================
// TABLE ROW TYPES
// ============================================================

export interface Profile {
  id: string
  name: string | null
  avatar_url: string | null
  xp: number
  level: number
  streak: number
  longest_streak: number
  last_active: string | null
  created_at: string
  updated_at: string
}

export interface Fase {
  id: string
  slug: string
  title: string
  description: string
  icon: string
  order_num: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Topik {
  id: string
  fase_id: string
  slug: string
  title: string
  description: string
  icon: string
  order_num: number
  duration: string
  xp_reward: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Materi {
  id: string
  topik_id: string
  content: string
  created_at: string
  updated_at: string
}

export interface QuizSoal {
  id: string
  topik_id: string
  question: string
  explanation: string
  order_num: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface QuizPilihan {
  id: string
  soal_id: string
  text: string
  is_correct: boolean
  order_num: number
}

export interface BodymapZona {
  id: string
  topik_id: string | null
  slug: string
  name: string
  icon: string
  color: string
  bg_color: string
  description: string
  order_num: number
}

export interface BodymapOrgan {
  id: string
  zona_id: string
  name: string
  description: string
  order_num: number
}

export interface BodymapGejala {
  id: string
  zona_id: string
  text: string
  order_num: number
}

export interface BodymapRedflag {
  id: string
  zona_id: string
  text: string
  order_num: number
}

export interface BodymapReferredPain {
  id: string
  zona_id: string
  source: string
  destination: string
  order_num: number
}

export interface UserProgress {
  id: string
  user_id: string
  topik_id: string
  is_completed: boolean
  quiz_score: number | null
  xp_earned: number
  attempts: number
  completed_at: string | null
  updated_at: string
}

export interface QuizAttempt {
  id: string
  user_id: string
  topik_id: string
  score: number
  xp_earned: number
  answers: Json
  created_at: string
}

// ============================================================
// INSERT TYPES
// ============================================================

export type ProfileInsert = Omit<Profile, 'created_at' | 'updated_at'>
export type FaseInsert = Omit<Fase, 'id' | 'created_at' | 'updated_at'>
export type TopikInsert = Omit<Topik, 'id' | 'created_at' | 'updated_at'>
export type MateriInsert = Omit<Materi, 'id' | 'created_at' | 'updated_at'>
export type QuizSoalInsert = Omit<QuizSoal, 'id' | 'created_at' | 'updated_at'>
export type QuizPilihanInsert = Omit<QuizPilihan, 'id'>
export type UserProgressInsert = Omit<UserProgress, 'id' | 'updated_at'>
export type QuizAttemptInsert = Omit<QuizAttempt, 'id' | 'created_at'>
export type BodymapZonaInsert = Omit<BodymapZona, 'id'>
export type BodymapOrganInsert = Omit<BodymapOrgan, 'id'>
export type BodymapGejalaInsert = Omit<BodymapGejala, 'id'>
export type BodymapRedflagInsert = Omit<BodymapRedflag, 'id'>
export type BodymapReferredPainInsert = Omit<BodymapReferredPain, 'id'>

// ============================================================
// SUPABASE DATABASE TYPE (for createClient generic)
// ============================================================

export type Database = {
  public: {
    Tables: {
      profiles: { Row: Profile; Insert: ProfileInsert; Update: Partial<ProfileInsert> }
      fase: { Row: Fase; Insert: FaseInsert; Update: Partial<FaseInsert> }
      topik: { Row: Topik; Insert: TopikInsert; Update: Partial<TopikInsert> }
      materi: { Row: Materi; Insert: MateriInsert; Update: Partial<MateriInsert> }
      quiz_soal: { Row: QuizSoal; Insert: QuizSoalInsert; Update: Partial<QuizSoalInsert> }
      quiz_pilihan: { Row: QuizPilihan; Insert: QuizPilihanInsert; Update: Partial<QuizPilihanInsert> }
      bodymap_zona: { Row: BodymapZona; Insert: BodymapZonaInsert; Update: Partial<BodymapZonaInsert> }
      bodymap_organ: { Row: BodymapOrgan; Insert: BodymapOrganInsert; Update: Partial<BodymapOrganInsert> }
      bodymap_gejala: { Row: BodymapGejala; Insert: BodymapGejalaInsert; Update: Partial<BodymapGejalaInsert> }
      bodymap_redflag: { Row: BodymapRedflag; Insert: BodymapRedflagInsert; Update: Partial<BodymapRedflagInsert> }
      bodymap_referred_pain: { Row: BodymapReferredPain; Insert: BodymapReferredPainInsert; Update: Partial<BodymapReferredPainInsert> }
      user_progress: { Row: UserProgress; Insert: UserProgressInsert; Update: Partial<UserProgressInsert> }
      quiz_attempt: { Row: QuizAttempt; Insert: QuizAttemptInsert; Update: Partial<QuizAttemptInsert> }
    }
    Functions: {
      add_xp: { Args: { p_user_id: string; p_xp: number }; Returns: void }
      update_streak: { Args: { p_user_id: string }; Returns: void }
      calculate_level: { Args: { xp_amount: number }; Returns: number }
    }
  }
}
