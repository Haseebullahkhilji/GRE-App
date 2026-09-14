import { getSubCourseWithLessons } from '@/services/studentService'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, PlayCircle, Layers, CheckCircle2, ChevronRight, Video, FileText } from 'lucide-react'
import { StudentNav } from '@/components/StudentNav'

export default async function SubCoursePage({ params }: { params: Promise<{ subCourseId: string }> }) {
  const { subCourseId } = await params
  const subCourse = await getSubCourseWithLessons(subCourseId)

  if (!subCourse) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-[14px] border border-slate-200 text-center max-w-md space-y-3">
          <h2 className="font-heading text-lg font-bold text-slate-900">Sub-Course Not Found</h2>
          <p className="text-xs text-slate-500">This module is unavailable or you may not be enrolled.</p>
          <Link href="/dashboard">
            <Button size="sm" className="bg-[#2563EB] text-white text-xs font-semibold rounded-[8px]">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const lessons = (subCourse.lessons || []).sort((a: any, b: any) => a.position - b.position)

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <StudentNav currentTab="dashboard" />

      <main className="flex-1 max-w-5xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-2">
          <Link
            href={`/learn/course/${subCourse.course_id}`}
            className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
          >
            <ArrowLeft size={13} /> Back to {subCourse.courses?.title || 'Course'}
          </Link>
        </div>

        {/* Sub-Course Header */}
        <div className="bg-white rounded-[20px] border border-slate-200 p-6 md:p-8 shadow-xs space-y-3">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
            <Layers size={12} /> Modular Sub-Course
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            {subCourse.title}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            {subCourse.description}
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500 pt-2 border-t border-slate-100 font-medium">
            <span>{lessons.length} Core Lessons</span>
            <span>•</span>
            <span>DRM Encrypted Streaming</span>
          </div>
        </div>

        {/* Lessons List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1">
            <h2 className="font-heading text-lg font-bold text-slate-900 flex items-center gap-2">
              <Video size={18} className="text-blue-600" />
              Lesson Sequence
            </h2>
            <span className="text-xs text-slate-500">{lessons.length} Lessons Available</span>
          </div>

          <div className="space-y-3">
            {lessons.map((lesson: any, index: number) => (
              <Card
                key={lesson.id}
                className="bg-white rounded-[14px] border border-slate-200/90 hover:border-blue-300 hover:shadow-xs transition-all group"
              >
                <Link href={`/learn/lesson/${lesson.id}`} className="block p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-[10px] bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors shadow-xs">
                        <PlayCircle size={20} />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Lesson {index + 1}</span>
                        </div>
                        <h3 className="font-heading font-semibold text-base text-slate-900 group-hover:text-blue-600 transition-colors">
                          {lesson.title}
                        </h3>
                        {lesson.description && (
                          <p className="text-xs text-slate-500 line-clamp-1 leading-relaxed">
                            {lesson.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        size="sm"
                        className="bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs rounded-[8px] h-8 shadow-xs"
                      >
                        Start Lesson <ChevronRight size={13} className="ml-1" />
                      </Button>
                    </div>
                  </div>
                </Link>
              </Card>
            ))}

            {lessons.length === 0 && (
              <div className="text-center py-12 bg-white rounded-[14px] border border-dashed border-slate-200 text-xs text-slate-500">
                Lessons are being uploaded for this sub-course module.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

