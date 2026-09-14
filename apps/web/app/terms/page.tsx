import Link from 'next/link'
import { GraduationCap, ArrowLeft, FileCheck } from 'lucide-react'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[10px] bg-[#172554] text-white flex items-center justify-center font-bold text-sm shadow-xs">
              <GraduationCap size={18} />
            </div>
            <span className="font-heading font-bold text-base text-slate-900">GRE Tutoring</span>
          </Link>
          <Link href="/" className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
            <ArrowLeft size={13} /> Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-6">
        <div className="bg-white rounded-[20px] border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
          <div className="space-y-2 border-b border-slate-100 pb-6">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
              <FileCheck size={12} /> Service Agreement
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">Terms of Service</h1>
            <p className="text-xs text-slate-500">Last updated: September 2026 • Islamabad, Pakistan</p>
          </div>

          <section className="space-y-6 text-sm text-slate-600 leading-relaxed">
            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
              <p>By accessing or purchasing courses on our GRE tutoring platform, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please discontinue using the service.</p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">2. Account Security & Credential Sharing</h2>
              <p>Your subscription is strictly single-user. You may not share your account or video content with others. Sharing of login credentials will trigger automatic session termination and permanent account suspension without refund.</p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">3. Course Access & Intellectual Property</h2>
              <p>Upon successful settlement, you receive a non-transferable licence for 6 months personal study access. All video lectures, quiz explanations, and curriculum frameworks are protected intellectual property.</p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">4. Prohibited Conduct & DRM Protections</h2>
              <p>Screen-recording, downloading, ripping, or circumventing our video DRM encryption constitutes copyright infringement under Pakistani Cybercrime legislation and will be prosecuted accordingly.</p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">5. Service Availability & Scheduled Updates</h2>
              <p>We maintain 99.8% platform uptime. Necessary maintenance will be scheduled during low-traffic overnight hours and notified beforehand.</p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">6. Governing Law</h2>
              <p>These terms are governed by the laws of Pakistan. Any legal disputes shall be handled within the jurisdiction of Islamabad.</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

