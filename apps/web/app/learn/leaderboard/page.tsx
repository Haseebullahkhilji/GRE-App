import { getLeaderboard } from '@/services/gamificationService'
import { StudentNav } from '@/components/StudentNav'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Trophy, Medal, Flame, Zap, TrendingUp, Users, Target, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default async function LeaderboardPage() {
  const entries = await getLeaderboard()

  const top3 = entries.slice(0, 3)
  const remaining = entries.slice(3)
  const userEntry = entries.find(e => e.is_current_user) || entries[3]

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <StudentNav currentTab="leaderboard" />

      <main className="flex-1 max-w-5xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full mb-1">
              <Trophy size={12} className="text-emerald-600" /> Peer Study Cohort
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              Weekly Cohort Leaderboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Friendly competition among active GRE test takers in your study group. Scores reset every Sunday midnight.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Users size={13} /> 128 Active Scholars this Week
            </span>
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end pt-2">
          {/* Rank 2 (Silver) */}
          {top3[1] && (
            <Card className="border-slate-200 bg-white rounded-[20px] shadow-xs order-2 md:order-1 text-center p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-300" />
              <div className="h-16 w-16 mx-auto rounded-full bg-slate-100 border-2 border-slate-300 flex items-center justify-center mb-3">
                <Medal size={28} className="text-slate-400" />
              </div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 mb-2">
                2nd Place • Silver
              </span>
              <h3 className="font-heading font-bold text-slate-900 text-base">{top3[1].user_name}</h3>
              <p className="text-2xl font-heading font-bold text-slate-800 mt-1">
                {top3[1].score} <span className="text-xs font-normal text-slate-400">XP</span>
              </p>
            </Card>
          )}

          {/* Rank 1 (Gold - Highest) */}
          {top3[0] && (
            <Card className="border-amber-300/80 bg-gradient-to-b from-amber-50/60 to-white rounded-[20px] shadow-md order-1 md:order-2 text-center p-8 relative overflow-hidden transform md:-translate-y-3">
              <div className="absolute top-0 left-0 right-0 h-2 bg-[#D97706]" />
              <div className="h-20 w-20 mx-auto rounded-full bg-amber-100 border-4 border-amber-300 flex items-center justify-center mb-3 shadow-inner">
                <Trophy size={36} className="text-[#D97706]" />
              </div>
              <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-bold bg-amber-200/80 text-amber-950 mb-2 border border-amber-300">
                🏆 Cohort Champion
              </span>
              <h3 className="font-heading font-bold text-slate-900 text-lg">{top3[0].user_name}</h3>
              <p className="text-3xl font-heading font-bold text-[#D97706] mt-1">
                {top3[0].score} <span className="text-xs font-normal text-amber-700">XP</span>
              </p>
            </Card>
          )}

          {/* Rank 3 (Bronze) */}
          {top3[2] && (
            <Card className="border-amber-200/60 bg-white rounded-[20px] shadow-xs order-3 md:order-3 text-center p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-amber-600/60" />
              <div className="h-16 w-16 mx-auto rounded-full bg-amber-50 border-2 border-amber-400 flex items-center justify-center mb-3">
                <Medal size={28} className="text-amber-700" />
              </div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 mb-2 border border-amber-200">
                3rd Place • Bronze
              </span>
              <h3 className="font-heading font-bold text-slate-900 text-base">{top3[2].user_name}</h3>
              <p className="text-2xl font-heading font-bold text-slate-800 mt-1">
                {top3[2].score} <span className="text-xs font-normal text-slate-400">XP</span>
              </p>
            </Card>
          )}
        </div>

        {/* Current Student Position Banner */}
        {userEntry && (
          <div className="bg-[#172554] rounded-[20px] p-5 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-[12px] bg-white/15 flex items-center justify-center font-heading font-bold text-lg text-white">
                #{userEntry.rank}
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">Your Current Standings</div>
                <div className="font-heading text-lg font-bold text-white">{userEntry.user_name}</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-[11px] text-blue-200">Weekly Score</div>
                <div className="font-heading text-2xl font-bold">{userEntry.score} XP</div>
              </div>
              <div className="h-10 w-px bg-white/20 hidden sm:block" />
              <div className="text-right">
                <div className="text-[11px] text-blue-200">Cohort Percentile</div>
                <div className="font-heading text-lg font-bold text-emerald-300">Top 10%</div>
              </div>
            </div>
          </div>
        )}

        {/* Full Table */}
        <Card className="border-slate-200 rounded-[14px] overflow-hidden bg-white shadow-xs">
          <CardHeader className="border-b border-slate-100 bg-slate-50/70 p-4 px-6">
            <CardTitle className="font-heading text-sm font-bold text-slate-800">Complete Leaderboard Standings</CardTitle>
          </CardHeader>
          <div className="divide-y divide-slate-100">
            {entries.map(entry => (
              <div
                key={entry.rank}
                className={`p-4 px-6 flex items-center justify-between transition-colors ${
                  entry.is_current_user
                    ? 'bg-blue-50/70 font-semibold'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold ${
                      entry.rank === 1
                        ? 'bg-amber-100 text-amber-800'
                        : entry.rank === 2
                        ? 'bg-slate-200 text-slate-700'
                        : entry.rank === 3
                        ? 'bg-amber-50 text-amber-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {entry.rank}
                  </span>
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-slate-900">{entry.user_name}</span>
                    {entry.is_current_user && (
                      <span className="ml-2 inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-[#2563EB] text-white uppercase tracking-wider">
                        You
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <Zap size={14} className="text-[#D97706] fill-[#D97706]" />
                  <span className="font-mono font-bold text-xs sm:text-sm text-slate-900">{entry.score} XP</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  )
}

