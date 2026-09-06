import { getCourseWithSubCourses } from '@/services/studentService'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default async function CourseOverviewPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params
  const course = await getCourseWithSubCourses(courseId)

  if (!course) {
    return <div>Course not found</div>
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link href="/dashboard" className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold text-slate-900">{course.title}</h1>
        <p className="text-slate-600">{course.description}</p>
        
        <h2 className="text-xl font-semibold mt-8 mb-4">Modules</h2>
        <div className="space-y-4">
          {course.sub_courses?.sort((a: any, b: any) => a.position - b.position).map((sc: any) => (
            <Card key={sc.id} className="hover:border-blue-500 transition-colors">
              <Link href={`/learn/sub-course/${sc.id}`} className="block">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle className="text-lg">{sc.title}</CardTitle>
                      {sc.description && <CardDescription>{sc.description}</CardDescription>}
                    </div>
                    <Button variant="ghost">View Lessons</Button>
                  </div>
                </CardHeader>
              </Link>
            </Card>
          ))}
          {(!course.sub_courses || course.sub_courses.length === 0) && (
             <div className="text-center py-12 text-slate-500 bg-white rounded-lg border border-dashed">
             Coming soon.
           </div>
          )}
        </div>
      </div>
    </div>
  )
}
