import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { rateLimit, getClientIp } from '@/lib/rateLimiter'

export async function POST(request: Request) {
  // Rate limit: max 10 video auth requests per minute per IP
  const ip = getClientIp(request)
  const limit = rateLimit(`video_auth:${ip}`, { limit: 10, windowMs: 60_000 })
  if (!limit.success) {
    return NextResponse.json(
      { error: 'Too many requests. Please slow down.' },
      { 
        status: 429,
        headers: { 'Retry-After': String(Math.ceil((limit.resetAt - Date.now()) / 1000)) }
      }
    )
  }

  try {
    const { videoId } = await request.json()
    if (!videoId) {
      return NextResponse.json({ error: 'Video ID is required' }, { status: 400 })
    }

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 1. Fetch the video to find which lesson it belongs to
    // In our simplified schema, video is linked directly via `lessons.video_id`
    const { data: lesson } = await supabase
      .from('lessons')
      .select('id, sub_course_id, sub_courses(course_id)')
      .eq('video_id', videoId)
      .maybeSingle()

    if (!lesson) {
      // If the video isn't linked to a lesson, we might have a different logic.
      // For this mock, we assume all requested videos must be linked.
      return NextResponse.json({ error: 'Video not found or unlinked' }, { status: 404 })
    }

    const courseId = (lesson.sub_courses as any)?.course_id
    const subCourseId = lesson.sub_course_id

    // 2. Check if the user has an ACTIVE entitlement for the parent course or sub_course
    const { data: entitlement } = await supabase
      .from('entitlements')
      .select('id')
      .eq('user_id', user.id)
      .eq('status', 'ACTIVE')
      .or(`course_id.eq.${courseId},sub_course_id.eq.${subCourseId}`)
      .maybeSingle()

    if (!entitlement) {
      // SECURITY: User has not purchased this content
      return NextResponse.json({ error: 'Payment required to view this content' }, { status: 403 })
    }

    // 3. Authorization Successful. 
    // In a real scenario (e.g. VdoCipher), we would make a server-to-server 
    // fetch request here using our SECRET_KEY to get a short-lived playback OTP.
    
    // For this mock, we return a fake token.
    const mockPlaybackToken = `mock_token_${Date.now()}_${user.id.substring(0,6)}`

    // Log playback request (Analytics)
    await supabase.from('audit_logs').insert([{
      user_id: user.id,
      action: 'VIDEO_PLAYBACK_AUTHORIZED',
      entity_type: 'video',
      entity_id: videoId
    }])

    return NextResponse.json({ token: mockPlaybackToken })

  } catch (err: any) {
    console.error('Video auth error:', err)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
