import { redirect } from 'next/navigation'

export default async function CheckoutPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params
  redirect(`/checkout/gateway/${orderId}`)
}
