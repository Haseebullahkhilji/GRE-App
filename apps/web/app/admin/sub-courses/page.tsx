import { getSubCourses, getCourses } from '@/services/adminService'
import { addSubCourseAction, toggleSubCourseAction } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Layers, Plus, CheckCircle2, AlertCircle } from 'lucide-react'

export default async function SubCoursesPage() {
  const [subCourses, courses] = await Promise.all([
    getSubCourses(),
    getCourses()
  ])

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Sub-courses</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
              {subCourses?.length ?? 0} modules
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Topic modules inside each GRE track (e.g. Algebra, Text Completion, Geometry).
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#2563EB] hover:bg-blue-700 text-white font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-sm">
              <Plus className="w-4 h-4" /> Add Sub-course
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-lg font-semibold text-slate-900">Add New Sub-course Module</DialogTitle>
            </DialogHeader>
            <form action={addSubCourseAction} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="courseId" className="text-xs font-semibold text-slate-700">Parent Course Track</Label>
                <select 
                  id="courseId" 
                  name="courseId" 
                  required 
                  className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="">Select a parent course...</option>
                  {courses?.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs font-semibold text-slate-700">Sub-course Title</Label>
                <Input id="title" name="title" required placeholder="e.g. Coordinate Geometry" className="rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="description" className="text-xs font-semibold text-slate-700">Description</Label>
                <Input id="description" name="description" placeholder="Short description of concepts covered" className="rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="position" className="text-xs font-semibold text-slate-700">Display Order Index</Label>
                <Input id="position" name="position" type="number" defaultValue="0" className="rounded-lg text-sm" />
              </div>
              <Button type="submit" className="w-full bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg font-medium">
                Save Sub-course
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
              <TableHead className="py-3 px-4">Sub-course Module</TableHead>
              <TableHead className="py-3 px-4">Parent Course</TableHead>
              <TableHead className="py-3 px-4">Status</TableHead>
              <TableHead className="py-3 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-sm">
            {subCourses?.map((sc) => (
              <TableRow key={sc.id} className="hover:bg-slate-50/60 transition-colors">
                <TableCell className="py-3.5 px-4 font-mono text-xs text-slate-400 font-semibold">{sc.position}</TableCell>
                <TableCell className="py-3.5 px-4 font-semibold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-600 shrink-0" />
                  {sc.title}
                </TableCell>
                <TableCell className="py-3.5 px-4 text-slate-600">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-medium">
                    {sc.courses?.title || '—'}
                  </span>
                </TableCell>
                <TableCell className="py-3.5 px-4">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    sc.is_published 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' 
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {sc.is_published ? (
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
                    await toggleSubCourseAction(sc.id, !sc.is_published)
                  }}>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      type="submit"
                      className="rounded-md text-xs font-medium border-slate-200 hover:bg-slate-100 text-slate-700"
                    >
                      {sc.is_published ? 'Unpublish' : 'Publish'}
                    </Button>
                  </form>
                </TableCell>
              </TableRow>
            ))}
            {(!subCourses || subCourses.length === 0) && (
              <TableRow>
                <TableCell colSpan={5} className="h-28 text-center text-slate-400">
                  No sub-courses found. Click &quot;Add Sub-course&quot; to populate.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
