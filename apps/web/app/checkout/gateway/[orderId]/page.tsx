import { getOrderForPayment, generateEasypaisaCheckoutURL, generateJazzCashCheckoutURL, generateCardCheckoutURL } from '@/services/paymentService'
import { markOrderAsPendingManual } from '@/services/commerceService'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CreditCard, Smartphone, Building2, ShieldCheck, Lock, CheckCircle2 } from 'lucide-react'
import { StudentNav } from '@/components/StudentNav'

export default async function PaymentGatewayPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params
  const order = await getOrderForPayment(orderId)

  if (!order || order.status === 'PAID') {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-[14px] border border-slate-200 text-center max-w-md space-y-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={24} />
          </div>
          <h2 className="font-heading text-xl font-bold text-slate-900">Order Completed or Inactive</h2>
          <p className="text-xs text-slate-500">This order has already been settled or does not require additional payment.</p>
          <Link href="/dashboard">
            <Button size="sm" className="bg-[#2563EB] hover:bg-blue-700 text-white rounded-[8px] text-xs">
              Go to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <StudentNav />

      <main className="flex-1 max-w-3xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-2">
          <Link href="/cart" className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
            <ArrowLeft size={13} /> Back to Cart
          </Link>
        </div>

        <div className="text-center space-y-1">
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            Select Payment Method
          </h1>
          <p className="text-xs text-slate-500">
            Choose your preferred Pakistani mobile wallet, bank transfer, or card gateway.
          </p>
        </div>

        {/* Order Bill Card */}
        <div className="bg-white p-6 rounded-[14px] shadow-xs border border-slate-200 text-center space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Payable Amount</div>
          <div className="font-heading text-4xl font-bold text-slate-900">
            Rs {Number(order.total).toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 pt-1 font-mono">
            Order Reference: {orderId}
          </div>
        </div>

        {/* Payment Gateways Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {/* Easypaisa */}
          <Card className="bg-white rounded-[14px] border border-slate-200 hover:border-emerald-400 hover:shadow-xs transition-all">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                  <Smartphone size={16} />
                </div>
                <div>
                  <CardTitle className="font-heading text-base font-bold text-slate-900">Easypaisa</CardTitle>
                  <CardDescription className="text-xs text-slate-500">Instant mobile account checkout</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <form
                action={async () => {
                  'use server'
                  const url = await generateEasypaisaCheckoutURL(order.id, order.total)
                  redirect(url)
                }}
              >
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-[8px] h-9 shadow-xs">
                  Pay via Easypaisa
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* JazzCash */}
          <Card className="bg-white rounded-[14px] border border-slate-200 hover:border-red-400 hover:shadow-xs transition-all">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-red-100 text-red-700 flex items-center justify-center font-bold text-xs">
                  <Smartphone size={16} />
                </div>
                <div>
                  <CardTitle className="font-heading text-base font-bold text-slate-900">JazzCash</CardTitle>
                  <CardDescription className="text-xs text-slate-500">Direct mobile wallet payment</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <form
                action={async () => {
                  'use server'
                  const url = await generateJazzCashCheckoutURL(order.id, order.total)
                  redirect(url)
                }}
              >
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold text-xs rounded-[8px] h-9 shadow-xs">
                  Pay via JazzCash
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Card */}
          <Card className="bg-white rounded-[14px] border border-slate-200 hover:border-blue-400 hover:shadow-xs transition-all">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                  <CreditCard size={16} />
                </div>
                <div>
                  <CardTitle className="font-heading text-base font-bold text-slate-900">Debit / Credit Card</CardTitle>
                  <CardDescription className="text-xs text-slate-500">Visa & Mastercard local/intl</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <form
                action={async () => {
                  'use server'
                  const url = await generateCardCheckoutURL(order.id, order.total)
                  redirect(url)
                }}
              >
                <Button className="w-full bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs rounded-[8px] h-9 shadow-xs">
                  Pay with Card
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Manual Bank Transfer */}
          <Card className="bg-white rounded-[14px] border border-slate-200 hover:border-slate-400 hover:shadow-xs transition-all">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                  <Building2 size={16} />
                </div>
                <div>
                  <CardTitle className="font-heading text-base font-bold text-slate-900">Direct Bank Transfer</CardTitle>
                  <CardDescription className="text-xs text-slate-500">1Link / Online IBFT verification</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <form
                action={async () => {
                  'use server'
                  await markOrderAsPendingManual(order.id)
                  redirect('/dashboard?status=pending_manual')
                }}
              >
                <Button variant="outline" className="w-full border-slate-300 text-slate-800 hover:bg-slate-50 font-semibold text-xs rounded-[8px] h-9">
                  Submit Bank Voucher
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="flex items-center justify-center gap-4 text-xs text-slate-400 pt-4">
          <span className="flex items-center gap-1"><Lock size={12} /> 256-bit Encrypted</span>
          <span>•</span>
          <span>Verified Merchant Account</span>
        </div>
      </main>
    </div>
  )
}

