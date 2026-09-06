import { getStudentProfile, getAvailableCoursesForGrant } from '@/services/adminStudentService'
import { grantAccessAction, revokeAccessAction } from './actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import Link from 'next/link'
import { ArrowLeft, ShieldCheck, ShieldX, Monitor } from 'lucide-react'

export default async function StudentProfilePage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params
  const [{ profile, orders, entitlements, quizAttempts, devices }, courses] = await Promise.all([
    getStudentProfile(userId),
    getAvailableCoursesForGrant()
  ])

  if (!profile) return <div>Student not found.</div>

  const statusColors: Record<string, string> = {
    ACTIVE: 'text-green-600 bg-green-50',
    REVOKED: 'text-red-600 bg-red-50',
    EXPIRED: 'text-slate-500 bg-slate-100',
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/students" className="text-sm text-blue-600 flex items-center gap-1 hover:underline mb-3">
          <ArrowLeft size={14} /> Back to Students
        </Link>
        <h1 className="text-2xl font-bold">{profile.full_name || '(no name)'}</h1>
        <p className="text-slate-500 font-mono text-sm">{profile.id}</p>
        <p className="text-slate-500 text-sm mt-1">Joined {new Date(profile.created_at).toLocaleDateString()}</p>
      </div>

      {/* Manual Access Grant */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg"><ShieldCheck size={18} /> Grant Course Access</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={async (f) => {
            'use server'
            const courseId = f.get('courseId') as string
            if (courseId) await grantAccessAction(userId, courseId)
          }} className="flex gap-3">
            <select name="courseId" className="flex h-10 flex-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm">
              <option value="">Select a course…</option>
              {courses?.map((c: any) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
            <Button type="submit" className="bg-green-600 hover:bg-green-700 shrink-0">Grant Access</Button>
          </form>
        </CardContent>
      </Card>

      {/* Entitlements */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Entitlements ({entitlements.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course / Sub-course</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Source</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entitlements.map((ent: any) => (
                <TableRow key={ent.id}>
                  <TableCell>{(ent.courses?.title || ent.sub_courses?.title) ?? '—'}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[ent.status] || ''}`}>
                      {ent.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-slate-500 text-sm">{ent.source || '—'}</TableCell>
                  <TableCell className="text-right">
                    {ent.status === 'ACTIVE' && (
                      <form action={async () => {
                        'use server'
                        await revokeAccessAction(ent.id, userId)
                      }}>
                        <Button type="submit" size="sm" variant="destructive">
                          <ShieldX size={14} className="mr-1" /> Revoke
                        </Button>
                      </form>
                    )}
                  </TableCell>
                </TableRow>
              ))}
              {entitlements.length === 0 && (
                <TableRow><TableCell colSpan={4} className="text-center text-slate-400 h-16">No entitlements.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Orders */}
      <Card>
        <CardHeader><CardTitle className="text-lg">Orders ({orders.length})</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order: any) => (
                <TableRow key={order.id}>
                  <TableCell className="font-mono text-xs text-slate-400">{order.id.substring(0, 8)}…</TableCell>
                  <TableCell className="text-sm">{order.order_items?.map((i: any) => i.products?.title).join(', ')}</TableCell>
                  <TableCell>Rs {Number(order.total).toLocaleString()}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${order.status === 'PAID' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
                      {order.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
              {orders.length === 0 && (
                <TableRow><TableCell colSpan={4} className="text-center text-slate-400 h-16">No orders.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Quiz Attempts */}
        <Card>
          <CardHeader><CardTitle className="text-lg">Recent Quiz Attempts</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {quizAttempts.length === 0 && <p className="text-slate-400 text-sm">No attempts.</p>}
            {quizAttempts.map((a: any) => (
              <div key={a.id} className="flex justify-between text-sm p-2 bg-slate-50 rounded">
                <span>{a.quizzes?.title}</span>
                <span className="font-bold">{a.score}/{a.total_score}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Devices */}
        <Card>
          <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Monitor size={16} />Active Devices</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {devices.length === 0 && <p className="text-slate-400 text-sm">No sessions recorded.</p>}
            {devices.map((d: any) => (
              <div key={d.id} className="text-xs p-2 bg-slate-50 rounded space-y-1">
                <p className="font-mono text-slate-500 truncate">{d.ip_address}</p>
                <p className="text-slate-400 truncate">{d.user_agent}</p>
                <p className="text-slate-400">Last seen: {new Date(d.last_seen_at).toLocaleString()}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
