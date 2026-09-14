'use client'

import { useState } from 'react'
import { DoubtThread } from '@/services/doubtResolutionService'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  HelpCircle,
  Sparkles,
  UserCheck,
  Send,
  CheckCircle2,
  Clock,
  MessageSquare,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { submitDoubtAction } from './actions'

interface DoubtsClientProps {
  initialThreads: DoubtThread[]
}

export function DoubtsClient({ initialThreads }: DoubtsClientProps) {
  const [threads, setThreads] = useState<DoubtThread[]>(initialThreads)
  const [expandedThreadId, setExpandedThreadId] = useState<string | null>(initialThreads[0]?.id || null)
  const [title, setTitle] = useState('')
  const [question, setQuestion] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'AI_ANSWERED' | 'RESOLVED'>('ALL')

  async function handlePostDoubt(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !question.trim()) return

    setIsSubmitting(true)
    const formData = new FormData()
    formData.append('title', title)
    formData.append('question', question)

    try {
      const res = await submitDoubtAction(formData)
      if (res.success && res.thread) {
        setThreads([res.thread, ...threads])
        setExpandedThreadId(res.thread.id)
        setTitle('')
        setQuestion('')
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const filteredThreads = threads.filter(t => {
    if (activeFilter === 'ALL') return true
    return t.status === activeFilter
  })

  return (
    <div className="space-y-8 font-body">
      {/* Ask a Doubt Form Card */}
      <div className="bg-white rounded-[20px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50/80 to-slate-50 border-b border-slate-100 p-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2563EB] uppercase tracking-wider mb-1.5">
            <Sparkles size={14} /> Instant AI Reasoning & Tutor Escalation
          </div>
          <h2 className="text-xl font-bold font-heading text-[#172554]">
            Have a question on a GRE problem or concept?
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Submit your doubt below. Our fine-tuned GRE AI provides an immediate step-by-step breakdown within seconds, followed by verified human faculty review.
          </p>
        </div>
        <div className="p-6">
          <form onSubmit={handlePostDoubt} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Topic / Problem Context
              </label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Rate-Time-Distance Problem with variable wind speeds (Quant Hard)"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Your Question or Confusion
              </label>
              <textarea
                value={question}
                onChange={e => setQuestion(e.target.value)}
                placeholder="Describe your reasoning steps and where you got stuck or which answer choices you are deliberating between..."
                rows={3}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
              />
            </div>
            <div className="flex justify-end pt-1">
              <Button
                type="submit"
                disabled={isSubmitting || !title || !question}
                className="bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-6 rounded-xl flex items-center gap-2 transition-colors shadow-sm"
              >
                <Send size={15} />
                {isSubmitting ? 'Generating AI Breakdown...' : 'Submit Doubt'}
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Doubts Feed & Filters */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-xl font-bold font-heading text-[#172554] flex items-center gap-2">
            <MessageSquare size={20} className="text-[#2563EB]" />
            Active Doubt Threads
          </h2>
          <div className="flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-xl text-xs font-semibold text-slate-600 self-start border border-slate-200/60">
            <button
              onClick={() => setActiveFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeFilter === 'ALL' ? 'bg-white text-slate-900 shadow-sm font-bold' : 'hover:text-slate-900'
              }`}
            >
              All Doubts ({threads.length})
            </button>
            <button
              onClick={() => setActiveFilter('AI_ANSWERED')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeFilter === 'AI_ANSWERED' ? 'bg-white text-slate-900 shadow-sm font-bold' : 'hover:text-slate-900'
              }`}
            >
              AI Answered
            </button>
            <button
              onClick={() => setActiveFilter('RESOLVED')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeFilter === 'RESOLVED' ? 'bg-white text-slate-900 shadow-sm font-bold' : 'hover:text-slate-900'
              }`}
            >
              Tutor Resolved
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredThreads.map(t => {
            const isExpanded = expandedThreadId === t.id
            return (
              <div key={t.id} className="bg-white rounded-[16px] border border-slate-200 shadow-sm overflow-hidden transition-all">
                <div
                  onClick={() => setExpandedThreadId(isExpanded ? null : t.id)}
                  className="p-5 flex items-start justify-between gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          t.status === 'RESOLVED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-blue-100 text-[#2563EB]'
                        }`}
                      >
                        {t.status === 'RESOLVED' ? (
                          <>
                            <CheckCircle2 size={12} /> Tutor Resolved
                          </>
                        ) : (
                          <>
                            <Sparkles size={12} /> AI Answered
                          </>
                        )}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(t.created_at).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="font-bold font-heading text-slate-900 text-base">{t.title}</h3>
                    <p className="text-sm text-slate-600 line-clamp-1">{t.question}</p>
                  </div>

                  <div className="flex items-center gap-3 text-slate-400 shrink-0 mt-1">
                    <span className="text-xs font-medium hidden sm:inline text-slate-500">
                      {t.messages.length} message{t.messages.length > 1 ? 's' : ''}
                    </span>
                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </div>

                {isExpanded && (
                  <div className="bg-slate-50/70 border-t border-slate-100 p-5 space-y-4">
                    <div className="space-y-3">
                      {t.messages.map(m => (
                        <div
                          key={m.id}
                          className={`p-4 rounded-xl text-sm ${
                            m.is_ai_response
                              ? 'bg-blue-50/90 border border-blue-200/80 text-blue-950 ml-3'
                              : m.sender_name.includes('Tutor')
                              ? 'bg-emerald-50 border border-emerald-200 text-emerald-950 ml-3'
                              : 'bg-white border border-slate-200 text-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div className="flex items-center gap-1.5 font-bold text-xs">
                              {m.is_ai_response ? (
                                <span className="flex items-center gap-1 text-[#2563EB]">
                                  <Sparkles size={13} /> {m.sender_name}
                                </span>
                              ) : m.sender_name.includes('Tutor') ? (
                                <span className="flex items-center gap-1 text-emerald-700">
                                  <UserCheck size={13} /> {m.sender_name}
                                </span>
                              ) : (
                                <span className="text-slate-700">{m.sender_name}</span>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-400">
                              {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="leading-relaxed whitespace-pre-line text-xs sm:text-sm">{m.message}</p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-200/60">
                      <span>Thread status: <strong className="text-slate-700">{t.status}</strong></span>
                      <span className="text-[#2563EB] font-semibold cursor-pointer hover:underline">
                        Reply to thread
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
