'use client'

import { login, devLogin } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import Link from 'next/link'
import { useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { GraduationCap, ArrowRight, Sparkles } from 'lucide-react'

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    const result = await login(formData)
    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] p-4 selection:bg-blue-100 selection:text-blue-900">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="h-10 w-10 rounded-[10px] bg-[#172554] text-white flex items-center justify-center font-bold text-base group-hover:bg-[#2563EB] transition-colors shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="font-heading font-bold text-lg text-slate-900 tracking-tight block leading-tight">
                GRE Tutoring
              </span>
              <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider block">
                Academic Prep Portal
              </span>
            </div>
          </Link>
        </div>

        <Card className="w-full bg-white rounded-[20px] border border-slate-200/90 shadow-xs overflow-hidden">
          <CardHeader className="space-y-1.5 pb-4 pt-6 px-6">
            <CardTitle className="font-heading text-2xl font-bold text-slate-900">Sign in to your account</CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Access your enrolled GRE modules, quizzes, and study streak.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-6 pb-6 space-y-4">
            <form action={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription className="text-xs font-medium leading-relaxed">{error}</AlertDescription>
                </Alert>
              )}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-semibold text-slate-700">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="student@example.com"
                  required
                  className="bg-white border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:ring-blue-600 rounded-[8px] h-10"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-xs font-semibold text-slate-700">Password</Label>
                  <Link href="/forgot-password" className="text-xs font-medium text-blue-600 hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="bg-white border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:ring-blue-600 rounded-[8px] h-10"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs rounded-[10px] h-10 shadow-xs transition-colors"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign in to Dashboard'}
              </Button>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase">
                  <span className="bg-white px-2 text-slate-400 font-semibold tracking-wider">Developer Instant Access</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={() => devLogin()}
                className="w-full border border-blue-200 bg-blue-50/50 text-blue-700 hover:bg-blue-100 hover:text-blue-800 text-xs font-semibold rounded-[8px] h-9 transition-colors"
              >
                <Sparkles size={13} className="mr-1.5 text-blue-600" /> Instant Demo Student Login
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center border-t border-slate-100 bg-slate-50/50 py-4">
            <div className="text-xs text-slate-600">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="font-semibold text-blue-600 hover:underline">
                Create free account
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

