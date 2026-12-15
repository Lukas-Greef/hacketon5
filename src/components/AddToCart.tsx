'use client'
import { useState } from 'react'
import { useCart, type CartItem } from './CartProvider'

type Props = { product: Omit<CartItem, 'quantity'>; stock: number }

export function AddToCart({ product, stock }: Props) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (stock <= 0) return <p className="notice">Deze plaat is helaas uitverkocht.</p>

  return (
    <div className="add-to-cart">
      <label>
        Aantal
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
        />
      </label>
      <button
        className="btn"
        onClick={() => {
          addItem(product, quantity)
          setAdded(true)
          setTimeout(() => setAdded(false), 2000)
        }}
      >
        In winkelwagen
      </button>
      {added && <span className="success" role="status">Toegevoegd!</span>}
    </div>
  )
}
