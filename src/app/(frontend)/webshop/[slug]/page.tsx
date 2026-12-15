import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AddToCart } from '@/components/AddToCart'
import { Cover } from '@/components/Cover'
import { formatPrice } from '@/lib/format'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'products', where: { slug: { equals: slug } }, limit: 1 })
  return { title: docs[0] ? `${docs[0].name} – ${docs[0].artist}` : 'Product niet gevonden' }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  const product = docs[0]
  if (!product) notFound()

  const category = typeof product.category === 'object' ? product.category : null

  return (
    <>
      <p className="breadcrumb">
        <Link href="/webshop">Webshop</Link>
        {category && (
          <>
            {' / '}
            <Link href={`/webshop?categorie=${category.id}`}>{category.name}</Link>
          </>
        )}
      </p>
      <article className="product-detail">
        <Cover name={product.name} artist={product.artist} image={product.image} />
        <div>
          <h1>{product.name}</h1>
          <p className="artist">{product.artist}{product.year ? ` · ${product.year}` : ''}</p>
          <p className="price price--large">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <p className="muted">{product.stock > 0 ? `Op voorraad (${product.stock})` : 'Niet op voorraad'}</p>
          <AddToCart
            stock={product.stock}
            product={{ id: product.id, slug: product.slug || '', name: product.name, artist: product.artist, price: product.price }}
          />
          <p className="small muted">Verzendkosten € 4,95, gratis verzending vanaf € 50. Prijzen inclusief btw.</p>
        </div>
      </article>
    </>
  )
}
