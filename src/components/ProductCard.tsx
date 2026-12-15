import Link from 'next/link'
import type { Product } from '@/payload-types'
import { formatPrice } from '@/lib/format'
import { Cover } from './Cover'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/webshop/${product.slug}`} className="product-card">
      <Cover name={product.name} artist={product.artist} image={product.image} />
      <div className="product-card__body">
        <h3>{product.name}</h3>
        <p className="muted">{product.artist}</p>
        <p className="price">
          {formatPrice(product.price)}
          {product.stock <= 0 && <span className="tag tag--out">Uitverkocht</span>}
        </p>
      </div>
    </Link>
  )
}
