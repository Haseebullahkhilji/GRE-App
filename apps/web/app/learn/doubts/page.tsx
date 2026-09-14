import { getDoubtThreads } from '@/services/doubtResolutionService'
import { StudentNav } from '@/components/StudentNav'
import { DoubtsClient } from './DoubtsClient'
import { HelpCircle, Sparkles } from 'lucide-react'

export default async function DoubtsPage() {
  const threads = await getDoubtThreads()

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <StudentNav currentTab="doubts" />

      <main className="flex-1 max-w-5xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full mb-1">
              <Sparkles size={12} className="text-blue-600" /> Academic Doubt Resolution
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              Doubt Box & 1-on-1 Faculty Desk
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Ask questions on any GRE problem or theoretical hurdle. Instant AI guidance with certified faculty escalation.
            </p>
          </div>
        </div>

        {/* Client Interactive Area */}
        <DoubtsClient initialThreads={threads} />
      </main>
    </div>
  )
}

