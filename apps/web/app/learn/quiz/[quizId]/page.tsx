import { getQuizForStudent } from '@/services/quizStudentService'
import { submitQuizAction } from '../actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'

export default async function QuizPlayerPage({ params }: { params: Promise<{ quizId: string }> }) {
  const { quizId } = await params
  const quiz = await getQuizForStudent(quizId)

  if (!quiz) return <div>Quiz not found</div>

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">{quiz.title}</h1>
          <p className="text-slate-600 mt-2">{quiz.description}</p>
        </header>

        <form action={async (f) => { 'use server'; await submitQuizAction(quiz.id, f) }} className="space-y-8">
          {quiz.questions?.map((q: any, i: number) => (
            <Card key={q.id}>
              <CardHeader>
                <CardTitle className="text-lg flex justify-between">
                  <span>Question {i + 1}</span>
                  <span className="text-sm font-normal text-slate-500">{q.points} pt</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="font-medium text-[16px]">{q.content}</p>
                <RadioGroup name={`q_${q.id}`} className="space-y-2">
                  {q.question_options?.map((opt: any) => (
                    <div key={opt.id} className="flex items-center space-x-2 border p-3 rounded-md hover:bg-slate-50 transition-colors">
                      <RadioGroupItem value={opt.id} id={`opt_${opt.id}`} />
                      <Label htmlFor={`opt_${opt.id}`} className="flex-1 cursor-pointer">{opt.content}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          ))}

          {quiz.questions?.length > 0 ? (
            <div className="sticky bottom-4 bg-white p-4 border rounded-lg shadow-lg flex justify-between items-center">
              <span className="text-sm text-slate-500">Ensure all questions are answered before submitting.</span>
              <Button type="submit" size="lg" className="bg-blue-600 hover:bg-blue-700">Submit Quiz</Button>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 bg-white rounded-lg border border-dashed">
              No questions in this quiz.
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
