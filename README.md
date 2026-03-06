# Meducation

Aplikasi web edukasi kesehatan mandiri untuk membantu user belajar membaca gejala, memahami red flags, dan melakukan triage awal (bukan diagnosis).

## Fitur Utama

- Autentikasi Supabase (`email/password` + `Google OAuth`)
- Halaman protected (`/dashboard`, `/belajar`, `/profile`) dengan session guard
- Kurikulum 4 fase dan 14 topik pembelajaran
- Materi berbasis Markdown + `remark-gfm`
- BodyMap interaktif (zona tubuh, gejala, red flag, referred pain)
- Quiz per topik dengan feedback langsung dan scoring
- Gamification: XP, level, streak harian, progress topik
- Dashboard ringkas untuk progress, aktivitas terbaru, dan lanjut belajar

## Stack

- `Next.js 16` (App Router)
- `React 19` + `TypeScript`
- `Tailwind CSS 4`
- `Supabase` (Auth, Postgres, RLS, RPC)
- `zod` untuk validasi input API/form

## Struktur Folder

```text
app/
  (protected)/        # dashboard, belajar, profile
  api/                # API route progress & submit quiz
  auth/               # login/register/callback OAuth
components/
  belajar/            # komponen materi, bodymap, fase/topik card
  dashboard/          # komponen statistik dashboard
  layout/             # navbar dan mobile nav
  quiz/               # flow quiz
  ui/                 # komponen UI reusable
lib/
  queries/            # query server ke Supabase
  supabase/           # browser/server/admin client
supabase/
  migrations/         # schema SQL + RLS + function
  seed/               # data awal fase/topik/materi/quiz/bodymap
types/
  app.ts              # tipe turunan/join
  database.ts         # tipe tabel database
```

## Setup Lokal

### 1. Install dependency

```bash
npm install
```

### 2. Siapkan environment

```bash
cp .env.local.example .env.local
```

Isi `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
```

### 3. Setup schema database

Jalankan isi file berikut di SQL Editor Supabase:

- `supabase/migrations/001_initial_schema.sql`

File ini membuat:

- tabel utama (`profiles`, `fase`, `topik`, `materi`, `quiz_soal`, `quiz_pilihan`, `bodymap_*`, `user_progress`, `quiz_attempt`)
- RLS policy
- trigger auto-profile untuk user baru
- function `calculate_level`, `add_xp`, `update_streak`

### 4. Seed data awal

```bash
npx ts-node --project tsconfig.json supabase/seed/index.ts
```

Seeder akan mengisi fase, topik, materi, quiz, dan bodymap.

### 5. Jalankan app

```bash
npm run dev
```

Open `http://localhost:3000`.

## Script NPM

- `npm run dev` - jalankan dev server
- `npm run build` - build production
- `npm run start` - jalankan hasil build
- `npm run lint` - linting project

## Alur Aplikasi (Ringkas)

1. User login/register lewat Supabase Auth.
2. Route protected divalidasi di `proxy.ts` + layout protected.
3. User belajar per fase/topik, membaca materi, lalu mengerjakan quiz.
4. Submit quiz memicu update `quiz_attempt`, `user_progress`, dan XP profile.
5. Dashboard & profile membaca progress terbaru dan statistik user.

## Catatan Penting

- Project ini untuk edukasi dan triage awal, bukan pengganti konsultasi dokter.
- Seluruh konten medis tetap perlu review ahli klinis sebelum rilis publik.
- Pastikan RLS tetap aktif di environment production.
