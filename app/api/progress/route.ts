import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { markTopikStarted, markTopikCompleted } from '@/lib/queries/progress'
import { z } from 'zod'

const schema = z.object({
  topik_id: z.string().uuid(),
  action: z.enum(['started', 'completed']),
  xp_earned: z.number().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const { topik_id, action, xp_earned } = parsed.data

    if (action === 'started') {
      await markTopikStarted(user.id, topik_id)
    } else {
      await markTopikCompleted(user.id, topik_id, xp_earned ?? 20)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 })
  }
}
