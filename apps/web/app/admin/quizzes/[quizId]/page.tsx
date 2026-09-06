import { getQuizWithQuestions } from '@/services/quizAdminService'
import { addQuestionAction } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowLeft, CheckCircle } from 'lucide-react'

export default async function QuizDetailAdminPage({ params }: { params: Promise<{ quizId: string }> }) {
  const { quizId } = await params
  const quiz = await getQuizWithQuestions(quizId)

  if (!quiz) return <div>Quiz not found</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link href="/admin/quizzes" className="text-sm text-blue-600 flex items-center gap-1 hover:underline mb-2">
            <ArrowLeft size={14} /> Back to Quizzes
          </Link>
          <h1 className="text-2xl font-bold">{quiz.title}</h1>
          <p className="text-slate-500">{quiz.description}</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Question</Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Question</DialogTitle>
            </DialogHeader>
            <form action={async (f) => { 'use server'; await addQuestionAction(f) }} className="space-y-4">
              <input type="hidden" name="quizId" value={quiz.id} />
              <div className="space-y-2">
                <Label htmlFor="content">Question Text</Label>
                <textarea id="content" name="content" required className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="explanation">Explanation (Shown after attempt)</Label>
                <textarea id="explanation" name="explanation" className="flex min-h-[60px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2" />
              </div>
              
              <div className="space-y-4 p-4 border rounded-md bg-slate-50">
                <h4 className="font-medium text-sm">Options</h4>
                {[1, 2, 3, 4].map(num => (
                  <div key={num} className="flex gap-4 items-center">
                    <input type="radio" name="correct" value={num.toString()} required={num === 1} className="w-4 h-4" />
                    <Input name={`opt${num}`} placeholder={`Option ${num}`} required={num <= 2} />
                  </div>
                ))}
                <p className="text-xs text-slate-500">Select the radio button next to the correct option.</p>
              </div>

              <Button type="submit" className="w-full">Save Question</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4 mt-8">
        {quiz.questions?.map((q: any, i: number) => (
          <Card key={q.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Question {i + 1}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium mb-4">{q.content}</p>
              <ul className="space-y-2">
                {q.question_options?.map((opt: any) => (
                  <li key={opt.id} className={`p-2 border rounded-md flex justify-between items-center ${opt.is_correct ? 'bg-green-50 border-green-200 text-green-800' : 'bg-white'}`}>
                    <span>{opt.content}</span>
                    {opt.is_correct && <CheckCircle size={16} className="text-green-600" />}
                  </li>
                ))}
              </ul>
              {q.explanation && (
                <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-sm rounded-md">
                  <span className="font-bold">Explanation:</span> {q.explanation}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
        {(!quiz.questions || quiz.questions.length === 0) && (
          <div className="text-center py-12 text-slate-500 bg-white rounded-lg border border-dashed">
            No questions added to this quiz yet.
          </div>
        )}
      </div>
    </div>
  )
}
