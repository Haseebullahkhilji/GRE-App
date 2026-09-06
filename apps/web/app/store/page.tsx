import { getAvailableProducts } from '@/services/commerceService'
import { addToCartAction } from './actions'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default async function StorePage() {
  const products = await getAvailableProducts()

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex justify-between items-center">
          <Link href="/dashboard" className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-2">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
          <Link href="/cart">
            <Button variant="outline">View Cart</Button>
          </Link>
        </div>
        <h1 className="text-3xl font-bold text-slate-900">GRE App Store</h1>
        <p className="text-slate-600">Purchase complete courses or individual modules.</p>
        
        <div className="grid gap-6 md:grid-cols-3 mt-8">
          {products?.map((product: any) => {
            const item = product.product_items[0]
            if (!item) return null
            const title = item.courses?.title || 'Unknown Product'
            
            return (
              <Card key={product.id} className="flex flex-col">
                <CardHeader>
                  <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="text-2xl font-bold">Rs {item.price}</div>
                  <p className="text-slate-500 text-sm mt-2">
                    {product.type === 'COMPLETE_COURSE' ? 'Full access to all modules' : 'Access to specific module'}
                  </p>
                </CardContent>
                <CardFooter>
                  <form action={async () => {
                    'use server'
                    await addToCartAction(product.id)
                  }} className="w-full">
                    <Button type="submit" className="w-full">Add to Cart</Button>
                  </form>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
