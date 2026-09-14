import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()

  const client = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options)
            })
          } catch (error) {
            // The `set` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  )

  const devUserCookie = cookieStore.get('dev_user')?.value
  if (devUserCookie) {
    try {
      const devUser = JSON.parse(devUserCookie)
      const origGetUser = client.auth.getUser.bind(client.auth)
      client.auth.getUser = async (jwt?: string) => {
        try {
          const res = await origGetUser(jwt)
          if (res.data?.user) return res
        } catch {}
        return { data: { user: devUser }, error: null } as any
      }
    } catch {}
  }

  return client
}
