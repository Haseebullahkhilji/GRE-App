import { createClient } from '@/lib/supabase/server'

export async function getCoupons() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('coupons')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function createCoupon(
  code: string,
  discountType: 'PERCENTAGE' | 'FIXED',
  discountValue: number,
  maxUses?: number,
  expiresAt?: string
) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('coupons')
    .insert([{
      code: code.toUpperCase().trim(),
      discount_type: discountType,
      discount_value: discountValue,
      max_uses: maxUses || null,
      expires_at: expiresAt || null,
      is_active: true,
      used_count: 0
    }])
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deactivateCoupon(couponId: string) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('coupons')
    .update({ is_active: false })
    .eq('id', couponId)
  if (error) throw error
}
