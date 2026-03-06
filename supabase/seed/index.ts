// Entry point for the seeder.
// Run with: npx ts-node --project tsconfig.json supabase/seed/index.ts
// Requires SUPABASE_SERVICE_ROLE_KEY in .env.local

import * as dotenv from 'dotenv'
import { resolve } from 'path'

// Load .env.local
dotenv.config({ path: resolve(process.cwd(), '.env.local') })

import { createAdminClient } from '../../lib/supabase/admin'
import { seedFase } from './fase.seed'
import { seedTopik } from './topik.seed'
import { seedMateri } from './materi.seed'
import { seedQuiz } from './quiz.seed'
import { seedBodyMap } from './bodymap.seed'

async function main() {
  const supabase = createAdminClient()
  console.log('🌱 Starting Meducation seed...')

  await seedFase(supabase)
  await seedTopik(supabase)
  await seedMateri(supabase)
  await seedQuiz(supabase)
  await seedBodyMap(supabase)

  console.log('✅ Seed complete!')
}

main().catch((err) => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
