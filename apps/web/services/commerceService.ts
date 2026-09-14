import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export const FALLBACK_PRODUCTS = [
  {
    id: '66666666-6666-6666-6666-666666666661',
    type: 'COMPLETE_COURSE',
    active: true,
    product_items: [
      {
        price: 15000,
        courses: {
          id: '33333333-3333-3333-3333-333333333333',
          title: 'Complete GRE Preparation Course',
          description: 'The most comprehensive GRE course in Pakistan',
        },
      },
    ],
  },
  {
    id: '66666666-6666-6666-6666-666666666662',
    type: 'SUB_COURSE',
    active: true,
    product_items: [
      {
        price: 5000,
        sub_courses: {
          id: '44444444-4444-4444-4444-444444444441',
          title: 'Quantitative Reasoning Module',
          description: 'Math fundamentals and strategies',
        },
      },
    ],
  },
  {
    id: '66666666-6666-6666-6666-666666666663',
    type: 'SUB_COURSE',
    active: true,
    product_items: [
      {
        price: 5000,
        sub_courses: {
          id: '44444444-4444-4444-4444-444444444442',
          title: 'Verbal Reasoning Module',
          description: 'Vocabulary and reading comprehension',
        },
      },
    ],
  },
]

export async function getAvailableProducts() {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        product_items (
          price,
          courses (id, title, description),
          sub_courses (id, title, description)
        )
      `)
      .eq('active', true)
      
    if (error || !data || data.length === 0) return FALLBACK_PRODUCTS
    return data
  } catch {
    return FALLBACK_PRODUCTS
  }
}

export async function getCookieCartItems(): Promise<string[]> {
  try {
    const cookieStore = await cookies()
    const cartCookie = cookieStore.get('gre_cart')?.value
    if (cartCookie) {
      const parsed = JSON.parse(cartCookie)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {}
  return []
}

export async function getOrCreateCart() {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { id: 'session-cart', user_id: 'guest', status: 'ACTIVE' }

    // Check for active cart in database
    let { data: cart, error: cartErr } = await supabase
      .from('carts')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'ACTIVE')
      .maybeSingle()

    if (cartErr || !cart) {
      const { data: newCart, error } = await supabase
        .from('carts')
        .insert([{ user_id: user.id }])
        .select()
        .single()
        
      if (!error && newCart) return newCart
      return { id: 'session-cart', user_id: user.id, status: 'ACTIVE' }
    }
    
    return cart
  } catch {
    return { id: 'session-cart', user_id: 'guest', status: 'ACTIVE' }
  }
}

export async function addToCart(productId: string) {
  // 1. Always update cookie cart for guaranteed state across guest, dev, and authenticated users
  try {
    const cookieStore = await cookies()
    let currentIds: string[] = []
    const cartCookie = cookieStore.get('gre_cart')?.value
    if (cartCookie) {
      try {
        const parsed = JSON.parse(cartCookie)
        if (Array.isArray(parsed)) currentIds = parsed
      } catch {}
    }
    if (!currentIds.includes(productId)) {
      currentIds.push(productId)
    }
    cookieStore.set('gre_cart', JSON.stringify(currentIds), {
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      sameSite: 'lax',
    })
  } catch (err) {
    console.error('Error updating cookie cart:', err)
  }

  // 2. Also attempt to sync to Supabase database
  try {
    const supabase = await createClient()
    const cart = await getOrCreateCart()
    if (cart && cart.id && cart.id !== 'session-cart') {
      const { error } = await supabase
        .from('cart_items')
        .insert([{ cart_id: cart.id, product_id: productId }])
        
      if (error && error.code !== '23505') {
        console.warn('Supabase cart_items insert warning:', error.message)
      }
    }
  } catch (err) {
    console.warn('Supabase cart sync warning:', err)
  }
}

export async function removeFromCart(productId: string) {
  // 1. Remove from cookie cart
  try {
    const cookieStore = await cookies()
    const cartCookie = cookieStore.get('gre_cart')?.value
    if (cartCookie) {
      const parsed = JSON.parse(cartCookie)
      if (Array.isArray(parsed)) {
        const updated = parsed.filter(id => id !== productId)
        cookieStore.set('gre_cart', JSON.stringify(updated), {
          path: '/',
          maxAge: 60 * 60 * 24 * 7,
          sameSite: 'lax',
        })
      }
    }
  } catch (err) {
    console.error('Error removing from cookie cart:', err)
  }

  // 2. Also remove from Supabase if connected
  try {
    const supabase = await createClient()
    const cart = await getOrCreateCart()
    if (cart && cart.id && cart.id !== 'session-cart') {
      await supabase
        .from('cart_items')
        .delete()
        .eq('cart_id', cart.id)
        .eq('product_id', productId)
    }
  } catch (err) {
    console.warn('Supabase cart delete warning:', err)
  }
}

export async function getCartItems() {
  const allProducts = await getAvailableProducts()
  const cookieProductIds = await getCookieCartItems()

  // 1. Try fetching from Supabase DB first
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (user) {
      const cart = await getOrCreateCart()
      if (cart && cart.id && cart.id !== 'session-cart') {
        const { data: dbItems, error } = await supabase
          .from('cart_items')
          .select(`
            id,
            quantity,
            product_id,
            products (
              id,
              type,
              product_items (
                price,
                courses (title),
                sub_courses (title)
              )
            )
          `)
          .eq('cart_id', cart.id)

        if (!error && dbItems && dbItems.length > 0) {
          return { cart, items: dbItems }
        }
      }
    }
  } catch (err) {
    console.warn('Supabase getCartItems warning:', err)
  }

  // 2. Match cookie items with available product catalog
  const items = cookieProductIds.map(productId => {
    const product = allProducts.find((p: any) => p.id === productId)
    return {
      id: `cart-item-${productId}`,
      quantity: 1,
      product_id: productId,
      products: product || {
        id: productId,
        type: 'COMPLETE_COURSE',
        product_items: [{ price: 15000, courses: { title: 'Complete GRE Preparation Course' } }]
      }
    }
  })

  return {
    cart: { id: 'session-cart', user_id: 'current-user', status: 'ACTIVE' },
    items,
  }
}

export async function processCheckout(cartId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const userId = user?.id || '11111111-1111-1111-1111-111111111111'

  const { items } = await getCartItems()
  if (!items || items.length === 0) throw new Error("Cart is empty")

  let subtotal = 0
  items.forEach((item: any) => {
    const pItem = item.products?.product_items?.[0]
    subtotal += Number(pItem?.price || 0) * (item.quantity || 1)
  })

  let orderId = `ord-${Date.now()}`

  try {
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert([{
        user_id: userId,
        subtotal,
        total: subtotal,
        status: 'PENDING'
      }])
      .select()
      .single()

    if (!orderError && order) {
      orderId = order.id

      const orderItemsData = items.map((item: any) => ({
        order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity || 1,
        unit_price: item.products?.product_items?.[0]?.price || 0,
        final_price: item.products?.product_items?.[0]?.price || 0
      }))

      await supabase.from('order_items').insert(orderItemsData)

      await supabase
        .from('payments')
        .insert([{
          order_id: order.id,
          user_id: userId,
          gateway: 'MOCK_STRIPE',
          amount: subtotal,
          status: 'PENDING'
        }])

      if (cartId && cartId !== 'session-cart') {
        await supabase.from('carts').update({ status: 'COMPLETED' }).eq('id', cartId)
      }
    }
  } catch (err) {
    console.warn('Order DB insert warning (fallback session order created):', err)
  }

  // Clear cookie cart upon checkout
  try {
    const cookieStore = await cookies()
    cookieStore.delete('gre_cart')
  } catch {}

  return orderId
}

export async function processSuccessfulPayment(orderId: string, provider: 'EASYPAISA' | 'JAZZCASH' | 'CARD' | 'MANUAL', providerRef?: string) {
  try {
    const supabase = await createClient()

    // 1. Mark Order as PAID
    await supabase
      .from('orders')
      .update({ status: 'PAID' })
      .eq('id', orderId)

    // 2. Mark Payment as PAID
    await supabase
      .from('payments')
      .update({ 
        status: 'PAID',
        provider: provider,
        provider_transaction_id: providerRef
      })
      .eq('order_id', orderId)

    // 3. Grant Entitlements
    const { data: orderItems } = await supabase
      .from('order_items')
      .select('*, products(*)')
      .eq('order_id', orderId)

    if (orderItems && orderItems.length > 0) {
      const entitlements = orderItems.map((item: any) => ({
        user_id: item.user_id,
        course_id: item.products?.course_id,
        sub_course_id: item.products?.sub_course_id,
        status: 'ACTIVE'
      }))

      await supabase
        .from('entitlements')
        .insert(entitlements)
    }
  } catch (err) {
    console.warn('Payment success processing warning:', err)
  }

  return true
}

export async function markOrderAsPendingManual(orderId: string) {
  try {
    const supabase = await createClient()
    await supabase
      .from('orders')
      .update({ status: 'PENDING_MANUAL' })
      .eq('id', orderId)
  } catch {}
  return true
}
