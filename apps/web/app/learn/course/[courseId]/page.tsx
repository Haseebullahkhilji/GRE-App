import { getCourseWithSubCourses } from '@/services/studentService'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, BookOpen, ChevronRight, Layers, PlayCircle, HelpCircle } from 'lucide-react'
import { StudentNav } from '@/components/StudentNav'

export default async function CourseOverviewPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params
  const course = await getCourseWithSubCourses(courseId)

  if (!course) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-[14px] border border-slate-200 text-center max-w-md space-y-3">
          <h2 className="font-heading text-lg font-bold text-slate-900">Course Not Found</h2>
          <p className="text-xs text-slate-500">The requested course could not be located or may be restricted.</p>
          <Link href="/dashboard">
            <Button size="sm" className="bg-[#2563EB] text-white text-xs font-semibold rounded-[8px]">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const subCourses = (course.sub_courses || []).sort((a: any, b: any) => a.position - b.position)

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <StudentNav currentTab="dashboard" />

      <main className="flex-1 max-w-5xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-2">
          <Link href="/dashboard" className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
            <ArrowLeft size={13} /> Dashboard
          </Link>
        </div>

        {/* Course Header Banner */}
        <div className="bg-white rounded-[20px] border border-slate-200 p-6 md:p-8 shadow-xs space-y-3">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
            <BookOpen size={12} /> Complete Syllabus
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            {course.title}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            {course.description}
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500 pt-2 border-t border-slate-100 font-medium">
            <span>{subCourses.length} Modular Sub-Courses</span>
            <span>•</span>
            <span>Self-Paced HD Video Lessons</span>
          </div>
        </div>

        {/* Sub-Courses Module List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1">
            <h2 className="font-heading text-lg font-bold text-slate-900 flex items-center gap-2">
              <Layers size={18} className="text-blue-600" />
              Course Modules
            </h2>
            <span className="text-xs text-slate-500">{subCourses.length} Modules in Sequence</span>
          </div>

          <div className="space-y-3">
            {subCourses.map((sc: any, index: number) => (
              <Card
                key={sc.id}
                className="bg-white rounded-[14px] border border-slate-200/90 hover:border-blue-300 hover:shadow-xs transition-all group"
              >
                <Link href={`/learn/sub-course/${sc.id}`} className="block p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-[8px] bg-slate-100 group-hover:bg-blue-50 text-slate-700 group-hover:text-blue-600 flex items-center justify-center font-bold text-xs shrink-0 transition-colors">
                        {index + 1}
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-heading font-semibold text-base text-slate-900 group-hover:text-blue-600 transition-colors">
                          {sc.title}
                        </h3>
                        {sc.description && (
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {sc.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform flex items-center">
                        View Lessons <ChevronRight size={14} className="ml-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Card>
            ))}

            {subCourses.length === 0 && (
              <div className="text-center py-12 bg-white rounded-[14px] border border-dashed border-slate-200 text-xs text-slate-500">
                Lessons and sub-courses are being populated for this track.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

