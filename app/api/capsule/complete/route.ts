import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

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
    const { capsuleId } = body

    if (!capsuleId) {
      return NextResponse.json(
        { error: 'Missing required field: capsuleId' },
        { status: 400 }
      )
    }

    // TODO: Record capsule completion in database
    // const { data, error } = await supabase
    //   .from('user_capsule_progress')
    //   .insert({
    //     user_id: user.id,
    //     capsule_id: capsuleId,
    //     completed_at: new Date().toISOString(),
    //   })

    return NextResponse.json({
      success: true,
      message: 'Capsule marked as complete',
      capsuleId,
    })
  } catch (error) {
    console.error('[v0] Capsule API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
