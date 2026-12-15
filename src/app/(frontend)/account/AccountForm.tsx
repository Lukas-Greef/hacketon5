'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function AccountForm({ id, name }: { id: number | string; name: string }) {
  const router = useRouter()
  const [message, setMessage] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const res = await fetch(`/api/users/${id}`, {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: form.get('name') }),
    })
    setMessage(res.ok ? 'Je gegevens zijn opgeslagen.' : 'Opslaan is mislukt.')
    router.refresh()
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Naam
        <input name="name" defaultValue={name} required />
      </label>
      <button className="btn">Opslaan</button>
      {message && <p className="success" role="status">{message}</p>}
    </form>
  )
}

export function LogoutButton() {
  const router = useRouter()
  return (
    <button
      className="btn btn--ghost"
      onClick={async () => {
        await fetch('/api/users/logout', { method: 'POST', credentials: 'include' })
        router.push('/')
        router.refresh()
      }}
    >
      Uitloggen
    </button>
  )
}
