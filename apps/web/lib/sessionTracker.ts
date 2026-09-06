/**
 * Session & Device Tracker
 * Called from Edge Middleware for every authenticated request.
 * Records User-Agent and IP into the `devices` table to maintain a live session registry.
 */

import { SupabaseClient } from '@supabase/supabase-js'

export async function trackSession(
  supabase: SupabaseClient,
  userId: string,
  request: Request
) {
  try {
    const userAgent = request.headers.get('user-agent') || 'unknown'
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown'

    // Upsert: one record per user+device fingerprint (UA+IP)
    await supabase
      .from('devices')
      .upsert(
        {
          user_id: userId,
          user_agent: userAgent,
          ip_address: ip,
          last_seen_at: new Date().toISOString()
        },
        { onConflict: 'user_id,user_agent,ip_address', ignoreDuplicates: false }
      )
  } catch {
    // Non-blocking: tracking failure should never break navigation
  }
}
