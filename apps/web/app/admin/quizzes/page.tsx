import { getQuizzes } from '@/services/quizAdminService'
import { addQuizAction } from './actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import Link from 'next/link'

export default async function QuizzesPage() {
  const quizzes = await getQuizzes()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Quizzes</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Quiz</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Quiz</DialogTitle>
            </DialogHeader>
            <form action={async (f) => { 'use server'; await addQuizAction(f) }} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" name="description" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="passingScore">Passing Score</Label>
                <Input id="passingScore" name="passingScore" type="number" defaultValue="0" />
              </div>
              <Button type="submit" className="w-full">Save Quiz</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Passing Score</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {quizzes?.map((quiz) => (
              <TableRow key={quiz.id}>
                <TableCell className="font-medium">{quiz.title}</TableCell>
                <TableCell>{quiz.description}</TableCell>
                <TableCell>{quiz.passing_score}</TableCell>
                <TableCell className="text-right">
                  <Link href={`/admin/quizzes/${quiz.id}`}>
                    <Button variant="outline" size="sm">Manage Questions</Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
            {(!quizzes || quizzes.length === 0) && (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center text-slate-500">
                  No quizzes found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
