import Link from 'next/link'
import { logout } from '../(auth)/actions'
import { Button } from '@/components/ui/button'
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Layers,
  FileText,
  HelpCircle,
  Video,
  Ticket,
  CreditCard,
  History,
  LogOut,
  GraduationCap,
  ExternalLink,
} from 'lucide-react'

const navItems = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/students', label: 'Students', icon: Users },
  { href: '/admin/courses', label: 'Courses', icon: BookOpen },
  { href: '/admin/sub-courses', label: 'Sub-courses', icon: Layers },
  { href: '/admin/lessons', label: 'Lessons', icon: FileText },
  { href: '/admin/quizzes', label: 'Quizzes', icon: HelpCircle },
  { href: '/admin/videos', label: 'Videos', icon: Video },
  { href: '/admin/coupons', label: 'Coupons', icon: Ticket },
  { href: '/admin/payments', label: 'Payments', icon: CreditCard },
  { href: '/admin/audit-logs', label: 'Audit Logs', icon: History },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-[#F8FAFC] text-slate-900">
      {/* Dense Sidebar */}
      <aside className="w-full md:w-64 bg-[#0F172A] text-slate-300 p-5 flex flex-col justify-between shrink-0 border-r border-slate-800">
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <Link href="/admin" className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-[8px] bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                <GraduationCap size={18} />
              </div>
              <div>
                <span className="font-semibold text-sm text-white block leading-tight">Admin CMS</span>
                <span className="text-[10px] text-slate-400 block">GRE Tutoring System</span>
              </div>
            </Link>
          </div>

          <nav className="space-y-1 text-xs font-medium">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2.5 px-3 py-2 rounded-[6px] text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
              >
                <item.icon size={15} className="text-slate-400 shrink-0" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-800 space-y-2 text-xs">
          <Link
            href="/dashboard"
            className="flex items-center justify-between px-3 py-2 rounded-[6px] text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
          >
            <span className="flex items-center gap-2">
              <GraduationCap size={14} /> Student View
            </span>
            <ExternalLink size={12} />
          </Link>

          <form action={logout}>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start text-xs text-slate-400 hover:text-white hover:bg-slate-800 rounded-[6px] px-3 h-8"
              type="submit"
            >
              <LogOut size={14} className="mr-2" />
              Sign out
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Admin Area */}
      <main className="flex-1 p-6 md:p-8 overflow-auto">
        <div className="max-w-7xl mx-auto space-y-6">{children}</div>
      </main>
    </div>
  )
}

