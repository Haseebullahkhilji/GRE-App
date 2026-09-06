import { createClient } from '@/lib/supabase/server'

export async function getVideos() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('videos')
    .select(`
      *,
      lessons (id, title)
    `)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}

export async function createVideo(title: string, providerAssetId: string, duration: number, lessonId?: string) {
  const supabase = await createClient()
  
  const { data: video, error } = await supabase
    .from('videos')
    .insert([{ 
      title, 
      provider: 'MOCK_DRM_PROVIDER', 
      provider_asset_id: providerAssetId,
      duration 
    }])
    .select()
    .single()
    
  if (error) throw error

  if (lessonId) {
    const { error: lessonError } = await supabase
      .from('lessons')
      .update({ video_id: video.id })
      .eq('id', lessonId)
      
    if (lessonError) throw lessonError
  }

  return video
}

export async function getAvailableLessonsForVideo() {
  const supabase = await createClient()
  // Fetch lessons that don't already have a video linked
  const { data, error } = await supabase
    .from('lessons')
    .select('id, title, sub_courses(title, courses(title))')
    .is('video_id', null)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}
