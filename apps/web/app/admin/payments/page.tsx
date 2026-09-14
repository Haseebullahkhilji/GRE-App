import { createClient } from '@/lib/supabase/server'
import { approveManualPaymentAction, rejectManualPaymentAction } from './actions'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CreditCard, Check, X, Clock } from 'lucide-react'

export default async function AdminPaymentsPage() {
  const supabase = await createClient()

  // Fetch all non-completed orders that need attention
  const { data: orders, error } = await supabase
    .from('orders')
    .select('*, profiles(full_name, email:id), order_items(quantity, products(title))')
    .in('status', ['PENDING_MANUAL', 'PENDING', 'PAID', 'CANCELLED'])
    .order('created_at', { ascending: false })

  if (error) console.error(error)

  const statusColor: Record<string, string> = {
    PENDING_MANUAL: 'bg-amber-50 text-amber-800 border border-amber-200',
    PENDING: 'bg-blue-50 text-blue-800 border border-blue-200',
    PAID: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
    CANCELLED: 'bg-red-50 text-red-800 border border-red-200',
  }

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Payment Verification</h1>
          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
            {orders?.length ?? 0} total invoices
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Verify and approve manual bank wire, Easypaisa, and JazzCash slips submitted by students.
        </p>
      </div>

      {/* Table Container */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-none">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80 border-b border-slate-200 text-xs text-slate-500 uppercase font-semibold tracking-wider">
              <TableHead className="py-3 px-4">Order ID & Date</TableHead>
              <TableHead className="py-3 px-4">Items / Curriculum Target</TableHead>
              <TableHead className="py-3 px-4">Total Amount</TableHead>
              <TableHead className="py-3 px-4">Payment Status</TableHead>
              <TableHead className="py-3 px-4 text-right">Verification Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-sm">
            {orders?.map((order: any) => (
              <TableRow key={order.id} className="hover:bg-slate-50/60 transition-colors">
                <TableCell className="py-3.5 px-4">
                  <div className="font-mono text-xs font-bold text-slate-800">{order.id.substring(0, 8)}…</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {new Date(order.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </TableCell>
                <TableCell className="py-3.5 px-4">
                  <div className="text-xs font-medium text-slate-800 space-y-0.5">
                    {order.order_items?.map((item: any, i: number) => (
                      <div key={i}>{item.products?.title}</div>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="py-3.5 px-4 font-bold text-slate-900">
                  Rs {Number(order.total).toLocaleString()}
                </TableCell>
                <TableCell className="py-3.5 px-4">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColor[order.status] || ''}`}>
                    {order.status === 'PENDING_MANUAL' && <Clock className="w-3 h-3 text-amber-600" />}
                    {order.status}
                  </span>
                </TableCell>
                <TableCell className="py-3.5 px-4 text-right">
                  {order.status === 'PENDING_MANUAL' && (
                    <div className="flex justify-end gap-2">
                      <form action={async () => { 'use server'; await approveManualPaymentAction(order.id) }}>
                        <Button type="submit" size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-medium flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Approve
                        </Button>
                      </form>
                      <form action={async () => { 'use server'; await rejectManualPaymentAction(order.id) }}>
                        <Button type="submit" size="sm" variant="destructive" className="rounded-md text-xs font-medium flex items-center gap-1">
                          <X className="w-3.5 h-3.5" /> Reject
                        </Button>
                      </form>
                    </div>
                  )}
                  {order.status !== 'PENDING_MANUAL' && (
                    <span className="text-slate-400 text-xs">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {(!orders || orders.length === 0) && (
              <TableRow>
                <TableCell colSpan={5} className="h-28 text-center text-slate-400">
                  No payment verification orders awaiting review.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
