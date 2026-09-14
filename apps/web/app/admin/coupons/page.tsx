import { getCoupons } from '@/services/couponService'
import { createCouponAction, deactivateCouponAction } from './actions'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tag, Plus, CheckCircle2, XCircle } from 'lucide-react'

export default async function CouponsPage() {
  const coupons = await getCoupons()

  return (
    <div className="space-y-6 font-body">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Coupons & Promo Codes</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
              {coupons?.length ?? 0} codes
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Create and manage promotional discount codes for checkout discounts.
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#2563EB] hover:bg-blue-700 text-white font-medium text-sm rounded-lg flex items-center gap-1.5 shadow-sm">
              <Plus className="w-4 h-4" /> Create Coupon
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-lg font-semibold text-slate-900">Create New Promo Code</DialogTitle>
            </DialogHeader>
            <form action={async (f) => { 'use server'; await createCouponAction(f) }} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="code" className="text-xs font-semibold text-slate-700">Coupon Promo Code</Label>
                <Input id="code" name="code" placeholder="e.g. GRE330" required className="uppercase font-mono rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="discountType" className="text-xs font-semibold text-slate-700">Discount Type</Label>
                <select 
                  id="discountType"
                  name="discountType" 
                  className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="PERCENTAGE">Percentage (%) Discount</option>
                  <option value="FIXED">Fixed Amount (PKR Rs) Off</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="discountValue" className="text-xs font-semibold text-slate-700">Discount Amount</Label>
                <Input id="discountValue" name="discountValue" type="number" min="1" step="0.01" placeholder="e.g. 25" required className="rounded-lg text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="maxUses" className="text-xs font-semibold text-slate-700">Max Redemption Uses</Label>
                  <Input id="maxUses" name="maxUses" type="number" min="0" placeholder="Leave empty for unlimited" className="rounded-lg text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="expiresAt" className="text-xs font-semibold text-slate-700">Expiration Date</Label>
                  <Input id="expiresAt" name="expiresAt" type="date" className="rounded-lg text-sm" />
                </div>
              </div>
              <Button type="submit" className="w-full bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg font-medium">
                Save Promo Code
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table Container */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-none">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80 border-b border-slate-200 text-xs text-slate-500 uppercase font-semibold tracking-wider">
              <TableHead className="py-3 px-4">Coupon Code</TableHead>
              <TableHead className="py-3 px-4">Type</TableHead>
              <TableHead className="py-3 px-4">Discount Value</TableHead>
              <TableHead className="py-3 px-4">Usage</TableHead>
              <TableHead className="py-3 px-4">Expiry</TableHead>
              <TableHead className="py-3 px-4">Status</TableHead>
              <TableHead className="py-3 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 text-sm">
            {coupons?.map((coupon: any) => (
              <TableRow key={coupon.id} className="hover:bg-slate-50/60 transition-colors">
                <TableCell className="py-3.5 px-4">
                  <code className="bg-blue-50 text-[#2563EB] border border-blue-200 px-2 py-0.5 rounded font-mono text-xs font-bold tracking-wider">
                    {coupon.code}
                  </code>
                </TableCell>
                <TableCell className="py-3.5 px-4 text-slate-600 text-xs">
                  {coupon.discount_type === 'PERCENTAGE' ? 'Percentage' : 'Fixed Amount'}
                </TableCell>
                <TableCell className="py-3.5 px-4 font-bold text-slate-900">
                  {coupon.discount_type === 'PERCENTAGE'
                    ? `${coupon.discount_value}%`
                    : `Rs ${Number(coupon.discount_value).toLocaleString()}`}
                </TableCell>
                <TableCell className="py-3.5 px-4 text-slate-600 text-xs font-mono">
                  {coupon.used_count}{coupon.max_uses ? ` / ${coupon.max_uses}` : ' (Unlimited)'}
                </TableCell>
                <TableCell className="py-3.5 px-4 text-slate-500 text-xs">
                  {coupon.expires_at ? new Date(coupon.expires_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) : 'Never'}
                </TableCell>
                <TableCell className="py-3.5 px-4">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    coupon.is_active ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}>
                    {coupon.is_active ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" /> Active
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3 h-3" /> Inactive
                      </>
                    )}
                  </span>
                </TableCell>
                <TableCell className="py-3.5 px-4 text-right">
                  {coupon.is_active && (
                    <form action={async () => { 'use server'; await deactivateCouponAction(coupon.id) }}>
                      <Button type="submit" size="sm" variant="outline" className="rounded-md text-xs font-medium border-slate-200 hover:bg-slate-100 text-slate-700">
                        Deactivate
                      </Button>
                    </form>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {(!coupons || coupons.length === 0) && (
              <TableRow>
                <TableCell colSpan={7} className="h-28 text-center text-slate-400">
                  No promotional coupons created yet. Click &quot;Create Coupon&quot; to add one.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
