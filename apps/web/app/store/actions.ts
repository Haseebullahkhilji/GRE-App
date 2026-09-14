'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { addToCart, removeFromCart, processCheckout, processSuccessfulPayment } from '@/services/commerceService'

export async function addToCartAction(productId: string) {
  let shouldRedirect = false
  try {
    await addToCart(productId)
    revalidatePath('/store')
    revalidatePath('/cart')
    shouldRedirect = true
  } catch (e: any) {
    console.error('Error in addToCartAction:', e)
  }

  if (shouldRedirect) {
    redirect('/cart')
  }
}

export async function removeFromCartAction(productId: string) {
  try {
    await removeFromCart(productId)
    revalidatePath('/cart')
    revalidatePath('/store')
  } catch (e: any) {
    console.error('Error in removeFromCartAction:', e)
  }
}

export async function checkoutAction(cartId: string) {
  let orderId: string | null = null
  try {
    orderId = await processCheckout(cartId)
  } catch (e: any) {
    console.error('Error in checkoutAction:', e)
  }

  if (orderId) {
    redirect(`/checkout/gateway/${orderId}`)
  }
}

export async function processPaymentAction(orderId: string) {
  let shouldRedirect = false
  try {
    await processSuccessfulPayment(orderId, 'CARD', `manual_trigger_${Date.now()}`)
    revalidatePath('/dashboard')
    revalidatePath('/learn')
    shouldRedirect = true
  } catch (e: any) {
    console.error('Error in processPaymentAction:', e)
  }

  if (shouldRedirect) {
    redirect('/dashboard')
  }
}
