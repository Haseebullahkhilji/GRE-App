import { createClient } from '@/lib/supabase/server'

export interface Badge {
  id: string
  code: string
  title: string
  description: string
  icon: string
  category: string
  points_required: number
  earned?: boolean
  awarded_at?: string
}

export interface UserStreak {
  current_streak: number
  longest_streak: number
  last_activity_date: string
}

export interface LeaderboardEntry {
  rank: number
  user_name: string
  score: number
  is_current_user?: boolean
}

const FALLBACK_BADGES: Badge[] = [
  {
    id: 'b-1',
    code: 'FIRST_STEP',
    title: 'First Step',
    description: 'Completed your first lesson on GRE Tutoring.',
    icon: 'play',
    category: 'COURSE',
    points_required: 50,
    earned: true,
    awarded_at: '2026-09-07T12:00:00Z',
  },
  {
    id: 'b-2',
    code: 'QUIZ_MASTER',
    title: 'Quiz Whiz',
    description: 'Scored 100% on a practice quiz.',
    icon: 'zap',
    category: 'QUIZ',
    points_required: 100,
    earned: true,
    awarded_at: '2026-09-07T14:30:00Z',
  },
  {
    id: 'b-3',
    code: 'STREAK_3',
    title: 'On Fire',
    description: 'Maintained a 3-day learning streak.',
    icon: 'flame',
    category: 'STREAK',
    points_required: 150,
    earned: false,
  },
  {
    id: 'b-4',
    code: 'QUANT_WARRIOR',
    title: 'Quant Warrior',
    description: 'Finished the Quantitative Reasoning module.',
    icon: 'calculator',
    category: 'COURSE',
    points_required: 300,
    earned: false,
  },
  {
    id: 'b-5',
    code: 'VOCAB_PRO',
    title: 'Vocab Prodigy',
    description: 'Mastered 100 high-frequency GRE words.',
    icon: 'book',
    category: 'SPECIAL',
    points_required: 250,
    earned: false,
  },
]

const FALLBACK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, user_name: 'Zainab Ahmed', score: 1450 },
  { rank: 2, user_name: 'Hamza Khan', score: 1280 },
  { rank: 3, user_name: 'Bilal Tariq', score: 1120 },
  { rank: 4, user_name: 'Demo Student (You)', score: 350, is_current_user: true },
  { rank: 5, user_name: 'Fatima Noor', score: 310 },
]

export async function getUserPoints(userId: string): Promise<number> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('points_ledger')
      .select('points')
      .eq('user_id', userId)

    if (error || !data || data.length === 0) return 350
    return data.reduce((sum, item) => sum + (item.points || 0), 0)
  } catch {
    return 350
  }
}

export async function getUserStreak(userId: string): Promise<UserStreak> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('streaks')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()

    if (error || !data) {
      return {
        current_streak: 2,
        longest_streak: 5,
        last_activity_date: new Date().toISOString().split('T')[0],
      }
    }
    return data
  } catch {
    return {
      current_streak: 2,
      longest_streak: 5,
      last_activity_date: new Date().toISOString().split('T')[0],
    }
  }
}

export async function getUserBadges(userId: string): Promise<Badge[]> {
  try {
    const supabase = await createClient()
    const { data: allBadges, error: bErr } = await supabase
      .from('badges')
      .select('*')

    if (bErr || !allBadges || allBadges.length === 0) {
      return FALLBACK_BADGES
    }

    const { data: userBadges } = await supabase
      .from('user_badges')
      .select('badge_id, awarded_at')
      .eq('user_id', userId)

    const earnedMap = new Map((userBadges || []).map(ub => [ub.badge_id, ub.awarded_at]))

    return allBadges.map(b => ({
      ...b,
      earned: earnedMap.has(b.id),
      awarded_at: earnedMap.get(b.id),
    }))
  } catch {
    return FALLBACK_BADGES
  }
}

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('leaderboard_entries')
      .select('rank, score, profiles(full_name)')
      .order('rank', { ascending: true })
      .limit(10)

    if (error || !data || data.length === 0) {
      return FALLBACK_LEADERBOARD
    }

    return data.map((d: any) => ({
      rank: d.rank,
      score: d.score,
      user_name: d.profiles?.full_name || 'Anonymous Learner',
    }))
  } catch {
    return FALLBACK_LEADERBOARD
  }
}

export async function awardPoints(
  userId: string,
  reason: string,
  points: number,
  referenceId?: string
) {
  try {
    const supabase = await createClient()
    await supabase.from('points_ledger').insert([
      {
        user_id: userId,
        reason,
        points,
        reference_id: referenceId,
      },
    ])
  } catch {}
}
