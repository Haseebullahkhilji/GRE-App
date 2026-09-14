import { getQuizzes } from '@/services/quizAdminService'
import { addQuizAction } from './actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { FileQuestion, Plus, ExternalLink } from 'lucide-react'

export default async function QuizzesPage() {
  const quizzes = await getQuizzes()

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Quizzes & Drill Banks</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
              {quizzes?.length ?? 0} drills
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Section diagnostic assessments, timed chapter drills, and full-length simulated mock exams.
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#2563EB] hover:bg-blue-700 text-white font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-sm">
              <Plus className="w-4 h-4" /> Add Quiz
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-lg font-semibold text-slate-900">Create New Quiz Drill</DialogTitle>
            </DialogHeader>
            <form action={async (f) => { 'use server'; await addQuizAction(f) }} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs font-semibold text-slate-700">Quiz Title</Label>
                <Input id="title" name="title" required placeholder="e.g. Quant Hard: Number Properties Drill" className="rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="description" className="text-xs font-semibold text-slate-700">Description</Label>
                <Input id="description" name="description" placeholder="Instructions or topic scope" className="rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="passingScore" className="text-xs font-semibold text-slate-700">Passing Score (%)</Label>
                <Input id="passingScore" name="passingScore" type="number" defaultValue="75" className="rounded-lg text-sm" />
              </div>
              <Button type="submit" className="w-full bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg font-medium">
                Save Quiz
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
              <TableHead className="py-3 px-4">Quiz Drill Title</TableHead>
              <TableHead className="py-3 px-4">Description</TableHead>
              <TableHead className="py-3 px-4">Passing Score</TableHead>
              <TableHead className="py-3 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-sm">
            {quizzes?.map((quiz) => (
              <TableRow key={quiz.id} className="hover:bg-slate-50/60 transition-colors">
                <TableCell className="py-3.5 px-4 font-semibold text-slate-900 flex items-center gap-2">
                  <FileQuestion className="w-4 h-4 text-blue-600 shrink-0" />
                  {quiz.title}
                </TableCell>
                <TableCell className="py-3.5 px-4 text-slate-600 max-w-md truncate">
                  {quiz.description || <span className="text-slate-400 italic">No description</span>}
                </TableCell>
                <TableCell className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100 text-xs font-semibold font-mono">
                    {quiz.passing_score}%
                  </span>
                </TableCell>
                <TableCell className="py-3.5 px-4 text-right">
                  <Link href={`/admin/quizzes/${quiz.id}`}>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="rounded-md text-xs font-medium border-slate-200 hover:bg-slate-100 text-slate-700 inline-flex items-center gap-1"
                    >
                      <span>Manage Questions</span>
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
            {(!quizzes || quizzes.length === 0) && (
              <TableRow>
                <TableCell colSpan={4} className="h-28 text-center text-slate-400">
                  No quizzes configured. Click &quot;Add Quiz&quot; to set up practice drill sets.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
