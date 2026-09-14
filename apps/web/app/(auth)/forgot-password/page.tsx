'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import Link from 'next/link'
import { useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { createClient } from '@/lib/supabase/client'
import { GraduationCap, ArrowLeft, Mail } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    })

    if (error) {
      setError(error.message)
    } else {
      setSuccess(true)
    }
    setLoading(false)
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
            <CardTitle className="font-heading text-2xl font-bold text-slate-900">Reset your password</CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Enter your registered email address and we will dispatch a secure recovery link.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-6 pb-6 space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription className="text-xs font-medium leading-relaxed">{error}</AlertDescription>
                </Alert>
              )}
              {success && (
                <Alert variant="success">
                  <AlertDescription className="text-xs font-medium leading-relaxed">
                    Password reset link sent! Check your inbox or spam folder.
                  </AlertDescription>
                </Alert>
              )}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-semibold text-slate-700">Registered Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="student@example.com"
                  required
                  className="bg-white border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:ring-blue-600 rounded-[8px] h-10"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs rounded-[10px] h-10 shadow-xs transition-colors"
                disabled={loading}
              >
                {loading ? 'Sending Recovery Link...' : 'Send Recovery Link'}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center border-t border-slate-100 bg-slate-50/50 py-4">
            <div className="text-xs text-slate-600 flex items-center gap-1">
              Remember your password?{' '}
              <Link href="/login" className="font-semibold text-blue-600 hover:underline">
                Sign in
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

