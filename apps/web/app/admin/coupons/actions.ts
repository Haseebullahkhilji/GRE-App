'use server'

import { revalidatePath } from 'next/cache'
import { createCoupon, deactivateCoupon } from '@/services/couponService'

export async function createCouponAction(formData: FormData) {
  const code = formData.get('code') as string
  const discountType = formData.get('discountType') as 'PERCENTAGE' | 'FIXED'
  const discountValue = parseFloat(formData.get('discountValue') as string || '0')
  const maxUses = parseInt(formData.get('maxUses') as string || '0', 10)
  const expiresAt = formData.get('expiresAt') as string

  if (!code || !discountType || !discountValue) return

  try {
    await createCoupon(
      code,
      discountType,
      discountValue,
      maxUses || undefined,
      expiresAt || undefined
    )
    revalidatePath('/admin/coupons')
  } catch (e: any) {
    console.error('Error creating coupon:', e)
  }
}

export async function deactivateCouponAction(couponId: string) {
  try {
    await deactivateCoupon(couponId)
    revalidatePath('/admin/coupons')
  } catch (e: any) {
    console.error('Error deactivating coupon:', e)
  }
}
