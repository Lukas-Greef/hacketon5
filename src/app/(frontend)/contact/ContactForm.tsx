'use client'
import { useState } from 'react'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formEl = e.currentTarget
    const form = new FormData(formEl)
    setStatus('sending')
    const res = await fetch('/api/contact-messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    })
    if (res.ok) {
      formEl.reset()
      setStatus('sent')
    } else {
      setStatus('error')
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Naam
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        E-mailadres
        <input type="email" name="email" required autoComplete="email" />
      </label>
      <label>
        Onderwerp
        <input name="subject" required />
      </label>
      <label>
        Bericht
        <textarea name="message" rows={5} required />
      </label>
      <button className="btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Versturen...' : 'Versturen'}
      </button>
      {status === 'sent' && <p className="success" role="status">Bedankt! We nemen zo snel mogelijk contact met je op.</p>}
      {status === 'error' && <p className="error" role="alert">Versturen is mislukt, controleer de velden.</p>}
    </form>
  )
}
