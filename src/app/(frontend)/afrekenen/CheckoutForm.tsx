'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useCart } from '@/components/CartProvider'
import { FREE_SHIPPING_FROM, SHIPPING_COSTS, formatPrice } from '@/lib/format'

export function CheckoutForm({ defaultName, email }: { defaultName: string; email: string }) {
  const { items, subtotal, clear } = useCart()
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COSTS

  if (items.length === 0) {
    return (
      <p className="notice">
        Je winkelwagen is leeg. <Link href="/webshop">Ga naar de webshop</Link>
      </p>
    )
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const form = new FormData(e.currentTarget)
    const postalCode = String(form.get('postalCode')).replace(/\s/g, '').toUpperCase()
    if (!/^\d{4}[A-Z]{2}$/.test(postalCode)) {
      setError('Vul een geldige postcode in, bijvoorbeeld 6511 AB.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ product: i.id, quantity: i.quantity })),
          paymentMethod: form.get('paymentMethod'),
          shipping: {
            fullName: form.get('fullName'),
            address: form.get('address'),
            postalCode,
            city: form.get('city'),
          },
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data?.errors?.[0]?.message || 'Er ging iets mis bij het plaatsen van je bestelling.')
        setLoading(false)
        return
      }
      clear()
      router.push(`/bestelling/${data.doc.id}`)
    } catch {
      setError('Kan geen verbinding maken met de server. Probeer het later opnieuw.')
      setLoading(false)
    }
  }

  return (
    <div className="checkout">
      <form className="form" onSubmit={onSubmit}>
        <h2>Verzendgegevens</h2>
        <p className="small muted">De bevestiging wordt gestuurd naar {email}.</p>
        <label>
          Naam
          <input name="fullName" required defaultValue={defaultName} autoComplete="name" />
        </label>
        <label>
          Adres
          <input name="address" required autoComplete="street-address" placeholder="Straat en huisnummer" />
        </label>
        <div className="form-row">
          <label>
            Postcode
            <input name="postalCode" required autoComplete="postal-code" placeholder="1234 AB" />
          </label>
          <label>
            Plaats
            <input name="city" required autoComplete="address-level2" />
          </label>
        </div>

        <h2>Betaalmethode</h2>
        <fieldset className="radio-group">
          <legend className="sr-only">Betaalmethode</legend>
          <label><input type="radio" name="paymentMethod" value="ideal" defaultChecked /> iDEAL</label>
          <label><input type="radio" name="paymentMethod" value="creditcard" /> Creditcard</label>
          <label><input type="radio" name="paymentMethod" value="store" /> Betalen bij ophalen in de winkel</label>
        </fieldset>
        <p className="small muted">Let op: dit is een testomgeving, er wordt geen echte betaling uitgevoerd.</p>

        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn btn--block" disabled={loading}>
          {loading ? 'Bezig met bestellen...' : `Bestelling plaatsen (${formatPrice(subtotal + shipping)})`}
        </button>
      </form>

      <aside className="summary">
        <h2>Overzicht</h2>
        {items.map((i) => (
          <p key={i.id}>
            {i.quantity}× {i.name} <span>{formatPrice(i.price * i.quantity)}</span>
          </p>
        ))}
        <p>Verzendkosten <span>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span></p>
        <p className="summary__total">Totaal <span>{formatPrice(subtotal + shipping)}</span></p>
      </aside>
    </div>
  )
}
