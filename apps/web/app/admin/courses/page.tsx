import { getCourses } from '@/services/adminService'
import { addCourseAction, toggleCourseAction } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { BookOpen, Plus, CheckCircle2, AlertCircle } from 'lucide-react'

export default async function CoursesPage() {
  const courses = await getCourses()

  return (
    <div className="space-y-6 font-body">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Courses</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
              {courses?.length ?? 0} tracks
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Top-level GRE curriculum tracks (Quantitative Reasoning, Verbal Reasoning, AWA).
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#2563EB] hover:bg-blue-700 text-white font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-sm">
              <Plus className="w-4 h-4" /> Add Course
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-lg font-semibold text-slate-900">Add New Course Track</DialogTitle>
            </DialogHeader>
            <form action={addCourseAction} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs font-semibold text-slate-700">Course Track Title</Label>
                <Input id="title" name="title" required placeholder="e.g. GRE Quantitative Reasoning" className="rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="description" className="text-xs font-semibold text-slate-700">Description</Label>
                <Input id="description" name="description" placeholder="Short description for syllabus and store listing" className="rounded-lg text-sm" />
              </div>
              <Button type="submit" className="w-full bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg font-medium">
                Save Course Track
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table Container */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-none">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80 border-b border-slate-200 text-xs text-slate-500 uppercase font-semibold tracking-wider">
              <TableHead className="py-3 px-4">Track Title</TableHead>
              <TableHead className="py-3 px-4">Description</TableHead>
              <TableHead className="py-3 px-4">Status</TableHead>
              <TableHead className="py-3 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-sm">
            {courses?.map((course) => (
              <TableRow key={course.id} className="hover:bg-slate-50/60 transition-colors">
                <TableCell className="py-3.5 px-4 font-semibold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
                  {course.title}
                </TableCell>
                <TableCell className="py-3.5 px-4 text-slate-600 max-w-md truncate">
                  {course.description || <span className="text-slate-400 italic">No description</span>}
                </TableCell>
                <TableCell className="py-3.5 px-4">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    course.is_published 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' 
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {course.is_published ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" /> Published
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-3 h-3" /> Draft
                      </>
                    )}
                  </span>
                </TableCell>
                <TableCell className="py-3.5 px-4 text-right">
                  <form action={async () => {
                    'use server'
                    await toggleCourseAction(course.id, !course.is_published)
                  }}>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      type="submit"
                      className="rounded-md text-xs font-medium border-slate-200 hover:bg-slate-100 text-slate-700"
                    >
                      {course.is_published ? 'Unpublish' : 'Publish'}
                    </Button>
                  </form>
                </TableCell>
              </TableRow>
            ))}
            {(!courses || courses.length === 0) && (
              <TableRow>
                <TableCell colSpan={4} className="h-28 text-center text-slate-400">
                  No courses found. Click &quot;Add Course&quot; to initialize the curriculum.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
