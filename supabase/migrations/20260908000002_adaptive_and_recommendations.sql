-- =============================================================
-- Migration: 20260908000002_adaptive_and_recommendations.sql
-- Description: Adaptive Assessment & Personalization (Phases 8/17)
-- Tables: adaptive_sessions, adaptive_session_events,
--         learning_recommendations, ai_doubt_responses
-- =============================================================

-- 1. Adaptive Assessment Sessions
CREATE TABLE IF NOT EXISTS public.adaptive_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
    current_difficulty question_difficulty NOT NULL DEFAULT 'MEDIUM',
    initial_difficulty question_difficulty NOT NULL DEFAULT 'MEDIUM',
    consecutive_correct INT NOT NULL DEFAULT 0,
    consecutive_incorrect INT NOT NULL DEFAULT 0,
    total_questions_answered INT NOT NULL DEFAULT 0,
    score INT NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'IN_PROGRESS', -- 'IN_PROGRESS', 'COMPLETED', 'ABANDONED'
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Adaptive Session Events (Audit trail of every question served & answer)
CREATE TABLE IF NOT EXISTS public.adaptive_session_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID NOT NULL REFERENCES public.adaptive_sessions(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    was_correct BOOLEAN NOT NULL,
    response_time_seconds INT,
    difficulty_at_time question_difficulty NOT NULL,
    next_difficulty question_difficulty NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Personalization: Learning Recommendations
CREATE TABLE IF NOT EXISTS public.learning_recommendations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    sub_course_id UUID REFERENCES public.sub_courses(id) ON DELETE CASCADE,
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    reason TEXT NOT NULL, -- e.g. 'WEAK_IN_ALGEBRA', 'CONTINUE_STREAK', 'POPULAR_NEXT'
    priority INT NOT NULL DEFAULT 1,
    status TEXT NOT NULL DEFAULT 'PENDING', -- 'PENDING', 'ACCEPTED', 'DISMISSED'
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. AI Doubt Responses (Telemetry for Claude API doubt interactions)
CREATE TABLE IF NOT EXISTS public.ai_doubt_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    thread_id UUID NOT NULL REFERENCES public.doubt_threads(id) ON DELETE CASCADE,
    prompt TEXT NOT NULL,
    response TEXT NOT NULL,
    model TEXT NOT NULL DEFAULT 'claude-3-5-sonnet',
    latency_ms INT,
    was_helpful BOOLEAN,
    was_escalated_to_tutor BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Indexes
CREATE INDEX IF NOT EXISTS idx_adaptive_sessions_user ON public.adaptive_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_recommendations_user ON public.learning_recommendations(user_id, status);

-- 6. Row Level Security
ALTER TABLE public.adaptive_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.adaptive_session_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_doubt_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can access own adaptive sessions"
    ON public.adaptive_sessions FOR ALL TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Students can access own recommendations"
    ON public.learning_recommendations FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Admins have full access to adaptive and AI responses"
    ON public.ai_doubt_responses FOR ALL TO authenticated USING (public.is_admin());
