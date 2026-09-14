import Link from 'next/link'
import { GraduationCap, ArrowLeft, Shield } from 'lucide-react'

export default function PrivacyPage() {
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
              <Shield size={12} /> Legal & Privacy
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">Privacy Policy</h1>
            <p className="text-xs text-slate-500">Effective Date: September 2026 • Compliant with Pakistani & International Data Laws</p>
          </div>

          <section className="space-y-6 text-sm text-slate-600 leading-relaxed">
            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">1. Information We Collect</h2>
              <p>We collect information you provide directly, including your name and email address when you register. We also collect usage data such as lesson progress, quiz attempts, and device information to improve your learning experience.</p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">2. How We Use Your Information</h2>
              <p>We use your information to provide and improve our GRE tutoring services, process payments, send important account updates, and personalise your learning dashboard.</p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">3. Payment Information</h2>
              <p>Payment processing is handled by third-party providers (JazzCash, Easypaisa, Visa, Mastercard). We do not store your payment credentials. We store only the transaction reference and status required to grant course access.</p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">4. Data Sharing & DRM Security</h2>
              <p>We do not sell or share your personal information with third parties, except as required to operate the service (e.g. payment processors) or comply with Pakistani law. Video lessons are dynamically protected with encrypted DRM watermarking to prevent illegal dissemination.</p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">5. Data Security (Row Level Security)</h2>
              <p>All data is stored on Supabase with Row Level Security enforced. Access to your data is strictly limited to you and authorised platform administrators.</p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-lg font-bold text-slate-900">6. Contact Information</h2>
              <p>For privacy inquiries or data removal requests, contact our compliance officer at <a href="mailto:privacy@gretutoring.pk" className="text-blue-600 font-semibold hover:underline">privacy@gretutoring.pk</a>.</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

