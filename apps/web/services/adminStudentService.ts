import { createClient } from '@/lib/supabase/server'

export async function getAllStudents(search?: string) {
  const supabase = await createClient()

  let query = supabase
    .from('profiles')
    .select('id, full_name, created_at, email:id')
    .order('created_at', { ascending: false })

  if (search) {
    query = query.ilike('full_name', `%${search}%`)
  }

  const { data, error } = await query
  if (error) throw error
  return data
}

export async function getStudentProfile(userId: string) {
  const supabase = await createClient()

  const [profileRes, ordersRes, entitlementsRes, attemptsRes, devicesRes] = await Promise.all([
    supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single(),

    supabase
      .from('orders')
      .select('*, order_items(quantity, products(title))')
      .eq('user_id', userId)
      .order('created_at', { ascending: false }),

    supabase
      .from('entitlements')
      .select('*, courses(title), sub_courses(title)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false }),

    supabase
      .from('quiz_attempts')
      .select('*, quizzes(title)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(10),

    supabase
      .from('devices')
      .select('*')
      .eq('user_id', userId)
      .order('last_seen_at', { ascending: false })
  ])

  return {
    profile: profileRes.data,
    orders: ordersRes.data || [],
    entitlements: entitlementsRes.data || [],
    quizAttempts: attemptsRes.data || [],
    devices: devicesRes.data || []
  }
}

export async function getAvailableCoursesForGrant() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('courses')
    .select('id, title')
    .eq('is_published', true)
    .order('title')
  if (error) throw error
  return data
}
