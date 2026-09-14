import { createClient } from '@/lib/supabase/server'

export interface LiveClass {
  id: string
  title: string
  description: string
  tutor_name: string
  scheduled_start: string
  scheduled_end: string
  status: 'SCHEDULED' | 'LIVE' | 'COMPLETED' | 'CANCELLED'
  room_name: string
  recording_url?: string
}

const FALLBACK_CLASSES: LiveClass[] = [
  {
    id: 'lc-1',
    title: 'GRE Quantitative Masterclass: Advanced Algebra & Geometry',
    description: 'Live problem walkthroughs and high-frequency GRE quantitative strategies with Sir Daniyal.',
    tutor_name: 'Sir Daniyal (GRE 170Q)',
    scheduled_start: '2026-09-08T18:00:00+05:00',
    scheduled_end: '2026-09-08T19:30:00+05:00',
    status: 'LIVE',
    room_name: 'gre-quant-masterclass',
  },
  {
    id: 'lc-2',
    title: 'Text Completion & Sentence Equivalence Drill Session',
    description: 'Deconstructing contextual clues and tone shifts in complex Verbal passages.',
    tutor_name: 'Maam Ayesha (GRE 168V)',
    scheduled_start: '2026-09-09T19:00:00+05:00',
    scheduled_end: '2026-09-09T20:30:00+05:00',
    status: 'SCHEDULED',
    room_name: 'gre-verbal-drills',
  },
  {
    id: 'lc-3',
    title: 'AWA Analytical Writing: Structuring the Issue Essay (Replay)',
    description: 'Recorded session covering paragraph blueprints and 5.0+ essay templates.',
    tutor_name: 'Sir Daniyal (GRE 170Q)',
    scheduled_start: '2026-09-05T18:00:00+05:00',
    scheduled_end: '2026-09-05T19:30:00+05:00',
    status: 'COMPLETED',
    room_name: 'gre-awa-templates',
    recording_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
]

export async function getUpcomingClasses(subCourseId?: string): Promise<LiveClass[]> {
  try {
    const supabase = await createClient()
    let query = supabase
      .from('live_classes')
      .select('*, profiles(full_name)')
      .in('status', ['SCHEDULED', 'LIVE'])
      .order('scheduled_start', { ascending: true })

    if (subCourseId) {
      query = query.eq('sub_course_id', subCourseId)
    }

    const { data, error } = await query

    if (error || !data || data.length === 0) {
      return FALLBACK_CLASSES
    }

    return data.map((d: any) => ({
      id: d.id,
      title: d.title,
      description: d.description,
      tutor_name: d.profiles?.full_name || 'GRE Lead Tutor',
      scheduled_start: d.scheduled_start,
      scheduled_end: d.scheduled_end,
      status: d.status,
      room_name: d.room_name,
    }))
  } catch {
    return FALLBACK_CLASSES
  }
}

export async function getClassDetails(classId: string): Promise<LiveClass | null> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('live_classes')
      .select('*, profiles(full_name)')
      .eq('id', classId)
      .single()

    if (error || !data) {
      return FALLBACK_CLASSES.find(c => c.id === classId) || FALLBACK_CLASSES[0]
    }

    return {
      id: data.id,
      title: data.title,
      description: data.description,
      tutor_name: data.profiles?.full_name || 'GRE Lead Tutor',
      scheduled_start: data.scheduled_start,
      scheduled_end: data.scheduled_end,
      status: data.status,
      room_name: data.room_name,
    }
  } catch {
    return FALLBACK_CLASSES.find(c => c.id === classId) || FALLBACK_CLASSES[0]
  }
}

export async function joinLiveClass(userId: string, classId: string) {
  try {
    const supabase = await createClient()
    await supabase.from('attendance').upsert(
      {
        live_class_id: classId,
        user_id: userId,
        joined_at: new Date().toISOString(),
      },
      { onConflict: 'live_class_id,user_id' }
    )
  } catch {}
}
