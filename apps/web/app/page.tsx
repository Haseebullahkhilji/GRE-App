import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BookOpen, ShieldCheck, Zap, BarChart2 } from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'Comprehensive GRE Curriculum',
    description: 'Structured courses covering Verbal, Quantitative, and Analytical Writing — built by experts.',
  },
  {
    icon: Zap,
    title: 'Adaptive Practice Quizzes',
    description: 'Test your knowledge after every lesson with scored quizzes and detailed explanations.',
  },
  {
    icon: BarChart2,
    title: 'Real-Time Progress Tracking',
    description: 'Your dashboard shows exactly how far you have come and what to focus on next.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Private',
    description: 'Your data is protected with enterprise-grade Row Level Security and encrypted video delivery.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Nav */}
      <header className="border-b px-6 py-4 flex items-center justify-between">
        <div className="font-black text-xl text-slate-900">GRE Tutoring</div>
        <nav className="flex items-center gap-4">
          <Link href="/login" className="text-sm text-slate-600 hover:text-slate-900">Login</Link>
          <Link href="/register">
            <Button size="sm">Get Started</Button>
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-4 py-24 text-center">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium border border-blue-100">
            🇵🇰 Pakistan's premier online GRE prep
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
            Ace the GRE.<br />
            <span className="text-blue-600">Study smarter.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-lg mx-auto">
            Expert-led video lessons, adaptive quizzes, and real-time progress tracking — all in one platform built for Pakistani students.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/register">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-base px-8">
                Start Learning Today
              </Button>
            </Link>
            <Link href="/store">
              <Button size="lg" variant="outline" className="text-base px-8">
                Browse Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Everything you need to succeed</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4 items-start">
                <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                  <f.icon className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{f.title}</h3>
                  <p className="text-slate-500 text-sm mt-1">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center bg-blue-600">
        <div className="max-w-xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold text-white">Ready to start your GRE journey?</h2>
          <p className="text-blue-100">Join thousands of students preparing for success.</p>
          <Link href="/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 text-base px-8">
              Create Free Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-6 py-8 text-center text-sm text-slate-400">
        <div className="flex flex-wrap justify-center gap-6 mb-4">
          <Link href="/privacy" className="hover:text-slate-600">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-slate-600">Terms of Service</Link>
          <Link href="/refund" className="hover:text-slate-600">Refund Policy</Link>
        </div>
        <p>&copy; {new Date().getFullYear()} GRE Tutoring. All rights reserved.</p>
      </footer>
    </div>
  )
}
