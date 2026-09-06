'use server'

import { revalidatePath } from 'next/cache'
import { createCourse, createSubCourse, toggleCoursePublish, toggleSubCoursePublish } from '@/services/adminService'

export async function addCourseAction(formData: FormData) {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  
  if (!title) return
  
  try {
    await createCourse(title, description)
    revalidatePath('/admin/courses')
  } catch (e: any) {
    console.error(e)
  }
}

export async function addSubCourseAction(formData: FormData) {
  const courseId = formData.get('courseId') as string
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const position = parseInt(formData.get('position') as string || '0', 10)
  
  if (!title || !courseId) return
  
  try {
    await createSubCourse(courseId, title, description, position)
    revalidatePath('/admin/sub-courses')
  } catch (e: any) {
    console.error(e)
  }
}

export async function toggleCourseAction(id: string, isPublished: boolean) {
  try {
    await toggleCoursePublish(id, isPublished)
    revalidatePath('/admin/courses')
  } catch (e: any) {
    console.error(e)
  }
}

export async function toggleSubCourseAction(id: string, isPublished: boolean) {
  try {
    await toggleSubCoursePublish(id, isPublished)
    revalidatePath('/admin/sub-courses')
  } catch (e: any) {
    console.error(e)
  }
}

import { createLesson, toggleLessonPublish } from '@/services/adminService'

export async function addLessonAction(formData: FormData) {
  const subCourseId = formData.get('subCourseId') as string
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const position = parseInt(formData.get('position') as string || '0', 10)
  
  if (!title || !subCourseId) return
  
  try {
    await createLesson(subCourseId, title, description, position)
    revalidatePath('/admin/lessons')
  } catch (e: any) {
    console.error(e)
  }
}

export async function toggleLessonAction(id: string, isPublished: boolean) {
  try {
    await toggleLessonPublish(id, isPublished)
    revalidatePath('/admin/lessons')
  } catch (e: any) {
    console.error(e)
  }
}
