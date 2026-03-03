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
    const { xpAmount, source } = body

    if (!xpAmount || !source) {
      return NextResponse.json(
        { error: 'Missing required fields: xpAmount, source' },
        { status: 400 }
      )
    }

    // TODO: Update user XP in database
    // const { data, error } = await supabase
    //   .from('users')
    //   .update({ xp: user.xp + xpAmount })
    //   .eq('auth_id', user.id)

    return NextResponse.json({
      success: true,
      message: `Added ${xpAmount} XP from ${source}`,
    })
  } catch (error) {
    console.error('[v0] XP API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
