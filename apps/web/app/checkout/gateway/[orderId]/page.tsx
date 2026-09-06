import { getOrderForPayment, generateEasypaisaCheckoutURL, generateJazzCashCheckoutURL, generateCardCheckoutURL } from '@/services/paymentService'
import { markOrderAsPendingManual } from '@/services/commerceService'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function PaymentGatewayPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params
  const order = await getOrderForPayment(orderId)

  if (!order || order.status === 'PAID') {
    return <div>Order not found or already paid.</div>
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex justify-center">
      <div className="max-w-2xl w-full space-y-6">
        <h1 className="text-3xl font-bold text-center mb-8">Select Payment Method</h1>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-8 text-center">
          <p className="text-slate-500 mb-1">Amount to Pay</p>
          <h2 className="text-4xl font-bold text-slate-900">Rs {Number(order.total).toLocaleString()}</h2>
          <p className="text-xs text-slate-400 mt-2 font-mono">Order ID: {orderId}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Easypaisa</CardTitle>
              <CardDescription>Pay instantly via Easypaisa mobile account.</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={async () => {
                'use server'
                const url = await generateEasypaisaCheckoutURL(order.id, order.total)
                redirect(url)
              }}>
                <Button className="w-full bg-green-600 hover:bg-green-700">Pay with Easypaisa</Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>JazzCash</CardTitle>
              <CardDescription>Pay instantly via JazzCash mobile account.</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={async () => {
                'use server'
                const url = await generateJazzCashCheckoutURL(order.id, order.total)
                redirect(url)
              }}>
                <Button className="w-full bg-red-600 hover:bg-red-700">Pay with JazzCash</Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Debit/Credit Card</CardTitle>
              <CardDescription>Pay securely via Visa or Mastercard.</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={async () => {
                'use server'
                const url = await generateCardCheckoutURL(order.id, order.total)
                redirect(url)
              }}>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Pay with Card</Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Manual Bank Transfer</CardTitle>
              <CardDescription>Transfer funds and wait for admin approval.</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={async () => {
                'use server'
                await markOrderAsPendingManual(order.id)
                redirect('/dashboard?status=pending_manual')
              }}>
                <Button variant="outline" className="w-full">Submit Bank Transfer</Button>
              </form>
            </CardContent>
          </Card>
        </div>
        
        <div className="text-center mt-8">
          <Link href="/cart" className="text-sm text-slate-500 hover:underline">Cancel and return to cart</Link>
        </div>
      </div>
    </div>
  )
}
