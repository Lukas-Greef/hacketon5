'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function ReplyForm({ topicId }: { topicId: number | string }) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formEl = e.currentTarget
    const content = String(new FormData(formEl).get('content')).trim()
    if (!content) return
    setLoading(true)
    setError('')
    const res = await fetch('/api/forum-posts', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic: topicId, content }),
    })
    setLoading(false)
    if (!res.ok) {
      const data = await res.json().catch(() => null)
      setError(data?.errors?.[0]?.message || 'Je reactie kon niet worden geplaatst.')
      return
    }
    formEl.reset()
    router.refresh()
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Jouw reactie
        <textarea name="content" rows={4} required maxLength={2000} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn" disabled={loading}>{loading ? 'Bezig...' : 'Reactie plaatsen'}</button>
    </form>
  )
}

export function ReportButton({ postId }: { postId: number | string }) {
  const [message, setMessage] = useState('')
  return (
    <span>
      <button
        className="link-button small"
        onClick={async () => {
          const res = await fetch(`/api/forum-posts/${postId}/report`, { method: 'POST', credentials: 'include' })
          const data = await res.json().catch(() => null)
          setMessage(data?.message || 'Melden is mislukt.')
        }}
      >
        Melden
      </button>
      {message && <span className="small muted"> {message}</span>}
    </span>
  )
}

export function NewTopicForm() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setLoading(true)
    setError('')
    const topicRes = await fetch('/api/forum-topics', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: form.get('title'), subject: form.get('subject') }),
    })
    const topicData = await topicRes.json().catch(() => null)
    if (!topicRes.ok) {
      setError(topicData?.errors?.[0]?.message || 'Het onderwerp kon niet worden aangemaakt.')
      setLoading(false)
      return
    }
    const topicId = topicData.doc.id
    await fetch('/api/forum-posts', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic: topicId, content: form.get('content') }),
    })
    router.push(`/forum/${topicId}`)
    router.refresh()
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Titel
        <input name="title" required minLength={5} maxLength={120} />
      </label>
      <label>
        Onderwerp
        <select name="subject" defaultValue="algemeen">
          <option value="algemeen">Algemeen</option>
          <option value="artiesten">Artiesten</option>
          <option value="albums">Albums</option>
          <option value="apparatuur">Apparatuur</option>
        </select>
      </label>
      <label>
        Eerste bericht
        <textarea name="content" rows={6} required maxLength={2000} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn" disabled={loading}>{loading ? 'Bezig...' : 'Onderwerp starten'}</button>
    </form>
  )
}
