-- =============================================================
-- Migration: 20260908000000_gamification.sql
-- Description: Gamification & Engagement (Phase 14)
-- Tables: badges, user_badges, points_ledger, streaks, leaderboards, leaderboard_entries
-- =============================================================

-- 1. Badges Definition Table
CREATE TABLE IF NOT EXISTS public.badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT,
    icon TEXT NOT NULL DEFAULT 'award',
    category TEXT NOT NULL DEFAULT 'ACHIEVEMENT', -- e.g. STREAK, QUIZ, COURSE, SPECIAL
    points_required INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. User Badges (Earned Badges)
CREATE TABLE IF NOT EXISTS public.user_badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    badge_id UUID NOT NULL REFERENCES public.badges(id) ON DELETE CASCADE,
    awarded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, badge_id)
);

-- 3. Points Ledger (Server-side audited point awards)
CREATE TABLE IF NOT EXISTS public.points_ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    points INT NOT NULL,
    reason TEXT NOT NULL, -- e.g. 'LESSON_COMPLETE', 'QUIZ_PERFECT', 'DAILY_STREAK'
    reference_id UUID,    -- lesson_id, quiz_attempt_id, etc.
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. User Streaks
CREATE TABLE IF NOT EXISTS public.streaks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
    current_streak INT NOT NULL DEFAULT 0,
    longest_streak INT NOT NULL DEFAULT 0,
    last_activity_date DATE NOT NULL DEFAULT CURRENT_DATE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Leaderboards & Entries
CREATE TABLE IF NOT EXISTS public.leaderboards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    period TEXT NOT NULL DEFAULT 'WEEKLY', -- 'WEEKLY', 'MONTHLY', 'ALL_TIME'
    active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.leaderboard_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    leaderboard_id UUID NOT NULL REFERENCES public.leaderboards(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    score INT NOT NULL DEFAULT 0,
    rank INT NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(leaderboard_id, user_id)
);

-- 6. Indexes for Performance
CREATE INDEX IF NOT EXISTS idx_points_ledger_user ON public.points_ledger(user_id);
CREATE INDEX IF NOT EXISTS idx_user_badges_user ON public.user_badges(user_id);
CREATE INDEX IF NOT EXISTS idx_leaderboard_entries_rank ON public.leaderboard_entries(leaderboard_id, rank);

-- 7. Row Level Security (RLS)
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.points_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.streaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leaderboards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leaderboard_entries ENABLE ROW LEVEL SECURITY;

-- Read policies
CREATE POLICY "Public read for badges" ON public.badges FOR SELECT TO authenticated, anon USING (true);
CREATE POLICY "Public read for active leaderboards" ON public.leaderboards FOR SELECT TO authenticated, anon USING (active = true);
CREATE POLICY "Public read for leaderboard entries" ON public.leaderboard_entries FOR SELECT TO authenticated, anon USING (true);
CREATE POLICY "Students can read own badges" ON public.user_badges FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Students can read own points ledger" ON public.points_ledger FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Students can read own streak" ON public.streaks FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- Server / Admin modification policies
CREATE POLICY "Admins full access to badges" ON public.badges FOR ALL TO authenticated USING (public.is_admin());
CREATE POLICY "Admins full access to leaderboards" ON public.leaderboards FOR ALL TO authenticated USING (public.is_admin());
CREATE POLICY "Admins full access to points_ledger" ON public.points_ledger FOR ALL TO authenticated USING (public.is_admin());

-- 8. Seed Initial Badges
INSERT INTO public.badges (code, title, description, icon, category, points_required)
VALUES
    ('FIRST_STEP', 'First Step', 'Completed your first lesson on GRE Tutoring.', 'play', 'COURSE', 50),
    ('QUIZ_MASTER', 'Quiz Whiz', 'Scored 100% on a practice quiz.', 'zap', 'QUIZ', 100),
    ('STREAK_3', 'On Fire', 'Maintained a 3-day learning streak.', 'flame', 'STREAK', 150),
    ('QUANT_WARRIOR', 'Quant Warrior', 'Finished the Quantitative Reasoning module.', 'calculator', 'COURSE', 300),
    ('VOCAB_PRO', 'Vocab Prodigy', 'Mastered 100 high-frequency GRE words.', 'book', 'SPECIAL', 250)
ON CONFLICT (code) DO NOTHING;
