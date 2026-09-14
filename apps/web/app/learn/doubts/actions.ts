'use server'

import { createDoubtThread } from '@/services/doubtResolutionService'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function submitDoubtAction(formData: FormData) {
  const title = formData.get('title') as string
  const question = formData.get('question') as string

  if (!title || !question) {
    return { error: 'Please provide both a topic title and question details.' }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const userId = user?.id || '11111111-1111-1111-1111-111111111111'

  const thread = await createDoubtThread(userId, title, question)
  revalidatePath('/learn/doubts')
  return { success: true, thread }
}
