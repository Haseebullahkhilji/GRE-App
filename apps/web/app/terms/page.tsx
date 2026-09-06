import Link from 'next/link'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-8">
        <div>
          <Link href="/" className="text-sm text-blue-600 hover:underline">&larr; Back to Home</Link>
          <h1 className="text-4xl font-bold mt-4">Terms of Service</h1>
          <p className="text-slate-500 mt-2">Last updated: September 2026</p>
        </div>

        <section className="space-y-4 text-slate-700 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
          <p>By accessing or using our GRE tutoring platform, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use the service.</p>

          <h2 className="text-xl font-bold text-slate-900">2. Account Responsibilities</h2>
          <p>You are responsible for maintaining the confidentiality of your account credentials. You may not share your account or purchased content with others. Sharing of login credentials will result in immediate account suspension without refund.</p>

          <h2 className="text-xl font-bold text-slate-900">3. Course Access</h2>
          <p>Upon successful payment, you are granted a non-transferable, non-exclusive licence to access the purchased course content for your personal study use only. All content remains the intellectual property of the platform.</p>

          <h2 className="text-xl font-bold text-slate-900">4. Prohibited Conduct</h2>
          <p>You may not download, record, reproduce, or redistribute any course videos or materials. You may not attempt to circumvent access controls or reverse-engineer the platform.</p>

          <h2 className="text-xl font-bold text-slate-900">5. Service Availability</h2>
          <p>We strive for high availability but do not guarantee uninterrupted access. Scheduled maintenance will be announced in advance where possible.</p>

          <h2 className="text-xl font-bold text-slate-900">6. Governing Law</h2>
          <p>These terms are governed by the laws of Pakistan. Any disputes shall be resolved in the courts of Islamabad.</p>

          <h2 className="text-xl font-bold text-slate-900">7. Contact</h2>
          <p>For questions about these terms, contact <a href="mailto:legal@yourdomain.com" className="text-blue-600 hover:underline">legal@yourdomain.com</a>.</p>
        </section>
      </div>
    </div>
  )
}
