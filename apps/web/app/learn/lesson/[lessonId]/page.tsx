import { getLessonDetails, getLessonProgress } from '@/services/studentService'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import { markCompleteAction } from '../../actions'

import { SecureVideoPlayer } from '@/components/SecureVideoPlayer'

export default async function LessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params
  const [lesson, progress] = await Promise.all([
    getLessonDetails(lessonId),
    getLessonProgress(lessonId)
  ])

  if (!lesson) {
    return <div>Lesson not found</div>
  }

  const isCompleted = progress?.is_completed || false

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <header className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
        <div className="flex items-center gap-4">
          <Link href={`/learn/sub-course/${lesson.sub_course_id}`} className="text-sm font-medium text-slate-400 hover:text-white flex items-center gap-2">
            <ArrowLeft size={16} /> Back
          </Link>
          <h1 className="text-xl font-bold">{lesson.title}</h1>
        </div>
        <div className="flex items-center gap-4">
          {isCompleted && (
            <span className="text-green-500 flex items-center gap-2 font-medium">
              <CheckCircle size={18} /> Completed
            </span>
          )}
        </div>
      </header>

      <main className="flex-1 flex flex-col max-w-6xl mx-auto w-full p-4 md:p-8">
        
        <div className="mb-8">
          <SecureVideoPlayer videoId={lesson.video_id} />
        </div>

        <div className="flex flex-col md:flex-row gap-8 justify-between">
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl font-bold">{lesson.title}</h2>
            <p className="text-slate-400 text-lg">{lesson.description}</p>
          </div>
          <div className="w-full md:w-64 shrink-0">
            {!isCompleted ? (
              <form action={async () => {
                'use server'
                await markCompleteAction(lesson.id, lesson.sub_course_id)
              }}>
                <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                  Mark as Complete
                </Button>
              </form>
            ) : (
              <Button size="lg" variant="outline" className="w-full border-green-500 text-green-500 hover:bg-green-500/10" disabled>
                <CheckCircle className="mr-2" /> Completed
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
