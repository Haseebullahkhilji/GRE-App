'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { submitQuizAttempt } from '@/services/quizStudentService'

export async function submitQuizAction(quizId: string, formData: FormData) {
  const answers: Record<string, string> = {}
  
  // Extract all entries that start with 'q_' mapping question ID to option ID
  for (const [key, value] of formData.entries()) {
    if (key.startsWith('q_')) {
      const questionId = key.replace('q_', '')
      answers[questionId] = value as string
    }
  }

  let attemptId = ''
  try {
    attemptId = await submitQuizAttempt(quizId, answers)
  } catch (e: any) {
    console.error(e)
    return
  }

  revalidatePath(`/learn/quiz/${quizId}`)
  redirect(`/learn/quiz/${quizId}/result?attemptId=${attemptId}`)
}
