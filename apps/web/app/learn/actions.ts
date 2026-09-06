'use server'

import { revalidatePath } from 'next/cache'
import { markLessonComplete } from '@/services/studentService'

export async function markCompleteAction(lessonId: string, subCourseId: string) {
  try {
    await markLessonComplete(lessonId)
    revalidatePath(`/learn/lesson/${lessonId}`)
    revalidatePath(`/learn/sub-course/${subCourseId}`)
    revalidatePath('/dashboard')
  } catch (e: any) {
    console.error(e)
  }
}
