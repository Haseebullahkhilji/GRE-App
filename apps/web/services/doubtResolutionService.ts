import { createClient } from '@/lib/supabase/server'

export interface DoubtMessage {
  id: string
  sender_name: string
  message: string
  is_ai_response: boolean
  created_at: string
}

export interface DoubtThread {
  id: string
  title: string
  question: string
  status: 'OPEN' | 'AI_ANSWERED' | 'RESOLVED' | 'CLOSED'
  author_name: string
  created_at: string
  messages: DoubtMessage[]
}

const FALLBACK_THREADS: DoubtThread[] = [
  {
    id: 'dt-1',
    title: 'Why is option B incorrect in Algebra Quiz Q1?',
    question: 'When solving 3x + 5 = 20, if we divide both sides by 3 before subtracting 5, why do we get a different result?',
    status: 'AI_ANSWERED',
    author_name: 'Demo Student',
    created_at: '2026-09-07T16:20:00Z',
    messages: [
      {
        id: 'dm-1',
        sender_name: 'Demo Student',
        message: 'When solving 3x + 5 = 20, if we divide both sides by 3 before subtracting 5, why do we get a different result?',
        is_ai_response: false,
        created_at: '2026-09-07T16:20:00Z',
      },
      {
        id: 'dm-2',
        sender_name: 'AI Tutor Assistant',
        message: 'Great question! Remember the order of operations in reverse when isolating variables. If you divide the entire equation by 3 first, you must divide EVERY term: (3x + 5)/3 = 20/3, which gives x + 5/3 = 20/3. Subtracting 5/3 gives x = 15/3 = 5. You get the same answer, but it introduces fractions. Subtracting 5 first is cleaner: 3x = 15 => x = 5.',
        is_ai_response: true,
        created_at: '2026-09-07T16:20:05Z',
      },
      {
        id: 'dm-3',
        sender_name: 'Sir Daniyal (Lead Tutor)',
        message: 'Spot on explanation by AI Assistant! Always look for the path of least algebraic friction on the GRE to save 30 seconds per question.',
        is_ai_response: false,
        created_at: '2026-09-07T18:00:00Z',
      },
    ],
  },
  {
    id: 'dt-2',
    title: 'How to distinguish between "equivocal" and "ambiguous"?',
    question: 'Both mean unclear in dictionary definitions, but in Text Completion questions ETS treats them with different connotations.',
    status: 'RESOLVED',
    author_name: 'Hamza Khan',
    created_at: '2026-09-06T11:15:00Z',
    messages: [
      {
        id: 'dm-4',
        sender_name: 'Hamza Khan',
        message: 'Both mean unclear in dictionary definitions, but in Text Completion questions ETS treats them with different connotations.',
        is_ai_response: false,
        created_at: '2026-09-06T11:15:00Z',
      },
      {
        id: 'dm-5',
        sender_name: 'AI Tutor Assistant',
        message: '"Equivocal" often carries the connotation of intentional deception or misleading speech (using language to conceal the truth), whereas "ambiguous" simply means capable of being understood in more than one way without necessarily implying intent to deceive.',
        is_ai_response: true,
        created_at: '2026-09-06T11:15:08Z',
      },
    ],
  },
]

export async function getDoubtThreads(lessonId?: string): Promise<DoubtThread[]> {
  try {
    const supabase = await createClient()
    let query = supabase
      .from('doubt_threads')
      .select('*, profiles(full_name), doubt_messages(*, profiles(full_name))')
      .order('created_at', { ascending: false })

    if (lessonId) {
      query = query.eq('lesson_id', lessonId)
    }

    const { data, error } = await query
    if (error || !data || data.length === 0) {
      return FALLBACK_THREADS
    }

    return data.map((d: any) => ({
      id: d.id,
      title: d.title,
      question: d.question,
      status: d.status,
      author_name: d.profiles?.full_name || 'Anonymous Student',
      created_at: d.created_at,
      messages: (d.doubt_messages || []).map((m: any) => ({
        id: m.id,
        sender_name: m.is_ai_response ? 'AI Tutor Assistant' : (m.profiles?.full_name || 'Tutor'),
        message: m.message,
        is_ai_response: m.is_ai_response,
        created_at: m.created_at,
      })),
    }))
  } catch {
    return FALLBACK_THREADS
  }
}

export async function createDoubtThread(
  userId: string,
  title: string,
  question: string,
  lessonId?: string
): Promise<DoubtThread> {
  const newThread: DoubtThread = {
    id: 'dt-' + Date.now(),
    title,
    question,
    status: 'AI_ANSWERED',
    author_name: 'Demo Student',
    created_at: new Date().toISOString(),
    messages: [
      {
        id: 'dm-' + Date.now(),
        sender_name: 'Demo Student',
        message: question,
        is_ai_response: false,
        created_at: new Date().toISOString(),
      },
      {
        id: 'dm-ai-' + Date.now(),
        sender_name: 'AI Tutor Assistant',
        message: `Thank you for asking! For "${title}": In GRE preparation, break this problem down into knowns and unknowns. If this involves Quantitative comparison or Verbal nuance, eliminate answer choices that are mathematically inconsistent or semantically extreme. A human tutor has also been notified to review this thread.`,
        is_ai_response: true,
        created_at: new Date().toISOString(),
      },
    ],
  }

  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('doubt_threads')
      .insert([{ user_id: userId, title, question, lesson_id: lessonId }])
      .select()
      .single()

    if (data) {
      // Also record initial message
      await supabase.from('doubt_messages').insert([
        { thread_id: data.id, sender_id: userId, message: question, is_ai_response: false },
        {
          thread_id: data.id,
          message: newThread.messages[1].message,
          is_ai_response: true,
          confidence_score: 0.95,
        },
      ])
    }
  } catch {}

  return newThread
}
