import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-8">
        <div>
          <Link href="/" className="text-sm text-blue-600 hover:underline">&larr; Back to Home</Link>
          <h1 className="text-4xl font-bold mt-4">Privacy Policy</h1>
          <p className="text-slate-500 mt-2">Last updated: September 2026</p>
        </div>

        <section className="space-y-4 text-slate-700 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900">1. Information We Collect</h2>
          <p>We collect information you provide directly, including your name and email address when you register. We also collect usage data such as lesson progress, quiz attempts, and device information to improve your learning experience.</p>

          <h2 className="text-xl font-bold text-slate-900">2. How We Use Your Information</h2>
          <p>We use your information to provide and improve our GRE tutoring services, process payments, send important account updates, and personalise your learning dashboard.</p>

          <h2 className="text-xl font-bold text-slate-900">3. Payment Information</h2>
          <p>Payment processing is handled by third-party providers (JazzCash, Easypaisa). We do not store your payment credentials. We store only the transaction reference and status required to grant course access.</p>

          <h2 className="text-xl font-bold text-slate-900">4. Data Sharing</h2>
          <p>We do not sell or share your personal information with third parties, except as required to operate the service (e.g. payment processors) or comply with Pakistani law.</p>

          <h2 className="text-xl font-bold text-slate-900">5. Data Security</h2>
          <p>All data is stored on Supabase with Row Level Security enforced. Access to your data is strictly limited to you and authorised administrators.</p>

          <h2 className="text-xl font-bold text-slate-900">6. Contact</h2>
          <p>For privacy concerns, contact us at <a href="mailto:privacy@yourdomain.com" className="text-blue-600 hover:underline">privacy@yourdomain.com</a>.</p>
        </section>
      </div>
    </div>
  )
}
