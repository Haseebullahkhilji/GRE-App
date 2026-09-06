import { createClient } from '@/lib/supabase/server'
import { approveManualPaymentAction, rejectManualPaymentAction } from './actions'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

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
    PENDING_MANUAL: 'bg-yellow-100 text-yellow-800',
    PENDING: 'bg-blue-100 text-blue-800',
    PAID: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Payment Management</h1>
        <p className="text-slate-500 text-sm mt-1">Review and approve manual bank transfer orders.</p>
      </div>

      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders?.map((order: any) => (
              <TableRow key={order.id}>
                <TableCell>
                  <div className="font-mono text-xs text-slate-500">{order.id.substring(0, 8)}…</div>
                </TableCell>
                <TableCell>
                  <div className="text-sm space-y-1">
                    {order.order_items?.map((item: any, i: number) => (
                      <div key={i}>{item.products?.title}</div>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="font-bold">Rs {Number(order.total).toLocaleString()}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor[order.status] || ''}`}>
                    {order.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  {order.status === 'PENDING_MANUAL' && (
                    <div className="flex justify-end gap-2">
                      <form action={async () => { 'use server'; await approveManualPaymentAction(order.id) }}>
                        <Button type="submit" size="sm" className="bg-green-600 hover:bg-green-700">
                          Approve
                        </Button>
                      </form>
                      <form action={async () => { 'use server'; await rejectManualPaymentAction(order.id) }}>
                        <Button type="submit" size="sm" variant="destructive">
                          Reject
                        </Button>
                      </form>
                    </div>
                  )}
                  {order.status !== 'PENDING_MANUAL' && (
                    <span className="text-slate-400 text-sm">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {(!orders || orders.length === 0) && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-slate-500">
                  No orders to review.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
