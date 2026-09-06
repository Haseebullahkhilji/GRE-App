import Link from 'next/link'
import { logout } from '../(auth)/actions'
import { Button } from '@/components/ui/button'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-slate-50">
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 p-6 flex flex-col">
        <div className="mb-8 text-white text-xl font-bold">Admin CMS</div>
        <nav className="flex-1 space-y-2">
          <Link href="/admin" className="block px-4 py-2 rounded hover:bg-slate-800 hover:text-white">
            Overview
          </Link>
          <Link href="/admin/students" className="block px-4 py-2 rounded hover:bg-slate-800 hover:text-white">
            Students
          </Link>
          <Link href="/admin/courses" className="block px-4 py-2 rounded hover:bg-slate-800 hover:text-white">
            Courses
          </Link>
          <Link href="/admin/sub-courses" className="block px-4 py-2 rounded hover:bg-slate-800 hover:text-white">
            Sub-courses
          </Link>
          <Link href="/admin/lessons" className="block px-4 py-2 rounded hover:bg-slate-800 hover:text-white">
            Lessons
          </Link>
          <Link href="/admin/quizzes" className="block px-4 py-2 rounded hover:bg-slate-800 hover:text-white">
            Quizzes
          </Link>
          <Link href="/admin/videos" className="block px-4 py-2 rounded hover:bg-slate-800 hover:text-white">
            Videos
          </Link>
          <Link href="/admin/coupons" className="block px-4 py-2 rounded hover:bg-slate-800 hover:text-white">
            Coupons
          </Link>
          <Link href="/admin/payments" className="block px-4 py-2 rounded hover:bg-slate-800 hover:text-white">
            Payments
          </Link>
          <Link href="/admin/audit-logs" className="block px-4 py-2 rounded hover:bg-slate-800 hover:text-white">
            Audit Logs
          </Link>
        </nav>
        <form action={logout}>
          <Button variant="ghost" className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-800" type="submit">
            Sign out
          </Button>
        </form>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  )
}
