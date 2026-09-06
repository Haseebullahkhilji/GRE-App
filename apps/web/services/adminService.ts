import { createClient } from '@/lib/supabase/server'

export async function getCourses() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}

export async function createCourse(title: string, description: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('courses')
    .insert([{ title, description }])
    .select()
    .single()
    
  if (error) throw error
  return data
}

export async function getSubCourses(courseId?: string) {
  const supabase = await createClient()
  let query = supabase.from('sub_courses').select('*, courses(title)').order('position')
  
  if (courseId) {
    query = query.eq('course_id', courseId)
  }
  
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function createSubCourse(courseId: string, title: string, description: string, position: number) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('sub_courses')
    .insert([{ course_id: courseId, title, description, position }])
    .select()
    .single()
    
  if (error) throw error
  return data
}

export async function toggleCoursePublish(id: string, isPublished: boolean) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('courses')
    .update({ is_published: isPublished })
    .eq('id', id)
    
  if (error) throw error
}

export async function toggleSubCoursePublish(id: string, isPublished: boolean) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('sub_courses')
    .update({ is_published: isPublished })
    .eq('id', id)
    
  if (error) throw error
}

export async function getLessons(subCourseId?: string) {
  const supabase = await createClient()
  let query = supabase.from('lessons').select('*, sub_courses(title)').order('position')
  
  if (subCourseId) {
    query = query.eq('sub_course_id', subCourseId)
  }
  
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function createLesson(subCourseId: string, title: string, description: string, position: number) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('lessons')
    .insert([{ sub_course_id: subCourseId, title, description, position }])
    .select()
    .single()
    
  if (error) throw error
  return data
}

export async function toggleLessonPublish(id: string, isPublished: boolean) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('lessons')
    .update({ is_published: isPublished })
    .eq('id', id)
    
  if (error) throw error
}
