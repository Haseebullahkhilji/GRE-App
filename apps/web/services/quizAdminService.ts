import { createClient } from '@/lib/supabase/server'

export async function getQuizzes() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('quizzes')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}

export async function createQuiz(title: string, description: string, passingScore: number) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('quizzes')
    .insert([{ title, description, passing_score: passingScore }])
    .select()
    .single()
    
  if (error) throw error
  return data
}

export async function getQuizWithQuestions(quizId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('quizzes')
    .select(`
      *,
      questions (
        *,
        question_options (*)
      )
    `)
    .eq('id', quizId)
    .single()

  if (error) throw error
  return data
}

export async function createQuestionWithOptions(
  quizId: string, 
  content: string, 
  explanation: string, 
  options: { content: string, is_correct: boolean }[]
) {
  const supabase = await createClient()
  
  // 1. Create the question
  const { data: question, error: qError } = await supabase
    .from('questions')
    .insert([{ 
      quiz_id: quizId, 
      content, 
      explanation,
      type: 'MULTIPLE_CHOICE',
      difficulty: 'MEDIUM',
      points: 1
    }])
    .select()
    .single()

  if (qError) throw qError

  // 2. Create the options
  const optionsToInsert = options.map(opt => ({
    question_id: question.id,
    content: opt.content,
    is_correct: opt.is_correct
  }))

  const { error: optError } = await supabase
    .from('question_options')
    .insert(optionsToInsert)

  if (optError) throw optError

  return question
}
