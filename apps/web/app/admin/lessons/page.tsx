import { getLessons, getSubCourses } from '@/services/adminService'
import { addLessonAction, toggleLessonAction } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

export default async function LessonsPage() {
  const [lessons, subCourses] = await Promise.all([
    getLessons(),
    getSubCourses()
  ])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Lessons</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Lesson</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Lesson</DialogTitle>
            </DialogHeader>
            <form action={addLessonAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subCourseId">Parent Sub-course</Label>
                <select 
                  id="subCourseId" 
                  name="subCourseId" 
                  required 
                  className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select a sub-course...</option>
                  {subCourses?.map(sc => (
                    <option key={sc.id} value={sc.id}>{sc.title}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" name="description" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input id="position" name="position" type="number" defaultValue="0" />
              </div>
              <Button type="submit" className="w-full">Save Lesson</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Sub-course</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lessons?.map((lesson) => (
              <TableRow key={lesson.id}>
                <TableCell className="text-slate-500">{lesson.position}</TableCell>
                <TableCell className="font-medium">{lesson.title}</TableCell>
                <TableCell>{lesson.sub_courses?.title}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs ${lesson.is_published ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}`}>
                    {lesson.is_published ? 'Published' : 'Draft'}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <form action={async () => {
                    'use server'
                    await toggleLessonAction(lesson.id, !lesson.is_published)
                  }}>
                    <Button variant="outline" size="sm" type="submit">
                      {lesson.is_published ? 'Unpublish' : 'Publish'}
                    </Button>
                  </form>
                </TableCell>
              </TableRow>
            ))}
            {(!lessons || lessons.length === 0) && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-slate-500">
                  No lessons found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
