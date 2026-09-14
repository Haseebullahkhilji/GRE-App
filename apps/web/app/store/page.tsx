import { getAvailableProducts } from '@/services/commerceService'
import { addToCartAction } from './actions'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowLeft, ShoppingCart, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react'
import { StudentNav } from '@/components/StudentNav'

export const dynamic = 'force-dynamic'

export default async function StorePage() {
  const products = await getAvailableProducts()

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <StudentNav />

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 md:p-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link href="/dashboard" className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
                <ArrowLeft size={13} /> Dashboard
              </Link>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              GRE Course Store & Module Catalog
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Purchase the complete masterclass bundle or pick individual sub-courses for targeted score gains.
            </p>
          </div>

          <Link href="/cart">
            <Button variant="outline" className="border-slate-300 hover:border-blue-600 hover:text-blue-600 text-xs font-semibold rounded-[8px]">
              <ShoppingCart size={15} className="mr-1.5 text-slate-600" /> View Shopping Cart
            </Button>
          </Link>
        </div>

        {/* Pricing & Trust Notice */}
        <div className="bg-blue-50/70 border border-blue-100 rounded-[14px] p-4 flex flex-wrap items-center justify-between gap-4 text-xs text-blue-900">
          <div className="flex items-center gap-2 font-medium">
            <Sparkles size={16} className="text-blue-600 shrink-0" />
            <span>All purchases include 6 months unlimited video access, quiz attempts, and AI doubt clearing.</span>
          </div>
          <div className="flex items-center gap-2 font-semibold text-blue-700">
            <ShieldCheck size={16} className="text-emerald-600" />
            <span>JazzCash, Easypaisa, Bank Transfer & Cards</span>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-6">
          {products?.map((product: any) => {
            const item = product.product_items?.[0]
            if (!item) return null
            const title = item.courses?.title || item.sub_courses?.title || (product.type === 'COMPLETE_COURSE' ? 'Complete GRE Preparation Course' : 'GRE Specialized Module')
            const isComplete = product.type === 'COMPLETE_COURSE'

            return (
              <Card
                key={product.id}
                className={`flex flex-col bg-white rounded-[14px] shadow-xs transition-all hover:shadow-md ${
                  isComplete ? 'border-2 border-blue-600' : 'border border-slate-200'
                }`}
              >
                {isComplete && (
                  <div className="bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-4 text-center rounded-t-[12px]">
                    Complete Curriculum Bundle
                  </div>
                )}
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-500 uppercase text-[10px]">
                      {isComplete ? 'Masterclass' : 'Single Sub-Course'}
                    </span>
                    <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                      Instant Access
                    </span>
                  </div>
                  <CardTitle className="font-heading text-lg font-bold text-slate-900">{title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <div>
                    <div className="font-heading text-3xl font-bold text-slate-900">
                      Rs {Number(item.price).toLocaleString()}
                    </div>
                    <p className="text-slate-500 text-xs mt-1">
                      {isComplete ? 'Full access to all 44 modular sub-courses' : 'Targeted access to this specific module'}
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                      <span>HD DRM Encrypted Video Lessons</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                      <span>Scored Practice Quizzes with Explanations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                      <span>AI Doubt Resolution Thread</span>
                    </li>
                  </ul>
                </CardContent>
                <CardFooter className="pt-2 border-t border-slate-100">
                  <form
                    action={async () => {
                      'use server'
                      await addToCartAction(product.id)
                    }}
                    className="w-full"
                  >
                    <Button
                      type="submit"
                      className={`w-full font-semibold text-xs rounded-[10px] h-9 shadow-xs ${
                        isComplete
                          ? 'bg-[#2563EB] hover:bg-blue-700 text-white'
                          : 'bg-[#172554] hover:bg-[#0f172a] text-white'
                      }`}
                    >
                      <ShoppingCart size={14} className="mr-1.5" /> Add to Cart
                    </Button>
                  </form>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}

