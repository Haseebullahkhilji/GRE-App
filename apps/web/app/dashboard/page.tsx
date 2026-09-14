import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { getPublishedCourses } from '@/services/studentService'
import { getStudentCourseProgress } from '@/services/analyticsService'
import { getUserPoints, getUserStreak, getUserBadges } from '@/services/gamificationService'
import { getRecommendedNext } from '@/services/personalizationService'
import { getUpcomingClasses } from '@/services/liveClassService'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Progress } from '@/components/ui/progress'
import { StudentNav } from '@/components/StudentNav'
import {
  Flame,
  Award,
  Zap,
  TrendingUp,
  Video,
  ArrowRight,
  Sparkles,
  Trophy,
  BookOpen,
  HelpCircle,
  ShoppingBag,
  CheckCircle2,
} from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const userId = user?.id || '11111111-1111-1111-1111-111111111111'

  const [courses, points, streak, badges, recommendation, liveClasses] = await Promise.all([
    getPublishedCourses(),
    getUserPoints(userId),
    getUserStreak(userId),
    getUserBadges(userId),
    getRecommendedNext(userId),
    getUpcomingClasses(),
  ])

  // Calculate progress for each course concurrently
  const coursesWithProgress = await Promise.all(
    (courses || []).map(async (course: any) => {
      let progress = 0
      if (user) {
        progress = await getStudentCourseProgress(user.id, course.id)
      }
      return { ...course, progress }
    })
  )

  const nextLiveClass = liveClasses[0]
  const earnedBadgesCount = badges.filter((b: any) => b.earned).length

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col selection:bg-blue-100 selection:text-blue-900">
      <StudentNav currentTab="dashboard" />

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              Welcome back, Scholar! 👋
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Keep your daily momentum alive. You are on track toward your target score!
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/store">
              <Button size="sm" className="bg-[#2563EB] hover:bg-blue-700 text-white font-semibold rounded-[8px] text-xs">
                <ShoppingBag className="w-3.5 h-3.5 mr-1.5" /> Explore Sub-Courses
              </Button>
            </Link>
          </div>
        </div>

        {/* 1. STREAK & GAMIFICATION STRIP (DESIGN.MD REGISTER) */}
        <section className="bg-white rounded-[20px] border border-slate-200/80 shadow-xs p-5 md:p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            {/* Daily Streak (Accent Token #D97706) */}
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 rounded-[14px] bg-amber-50 text-[#D97706] border border-amber-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <Flame size={26} className="fill-[#D97706]" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Daily Streak</div>
                <div className="text-xl font-heading font-bold text-slate-900">{streak.current_streak} Days</div>
                <div className="text-[10px] text-amber-700 font-medium">Keep it going today!</div>
              </div>
            </div>

            {/* XP Points */}
            <div className="flex items-center gap-3.5 pt-3 md:pt-0 md:pl-6">
              <div className="h-12 w-12 rounded-[14px] bg-amber-50 text-[#D97706] border border-amber-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <Zap size={24} className="fill-[#D97706]" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total XP</div>
                <div className="text-xl font-heading font-bold text-slate-900">{points} XP</div>
                <div className="text-[10px] text-slate-500 font-medium">+150 XP from quizzes</div>
              </div>
            </div>

            {/* Badges Earned */}
            <div className="flex items-center gap-3.5 pt-3 md:pt-0 md:pl-6">
              <div className="h-12 w-12 rounded-[14px] bg-blue-50 text-[#2563EB] border border-blue-100 flex items-center justify-center shrink-0 shadow-xs">
                <Award size={24} />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Badges Unlocked</div>
                <div className="text-xl font-heading font-bold text-slate-900">{earnedBadgesCount} / {badges.length}</div>
                <Link href="/learn/achievements" className="text-[10px] text-blue-600 font-semibold hover:underline">
                  View Badges &rarr;
                </Link>
              </div>
            </div>

            {/* Cohort Rank */}
            <div className="flex items-center gap-3.5 pt-3 md:pt-0 md:pl-6">
              <div className="h-12 w-12 rounded-[14px] bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shrink-0 shadow-xs">
                <Trophy size={24} />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Cohort Rank</div>
                <div className="text-xl font-heading font-bold text-emerald-700">Top 10%</div>
                <Link href="/learn/leaderboard" className="text-[10px] text-emerald-600 font-semibold hover:underline">
                  Leaderboard &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. RECOMMENDED NEXT STEP & LIVE SESSION GRID */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* AI Recommended Next Step */}
          <Card className="md:col-span-2 border-blue-200/80 bg-gradient-to-br from-blue-50/60 via-white to-white rounded-[20px] shadow-xs hover:border-blue-300 transition-all">
            <CardHeader className="pb-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-100/70 border border-blue-200 px-3 py-1 rounded-full w-fit mb-1">
                <Sparkles size={13} className="text-blue-600" /> Recommended Study Step
              </div>
              <CardTitle className="font-heading text-2xl font-bold text-slate-900">
                {recommendation.title}
              </CardTitle>
              <CardDescription className="text-slate-600 text-sm leading-relaxed">
                {recommendation.reason}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-blue-100 mt-2">
                <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                  <span className="flex items-center gap-1 text-slate-800 font-semibold">
                    <TrendingUp size={14} className="text-emerald-600" /> {recommendation.predicted_score_boost}
                  </span>
                  <span>⏱ ~{recommendation.estimated_minutes} min lesson</span>
                </div>
                <Link href={`/learn/lesson/${recommendation.lesson_id}`}>
                  <Button className="bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs rounded-[10px] flex items-center gap-1.5 shadow-sm shadow-blue-600/20">
                    Resume Lesson <ArrowRight size={15} />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Live Class Tile */}
          <Card className="border-slate-200 rounded-[20px] shadow-xs flex flex-col justify-between bg-white hover:border-slate-300 transition-all">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-50 border border-red-200/60 px-2.5 py-0.5 rounded-md">
                  <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" /> LIVE SESSION
                </span>
                <span className="text-xs text-slate-400 font-medium">Tonight, 6:00 PM</span>
              </div>
              <CardTitle className="font-heading text-lg font-bold text-slate-900 leading-snug">
                {nextLiveClass?.title || 'Quantitative Strategy & Traps'}
              </CardTitle>
              <CardDescription className="text-xs text-slate-500 mt-1">
                Faculty: <span className="font-medium text-slate-700">{nextLiveClass?.tutor_name || 'Senior GRE Faculty'}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <Link href="/learn/live-classes" className="w-full">
                <Button variant="outline" className="w-full border-blue-200 text-[#2563EB] hover:bg-blue-50 font-semibold text-xs rounded-[10px]">
                  <Video className="w-3.5 h-3.5 mr-1 text-red-500" /> Enter Live Class Room
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* 3. ENROLLED CURRICULUM SECTION */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold text-slate-900">Enrolled Courses</h2>
              <p className="text-sm text-slate-500">Pick up right where you left off or review practice quizzes.</p>
            </div>
            <Link href="/store" className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
              Browse all 44 sub-courses <ArrowRight size={13} />
            </Link>
          </div>

          {coursesWithProgress.length === 0 ? (
            <div className="bg-white rounded-[20px] border border-slate-200 p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-heading font-semibold text-lg text-slate-900">No Enrolled Courses Yet</h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  Explore our modular sub-courses starting at just Rs 2,500 or enroll in the Complete Masterclass to begin learning.
                </p>
              </div>
              <Link href="/store">
                <Button className="bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs rounded-[10px]">
                  Explore Course Catalog
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {coursesWithProgress.map((course: any) => (
                <Card key={course.id} className="flex flex-col bg-white border border-slate-200/90 shadow-xs rounded-[14px] hover:border-blue-300 transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                      <span className="font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                        {course.category || 'GRE Prep'}
                      </span>
                      <span>Verified Syllabus</span>
                    </div>
                    <CardTitle className="font-heading text-xl font-bold text-slate-900">{course.title}</CardTitle>
                    <CardDescription className="text-slate-500 text-xs line-clamp-2">{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-end space-y-5">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold text-slate-500">
                        <span>Course Completion</span>
                        <span className="text-slate-900 font-bold">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="w-full h-2.5 bg-slate-100 rounded-full" />
                    </div>
                    <div className="flex gap-3">
                      <Link href={`/learn/course/${course.id}`} className="flex-1">
                        <Button className="w-full bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs rounded-[10px] shadow-xs">
                          Continue Learning
                        </Button>
                      </Link>
                      <Link href="/learn/doubts">
                        <Button variant="outline" className="text-slate-700 text-xs font-semibold rounded-[10px] border-slate-300">
                          <HelpCircle className="w-3.5 h-3.5 mr-1 text-slate-500" /> Doubts
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

