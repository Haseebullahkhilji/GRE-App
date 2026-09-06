import { getSubCourses, getCourses } from '@/services/adminService'
import { addSubCourseAction, toggleSubCourseAction } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

export default async function SubCoursesPage() {
  const [subCourses, courses] = await Promise.all([
    getSubCourses(),
    getCourses()
  ])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Sub-courses</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Sub-course</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Sub-course</DialogTitle>
            </DialogHeader>
            <form action={addSubCourseAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="courseId">Parent Course</Label>
                <select 
                  id="courseId" 
                  name="courseId" 
                  required 
                  className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select a course...</option>
                  {courses?.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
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
              <Button type="submit" className="w-full">Save Sub-course</Button>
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
              <TableHead>Parent Course</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subCourses?.map((sc) => (
              <TableRow key={sc.id}>
                <TableCell className="text-slate-500">{sc.position}</TableCell>
                <TableCell className="font-medium">{sc.title}</TableCell>
                <TableCell>{sc.courses?.title}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs ${sc.is_published ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}`}>
                    {sc.is_published ? 'Published' : 'Draft'}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <form action={async () => {
                    'use server'
                    await toggleSubCourseAction(sc.id, !sc.is_published)
                  }}>
                    <Button variant="outline" size="sm" type="submit">
                      {sc.is_published ? 'Unpublish' : 'Publish'}
                    </Button>
                  </form>
                </TableCell>
              </TableRow>
            ))}
            {(!subCourses || subCourses.length === 0) && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-slate-500">
                  No sub-courses found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
