-- =============================================================
-- Migration: 20260908000001_live_classes_and_doubts.sql
-- Description: Live Classes & Doubt Resolution (Phase 13)
-- Tables: live_classes, live_class_sessions, attendance, class_recordings,
--         doubt_threads, doubt_messages, doubt_attachments
-- =============================================================

-- 1. Live Classes Table
CREATE TABLE IF NOT EXISTS public.live_classes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    sub_course_id UUID REFERENCES public.sub_courses(id) ON DELETE SET NULL,
    tutor_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    scheduled_start TIMESTAMPTZ NOT NULL,
    scheduled_end TIMESTAMPTZ NOT NULL,
    status TEXT NOT NULL DEFAULT 'SCHEDULED', -- 'SCHEDULED', 'LIVE', 'COMPLETED', 'CANCELLED'
    room_name TEXT NOT NULL UNIQUE,          -- LiveKit / 100ms room identifier
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Live Class Sessions & Attendance
CREATE TABLE IF NOT EXISTS public.live_class_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    live_class_id UUID NOT NULL REFERENCES public.live_classes(id) ON DELETE CASCADE,
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ended_at TIMESTAMPTZ,
    participant_count INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.attendance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    live_class_id UUID NOT NULL REFERENCES public.live_classes(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    left_at TIMESTAMPTZ,
    duration_minutes INT NOT NULL DEFAULT 0,
    UNIQUE(live_class_id, user_id)
);

-- 3. Class Recordings (Archived back through the DRM pipeline)
CREATE TABLE IF NOT EXISTS public.class_recordings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    live_class_id UUID NOT NULL REFERENCES public.live_classes(id) ON DELETE CASCADE,
    video_id TEXT NOT NULL, -- Asset ID in DRM provider
    duration_seconds INT NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'PROCESSING', -- 'PROCESSING', 'READY', 'FAILED'
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Doubt Threads (Tied to a lesson or sub-course)
CREATE TABLE IF NOT EXISTS public.doubt_threads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE SET NULL,
    sub_course_id UUID REFERENCES public.sub_courses(id) ON DELETE SET NULL,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    question TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'OPEN', -- 'OPEN', 'AI_ANSWERED', 'RESOLVED', 'CLOSED'
    resolved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Doubt Messages (Conversation messages, supporting AI & tutor replies)
CREATE TABLE IF NOT EXISTS public.doubt_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    thread_id UUID NOT NULL REFERENCES public.doubt_threads(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    message TEXT NOT NULL,
    is_ai_response BOOLEAN NOT NULL DEFAULT false,
    confidence_score NUMERIC(3, 2), -- Optional AI confidence rating
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Doubt Attachments
CREATE TABLE IF NOT EXISTS public.doubt_attachments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    message_id UUID NOT NULL REFERENCES public.doubt_messages(id) ON DELETE CASCADE,
    file_url TEXT NOT NULL,
    file_type TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Indexes
CREATE INDEX IF NOT EXISTS idx_live_classes_schedule ON public.live_classes(scheduled_start);
CREATE INDEX IF NOT EXISTS idx_attendance_user ON public.attendance(user_id);
CREATE INDEX IF NOT EXISTS idx_doubt_threads_lesson ON public.doubt_threads(lesson_id);
CREATE INDEX IF NOT EXISTS idx_doubt_messages_thread ON public.doubt_messages(thread_id);

-- 8. Row Level Security
ALTER TABLE public.live_classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_class_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_recordings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.doubt_threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.doubt_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.doubt_attachments ENABLE ROW LEVEL SECURITY;

-- Read policies:
CREATE POLICY "Authenticated users can view scheduled live classes"
    ON public.live_classes FOR SELECT TO authenticated USING (true);

CREATE POLICY "Students can view own attendance"
    ON public.attendance FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can read doubt threads"
    ON public.doubt_threads FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can read doubt messages"
    ON public.doubt_messages FOR SELECT TO authenticated USING (true);

-- Insert policies:
CREATE POLICY "Students can create doubt threads"
    ON public.doubt_threads FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Students can post messages to doubt threads"
    ON public.doubt_messages FOR INSERT TO authenticated WITH CHECK (auth.uid() = sender_id OR is_ai_response = true);

-- Admin policies
CREATE POLICY "Admins have full access to live classes"
    ON public.live_classes FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Admins have full access to doubt threads"
    ON public.doubt_threads FOR ALL TO authenticated USING (public.is_admin());
