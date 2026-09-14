import { getQuizWithQuestions } from '@/services/quizAdminService'
import { addQuestionAction } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2, Plus, Sparkles } from 'lucide-react'

export default async function QuizDetailAdminPage({ params }: { params: Promise<{ quizId: string }> }) {
  const { quizId } = await params
  const quiz = await getQuizWithQuestions(quizId)

  if (!quiz) return (
    <div className="p-8 text-center text-slate-500 font-body">
      Quiz not found. <Link href="/admin/quizzes" className="text-blue-600 underline">Return to Quizzes</Link>
    </div>
  )

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <Link href="/admin/quizzes" className="text-xs text-blue-600 font-medium inline-flex items-center gap-1 hover:underline mb-2">
            <ArrowLeft size={13} /> Back to Quizzes
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">{quiz.title}</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
              {quiz.questions?.length ?? 0} questions
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">{quiz.description || 'Target passing score: ' + quiz.passing_score + '%'}</p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#2563EB] hover:bg-blue-700 text-white font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-sm">
              <Plus className="w-4 h-4" /> Add Question
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-lg font-semibold text-slate-900">Add GRE Question & Answer Choices</DialogTitle>
            </DialogHeader>
            <form action={async (f) => { 'use server'; await addQuestionAction(f) }} className="space-y-4 pt-2">
              <input type="hidden" name="quizId" value={quiz.id} />
              
              <div className="space-y-1.5">
                <Label htmlFor="content" className="text-xs font-semibold text-slate-700">Question Prompt</Label>
                <textarea 
                  id="content" 
                  name="content" 
                  required 
                  rows={3}
                  placeholder="Enter the problem stem or sentence completion text..."
                  className="flex w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="explanation" className="text-xs font-semibold text-slate-700">ETS-Style Explanation (Shown after completion)</Label>
                <textarea 
                  id="explanation" 
                  name="explanation" 
                  rows={2}
                  placeholder="Explain mathematical steps or vocabulary connotations..."
                  className="flex w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>
              
              <div className="space-y-3 p-4 border border-slate-200 rounded-lg bg-slate-50/70">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-xs text-slate-800 uppercase tracking-wider">Answer Choices</h4>
                  <span className="text-[11px] text-slate-500">Select the radio button for the correct key</span>
                </div>
                {[1, 2, 3, 4].map(num => (
                  <div key={num} className="flex gap-3 items-center">
                    <input 
                      type="radio" 
                      name="correct" 
                      value={num.toString()} 
                      required={num === 1} 
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500" 
                    />
                    <Input 
                      name={`opt${num}`} 
                      placeholder={`Option ${String.fromCharCode(64 + num)}`} 
                      required={num <= 2}
                      className="rounded-lg text-sm bg-white"
                    />
                  </div>
                ))}
              </div>

              <Button type="submit" className="w-full bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg font-medium">
                Save Question
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {quiz.questions?.map((q: any, i: number) => (
          <div key={q.id} className="bg-white rounded-lg border border-slate-200 shadow-none overflow-hidden p-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Question {i + 1}
              </span>
            </div>
            
            <p className="font-medium text-slate-900 text-sm mb-4 leading-relaxed whitespace-pre-line">
              {q.content}
            </p>

            <ul className="space-y-2">
              {q.question_options?.map((opt: any, optIndex: number) => (
                <li 
                  key={opt.id} 
                  className={`p-2.5 rounded-lg border text-sm flex justify-between items-center transition-colors ${
                    opt.is_correct 
                      ? 'bg-emerald-50 border-emerald-200/80 text-emerald-900 font-medium' 
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-5 h-5 rounded flex items-center justify-center text-xs font-bold ${
                      opt.is_correct ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {String.fromCharCode(65 + optIndex)}
                    </span>
                    <span>{opt.content}</span>
                  </div>
                  {opt.is_correct && (
                    <span className="flex items-center gap-1 text-xs text-emerald-700 font-semibold">
                      <CheckCircle2 size={14} className="text-emerald-600" /> Correct Key
                    </span>
                  )}
                </li>
              ))}
            </ul>

            {q.explanation && (
              <div className="mt-4 p-3 bg-blue-50/70 border border-blue-100 rounded-lg text-xs text-blue-950 leading-relaxed flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <span className="font-bold text-blue-900">ETS Official Rationale:</span> {q.explanation}
                </div>
              </div>
            )}
          </div>
        ))}

        {(!quiz.questions || quiz.questions.length === 0) && (
          <div className="text-center py-14 text-slate-400 bg-white rounded-lg border border-dashed border-slate-200">
            No questions added to this quiz yet. Click &quot;Add Question&quot; to begin building the problem bank.
          </div>
        )}
      </div>
    </div>
  )
}
