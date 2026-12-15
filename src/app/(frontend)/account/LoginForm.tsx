'use client'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { safeRedirect } from '@/lib/format'

export function LoginForm() {
  const router = useRouter()
  const params = useSearchParams()
  const next = safeRedirect(params.get('next'))
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const form = new FormData(e.currentTarget)
    const res = await fetch('/api/users/login', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: form.get('email'), password: form.get('password') }),
    })
    setLoading(false)
    if (!res.ok) {
      setError('E-mailadres of wachtwoord is onjuist.')
      return
    }
    router.push(next)
    router.refresh()
  }

  return (
    <form className="form form--narrow" onSubmit={onSubmit}>
      <label>
        E-mailadres
        <input type="email" name="email" required autoComplete="email" />
      </label>
      <label>
        Wachtwoord
        <input type="password" name="password" required autoComplete="current-password" />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn btn--block" disabled={loading}>{loading ? 'Bezig...' : 'Inloggen'}</button>
      <p className="small">
        Nog geen account? <Link href={`/account/registreren?next=${encodeURIComponent(next)}`}>Registreer hier</Link>
      </p>
    </form>
  )
}
