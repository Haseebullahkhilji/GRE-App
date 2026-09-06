'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { processSuccessfulPayment } from '@/services/commerceService'
import { createClient } from '@/lib/supabase/server'

export async function approveManualPaymentAction(orderId: string) {
  try {
    await processSuccessfulPayment(orderId, 'MANUAL', `manual_approved_${Date.now()}`)
    revalidatePath('/admin/payments')
  } catch (e: any) {
    console.error('Error approving manual payment:', e)
  }
}

export async function rejectManualPaymentAction(orderId: string) {
  const supabase = await createClient()
  await supabase
    .from('orders')
    .update({ status: 'CANCELLED' })
    .eq('id', orderId)
  revalidatePath('/admin/payments')
}
