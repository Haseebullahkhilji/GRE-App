import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { logout } from '@/app/(auth)/actions'
import { Video, HelpCircle, Award, Trophy, ShoppingBag, BookOpen, GraduationCap, ArrowLeft } from 'lucide-react'

interface StudentNavProps {
  currentTab?: 'dashboard' | 'live-classes' | 'doubts' | 'achievements' | 'leaderboard'
}

export function StudentNav({ currentTab }: StudentNavProps) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-4 sm:px-6 py-3 shadow-xs">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 lg:gap-6">
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              title="Back to Landing Page"
              aria-label="Back to Landing Page"
              className="h-9 px-2.5 rounded-[10px] border border-slate-200 bg-slate-50/80 hover:bg-slate-100 hover:border-slate-300 text-slate-600 hover:text-[#2563EB] transition-all flex items-center gap-1.5 shadow-2xs group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5 text-slate-500 group-hover:text-[#2563EB]" />
              <span className="hidden sm:inline text-xs font-semibold">Home</span>
            </Link>

            <Link href="/dashboard" className="flex items-center gap-2.5 group">
              <div className="h-9 w-9 rounded-[10px] bg-[#172554] text-white flex items-center justify-center font-bold text-sm group-hover:bg-[#2563EB] transition-colors shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="font-heading font-bold text-base sm:text-lg text-slate-900 tracking-tight block leading-tight">
                  GRE Tutoring
                </span>
                <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider block">
                  Learner Portal
                </span>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-1.5 text-xs sm:text-sm font-medium">
            <Link
              href="/dashboard"
              className={`px-3 py-1.5 rounded-[8px] flex items-center gap-1.5 transition-colors ${
                currentTab === 'dashboard'
                  ? 'bg-blue-50 text-[#2563EB] font-semibold border border-blue-100'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <BookOpen size={15} className={currentTab === 'dashboard' ? 'text-[#2563EB]' : 'text-slate-500'} />
              Dashboard
            </Link>
            <Link
              href="/learn/live-classes"
              className={`px-3 py-1.5 rounded-[8px] flex items-center gap-1.5 transition-colors ${
                currentTab === 'live-classes'
                  ? 'bg-blue-50 text-[#2563EB] font-semibold border border-blue-100'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Video size={15} className="text-red-500" />
              Live Classes
            </Link>
            <Link
              href="/learn/doubts"
              className={`px-3 py-1.5 rounded-[8px] flex items-center gap-1.5 transition-colors ${
                currentTab === 'doubts'
                  ? 'bg-blue-50 text-[#2563EB] font-semibold border border-blue-100'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <HelpCircle size={15} className="text-blue-500" />
              Doubt Box
            </Link>
            <Link
              href="/learn/achievements"
              className={`px-3 py-1.5 rounded-[8px] flex items-center gap-1.5 transition-colors ${
                currentTab === 'achievements'
                  ? 'bg-amber-50 text-[#D97706] font-semibold border border-amber-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Award size={15} className="text-[#D97706]" />
              Badges
            </Link>
            <Link
              href="/learn/leaderboard"
              className={`px-3 py-1.5 rounded-[8px] flex items-center gap-1.5 transition-colors ${
                currentTab === 'leaderboard'
                  ? 'bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Trophy size={15} className="text-emerald-600" />
              Leaderboard
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/store">
            <Button variant="outline" size="sm" className="flex items-center gap-1.5 text-xs font-semibold rounded-[8px] border-slate-300 hover:border-blue-600 hover:text-blue-600">
              <ShoppingBag size={14} /> Course Store
            </Button>
          </Link>
          <form action={logout}>
            <Button variant="ghost" size="sm" type="submit" className="text-xs font-semibold text-slate-600 hover:text-slate-900">
              Sign out
            </Button>
          </form>
        </div>
      </div>
    </header>
  )
}

