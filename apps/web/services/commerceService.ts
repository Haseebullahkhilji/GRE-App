import { createClient } from '@/lib/supabase/server'

export async function getAvailableProducts() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      product_items (
        price,
        courses (id, title, description)
      )
    `)
    .eq('active', true)
    
  if (error) throw error
  return data
}

export async function getOrCreateCart() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  // Check for active cart
  let { data: cart } = await supabase
    .from('carts')
    .select('*')
    .eq('user_id', user.id)
    .eq('status', 'ACTIVE')
    .maybeSingle()

  if (!cart) {
    const { data: newCart, error } = await supabase
      .from('carts')
      .insert([{ user_id: user.id }])
      .select()
      .single()
      
    if (error) throw error
    cart = newCart
  }
  
  return cart
}

export async function addToCart(productId: string) {
  const supabase = await createClient()
  const cart = await getOrCreateCart()
  
  const { error } = await supabase
    .from('cart_items')
    .insert([{ cart_id: cart.id, product_id: productId }])
    
  if (error) {
    // Ignore duplicate insert errors (already in cart)
    if (error.code !== '23505') throw error
  }
}

export async function getCartItems() {
  const supabase = await createClient()
  const cart = await getOrCreateCart()
  
  const { data, error } = await supabase
    .from('cart_items')
    .select(`
      id,
      quantity,
      products (
        id,
        type,
        product_items (price, courses(title))
      )
    `)
    .eq('cart_id', cart.id)

  if (error) throw error
  return { cart, items: data }
}

export async function processCheckout(cartId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  // Fetch cart items to calculate totals
  const { data: items, error: itemsError } = await supabase
    .from('cart_items')
    .select('*, products(product_items(price, course_id, sub_course_id))')
    .eq('cart_id', cartId)
    
  if (itemsError) throw itemsError
  if (!items || items.length === 0) throw new Error("Cart is empty")
  
  // Calculate total
  let subtotal = 0
  items.forEach((item: any) => {
    subtotal += Number(item.products?.product_items[0]?.price || 0) * item.quantity
  })

  // Create order
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert([{
      user_id: user.id,
      subtotal,
      total: subtotal,
      status: 'PENDING'
    }])
    .select()
    .single()
    
  if (orderError) throw orderError

  // Insert order items
  const orderItemsData = items.map((item: any) => ({
    order_id: order.id,
    product_id: item.product_id,
    quantity: item.quantity,
    unit_price: item.products?.product_items[0]?.price,
    final_price: item.products?.product_items[0]?.price
  }))
  
  await supabase.from('order_items').insert(orderItemsData)

  // Create pending payment
  const { data: payment, error: paymentError } = await supabase
    .from('payments')
    .insert([{
      order_id: order.id,
      user_id: user.id,
      gateway: 'MOCK_STRIPE',
      amount: subtotal,
      status: 'PENDING'
    }])
    .select()
    .single()
    
  if (paymentError) throw paymentError

  // Deactivate cart
  await supabase.from('carts').update({ status: 'COMPLETED' }).eq('id', cartId)

  return order.id
}

export async function processSuccessfulPayment(orderId: string, provider: 'EASYPAISA' | 'JAZZCASH' | 'CARD' | 'MANUAL', providerRef?: string) {
  const supabase = await createClient()

  // 1. Mark Order as PAID
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .update({ status: 'PAID' })
    .eq('id', orderId)
    .select()
    .single()

  if (orderError) throw orderError

  // 2. Mark Payment as PAID
  const { error: paymentError } = await supabase
    .from('payments')
    .update({ 
      status: 'PAID',
      provider: provider,
      provider_transaction_id: providerRef
    })
    .eq('order_id', orderId)
    
  if (paymentError) throw paymentError

  // 3. Grant Entitlements
  const { data: orderItems, error: itemsError } = await supabase
    .from('order_items')
    .select('*, products(*)')
    .eq('order_id', orderId)

  if (itemsError) throw itemsError

  const entitlements = orderItems.map((item: any) => ({
    user_id: order.user_id,
    course_id: item.products.course_id,
    sub_course_id: item.products.sub_course_id,
    status: 'ACTIVE'
  }))

  const { error: entError } = await supabase
    .from('entitlements')
    .insert(entitlements)

  if (entError) {
    // If it violates unique constraint (already entitled), that's fine.
    if (entError.code !== '23505') {
       throw entError
    }
  }

  return true
}

export async function markOrderAsPendingManual(orderId: string) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('orders')
    .update({ status: 'PENDING_MANUAL' })
    .eq('id', orderId)
    
  if (error) throw error
  return true
}
