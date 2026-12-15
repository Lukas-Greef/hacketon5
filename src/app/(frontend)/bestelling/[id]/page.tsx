import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { formatDate, formatPrice } from '@/lib/format'
import { getCurrentUser, getPayloadClient } from '@/lib/payload'

export const metadata = { title: 'Bestelling geplaatst' }

export default async function OrderConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const user = await getCurrentUser()
  if (!user) redirect('/account/inloggen')

  const payload = await getPayloadClient()
  const order = await payload
    .findByID({ collection: 'orders', id, user, overrideAccess: false, depth: 1 })
    .catch(() => null)
  if (!order) notFound()

  return (
    <section className="confirmation">
      <h1>Bedankt voor je bestelling!</h1>
      <p className="lead">
        Je bestelling <strong>{order.orderNumber}</strong> is geplaatst op {formatDate(order.createdAt)}. Je
        ontvangt een bevestiging per e-mail op {user.email}.
      </p>
      <div className="summary">
        {order.items.map((item, idx) => {
          const product = typeof item.product === 'object' ? item.product : null
          return (
            <p key={item.id ?? idx}>
              {item.quantity}× {product?.name ?? 'Product'} <span>{formatPrice((item.price ?? 0) * item.quantity)}</span>
            </p>
          )
        })}
        <p>Verzendkosten <span>{formatPrice(order.shippingCosts ?? 0)}</span></p>
        <p className="summary__total">Totaal <span>{formatPrice(order.totalPrice ?? 0)}</span></p>
      </div>
      <p>
        Verzenden naar: {order.shipping.fullName}, {order.shipping.address}, {order.shipping.postalCode}{' '}
        {order.shipping.city}
      </p>
      <div className="hero__actions">
        <Link href="/account" className="btn">Mijn bestellingen</Link>
        <Link href="/webshop" className="btn btn--ghost">Verder winkelen</Link>
      </div>
    </section>
  )
}
