import { NextResponse } from 'next/server'
import { processSuccessfulPayment } from '@/services/commerceService'
import { rateLimit, getClientIp } from '@/lib/rateLimiter'

export async function GET(request: Request) {
  // Rate limit: max 20 webhook calls per minute per IP
  const ip = getClientIp(request)
  const limit = rateLimit(`webhook_payment:${ip}`, { limit: 20, windowMs: 60_000 })
  if (!limit.success) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const { searchParams } = new URL(request.url)
  const provider = searchParams.get('provider') as any
  const orderId = searchParams.get('orderId')
  const status = searchParams.get('status')

  if (!orderId || !provider || status !== 'SUCCESS') {
    return NextResponse.json({ error: 'Invalid webhook payload' }, { status: 400 })
  }

  try {
    // 1. Verify signature in real life
    
    // 2. Process
    await processSuccessfulPayment(orderId, provider, `mock_ref_${Date.now()}`)
    
    // 3. Redirect user back to UI success page
    return NextResponse.redirect(new URL(`/dashboard?payment=success`, request.url))
  } catch (err: any) {
    console.error('Webhook processing error', err)
    return NextResponse.redirect(new URL(`/store?payment=failed`, request.url))
  }
}
