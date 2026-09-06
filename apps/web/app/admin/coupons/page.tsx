import { getCoupons } from '@/services/couponService'
import { createCouponAction, deactivateCouponAction } from './actions'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tag } from 'lucide-react'

export default async function CouponsPage() {
  const coupons = await getCoupons()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><Tag size={22} /> Coupons</h1>
          <p className="text-slate-500 text-sm mt-1">Manage discount codes for checkout.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Create Coupon</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New Coupon</DialogTitle>
            </DialogHeader>
            <form action={async (f) => { 'use server'; await createCouponAction(f) }} className="space-y-4">
              <div className="space-y-2">
                <Label>Coupon Code</Label>
                <Input name="code" placeholder="e.g. WELCOME20" required />
              </div>
              <div className="space-y-2">
                <Label>Discount Type</Label>
                <select name="discountType" className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm">
                  <option value="PERCENTAGE">Percentage (%)</option>
                  <option value="FIXED">Fixed Amount (Rs)</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Discount Value</Label>
                <Input name="discountValue" type="number" min="1" step="0.01" placeholder="e.g. 20" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Max Uses (optional)</Label>
                  <Input name="maxUses" type="number" min="0" placeholder="Unlimited" />
                </div>
                <div className="space-y-2">
                  <Label>Expires At (optional)</Label>
                  <Input name="expiresAt" type="date" />
                </div>
              </div>
              <Button type="submit" className="w-full">Save Coupon</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Uses</TableHead>
              <TableHead>Expires</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {coupons?.map((coupon: any) => (
              <TableRow key={coupon.id}>
                <TableCell>
                  <code className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded font-mono text-sm font-bold">
                    {coupon.code}
                  </code>
                </TableCell>
                <TableCell className="text-slate-500 text-sm">{coupon.discount_type}</TableCell>
                <TableCell className="font-bold">
                  {coupon.discount_type === 'PERCENTAGE'
                    ? `${coupon.discount_value}%`
                    : `Rs ${Number(coupon.discount_value).toLocaleString()}`}
                </TableCell>
                <TableCell className="text-slate-500">
                  {coupon.used_count}{coupon.max_uses ? `/${coupon.max_uses}` : ''}
                </TableCell>
                <TableCell className="text-slate-500 text-sm">
                  {coupon.expires_at ? new Date(coupon.expires_at).toLocaleDateString() : 'Never'}
                </TableCell>
                <TableCell>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${coupon.is_active ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                    {coupon.is_active ? 'Active' : 'Inactive'}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  {coupon.is_active && (
                    <form action={async () => { 'use server'; await deactivateCouponAction(coupon.id) }}>
                      <Button type="submit" size="sm" variant="outline">Deactivate</Button>
                    </form>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {(!coupons || coupons.length === 0) && (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-slate-500">
                  No coupons created yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
