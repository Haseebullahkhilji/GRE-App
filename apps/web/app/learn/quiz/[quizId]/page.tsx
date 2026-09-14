import { getQuizForStudent } from '@/services/quizStudentService'
import { submitQuizAction } from '../actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { ArrowLeft, BrainCircuit, Clock, HelpCircle, CheckCircle2 } from 'lucide-react'
import { StudentNav } from '@/components/StudentNav'

export default async function QuizPlayerPage({ params }: { params: Promise<{ quizId: string }> }) {
  const { quizId } = await params
  const quiz = await getQuizForStudent(quizId)

  if (!quiz) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-[14px] border border-slate-200 text-center max-w-md space-y-3">
          <h2 className="font-heading text-lg font-bold text-slate-900">Quiz Not Found</h2>
          <p className="text-xs text-slate-500">This assessment is either locked or does not exist.</p>
          <Link href="/dashboard">
            <Button size="sm" className="bg-[#2563EB] text-white text-xs font-semibold rounded-[8px]">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const questionCount = quiz.questions?.length || 0

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <StudentNav currentTab="dashboard" />

      <main className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
            <ArrowLeft size={13} /> Exit Assessment
          </Link>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <Clock size={14} className="text-amber-600" />
            <span>Untimed Diagnostic Practice</span>
          </div>
        </div>

        {/* Quiz Title Banner */}
        <div className="bg-white rounded-[20px] border border-slate-200 p-6 md:p-8 shadow-xs space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
            <BrainCircuit size={12} /> Adaptive Quiz
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            {quiz.title}
          </h1>
          {quiz.description && (
            <p className="text-sm text-slate-600 leading-relaxed">
              {quiz.description}
            </p>
          )}
          <div className="text-xs text-slate-400 font-medium pt-2 border-t border-slate-100">
            {questionCount} Questions • Passing Threshold: {quiz.passing_score || 70}%
          </div>
        </div>

        {/* Quiz Form */}
        <form
          action={async (f) => {
            'use server'
            await submitQuizAction(quiz.id, f)
          }}
          className="space-y-6 pb-16"
        >
          {quiz.questions?.map((q: any, i: number) => (
            <Card
              key={q.id}
              className="bg-white rounded-[14px] border border-slate-200 shadow-xs overflow-hidden"
            >
              <CardHeader className="bg-slate-50/70 border-b border-slate-100 py-3.5 px-6">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700 uppercase tracking-wide">
                    Question {i + 1} of {questionCount}
                  </span>
                  <span className="text-slate-500 font-medium bg-white px-2 py-0.5 rounded border border-slate-200">
                    {q.points || 1} pt
                  </span>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <p className="font-medium text-slate-900 text-sm sm:text-base leading-relaxed">
                  {q.content}
                </p>

                <RadioGroup name={`q_${q.id}`} className="space-y-2.5 pt-2">
                  {q.question_options?.map((opt: any, optIndex: number) => {
                    const letters = ['A', 'B', 'C', 'D', 'E', 'F']
                    const letter = letters[optIndex] || `${optIndex + 1}`

                    return (
                      <div
                        key={opt.id}
                        className="flex items-center space-x-3 border border-slate-200 p-3.5 rounded-[10px] hover:bg-blue-50/40 hover:border-blue-300 transition-colors cursor-pointer group"
                      >
                        <RadioGroupItem value={opt.id} id={`opt_${opt.id}`} className="accent-blue-600" />
                        <span className="w-5 h-5 rounded-md bg-slate-100 group-hover:bg-blue-100 text-slate-600 group-hover:text-blue-700 text-xs font-bold flex items-center justify-center shrink-0">
                          {letter}
                        </span>
                        <Label
                          htmlFor={`opt_${opt.id}`}
                          className="flex-1 cursor-pointer text-xs sm:text-sm font-medium text-slate-800 leading-normal"
                        >
                          {opt.content}
                        </Label>
                      </div>
                    )
                  })}
                </RadioGroup>
              </CardContent>
            </Card>
          ))}

          {questionCount > 0 ? (
            <div className="sticky bottom-4 bg-white/95 backdrop-blur-md p-4 sm:p-5 border border-slate-200 rounded-[14px] shadow-lg flex flex-col sm:flex-row justify-between items-center gap-3 z-30">
              <span className="text-xs text-slate-500 text-center sm:text-left">
                Ensure you have verified your responses before finalizing submission.
              </span>
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs rounded-[10px] px-8 h-10 shadow-xs"
              >
                Submit Assessment
              </Button>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 bg-white rounded-[14px] border border-dashed border-slate-200 text-xs">
              No questions have been configured for this quiz yet.
            </div>
          )}
        </form>
      </main>
    </div>
  )
}

