'use client'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { safeRedirect } from '@/lib/format'

export function RegisterForm() {
  const router = useRouter()
  const params = useSearchParams()
  const next = safeRedirect(params.get('next'))
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const form = new FormData(e.currentTarget)
    const password = String(form.get('password'))
    if (password.length < 8) {
      setError('Je wachtwoord moet minimaal 8 tekens lang zijn.')
      return
    }
    if (password !== form.get('passwordConfirm')) {
      setError('De wachtwoorden komen niet overeen.')
      return
    }
    setLoading(true)
    const body = { name: form.get('name'), email: form.get('email'), password }
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (!res.ok) {
      const data = await res.json().catch(() => null)
      const msg = data?.errors?.[0]?.data?.errors?.[0]?.message || data?.errors?.[0]?.message
      setError(msg?.includes('email') || msg?.includes('e-mail') ? 'Dit e-mailadres is al in gebruik.' : msg || 'Registreren is mislukt.')
      setLoading(false)
      return
    }
    // Direct inloggen na registratie
    await fetch('/api/users/login', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: body.email, password }),
    })
    router.push(next)
    router.refresh()
  }

  return (
    <form className="form form--narrow" onSubmit={onSubmit}>
      <label>
        Naam
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        E-mailadres
        <input type="email" name="email" required autoComplete="email" />
      </label>
      <label>
        Wachtwoord (minimaal 8 tekens)
        <input type="password" name="password" required autoComplete="new-password" />
      </label>
      <label>
        Herhaal wachtwoord
        <input type="password" name="passwordConfirm" required autoComplete="new-password" />
      </label>
      <label className="checkbox">
        <input type="checkbox" required /> Ik ga akkoord met de verwerking van mijn gegevens volgens de privacyverklaring.
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn btn--block" disabled={loading}>{loading ? 'Bezig...' : 'Account aanmaken'}</button>
      <p className="small">
        Heb je al een account? <Link href="/account/inloggen">Log in</Link>
      </p>
    </form>
  )
}
