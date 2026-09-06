'use server'

import { revalidatePath } from 'next/cache'
import { createVideo } from '@/services/videoAdminService'

export async function addVideoAction(formData: FormData) {
  const title = formData.get('title') as string
  const providerAssetId = formData.get('providerAssetId') as string
  const duration = parseInt(formData.get('duration') as string || '0', 10)
  const lessonId = formData.get('lessonId') as string
  
  if (!title || !providerAssetId) return
  
  try {
    await createVideo(title, providerAssetId, duration, lessonId || undefined)
    revalidatePath('/admin/videos')
  } catch (e: any) {
    console.error(e)
  }
}
