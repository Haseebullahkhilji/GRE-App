import { getStudentProfile, getAvailableCoursesForGrant } from '@/services/adminStudentService'
import { grantAccessAction, revokeAccessAction } from './actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import Link from 'next/link'
import { ArrowLeft, ShieldCheck, ShieldX, Monitor, BookOpen, ShoppingBag, Award } from 'lucide-react'

export default async function StudentProfilePage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params
  const [{ profile, orders, entitlements, quizAttempts, devices }, courses] = await Promise.all([
    getStudentProfile(userId),
    getAvailableCoursesForGrant()
  ])

  if (!profile) return (
    <div className="p-8 text-center text-slate-500 font-body">
      Student profile not found. <Link href="/admin/students" className="text-blue-600 underline">Return to directory</Link>
    </div>
  )

  const statusColors: Record<string, string> = {
    ACTIVE: 'text-emerald-700 bg-emerald-50 border border-emerald-200',
    REVOKED: 'text-red-700 bg-red-50 border border-red-200',
    EXPIRED: 'text-slate-600 bg-slate-100 border border-slate-200',
  }

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200">
        <Link href="/admin/students" className="text-xs text-blue-600 font-medium inline-flex items-center gap-1 hover:underline mb-3">
          <ArrowLeft size={13} /> Back to Students Directory
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-[#2563EB] flex items-center justify-center font-bold text-lg">
              {(profile.full_name || 'U')[0].toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">{profile.full_name || '(No name set)'}</h1>
              <p className="text-xs font-mono text-slate-400 mt-0.5">{profile.id}</p>
            </div>
          </div>
          <div className="text-xs text-slate-500">
            Registered: <span className="font-semibold text-slate-700">{new Date(profile.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Manual Access Grant Card */}
      <div className="bg-white rounded-lg border border-slate-200 p-5">
        <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2 mb-3">
          <ShieldCheck size={16} className="text-blue-600" /> Manual Entitlement Override / Course Grant
        </h3>
        <form action={async (f) => {
          'use server'
          const courseId = f.get('courseId') as string
          if (courseId) await grantAccessAction(userId, courseId)
        }} className="flex flex-col sm:flex-row gap-3">
          <select name="courseId" className="flex h-10 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]">
            <option value="">Select course track to grant access...</option>
            {courses?.map((c: any) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
          <Button type="submit" className="bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg font-medium text-sm shrink-0">
            Grant Access Now
          </Button>
        </form>
      </div>

      {/* Entitlements */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
            <BookOpen size={16} className="text-blue-600" /> Active Entitlements ({entitlements.length})
          </h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/40 text-xs text-slate-500 uppercase font-semibold">
              <TableHead className="py-2.5 px-4">Curriculum Target</TableHead>
              <TableHead className="py-2.5 px-4">Status</TableHead>
              <TableHead className="py-2.5 px-4">Grant Origin</TableHead>
              <TableHead className="py-2.5 px-4 text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-sm">
            {entitlements.map((ent: any) => (
              <TableRow key={ent.id} className="hover:bg-slate-50/50">
                <TableCell className="py-3 px-4 font-medium text-slate-900">
                  {(ent.courses?.title || ent.sub_courses?.title) ?? '—'}
                </TableCell>
                <TableCell className="py-3 px-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColors[ent.status] || ''}`}>
                    {ent.status}
                  </span>
                </TableCell>
                <TableCell className="py-3 px-4 text-slate-500 text-xs">{ent.source || 'PURCHASE'}</TableCell>
                <TableCell className="py-3 px-4 text-right">
                  {ent.status === 'ACTIVE' && (
                    <form action={async () => {
                      'use server'
                      await revokeAccessAction(ent.id, userId)
                    }}>
                      <Button type="submit" size="sm" variant="destructive" className="rounded-md text-xs">
                        <ShieldX size={13} className="mr-1" /> Revoke
                      </Button>
                    </form>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {entitlements.length === 0 && (
              <TableRow><TableCell colSpan={4} className="text-center text-slate-400 h-20">No course entitlements granted yet.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Orders */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
            <ShoppingBag size={16} className="text-blue-600" /> Order Invoices ({orders.length})
          </h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/40 text-xs text-slate-500 uppercase font-semibold">
              <TableHead className="py-2.5 px-4">Order ID</TableHead>
              <TableHead className="py-2.5 px-4">Purchased Items</TableHead>
              <TableHead className="py-2.5 px-4">Total Amount</TableHead>
              <TableHead className="py-2.5 px-4">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-sm">
            {orders.map((order: any) => (
              <TableRow key={order.id} className="hover:bg-slate-50/50">
                <TableCell className="py-3 px-4 font-mono text-xs text-slate-400">{order.id.substring(0, 8)}…</TableCell>
                <TableCell className="py-3 px-4 text-sm text-slate-800">{order.order_items?.map((i: any) => i.products?.title).join(', ')}</TableCell>
                <TableCell className="py-3 px-4 font-semibold text-slate-900">Rs {Number(order.total).toLocaleString()}</TableCell>
                <TableCell className="py-3 px-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${order.status === 'PAID' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                    {order.status}
                  </span>
                </TableCell>
              </TableRow>
            ))}
            {orders.length === 0 && (
              <TableRow><TableCell colSpan={4} className="text-center text-slate-400 h-20">No orders found.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Quiz Attempts */}
        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2 mb-3">
            <Award size={16} className="text-blue-600" /> Recent Quiz Drills
          </h3>
          <div className="space-y-2">
            {quizAttempts.length === 0 && <p className="text-slate-400 text-xs py-4 text-center">No drill attempts recorded yet.</p>}
            {quizAttempts.map((a: any) => (
              <div key={a.id} className="flex justify-between items-center text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-lg">
                <span className="font-medium text-slate-800">{a.quizzes?.title}</span>
                <span className="font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">{a.score}/{a.total_score}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Devices */}
        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2 mb-3">
            <Monitor size={16} className="text-blue-600" /> DRM Device Sessions (Max 2 Allowed)
          </h3>
          <div className="space-y-2">
            {devices.length === 0 && <p className="text-slate-400 text-xs py-4 text-center">No active hardware sessions.</p>}
            {devices.map((d: any) => (
              <div key={d.id} className="text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-lg space-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-slate-700 font-semibold">{d.ip_address}</span>
                  <span className="text-[10px] text-slate-400">{new Date(d.last_seen_at).toLocaleDateString()}</span>
                </div>
                <p className="text-slate-400 truncate text-[11px]">{d.user_agent}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
