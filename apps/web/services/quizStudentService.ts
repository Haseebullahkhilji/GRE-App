import { createClient } from '@/lib/supabase/server'

export async function getQuizForStudent(quizId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('quizzes')
    .select(`
      *,
      questions (
        id, content, type, points,
        question_options (id, content)
      )
    `)
    .eq('id', quizId)
    .single()

  // Notice we purposely omit `is_correct` and `explanation` from the options query
  // to prevent students from cheating by inspecting the network payload.
  if (error) throw error
  return data
}

export async function submitQuizAttempt(quizId: string, answers: Record<string, string>) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  // Fetch the real answers securely on the server
  const { data: questions, error } = await supabase
    .from('questions')
    .select(`
      id, points, explanation,
      question_options (id, is_correct)
    `)
    .eq('quiz_id', quizId)

  if (error) throw error

  let score = 0
  const totalPoints = questions.reduce((sum, q) => sum + (q.points || 1), 0)

  // Calculate score
  questions.forEach(q => {
    const selectedOptionId = answers[q.id]
    const correctOption = q.question_options.find(opt => opt.is_correct)
    
    if (correctOption && selectedOptionId === correctOption.id) {
      score += (q.points || 1)
    }
  })

  // Save attempt
  const { data: attempt, error: attemptError } = await supabase
    .from('quiz_attempts')
    .insert([{
      quiz_id: quizId,
      user_id: user.id,
      score,
      total_score: totalPoints,
      answers
    }])
    .select()
    .single()

  if (attemptError) throw attemptError
  return attempt.id
}

export async function getQuizResult(attemptId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  // Ensure user can only see their own attempt
  const { data: attempt, error } = await supabase
    .from('quiz_attempts')
    .select(`
      *,
      quizzes (
        title,
        questions (
          id, content, explanation,
          question_options (id, content, is_correct)
        )
      )
    `)
    .eq('id', attemptId)
    .eq('user_id', user.id)
    .single()

  if (error) throw error
  return attempt
}
