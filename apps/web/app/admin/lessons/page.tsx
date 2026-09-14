import { getLessons, getSubCourses } from '@/services/adminService'
import { addLessonAction, toggleLessonAction } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { PlayCircle, Plus, CheckCircle2, AlertCircle } from 'lucide-react'

export default async function LessonsPage() {
  const [lessons, subCourses] = await Promise.all([
    getLessons(),
    getSubCourses()
  ])

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Lessons</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
              {lessons?.length ?? 0} video units
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Individual video lecture units inside each GRE sub-course module.
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#2563EB] hover:bg-blue-700 text-white font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-sm">
              <Plus className="w-4 h-4" /> Add Lesson
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-lg font-semibold text-slate-900">Add New Lesson</DialogTitle>
            </DialogHeader>
            <form action={addLessonAction} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="subCourseId" className="text-xs font-semibold text-slate-700">Parent Sub-course</Label>
                <select 
                  id="subCourseId" 
                  name="subCourseId" 
                  required 
                  className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="">Select a sub-course...</option>
                  {subCourses?.map(sc => (
                    <option key={sc.id} value={sc.id}>{sc.title}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs font-semibold text-slate-700">Lesson Title</Label>
                <Input id="title" name="title" required placeholder="e.g. Solving Quadratic Equations via Factoring" className="rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="description" className="text-xs font-semibold text-slate-700">Description</Label>
                <Input id="description" name="description" placeholder="Short description of concepts taught" className="rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="position" className="text-xs font-semibold text-slate-700">Sequence Position</Label>
                <Input id="position" name="position" type="number" defaultValue="0" className="rounded-lg text-sm" />
              </div>
              <Button type="submit" className="w-full bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg font-medium">
                Save Lesson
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
              <TableHead className="py-3 px-4 w-16">Seq</TableHead>
              <TableHead className="py-3 px-4">Lesson Title</TableHead>
              <TableHead className="py-3 px-4">Sub-course</TableHead>
              <TableHead className="py-3 px-4">Status</TableHead>
              <TableHead className="py-3 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-sm">
            {lessons?.map((lesson) => (
              <TableRow key={lesson.id} className="hover:bg-slate-50/60 transition-colors">
                <TableCell className="py-3.5 px-4 font-mono text-xs text-slate-400 font-semibold">{lesson.position}</TableCell>
                <TableCell className="py-3.5 px-4 font-semibold text-slate-900 flex items-center gap-2">
                  <PlayCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  {lesson.title}
                </TableCell>
                <TableCell className="py-3.5 px-4 text-slate-600">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-medium">
                    {lesson.sub_courses?.title || '—'}
                  </span>
                </TableCell>
                <TableCell className="py-3.5 px-4">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    lesson.is_published 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' 
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {lesson.is_published ? (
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
                    await toggleLessonAction(lesson.id, !lesson.is_published)
                  }}>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      type="submit"
                      className="rounded-md text-xs font-medium border-slate-200 hover:bg-slate-100 text-slate-700"
                    >
                      {lesson.is_published ? 'Unpublish' : 'Publish'}
                    </Button>
                  </form>
                </TableCell>
              </TableRow>
            ))}
            {(!lessons || lessons.length === 0) && (
              <TableRow>
                <TableCell colSpan={5} className="h-28 text-center text-slate-400">
                  No lessons found. Click &quot;Add Lesson&quot; to begin populating syllabus units.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
