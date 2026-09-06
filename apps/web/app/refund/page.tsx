import Link from 'next/link'

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-8">
        <div>
          <Link href="/" className="text-sm text-blue-600 hover:underline">&larr; Back to Home</Link>
          <h1 className="text-4xl font-bold mt-4">Refund Policy</h1>
          <p className="text-slate-500 mt-2">Last updated: September 2026</p>
        </div>

        <section className="space-y-4 text-slate-700 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900">Our Commitment</h2>
          <p>We want you to be fully satisfied with your purchase. If you are not, we offer a fair refund policy outlined below.</p>

          <h2 className="text-xl font-bold text-slate-900">7-Day Refund Window</h2>
          <p>You may request a full refund within <strong>7 days</strong> of your purchase date, provided you have accessed fewer than <strong>20% of the lessons</strong> in the purchased course. Refunds are not available after this period.</p>

          <h2 className="text-xl font-bold text-slate-900">How to Request a Refund</h2>
          <p>Email <a href="mailto:support@yourdomain.com" className="text-blue-600 hover:underline">support@yourdomain.com</a> with your order ID and the reason for your refund request. We will process eligible refunds within <strong>5–7 business days</strong> to the original payment method.</p>

          <h2 className="text-xl font-bold text-slate-900">Non-Refundable Circumstances</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Refund requests made after 7 days of purchase.</li>
            <li>Accounts found to have violated our Terms of Service.</li>
            <li>Courses where more than 20% of content has been accessed.</li>
            <li>Purchases made during promotional or discounted periods (unless defective).</li>
          </ul>

          <h2 className="text-xl font-bold text-slate-900">Technical Issues</h2>
          <p>If you experience a technical issue that prevents access to content you have paid for, please contact support immediately. We will resolve the issue or issue a full refund at our discretion.</p>

          <h2 className="text-xl font-bold text-slate-900">Contact</h2>
          <p>For all refund inquiries: <a href="mailto:support@yourdomain.com" className="text-blue-600 hover:underline">support@yourdomain.com</a></p>
        </section>
      </div>
    </div>
  )
}
