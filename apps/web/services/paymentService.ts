import { createClient } from '@/lib/supabase/server'

export async function getOrderForPayment(orderId: string) {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, products(*))')
      .eq('id', orderId)
      .maybeSingle()

    if (!error && data) return data
  } catch (err) {
    console.warn('Supabase getOrderForPayment warning:', err)
  }

  // Graceful fallback for mock/session checkout
  return {
    id: orderId,
    total: 15000,
    status: 'PENDING',
    order_items: [
      {
        id: 'mock-item-1',
        product_id: '66666666-6666-6666-6666-666666666661',
        quantity: 1,
        products: {
          title: 'Complete GRE Preparation Course'
        }
      }
    ]
  }
}

// Simulates sending payload to Easypaisa and getting a redirect URL back
export async function generateEasypaisaCheckoutURL(orderId: string, amount: number) {
  return `/api/webhooks/payment?provider=EASYPAISA&orderId=${orderId}&status=SUCCESS`
}

// Simulates sending payload to JazzCash and getting a redirect URL back
export async function generateJazzCashCheckoutURL(orderId: string, amount: number) {
  return `/api/webhooks/payment?provider=JAZZCASH&orderId=${orderId}&status=SUCCESS`
}

// Simulates sending payload to Card processor
export async function generateCardCheckoutURL(orderId: string, amount: number) {
  return `/api/webhooks/payment?provider=CARD&orderId=${orderId}&status=SUCCESS`
}
