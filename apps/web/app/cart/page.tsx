import { getCartItems } from '@/services/commerceService'
import { checkoutAction } from '../store/actions'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default async function CartPage() {
  const { cart, items } = await getCartItems()
  
  let subtotal = 0
  items?.forEach((item: any) => {
    subtotal += Number(item.products?.product_items[0]?.price || 0) * item.quantity
  })

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href="/store" className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Store
        </Link>
        <h1 className="text-3xl font-bold text-slate-900">Your Cart</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {items?.map((item: any) => {
              const productItem = item.products?.product_items[0]
              return (
                <div key={item.id} className="flex justify-between items-center py-2 border-b last:border-0">
                  <div>
                    <div className="font-medium">{productItem?.courses?.title || 'Product'}</div>
                    <div className="text-sm text-slate-500">Qty: {item.quantity}</div>
                  </div>
                  <div className="font-bold">Rs {productItem?.price}</div>
                </div>
              )
            })}
            {(!items || items.length === 0) && (
              <div className="text-center py-8 text-slate-500">Your cart is empty.</div>
            )}
          </CardContent>
          <CardFooter className="flex justify-between items-center bg-slate-100 rounded-b-lg p-6">
            <div className="text-xl font-bold">Total: Rs {subtotal}</div>
            <form action={async () => {
              'use server'
              await checkoutAction(cart.id)
            }}>
              <Button type="submit" disabled={!items || items.length === 0} size="lg">
                Proceed to Checkout
              </Button>
            </form>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
