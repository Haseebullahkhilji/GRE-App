/**
 * Lightweight IP-based sliding window rate limiter.
 *
 * For MVP/single-instance deployments. In a multi-instance production
 * environment, replace the Map store with a Redis-backed solution (e.g. Upstash).
 */

interface RateLimitEntry {
  count: number
  windowStart: number
}

const store = new Map<string, RateLimitEntry>()

interface RateLimitOptions {
  /** Max requests allowed within the window */
  limit: number
  /** Window size in milliseconds */
  windowMs: number
}

interface RateLimitResult {
  success: boolean
  remaining: number
  resetAt: number
}

export function rateLimit(identifier: string, options: RateLimitOptions): RateLimitResult {
  const now = Date.now()
  const entry = store.get(identifier)

  if (!entry || now - entry.windowStart > options.windowMs) {
    // New window
    store.set(identifier, { count: 1, windowStart: now })
    return {
      success: true,
      remaining: options.limit - 1,
      resetAt: now + options.windowMs
    }
  }

  if (entry.count >= options.limit) {
    return {
      success: false,
      remaining: 0,
      resetAt: entry.windowStart + options.windowMs
    }
  }

  entry.count++
  return {
    success: true,
    remaining: options.limit - entry.count,
    resetAt: entry.windowStart + options.windowMs
  }
}

/** Extract IP from Next.js request headers */
export function getClientIp(request: Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  )
}
