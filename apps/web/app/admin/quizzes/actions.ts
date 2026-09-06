'use server'

import { revalidatePath } from 'next/cache'
import { createQuiz, createQuestionWithOptions } from '@/services/quizAdminService'

export async function addQuizAction(formData: FormData) {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const passingScore = parseInt(formData.get('passingScore') as string || '0', 10)
  
  if (!title) return
  
  try {
    await createQuiz(title, description, passingScore)
    revalidatePath('/admin/quizzes')
  } catch (e: any) {
    console.error(e)
  }
}

export async function addQuestionAction(formData: FormData) {
  const quizId = formData.get('quizId') as string
  const content = formData.get('content') as string
  const explanation = formData.get('explanation') as string
  const opt1 = formData.get('opt1') as string
  const opt2 = formData.get('opt2') as string
  const opt3 = formData.get('opt3') as string
  const opt4 = formData.get('opt4') as string
  const correct = formData.get('correct') as string
  
  if (!content || !quizId) return
  
  const options = [
    { content: opt1, is_correct: correct === '1' },
    { content: opt2, is_correct: correct === '2' },
    { content: opt3, is_correct: correct === '3' },
    { content: opt4, is_correct: correct === '4' },
  ].filter(o => o.content) // filter out empty options

  try {
    await createQuestionWithOptions(quizId, content, explanation, options)
    revalidatePath(`/admin/quizzes/${quizId}`)
  } catch (e: any) {
    console.error(e)
  }
}
