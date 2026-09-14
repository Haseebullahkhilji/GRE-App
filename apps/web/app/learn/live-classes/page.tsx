import { getUpcomingClasses, LiveClass } from '@/services/liveClassService'
import { StudentNav } from '@/components/StudentNav'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Video, Calendar, Clock, User, Play, Radio, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default async function LiveClassesPage() {
  const classes = await getUpcomingClasses()
  const liveNow = classes.filter(c => c.status === 'LIVE')
  const upcoming = classes.filter(c => c.status === 'SCHEDULED')
  const completed = classes.filter(c => c.status === 'COMPLETED' || c.recording_url)

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <StudentNav currentTab="live-classes" />

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200/60 px-2.5 py-0.5 rounded-full mb-1">
              <Radio size={12} className="text-red-600 animate-pulse" /> Live Cohort Hub
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              Live Masterclasses & Workshops
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Participate in interactive faculty-led workshops, live problem solving, and access the complete video replay archive.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
              <CheckCircle2 size={14} className="text-emerald-600" /> Full Access Included
            </span>
          </div>
        </div>

        {/* Live Now Section */}
        {liveNow.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
              </span>
              Streaming Live Right Now
            </h2>

            <div className="grid gap-4">
              {liveNow.map(c => (
                <Card key={c.id} className="border-red-200 bg-gradient-to-r from-red-50/60 via-white to-white rounded-[20px] shadow-xs overflow-hidden">
                  <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-red-600 text-white shadow-xs">
                        <Radio size={12} /> Interactive Room Active
                      </div>
                      <h3 className="font-heading text-xl font-bold text-slate-900">{c.title}</h3>
                      <p className="text-slate-600 text-xs sm:text-sm max-w-2xl leading-relaxed">{c.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 pt-1">
                        <span className="flex items-center gap-1">
                          <User size={14} className="text-slate-400" /> {c.tutor_name}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} className="text-slate-400" /> Scheduled: {new Date(c.scheduled_start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(c.scheduled_end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <span className="text-red-700 font-semibold bg-red-50 px-2 py-0.5 rounded">Chat & Whiteboard Active</span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-[10px] px-6 shadow-sm shadow-red-500/20 flex items-center gap-2 w-full md:w-auto h-10">
                        <Radio size={14} className="animate-spin" /> Enter Classroom Now
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Upcoming Scheduled Classes */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-slate-900 flex items-center gap-2">
              <Calendar size={18} className="text-blue-600" />
              Upcoming Live Schedule
            </h2>
            <span className="text-xs text-slate-500">{upcoming.length} Sessions Planned</span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {upcoming.map(c => (
              <Card key={c.id} className="bg-white border-slate-200 hover:border-blue-300 rounded-[14px] shadow-xs transition-all flex flex-col justify-between">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start gap-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                      <Clock size={12} /> {new Date(c.scheduled_start).toLocaleDateString([], { month: 'short', day: 'numeric' })} at {new Date(c.scheduled_start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="text-xs font-medium text-slate-400">90 Mins</span>
                  </div>
                  <CardTitle className="font-heading text-base sm:text-lg font-bold text-slate-900 mt-2">{c.title}</CardTitle>
                  <CardDescription className="text-slate-600 text-xs leading-relaxed">{c.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0 flex items-center justify-between border-t border-slate-100 mt-2 pt-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <User size={13} className="text-slate-400" />
                    <span>{c.tutor_name}</span>
                  </div>
                  <Button variant="outline" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 border-blue-200 text-xs font-semibold rounded-[8px]">
                    Set Reminder
                  </Button>
                </CardContent>
              </Card>
            ))}

            {upcoming.length === 0 && (
              <div className="col-span-2 text-center py-12 bg-white rounded-[14px] border border-dashed border-slate-200 text-xs text-slate-500">
                No upcoming live classes currently scheduled. Check back soon or browse the replay vault.
              </div>
            )}
          </div>
        </section>

        {/* Session Replays / Video Recordings */}
        <section className="space-y-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-slate-900 flex items-center gap-2">
              <Play size={18} className="text-[#D97706]" />
              Class Replay Vault
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Review previous sessions anytime with full synchronized chapter breakdowns.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {completed.map(c => (
              <Card key={c.id} className="bg-white border-slate-200 hover:border-slate-300 rounded-[14px] shadow-xs transition-all overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="bg-slate-900 h-36 flex items-center justify-center relative group cursor-pointer">
                    <div className="h-11 w-11 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play size={20} className="fill-slate-900 ml-0.5" />
                    </div>
                    <span className="absolute bottom-2 right-2 bg-black/75 text-white text-[10px] px-2 py-0.5 rounded font-mono">
                      Recorded
                    </span>
                  </div>
                  <CardHeader className="p-4 pb-2">
                    <CardTitle className="font-heading text-sm font-bold text-slate-900 leading-snug">{c.title}</CardTitle>
                    <CardDescription className="text-xs text-slate-500 mt-1 line-clamp-2">{c.description}</CardDescription>
                  </CardHeader>
                </div>
                <CardContent className="p-4 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{c.tutor_name}</span>
                  <span className="text-blue-600 font-semibold hover:underline cursor-pointer flex items-center gap-1">
                    Watch Replay <ExternalLink size={12} />
                  </span>
                </CardContent>
              </Card>
            ))}

            {completed.length === 0 && (
              <div className="col-span-3 text-center py-12 bg-white rounded-[14px] border border-dashed border-slate-200 text-xs text-slate-500">
                Session replays will appear here following scheduled broadcasts.
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

