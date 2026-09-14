'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const parsed = authSchema.safeParse(data)
  
  if (!parsed.success) {
    return { error: 'Invalid email or password format' }
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    if (error.message.toLowerCase().includes('email not confirmed')) {
      return { error: 'Your email has not been confirmed yet. Please check your inbox for the verification link.' }
    }
    return { error: error.message }
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    options: {
        data: {
            full_name: formData.get('fullName') as string
        }
    }
  }

  const parsed = authSchema.safeParse({ email: data.email, password: data.password })
  
  if (!parsed.success) {
    return { error: 'Invalid email or password format' }
  }

  const { data: authData, error } = await supabase.auth.signUp(data)

  if (error) {
    if (error.code === 'over_email_send_rate_limit' || error.message.toLowerCase().includes('rate limit')) {
      return {
        error: 'Supabase email rate limit reached (free tier limit of ~3 emails/hour). Please wait a few minutes, or disable "Confirm email" in your Supabase project dashboard under Authentication > Providers > Email for instant testing.'
      }
    }
    return { error: error.message }
  }

  // If email confirmation is enabled in Supabase, user is created but session is null
  if (authData?.user && !authData?.session) {
    return {
      success: true,
      message: 'Account created successfully! Please check your email to confirm your account, or log in if confirmation is not required.'
    }
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function devLogin() {
  const cookieStore = await cookies()
  const devUser = {
    id: '11111111-1111-1111-1111-111111111111',
    email: 'student@example.com',
    user_metadata: { full_name: 'Demo Student' },
    role: 'authenticated'
  }
  cookieStore.set('dev_user', JSON.stringify(devUser), {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
  })
  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('dev_user')
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/login')
}
