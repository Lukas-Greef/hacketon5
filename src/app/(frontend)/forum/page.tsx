import Link from 'next/link'
import { formatDate } from '@/lib/format'
import { getCurrentUser, getPayloadClient } from '@/lib/payload'

export const metadata = { title: 'Muziekforum' }
export const dynamic = 'force-dynamic'

const subjects: Record<string, string> = {
  algemeen: 'Algemeen',
  artiesten: 'Artiesten',
  albums: 'Albums',
  apparatuur: 'Apparatuur',
}

export default async function ForumPage({ searchParams }: { searchParams: Promise<{ onderwerp?: string }> }) {
  const { onderwerp } = await searchParams
  const payload = await getPayloadClient()
  const user = await getCurrentUser()
  const topics = await payload.find({
    collection: 'forum-topics',
    where: onderwerp ? { subject: { equals: onderwerp } } : undefined,
    sort: '-createdAt',
    limit: 50,
  })

  // Aantal berichten per onderwerp tellen
  const counts = await Promise.all(
    topics.docs.map((t) => payload.count({ collection: 'forum-posts', where: { topic: { equals: t.id }, hidden: { not_equals: true } } })),
  )

  return (
    <>
      <div className="section-head">
        <h1>Muziekforum</h1>
        {user ? (
          <Link href="/forum/nieuw" className="btn">Nieuw onderwerp</Link>
        ) : (
          <Link href="/account/inloggen?next=/forum" className="btn btn--ghost">Log in om mee te praten</Link>
        )}
      </div>
      <p className="lead">Praat mee over artiesten, albums en apparatuur. Houd het respectvol – zie de forumregels onderaan.</p>

      <nav className="chips" aria-label="Filter op onderwerp">
        <Link href="/forum" className={!onderwerp ? 'chip chip--active' : 'chip'}>Alles</Link>
        {Object.entries(subjects).map(([value, label]) => (
          <Link key={value} href={`/forum?onderwerp=${value}`} className={onderwerp === value ? 'chip chip--active' : 'chip'}>
            {label}
          </Link>
        ))}
      </nav>

      {topics.docs.length === 0 ? (
        <p className="notice">Er zijn nog geen discussies in dit onderwerp.</p>
      ) : (
        <ul className="topic-list">
          {topics.docs.map((t, i) => (
            <li key={t.id}>
              <Link href={`/forum/${t.id}`}>
                <strong>{t.title}</strong>
              </Link>
              <span className="muted small">
                {subjects[t.subject ?? 'algemeen']} · door {t.authorName ?? 'onbekend'} · {formatDate(t.createdAt)}
              </span>
              <span className="tag">{counts[i].totalDocs} berichten</span>
            </li>
          ))}
        </ul>
      )}

      <section className="panel rules">
        <h2>Forumregels</h2>
        <ul>
          <li>Wees respectvol tegen andere muziekliefhebbers.</li>
          <li>Geen reclame, spam of illegale downloads.</li>
          <li>Zie je een ongepast bericht? Gebruik de knop &quot;Melden&quot;.</li>
        </ul>
      </section>
    </>
  )
}
