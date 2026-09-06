import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { logout } from '../(auth)/actions'
import { getPublishedCourses } from '@/services/studentService'
import { getStudentCourseProgress } from '@/services/analyticsService'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Progress } from '@/components/ui/progress'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const courses = await getPublishedCourses()
  
  // Calculate progress for each course concurrently
  const coursesWithProgress = await Promise.all(
    (courses || []).map(async (course: any) => {
      let progress = 0
      if (user) {
        progress = await getStudentCourseProgress(user.id, course.id)
      }
      return { ...course, progress }
    })
  )

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <div className="flex gap-4">
            <Link href="/store">
              <Button variant="outline">Store</Button>
            </Link>
            <form action={logout}>
              <Button variant="secondary" type="submit">Sign out</Button>
            </form>
          </div>
        </div>
        
        <h2 className="text-xl font-semibold mt-8">Your Courses</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {coursesWithProgress.map(course => (
            <Card key={course.id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{course.title}</CardTitle>
                <CardDescription>{course.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-end space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>Progress</span>
                    <span className="font-medium text-slate-900">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="w-full" />
                </div>
                <Link href={`/learn/course/${course.id}`} className="w-full">
                  <Button className="w-full">Continue Learning</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
          {coursesWithProgress.length === 0 && (
            <div className="col-span-2 text-center py-12 text-slate-500 bg-white rounded-lg border border-dashed">
              No courses are available right now.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
