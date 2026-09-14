import { getQuizResult } from '@/services/quizStudentService'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { CheckCircle2, XCircle, ArrowLeft, RotateCcw, Trophy, Award, HelpCircle } from 'lucide-react'
import { StudentNav } from '@/components/StudentNav'

export default async function QuizResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ quizId: string }>
  searchParams: Promise<{ attemptId?: string }>
}) {
  const { quizId } = await params
  const { attemptId } = await searchParams

  if (!attemptId) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-[14px] border border-slate-200 text-center max-w-md space-y-3">
          <h2 className="font-heading text-lg font-bold text-slate-900">Invalid Attempt Session</h2>
          <Link href="/dashboard">
            <Button size="sm" className="bg-[#2563EB] text-white text-xs font-semibold rounded-[8px]">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const result = await getQuizResult(attemptId)
  if (!result) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-[14px] border border-slate-200 text-center max-w-md space-y-3">
          <h2 className="font-heading text-lg font-bold text-slate-900">Result Not Found</h2>
          <Link href="/dashboard">
            <Button size="sm" className="bg-[#2563EB] text-white text-xs font-semibold rounded-[8px]">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const percentage = Math.round((result.score / result.total_score) * 100)
  const isPassed = result.score >= (result.quizzes?.passing_score || 0)

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <StudentNav currentTab="dashboard" />

      <main className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-2">
          <Link href="/dashboard" className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
            <ArrowLeft size={13} /> Return to Dashboard
          </Link>
        </div>

        {/* Score Report Hero Card */}
        <Card className="bg-white rounded-[20px] border border-slate-200 shadow-xs text-center p-6 md:p-8 overflow-hidden relative">
          <div className="space-y-4 max-w-md mx-auto">
            <div
              className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center shadow-inner ${
                isPassed ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-amber-50 text-amber-600 border border-amber-200'
              }`}
            >
              {isPassed ? <Trophy size={32} /> : <RotateCcw size={30} />}
            </div>

            <div className="space-y-1">
              <span
                className={`text-xs font-bold uppercase tracking-wider px-3 py-0.5 rounded-full border ${
                  isPassed
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}
              >
                {isPassed ? 'Threshold Mastered' : 'Practice Recommended'}
              </span>
              <div className="font-heading text-4xl sm:text-5xl font-bold text-slate-900 pt-2">
                {result.score} <span className="text-2xl text-slate-400 font-normal">/ {result.total_score}</span>
              </div>
              <p className="text-sm font-semibold text-slate-600">
                Score Accuracy: <span className={isPassed ? 'text-emerald-600' : 'text-amber-600'}>{percentage}%</span>
              </p>
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <Link href="/dashboard">
                <Button size="sm" className="bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs rounded-[8px] h-9 px-6">
                  Continue Dashboard
                </Button>
              </Link>
              <Link href={`/learn/quiz/${quizId}`}>
                <Button size="sm" variant="outline" className="border-slate-300 text-slate-700 text-xs font-semibold rounded-[8px] h-9">
                  Retake Quiz
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        {/* Answer Breakdown Review */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-1">
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Detailed Question Analysis
            </h2>
            <span className="text-xs text-slate-500 font-medium">
              Review every answer choice & ETS reasoning
            </span>
          </div>

          <div className="space-y-4">
            {result.quizzes?.questions?.map((q: any, i: number) => {
              const studentAnswerId = result.answers[q.id]
              const correctOption = q.question_options?.find((o: any) => o.is_correct)
              const isCorrect = studentAnswerId === correctOption?.id

              return (
                <Card
                  key={q.id}
                  className={`bg-white rounded-[14px] shadow-xs overflow-hidden ${
                    isCorrect ? 'border border-emerald-200' : 'border border-red-200'
                  }`}
                >
                  <CardHeader className="bg-slate-50/70 border-b border-slate-100 py-3.5 px-6">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-800">Question {i + 1}</span>
                      {isCorrect ? (
                        <span className="text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                          <CheckCircle2 size={13} /> Correct Response
                        </span>
                      ) : (
                        <span className="text-red-700 font-semibold bg-red-50 px-2.5 py-0.5 rounded border border-red-200 flex items-center gap-1">
                          <XCircle size={13} /> Incorrect Response
                        </span>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <p className="font-medium text-slate-900 text-sm leading-relaxed">{q.content}</p>

                    <div className="space-y-2 pt-1">
                      {q.question_options?.map((opt: any) => {
                        let bgClass = "bg-white border-slate-200 text-slate-700"
                        if (opt.is_correct) {
                          bgClass = "bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold"
                        } else if (studentAnswerId === opt.id && !opt.is_correct) {
                          bgClass = "bg-red-50 border-red-400 text-red-950 font-semibold"
                        }

                        return (
                          <div
                            key={opt.id}
                            className={`p-3 border rounded-[10px] text-xs sm:text-sm flex justify-between items-center ${bgClass}`}
                          >
                            <span>{opt.content}</span>
                            {opt.is_correct && (
                              <span className="text-[11px] text-emerald-700 font-bold bg-emerald-100/70 px-2 py-0.5 rounded">
                                Correct Choice
                              </span>
                            )}
                            {studentAnswerId === opt.id && !opt.is_correct && (
                              <span className="text-[11px] text-red-700 font-bold bg-red-100/70 px-2 py-0.5 rounded">
                                Your Choice
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>

                    {q.explanation && (
                      <div className="mt-4 p-4 bg-blue-50/70 text-blue-900 text-xs rounded-[10px] border border-blue-100 leading-relaxed">
                        <span className="font-bold text-blue-950 block mb-1">Step-by-Step ETS Explanation:</span>
                        {q.explanation}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}

