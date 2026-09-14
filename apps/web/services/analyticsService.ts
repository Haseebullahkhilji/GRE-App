import { createClient } from '@/lib/supabase/server'

export async function getAdminStats() {
  const supabase = await createClient()

  // Total Students (profiles with role STUDENT)
  // Since user_roles maps user_id to role_id, we just count user_roles where role is STUDENT.
  // We can just count total profiles for simplicity in this mock, or query user_roles.
  const { count: studentsCount } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true })

  // Total Revenue (sum of paid orders)
  const { data: orders } = await supabase
    .from('orders')
    .select('total')
    .eq('status', 'PAID')
    
  const totalRevenue = orders?.reduce((sum, order) => sum + Number(order.total), 0) || 0

  // Total Quizzes Attempted
  const { count: quizzesCount } = await supabase
    .from('quiz_attempts')
    .select('*', { count: 'exact', head: true })

  return {
    students: studentsCount || 0,
    revenue: totalRevenue,
    quizAttempts: quizzesCount || 0
  }
}

export async function getStudentCourseProgress(userId: string, courseId: string) {
  try {
    const supabase = await createClient()

    // 1. Get total lessons in this course
    // We need to join sub_courses -> lessons
    const { data: subCourses, error: scError } = await supabase
      .from('sub_courses')
      .select('id, lessons(id)')
      .eq('course_id', courseId)
      .eq('is_published', true)

    if (scError) return 0

    let totalLessons = 0
    const lessonIds: string[] = []

    subCourses?.forEach((sc: any) => {
      sc.lessons?.forEach((l: any) => {
        totalLessons++
        lessonIds.push(l.id)
      })
    })

    if (totalLessons === 0) return 0 // Prevent division by zero

    // 2. Count how many of these lessons the user has completed
    const { count: completedCount, error: progError } = await supabase
      .from('lesson_progress')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('is_completed', true)
      .in('lesson_id', lessonIds)

    if (progError) return 0

    // Calculate percentage
    return Math.round(((completedCount || 0) / totalLessons) * 100)
  } catch {
    return 0
  }
}
