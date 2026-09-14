import { getLessonDetails, getLessonProgress } from '@/services/studentService'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, CheckCircle2, Play, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react'
import { markCompleteAction } from '../../actions'
import { SecureVideoPlayer } from '@/components/SecureVideoPlayer'

export default async function LessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params
  const [lesson, progress] = await Promise.all([
    getLessonDetails(lessonId),
    getLessonProgress(lessonId),
  ])

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#0F172A] text-white flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <h2 className="text-xl font-bold">Lesson Not Found</h2>
          <Link href="/dashboard">
            <Button size="sm" className="bg-blue-600 text-white text-xs">Return to Dashboard</Button>
          </Link>
        </div>
      </div>
    )
  }

  const isCompleted = progress?.is_completed || false

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Top Theater Header */}
      <header className="px-4 sm:px-6 py-3.5 border-b border-slate-800/80 bg-[#0F172A] flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <Link
            href={`/learn/sub-course/${lesson.sub_course_id}`}
            className="text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Sub-Course
          </Link>
          <span className="text-slate-700">|</span>
          <span className="text-xs font-medium text-slate-300 truncate max-w-xs sm:max-w-md">
            {lesson.title}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {isCompleted && (
            <span className="text-emerald-400 flex items-center gap-1.5 text-xs font-bold bg-emerald-950/80 border border-emerald-800/60 px-2.5 py-1 rounded-full">
              <CheckCircle2 size={13} /> Completed
            </span>
          )}
          <Link href="/learn/doubts">
            <Button size="sm" variant="outline" className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 text-xs rounded-[8px] h-8">
              <HelpCircle size={13} className="mr-1.5 text-sky-400" /> Ask Doubt
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Video Cinema Container */}
      <main className="flex-1 max-w-6xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="rounded-[20px] overflow-hidden bg-black border border-slate-800 shadow-2xl">
          <SecureVideoPlayer videoId={lesson.video_id} />
        </div>

        {/* Lesson Information & Completion Bar */}
        <div className="bg-[#0F172A] rounded-[20px] border border-slate-800/90 p-6 md:p-8 flex flex-col md:flex-row justify-between gap-6">
          <div className="space-y-3 flex-1">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="bg-blue-900/60 text-blue-300 border border-blue-700/50 px-2.5 py-0.5 rounded-full font-semibold">
                Core Lesson
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <ShieldCheck size={13} className="text-emerald-500" /> DRM Encrypted Stream
              </span>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              {lesson.title}
            </h1>

            {lesson.description && (
              <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                {lesson.description}
              </p>
            )}
          </div>

          <div className="w-full md:w-60 shrink-0 flex flex-col justify-center space-y-3">
            {!isCompleted ? (
              <form
                action={async () => {
                  'use server'
                  await markCompleteAction(lesson.id, lesson.sub_course_id)
                }}
              >
                <Button
                  size="lg"
                  className="w-full bg-[#2563EB] hover:bg-blue-600 text-white font-semibold text-xs rounded-[10px] h-11 shadow-md shadow-blue-900/30"
                >
                  <CheckCircle2 size={16} className="mr-2" /> Mark as Complete
                </Button>
              </form>
            ) : (
              <Button
                size="lg"
                variant="outline"
                className="w-full border-emerald-600/60 text-emerald-400 bg-emerald-950/20 text-xs font-semibold rounded-[10px] h-11"
                disabled
              >
                <CheckCircle2 size={16} className="mr-2" /> Completed
              </Button>
            )}

            <Link href="/learn/doubts" className="w-full">
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-xs text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-[8px]"
              >
                Need Help? Open Doubt Box &rarr;
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

