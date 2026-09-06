'use client'

import { useEffect, useState } from 'react'
import { AlertCircle, Lock, Loader2, PlayCircle } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

interface SecureVideoPlayerProps {
  videoId: string
}

export function SecureVideoPlayer({ videoId }: SecureVideoPlayerProps) {
  const [token, setToken] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function authorizePlayback() {
      try {
        const res = await fetch('/api/video/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ videoId })
        })
        
        const data = await res.json()
        
        if (!res.ok) {
          setError(data.error || 'Failed to authorize playback')
        } else {
          setToken(data.token)
        }
      } catch (err) {
        setError('Network error occurred during authorization')
      } finally {
        setLoading(false)
      }
    }

    if (videoId) {
      authorizePlayback()
    } else {
      setError('No video linked to this lesson.')
      setLoading(false)
    }
  }, [videoId])

  if (loading) {
    return (
      <div className="aspect-video bg-black rounded-lg border border-slate-800 flex items-center justify-center">
        <div className="flex flex-col items-center text-slate-400 gap-2">
          <Loader2 className="animate-spin" size={32} />
          <span>Authorizing playback...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="aspect-video bg-black rounded-lg border border-red-900/50 flex items-center justify-center p-8">
        <Alert variant="destructive" className="max-w-md bg-red-950/50 text-red-200 border-red-900">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Access Denied</AlertTitle>
          <AlertDescription>
            {error}
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  // Render the Mock Player if authorized
  return (
    <div className="aspect-video bg-black rounded-lg border border-slate-800 flex items-center justify-center relative overflow-hidden group shadow-2xl">
      <div className="absolute top-4 right-4 bg-green-500/10 text-green-500 border border-green-500/20 px-3 py-1 rounded-full text-xs font-mono flex items-center gap-2">
        <Lock size={12} /> SECURE TOKEN: {token}
      </div>
      <div className="text-slate-500 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto hover:bg-blue-600 hover:text-white transition-colors cursor-pointer shadow-lg">
          <PlayCircle size={32} />
        </div>
        <p className="font-medium text-slate-300">Protected Video Player</p>
        <p className="text-sm max-w-sm mx-auto text-slate-500">
          In production, this area would initialize the DRM SDK (e.g. VdoCipher) using the authorized token to render encrypted HLS/DASH streams.
        </p>
      </div>
    </div>
  )
}
