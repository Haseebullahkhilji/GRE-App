'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function grantAccessAction(userId: string, courseId: string) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('entitlements')
    .insert([{
      user_id: userId,
      course_id: courseId,
      status: 'ACTIVE',
      source: 'MANUAL_GRANT'
    }])
  // Ignore unique constraint violations (already entitled)
  if (error && error.code !== '23505') throw error
  revalidatePath(`/admin/students/${userId}`)
}

export async function revokeAccessAction(entitlementId: string, userId: string) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('entitlements')
    .update({ status: 'REVOKED' })
    .eq('id', entitlementId)
  if (error) throw error
  revalidatePath(`/admin/students/${userId}`)
}
