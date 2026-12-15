'use client'
import Link from 'next/link'
import { useCart } from '@/components/CartProvider'
import { FREE_SHIPPING_FROM, SHIPPING_COSTS, formatPrice } from '@/lib/format'

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart()
  const shipping = subtotal >= FREE_SHIPPING_FROM || subtotal === 0 ? 0 : SHIPPING_COSTS

  if (items.length === 0) {
    return (
      <>
        <h1>Winkelwagen</h1>
        <p className="notice">Je winkelwagen is nog leeg.</p>
        <Link href="/webshop" className="btn">Verder winkelen</Link>
      </>
    )
  }

  return (
    <>
      <h1>Winkelwagen</h1>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Prijs</th>
            <th>Aantal</th>
            <th>Subtotaal</th>
            <th><span className="sr-only">Verwijderen</span></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td data-label="Product">
                <Link href={`/webshop/${item.slug}`}>{item.name}</Link>
                <div className="muted small">{item.artist}</div>
              </td>
              <td data-label="Prijs">{formatPrice(item.price)}</td>
              <td data-label="Aantal">
                <input
                  type="number"
                  min={0}
                  value={item.quantity}
                  aria-label={`Aantal ${item.name}`}
                  onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                />
              </td>
              <td data-label="Subtotaal">{formatPrice(item.price * item.quantity)}</td>
              <td>
                <button className="link-button" onClick={() => removeItem(item.id)}>Verwijderen</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="summary">
        <p>Subtotaal <span>{formatPrice(subtotal)}</span></p>
        <p>Verzendkosten <span>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span></p>
        <p className="summary__total">Totaal <span>{formatPrice(subtotal + shipping)}</span></p>
        {shipping > 0 && (
          <p className="small muted">Nog {formatPrice(FREE_SHIPPING_FROM - subtotal)} voor gratis verzending.</p>
        )}
        <Link href="/afrekenen" className="btn btn--block">Afrekenen</Link>
      </div>
    </>
  )
}
