import { getUserBadges, getUserPoints, getUserStreak } from '@/services/gamificationService'
import { createClient } from '@/lib/supabase/server'
import { StudentNav } from '@/components/StudentNav'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  Award,
  Flame,
  Zap,
  Lock,
  CheckCircle,
  Trophy,
  Sparkles,
  BookOpen,
  Calculator,
  Play,
} from 'lucide-react'

export default async function AchievementsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const userId = user?.id || '11111111-1111-1111-1111-111111111111'

  const [badges, points, streak] = await Promise.all([
    getUserBadges(userId),
    getUserPoints(userId),
    getUserStreak(userId),
  ])

  const earnedBadges = badges.filter(b => b.earned)
  const lockedBadges = badges.filter(b => !b.earned)

  // Next level calculation: Level = Math.floor(points / 250) + 1
  const currentLevel = Math.floor(points / 250) + 1
  const currentLevelBaseXP = (currentLevel - 1) * 250
  const nextLevelXP = currentLevel * 250
  const levelProgress = Math.min(100, Math.round(((points - currentLevelBaseXP) / 250) * 100))

  function getBadgeIcon(iconName: string, earned: boolean) {
    const iconClass = earned ? 'text-amber-600' : 'text-slate-400'
    switch (iconName) {
      case 'play':
        return <Play size={24} className={iconClass} />
      case 'zap':
        return <Zap size={24} className={earned ? 'fill-amber-500 text-amber-600' : iconClass} />
      case 'flame':
        return <Flame size={24} className={earned ? 'fill-orange-500 text-orange-600' : iconClass} />
      case 'calculator':
        return <Calculator size={24} className={iconClass} />
      case 'book':
        return <BookOpen size={24} className={iconClass} />
      default:
        return <Award size={24} className={iconClass} />
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <StudentNav currentTab="achievements" />

      <main className="flex-1 max-w-6xl mx-auto w-full p-6 md:p-8 space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <span className="p-2 rounded-xl bg-amber-100 text-amber-600 inline-flex">
                <Award size={28} />
              </span>
              Achievements & Badges
            </h1>
            <p className="text-slate-600 mt-1">
              Track your milestones, maintain learning streaks, and unlock master badges across your GRE journey.
            </p>
          </div>
        </div>

        {/* Gamification Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Level Progress */}
          <Card className="border-amber-200 bg-gradient-to-br from-amber-50/60 via-white to-white shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Mastery Level</span>
                <span className="h-7 px-2.5 rounded-full bg-amber-100 text-amber-800 text-xs font-black flex items-center">
                  Level {currentLevel}
                </span>
              </div>
              <CardTitle className="text-2xl font-black text-slate-900 mt-1">{points} XP</CardTitle>
              <CardDescription className="text-xs text-slate-500">
                {nextLevelXP - points} XP needed to reach Level {currentLevel + 1}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-2">
              <Progress value={levelProgress} className="h-2.5 bg-amber-100" />
              <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                <span>{currentLevelBaseXP} XP</span>
                <span>{nextLevelXP} XP</span>
              </div>
            </CardContent>
          </Card>

          {/* Daily Streak Card */}
          <Card className="border-orange-200 bg-gradient-to-br from-orange-50/60 via-white to-white shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-700">Daily Momentum</span>
                <span className="h-7 px-2.5 rounded-full bg-orange-100 text-orange-800 text-xs font-black flex items-center gap-1">
                  <Flame size={14} className="fill-orange-500" /> On Track
                </span>
              </div>
              <CardTitle className="text-2xl font-black text-slate-900 mt-1">
                {streak.current_streak} Day Streak
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Personal best: {streak.longest_streak} consecutive days
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-xs text-slate-600 bg-orange-100/50 p-2.5 rounded-lg border border-orange-100">
                Practice any quiz or watch a 5-minute video every day to preserve your streak multiplier!
              </p>
            </CardContent>
          </Card>

          {/* Badges Count Card */}
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50/60 via-white to-white shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Badge Collection</span>
                <span className="h-7 px-2.5 rounded-full bg-blue-100 text-blue-800 text-xs font-black flex items-center">
                  {earnedBadges.length} / {badges.length}
                </span>
              </div>
              <CardTitle className="text-2xl font-black text-slate-900 mt-1">
                {Math.round((earnedBadges.length / Math.max(1, badges.length)) * 100)}% Unlocked
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                {lockedBadges.length} more badges waiting to be claimed
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex gap-1.5 overflow-hidden">
                {badges.map(b => (
                  <div
                    key={b.id}
                    className={`h-8 flex-1 rounded-md flex items-center justify-center text-xs font-bold ${
                      b.earned ? 'bg-amber-400 text-amber-950' : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    {b.earned ? '✓' : '•'}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Earned Badges Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-1">
            <h2 className="font-heading text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles size={18} className="text-[#D97706]" />
              Unlocked Badges ({earnedBadges.length})
            </h2>
            <span className="text-xs text-slate-500 font-medium">Milestones Achieved</span>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {earnedBadges.map(badge => (
              <Card key={badge.id} className="border-amber-200/80 bg-white rounded-[14px] shadow-xs hover:shadow-md transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none">
                  <div className="absolute transform rotate-45 bg-[#D97706] text-white text-[9px] font-bold py-0.5 right-[-35px] top-[18px] w-[120px] text-center shadow-xs">
                    UNLOCKED
                  </div>
                </div>
                <CardHeader className="p-5 pb-3">
                  <div className="h-14 w-14 rounded-[14px] bg-amber-50 border border-amber-200/70 flex items-center justify-center mb-3 text-[#D97706] shadow-xs">
                    {getBadgeIcon(badge.icon, true)}
                  </div>
                  <CardTitle className="font-heading text-base font-bold text-slate-900">{badge.title}</CardTitle>
                  <CardDescription className="text-xs text-slate-600 mt-1 leading-relaxed">{badge.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-5 pt-0 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1 text-emerald-700 font-semibold pt-3">
                    <CheckCircle size={13} /> Active in Profile
                  </span>
                  <span className="font-mono text-[11px] font-bold text-slate-700 pt-3">
                    +{badge.points_required || 100} XP
                  </span>
                </CardContent>
              </Card>
            ))}

            {earnedBadges.length === 0 && (
              <div className="col-span-3 text-center py-10 bg-white rounded-[14px] border border-dashed border-slate-200 text-xs text-slate-500">
                Complete lessons and take quizzes to unlock your first achievement badge!
              </div>
            )}
          </div>
        </section>

        {/* Locked Badges Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-1">
            <h2 className="font-heading text-lg font-bold text-slate-500 flex items-center gap-2">
              <Lock size={18} className="text-slate-400" />
              Locked Badges ({lockedBadges.length})
            </h2>
            <span className="text-xs text-slate-400 font-medium">Next Milestone Targets</span>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {lockedBadges.map(badge => (
              <Card key={badge.id} className="border-slate-200 bg-slate-50/50 rounded-[14px] opacity-75 hover:opacity-100 transition-opacity">
                <CardHeader className="p-5 pb-3">
                  <div className="h-14 w-14 rounded-[14px] bg-slate-200/80 flex items-center justify-center mb-3 text-slate-400">
                    <Lock size={20} />
                  </div>
                  <CardTitle className="font-heading text-base font-bold text-slate-700">{badge.title}</CardTitle>
                  <CardDescription className="text-xs text-slate-400 mt-1 leading-relaxed">{badge.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-5 pt-0 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-400">
                  <span className="pt-3">How to unlock:</span>
                  <span className="font-mono text-[11px] font-bold text-slate-500 pt-3">+{badge.points_required || 100} XP</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
