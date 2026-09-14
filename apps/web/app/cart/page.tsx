import { getCartItems } from '@/services/commerceService'
import { checkoutAction, removeFromCartAction } from '../store/actions'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowLeft, ShoppingBag, ShieldCheck, ArrowRight, Trash2 } from 'lucide-react'
import { StudentNav } from '@/components/StudentNav'

export const dynamic = 'force-dynamic'

export default async function CartPage() {
  const { cart, items } = await getCartItems()

  let subtotal = 0
  items?.forEach((item: any) => {
    subtotal += Number(item.products?.product_items?.[0]?.price || 0) * (item.quantity || 1)
  })

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <StudentNav />

      <main className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-2">
          <Link href="/store" className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
            <ArrowLeft size={13} /> Back to Course Store
          </Link>
        </div>

        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">Your Shopping Cart</h1>
          <p className="text-xs text-slate-500 mt-1">Review your selected courses and proceed to secure checkout.</p>
        </div>

        <Card className="bg-white rounded-[14px] border border-slate-200 shadow-xs overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="font-heading text-lg font-bold text-slate-900">
                Course Selection ({items?.length || 0})
              </CardTitle>
              <span className="text-xs text-slate-500 font-medium">PKR Local Pricing</span>
            </div>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100 p-6 space-y-0">
            {items?.map((item: any) => {
              const productItem = item.products?.product_items?.[0]
              const title = productItem?.courses?.title || productItem?.sub_courses?.title || item.products?.title || 'GRE Curriculum Module'
              const price = Number(productItem?.price || 0)
              const productId = item.product_id || item.products?.id

              return (
                <div key={item.id} className="flex justify-between items-center py-4 first:pt-0 last:pb-0">
                  <div className="space-y-1">
                    <div className="font-heading font-semibold text-sm sm:text-base text-slate-900">
                      {title}
                    </div>
                    <div className="text-xs text-slate-500">
                      Full access • Video lessons, quizzes, doubt threads
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-heading font-bold text-base sm:text-lg text-slate-900">
                        Rs {price.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-slate-400">Qty: {item.quantity || 1}</div>
                    </div>
                    {productId && (
                      <form action={async () => {
                        'use server'
                        await removeFromCartAction(productId)
                      }}>
                        <button
                          type="submit"
                          title="Remove from cart"
                          className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              )
            })}

            {(!items || items.length === 0) && (
              <div className="text-center py-12 space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                  <ShoppingBag size={24} />
                </div>
                <div className="font-heading text-base font-semibold text-slate-800">Your Cart is Empty</div>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  You haven't added any GRE courses or sub-courses to your cart yet.
                </p>
                <Link href="/store" className="inline-block pt-2">
                  <Button size="sm" className="bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold rounded-[8px]">
                    Browse Course Store
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>

          {items && items.length > 0 && (
            <CardFooter className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50 border-t border-slate-200/80 p-6">
              <div className="text-center sm:text-left">
                <div className="text-xs text-slate-500">Order Subtotal</div>
                <div className="font-heading text-2xl font-bold text-slate-900">
                  Rs {subtotal.toLocaleString()}
                </div>
              </div>

              <form
                action={async () => {
                  'use server'
                  await checkoutAction(cart.id)
                }}
                className="w-full sm:w-auto"
              >
                <Button
                  type="submit"
                  disabled={!items || items.length === 0}
                  className="w-full sm:w-auto bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs rounded-[10px] px-8 h-10 shadow-xs"
                >
                  Proceed to Checkout <ArrowRight size={14} className="ml-1.5" />
                </Button>
              </form>
            </CardFooter>
          )}
        </Card>

        <div className="flex items-center justify-center gap-6 text-xs text-slate-500 pt-2">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-emerald-600" /> Secure SSL Checkout
          </span>
          <span>•</span>
          <span>Instant Account Activation</span>
        </div>
      </main>
    </div>
  )
}

