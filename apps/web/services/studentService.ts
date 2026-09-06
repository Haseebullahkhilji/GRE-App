import { createClient } from '@/lib/supabase/server'

export async function getPublishedCourses() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}

export async function getCourseWithSubCourses(courseId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  // Enforce entitlement
  const { data: entitlement } = await supabase
    .from('entitlements')
    .select('id')
    .eq('user_id', user.id)
    .eq('course_id', courseId)
    .eq('status', 'ACTIVE')
    .maybeSingle()

  if (!entitlement) {
    throw new Error("No entitlement for this course")
  }

  const { data, error } = await supabase
    .from('courses')
    .select(`
      *,
      sub_courses (
        *
      )
    `)
    .eq('id', courseId)
    .eq('is_published', true)
    .single()

  if (error) throw error
  return data
}

export async function getSubCourseWithLessons(subCourseId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  const { data: scData } = await supabase.from('sub_courses').select('course_id').eq('id', subCourseId).single()
  
  if (scData) {
    const { data: entitlement } = await supabase
      .from('entitlements')
      .select('id')
      .eq('user_id', user.id)
      .eq('status', 'ACTIVE')
      .or(`course_id.eq.${scData.course_id},sub_course_id.eq.${subCourseId}`)
      .maybeSingle()
      
    if (!entitlement) throw new Error("No entitlement for this sub-course")
  }

  const { data, error } = await supabase
    .from('sub_courses')
    .select(`
      *,
      courses (title),
      lessons (
        *
      )
    `)
    .eq('id', subCourseId)
    .eq('is_published', true)
    .single()

  if (error) throw error
  return data
}

export async function getLessonDetails(lessonId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('lessons')
    .select(`
      *,
      sub_courses (
        id, title, course_id
      )
    `)
    .eq('id', lessonId)
    .eq('is_published', true)
    .single()

  if (error) throw error
  return data
}

export async function getLessonProgress(lessonId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('lesson_progress')
    .select('*')
    .eq('lesson_id', lessonId)
    .eq('user_id', user.id)
    .maybeSingle()

  if (error) throw error
  return data
}

export async function markLessonComplete(lessonId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  const { error } = await supabase
    .from('lesson_progress')
    .upsert({ 
      lesson_id: lessonId, 
      user_id: user.id, 
      is_completed: true 
    }, { onConflict: 'user_id, lesson_id' })

  if (error) throw error
}
