'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { addToCart, processCheckout, processSuccessfulPayment } from '@/services/commerceService'

export async function addToCartAction(productId: string) {
  try {
    await addToCart(productId)
    revalidatePath('/store')
    revalidatePath('/cart')
    redirect('/cart')
  } catch (e: any) {
    console.error(e)
  }
}

export async function checkoutAction(cartId: string) {
  try {
    const orderId = await processCheckout(cartId)
    redirect(`/checkout/${orderId}`)
  } catch (e: any) {
    console.error(e)
  }
}

export async function processPaymentAction(orderId: string) {
  try {
    await processSuccessfulPayment(orderId, 'CARD', `manual_trigger_${Date.now()}`)
    revalidatePath('/dashboard')
    revalidatePath('/learn')
    redirect('/dashboard')
  } catch (e: any) {
    console.error(e)
  }
}

