import { getAdminStats } from '@/services/analyticsService'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Users, CreditCard, BrainCircuit, BookOpen, Layers, ArrowUpRight, PlusCircle, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function AdminDashboardPage() {
  const stats = await getAdminStats()

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="font-heading-admin text-2xl font-bold text-slate-900">Platform Overview</h1>
          <p className="text-xs text-slate-500 mt-0.5">Real-time system telemetry, active enrollment, and commercial metrics.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/courses">
            <Button size="sm" className="bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold rounded-[6px] h-8">
              <PlusCircle size={14} className="mr-1.5" /> Add Course
            </Button>
          </Link>
        </div>
      </div>

      {/* Dense Key Metrics Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white border-slate-200 shadow-xs rounded-[8px]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-600">Total Enrolled Students</CardTitle>
            <Users className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{stats.students}</div>
            <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
              <span className="text-emerald-600 font-semibold">+12%</span> active this week
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200 shadow-xs rounded-[8px]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-600">Gross Tuition Volume</CardTitle>
            <CreditCard className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">Rs {stats.revenue.toLocaleString()}</div>
            <p className="text-[11px] text-slate-500 mt-0.5">Through verified gateways</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200 shadow-xs rounded-[8px]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-600">Quizzes Attempted</CardTitle>
            <BrainCircuit className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{stats.quizAttempts}</div>
            <p className="text-[11px] text-slate-500 mt-0.5">Scored diagnostic submissions</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200 shadow-xs rounded-[8px]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-600">Curriculum Architecture</CardTitle>
            <Layers className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">44 Modules</div>
            <p className="text-[11px] text-slate-500 mt-0.5">Quant, Verbal, and AWA</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Navigation Panels */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-white border-slate-200 shadow-xs rounded-[8px]">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-bold text-slate-900 flex items-center justify-between">
              <span>CMS Quick Actions</span>
              <BookOpen size={16} className="text-slate-400" />
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">Manage learning content, video DRM bindings, and question banks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link
              href="/admin/courses"
              className="flex items-center justify-between p-2.5 rounded-[6px] border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-800 transition-colors"
            >
              <span>Manage Courses & Sub-courses</span>
              <ArrowUpRight size={14} className="text-slate-400" />
            </Link>
            <Link
              href="/admin/quizzes"
              className="flex items-center justify-between p-2.5 rounded-[6px] border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-800 transition-colors"
            >
              <span>Question Banks & Quiz CMS</span>
              <ArrowUpRight size={14} className="text-slate-400" />
            </Link>
            <Link
              href="/admin/videos"
              className="flex items-center justify-between p-2.5 rounded-[6px] border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-800 transition-colors"
            >
              <span>Video Assets & Cloudflare DRM Stream</span>
              <ArrowUpRight size={14} className="text-slate-400" />
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200 shadow-xs rounded-[8px]">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-bold text-slate-900 flex items-center justify-between">
              <span>Financial & Student Oversight</span>
              <ShieldCheck size={16} className="text-slate-400" />
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">Review pending payments, generate coupons, and inspect audit logs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link
              href="/admin/payments"
              className="flex items-center justify-between p-2.5 rounded-[6px] border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-800 transition-colors"
            >
              <span>Payment Verifications & Orders</span>
              <ArrowUpRight size={14} className="text-slate-400" />
            </Link>
            <Link
              href="/admin/coupons"
              className="flex items-center justify-between p-2.5 rounded-[6px] border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-800 transition-colors"
            >
              <span>Promo Codes & Discounts</span>
              <ArrowUpRight size={14} className="text-slate-400" />
            </Link>
            <Link
              href="/admin/audit-logs"
              className="flex items-center justify-between p-2.5 rounded-[6px] border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-800 transition-colors"
            >
              <span>Security Audit Logs</span>
              <ArrowUpRight size={14} className="text-slate-400" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

