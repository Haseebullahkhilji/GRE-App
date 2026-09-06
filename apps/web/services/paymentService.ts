import { createClient } from '@/lib/supabase/server'

export async function getOrderForPayment(orderId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*, products(*))')
    .eq('id', orderId)
    .single()

  if (error) throw error
  return data
}

// Simulates sending payload to Easypaisa and getting a redirect URL back
export async function generateEasypaisaCheckoutURL(orderId: string, amount: number) {
  // Mock logic
  return `/api/webhooks/payment?provider=EASYPAISA&orderId=${orderId}&status=SUCCESS`
}

// Simulates sending payload to JazzCash and getting a redirect URL back
export async function generateJazzCashCheckoutURL(orderId: string, amount: number) {
  // Mock logic
  return `/api/webhooks/payment?provider=JAZZCASH&orderId=${orderId}&status=SUCCESS`
}

// Simulates sending payload to Card processor
export async function generateCardCheckoutURL(orderId: string, amount: number) {
  // Mock logic
  return `/api/webhooks/payment?provider=CARD&orderId=${orderId}&status=SUCCESS`
}
