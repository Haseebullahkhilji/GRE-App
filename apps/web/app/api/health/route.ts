import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const startTime = Date.now()

export async function GET() {
  const checks: Record<string, 'ok' | 'error'> = {}

  // Check Supabase connectivity
  try {
    const supabase = await createClient()
    const { error } = await supabase.from('profiles').select('id').limit(1)
    checks.database = error ? 'error' : 'ok'
  } catch {
    checks.database = 'error'
  }

  const allHealthy = Object.values(checks).every(v => v === 'ok')
  const uptimeSeconds = Math.floor((Date.now() - startTime) / 1000)

  return NextResponse.json(
    {
      status: allHealthy ? 'healthy' : 'degraded',
      version: process.env.APP_VERSION || '1.0.0',
      uptime: uptimeSeconds,
      timestamp: new Date().toISOString(),
      checks
    },
    { status: allHealthy ? 200 : 503 }
  )
}
