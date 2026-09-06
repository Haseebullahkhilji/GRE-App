import { getQuizResult } from '@/services/quizStudentService'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { CheckCircle, XCircle } from 'lucide-react'

export default async function QuizResultPage({ 
  params,
  searchParams
}: { 
  params: Promise<{ quizId: string }>,
  searchParams: Promise<{ attemptId?: string }>
}) {
  const { quizId } = await params
  const { attemptId } = await searchParams
  
  if (!attemptId) return <div>Invalid attempt</div>

  const result = await getQuizResult(attemptId)
  if (!result) return <div>Result not found</div>

  const percentage = Math.round((result.score / result.total_score) * 100)
  const isPassed = result.score >= (result.quizzes?.passing_score || 0)

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        
        <Card className="text-center py-8">
          <CardHeader>
            <CardTitle className="text-4xl mb-2">{result.score} / {result.total_score}</CardTitle>
            <div className={`text-xl font-bold ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
              {percentage}% - {isPassed ? 'Passed' : 'Failed'}
            </div>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard">
              <Button>Return to Dashboard</Button>
            </Link>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Review Answers</h2>
          {result.quizzes?.questions?.map((q: any, i: number) => {
            const studentAnswerId = result.answers[q.id]
            const correctOption = q.question_options?.find((o: any) => o.is_correct)
            const isCorrect = studentAnswerId === correctOption?.id

            return (
              <Card key={q.id} className={isCorrect ? 'border-green-200' : 'border-red-200'}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">Question {i + 1}</CardTitle>
                    {isCorrect ? (
                      <span className="text-green-600 flex items-center gap-1 text-sm font-bold"><CheckCircle size={16}/> Correct</span>
                    ) : (
                      <span className="text-red-600 flex items-center gap-1 text-sm font-bold"><XCircle size={16}/> Incorrect</span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="font-medium">{q.content}</p>
                  <div className="space-y-2">
                    {q.question_options?.map((opt: any) => {
                      let bgClass = "bg-white border-slate-200"
                      if (opt.is_correct) bgClass = "bg-green-50 border-green-500 font-medium"
                      else if (studentAnswerId === opt.id && !opt.is_correct) bgClass = "bg-red-50 border-red-500"
                      
                      return (
                        <div key={opt.id} className={`p-3 border rounded-md ${bgClass}`}>
                          {opt.content}
                          {studentAnswerId === opt.id && <span className="ml-2 text-xs opacity-60">(Your answer)</span>}
                        </div>
                      )
                    })}
                  </div>
                  {q.explanation && (
                    <div className="mt-4 p-4 bg-blue-50 text-blue-900 text-sm rounded-md border border-blue-100">
                      <span className="font-bold block mb-1">Explanation:</span> 
                      {q.explanation}
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
