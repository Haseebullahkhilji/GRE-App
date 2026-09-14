import Link from 'next/link'
import { ArrowLeft, ShieldCheck, RefreshCw, AlertCircle, Mail } from 'lucide-react'

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-[#172554] text-white py-14 px-4 border-b border-blue-900/50">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white text-sm font-medium transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 text-xs font-semibold tracking-wide uppercase mb-3">
            <RefreshCw className="w-3.5 h-3.5" /> Guarantee Policy
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight">Refund & Guarantee Policy</h1>
          <p className="text-blue-200 mt-2 text-sm">Last updated: September 2026 &bull; Fair and transparent terms for GRE candidates</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-[20px] border border-slate-200 shadow-sm p-8 sm:p-12 space-y-10 font-body text-slate-700 leading-relaxed">
          
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
            <div className="text-xs sm:text-sm text-blue-900 leading-relaxed">
              <strong className="font-semibold">Candidate Confidence Commitment:</strong> We want you to feel completely confident preparing for the GRE with our platform. If our curriculum is not the right fit, we provide a clear, fair 7-day refund guarantee.
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-heading text-[#172554] flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center text-xs font-bold">1</span>
              7-Day Refund Window
            </h2>
            <p>
              You may request a 100% refund within <strong>7 calendar days</strong> of your initial purchase date, provided you have accessed fewer than <strong>20% of the lessons or question banks</strong> in the purchased course.
            </p>
            <p className="text-sm text-slate-500">
              This window provides ample opportunity to inspect our video lessons, practice drill interface, and study plans without risk.
            </p>
          </section>

          <section className="space-y-3 border-t border-slate-100 pt-8">
            <h2 className="text-xl font-bold font-heading text-[#172554] flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center text-xs font-bold">2</span>
              How to Request a Refund
            </h2>
            <p>
              To initiate a refund request, submit an email to our admissions support desk at:
            </p>
            <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-800">
              <Mail className="w-4 h-4 text-[#2563EB]" />
              <a href="mailto:support@yourdomain.com" className="text-[#2563EB] hover:underline font-semibold">
                support@yourdomain.com
              </a>
            </div>
            <p className="text-sm">
              Please include your <strong>Account Email Address</strong>, <strong>Order ID</strong> (found in your email receipt or Dashboard), and a brief note explaining why the course didn&apos;t meet your expectations.
            </p>
            <p className="text-sm text-slate-600">
              Approved refunds are credited back to the original funding source (Card, Easypaisa, JazzCash, or Pakistani Bank Account) within <strong>5 to 7 business days</strong>.
            </p>
          </section>

          <section className="space-y-3 border-t border-slate-100 pt-8">
            <h2 className="text-xl font-bold font-heading text-[#172554] flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center text-xs font-bold">3</span>
              Non-Refundable Circumstances
            </h2>
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs sm:text-sm text-amber-950 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-amber-900">
                <AlertCircle className="w-4 h-4 text-[#D97706]" /> Exclusions to Keep in Mind:
              </div>
              <ul className="list-disc pl-5 space-y-1 text-slate-700">
                <li>Refund requests submitted more than 7 days following the transaction timestamp.</li>
                <li>Enrollments where more than 20% of the lessons, diagnostic tests, or quizzes have been completed.</li>
                <li>Accounts flagged or suspended for violations of our Anti-Piracy / DRM terms (such as screen recording or credential sharing).</li>
                <li>Live 1-on-1 coaching or essay evaluation sessions that have already been conducted.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-3 border-t border-slate-100 pt-8">
            <h2 className="text-xl font-bold font-heading text-[#172554] flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center text-xs font-bold">4</span>
              Technical Outages & Disruptions
            </h2>
            <p>
              If an unexpected server failure or DRM delivery disruption impairs your study schedule and our engineering team cannot resolve it promptly, you may request an automatic extension of your subscription duration or an immediate pro-rated refund.
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}
