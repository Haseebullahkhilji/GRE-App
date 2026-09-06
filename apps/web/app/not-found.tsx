import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FileQuestion } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md text-center space-y-6">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
            <FileQuestion className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div>
          <h1 className="text-5xl font-black text-slate-200">404</h1>
          <h2 className="text-2xl font-bold text-slate-900 mt-2">Page Not Found</h2>
          <p className="text-slate-500 mt-2">
            The page you are looking for doesn't exist or has been moved.
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <Link href="/dashboard">
            <Button>Go to Dashboard</Button>
          </Link>
          <Link href="/">
            <Button variant="outline">Home</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
