import { createClient } from '@/lib/supabase/server'

export interface LearningRecommendation {
  lesson_id: string
  sub_course_id: string
  title: string
  topic: string
  reason: string
  estimated_minutes: number
  predicted_score_boost: string
}

const FALLBACK_RECOMMENDATION: LearningRecommendation = {
  lesson_id: '55555555-5555-5555-5555-555555555551',
  sub_course_id: '44444444-4444-4444-4444-444444444441',
  title: 'Introduction to Algebra & Linear Equations',
  topic: 'Quantitative Reasoning',
  reason: 'High-yield topic: Appears in ~25% of Section 1 Quant questions. Master this to unlock advanced quadratic strategies.',
  estimated_minutes: 18,
  predicted_score_boost: '+3 to 5 Quant points',
}

export async function getRecommendedNext(userId: string): Promise<LearningRecommendation> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('learning_recommendations')
      .select('*, lessons(id, title, sub_course_id, sub_courses(title))')
      .eq('user_id', userId)
      .eq('status', 'PENDING')
      .order('priority', { ascending: true })
      .limit(1)
      .maybeSingle()

    if (error || !data || !data.lessons) {
      return FALLBACK_RECOMMENDATION
    }

    return {
      lesson_id: data.lessons.id,
      sub_course_id: data.lessons.sub_course_id,
      title: data.lessons.title,
      topic: data.lessons.sub_courses?.title || 'Quantitative Reasoning',
      reason: data.reason,
      estimated_minutes: 15,
      predicted_score_boost: '+3 Quant points',
    }
  } catch {
    return FALLBACK_RECOMMENDATION
  }
}
