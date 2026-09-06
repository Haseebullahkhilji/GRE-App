import { getSubCourseWithLessons } from '@/services/studentService'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, PlayCircle } from 'lucide-react'

export default async function SubCoursePage({ params }: { params: Promise<{ subCourseId: string }> }) {
  const { subCourseId } = await params
  const subCourse = await getSubCourseWithLessons(subCourseId)

  if (!subCourse) {
    return <div>Sub-course not found</div>
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link href={`/learn/course/${subCourse.course_id}`} className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Back to {subCourse.courses?.title}
        </Link>
        <h1 className="text-3xl font-bold text-slate-900">{subCourse.title}</h1>
        <p className="text-slate-600">{subCourse.description}</p>
        
        <h2 className="text-xl font-semibold mt-8 mb-4">Lessons</h2>
        <div className="space-y-4">
          {subCourse.lessons?.sort((a: any, b: any) => a.position - b.position).map((lesson: any) => (
            <Card key={lesson.id} className="hover:border-blue-500 transition-colors">
              <Link href={`/learn/lesson/${lesson.id}`} className="block">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <PlayCircle className="text-blue-500" />
                      <div>
                        <CardTitle className="text-lg">{lesson.title}</CardTitle>
                        {lesson.description && <CardDescription>{lesson.description}</CardDescription>}
                      </div>
                    </div>
                    <Button variant="secondary">Start</Button>
                  </div>
                </CardHeader>
              </Link>
            </Card>
          ))}
          {(!subCourse.lessons || subCourse.lessons.length === 0) && (
             <div className="text-center py-12 text-slate-500 bg-white rounded-lg border border-dashed">
             No lessons yet.
           </div>
          )}
        </div>
      </div>
    </div>
  )
}
