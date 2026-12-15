'use client'
import Link from 'next/link'
import { useCart } from './CartProvider'

export function CartLink() {
  const { count } = useCart()
  return (
    <Link href="/winkelwagen" className="cart-link" aria-label={`Winkelwagen, ${count} artikelen`}>
      Winkelwagen <span className="badge">{count}</span>
    </Link>
  )
}
