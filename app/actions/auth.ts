'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

type LoginState = {
  error: string | null
}

export async function loginAction(prevState: LoginState, formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const res = await fetch('http://localhost:3444/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  if (!res.ok) {
    return { error: 'Credenciais inválidas' }
  }
/*
  const { token } = await res.json()

  ;(await cookies()).set('session_token', token, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 dias
  })*/

  redirect('/dashboard') 
}