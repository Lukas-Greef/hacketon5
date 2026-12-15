import Link from 'next/link'
import { redirect } from 'next/navigation'
import { formatDate, formatPrice } from '@/lib/format'
import { getCurrentUser, getPayloadClient } from '@/lib/payload'
import { AccountForm, LogoutButton } from './AccountForm'

export const metadata = { title: 'Mijn account' }

const statusLabels: Record<string, string> = {
  pending: 'In afwachting',
  paid: 'Betaald',
  shipped: 'Verzonden',
  cancelled: 'Geannuleerd',
}

export default async function AccountPage() {
  const user = await getCurrentUser()
  if (!user) redirect('/account/inloggen')

  const payload = await getPayloadClient()
  const orders = await payload.find({
    collection: 'orders',
    where: { customer: { equals: user.id } },
    sort: '-createdAt',
    user,
    overrideAccess: false,
  })

  return (
    <>
      <div className="section-head">
        <h1>Mijn account</h1>
        <LogoutButton />
      </div>
      <div className="split">
        <section className="panel">
          <h2>Mijn gegevens</h2>
          <p className="muted">E-mailadres: {user.email}</p>
          <AccountForm id={user.id} name={user.name} />
          {user.role === 'admin' && (
            <p>
              <Link href="/admin">Naar het beheerpaneel →</Link>
            </p>
          )}
        </section>
        <section className="panel">
          <h2>Mijn bestellingen</h2>
          {orders.docs.length === 0 ? (
            <p className="muted">Je hebt nog geen bestellingen geplaatst.</p>
          ) : (
            <ul className="order-list">
              {orders.docs.map((o) => (
                <li key={o.id}>
                  <Link href={`/bestelling/${o.id}`}>{o.orderNumber}</Link>
                  <span className="muted small"> {formatDate(o.createdAt)}</span>
                  <span>{formatPrice(o.totalPrice ?? 0)}</span>
                  <span className="tag">{statusLabels[o.status ?? 'pending']}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}
