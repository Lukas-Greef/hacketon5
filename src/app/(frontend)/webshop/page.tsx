import type { Metadata } from 'next'
import type { Where } from 'payload'
import { ProductCard } from '@/components/ProductCard'
import { getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'Webshop' }
export const dynamic = 'force-dynamic'

type Props = { searchParams: Promise<{ q?: string; categorie?: string; sort?: string; voorraad?: string }> }

const sortOptions: Record<string, string> = {
  name: 'Titel (A-Z)',
  artist: 'Artiest (A-Z)',
  price: 'Prijs laag-hoog',
  '-price': 'Prijs hoog-laag',
  '-createdAt': 'Nieuwste eerst',
}

export default async function WebshopPage({ searchParams }: Props) {
  const { q = '', categorie = '', sort = 'name', voorraad } = await searchParams
  const payload = await getPayloadClient()

  const conditions: Where[] = []
  if (q.trim()) {
    conditions.push({ or: [{ name: { like: q.trim() } }, { artist: { like: q.trim() } }] })
  }
  if (categorie) conditions.push({ category: { equals: categorie } })
  if (voorraad) conditions.push({ stock: { greater_than: 0 } })

  const [products, categories] = await Promise.all([
    payload.find({
      collection: 'products',
      where: conditions.length ? { and: conditions } : undefined,
      sort: sortOptions[sort] ? sort : 'name',
      limit: 100,
    }),
    payload.find({ collection: 'categories', sort: 'name', limit: 50 }),
  ])

  return (
    <>
      <h1>Webshop</h1>
      <form className="filters" method="get" role="search">
        <label>
          Zoeken
          <input type="search" name="q" defaultValue={q} placeholder="Album of artiest..." />
        </label>
        <label>
          Categorie
          <select name="categorie" defaultValue={categorie}>
            <option value="">Alle categorieën</option>
            {categories.docs.map((c) => (
              <option key={c.id} value={String(c.id)}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Sorteren
          <select name="sort" defaultValue={sort}>
            {Object.entries(sortOptions).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="checkbox">
          <input type="checkbox" name="voorraad" value="1" defaultChecked={Boolean(voorraad)} /> Alleen op voorraad
        </label>
        <button className="btn" type="submit">Filteren</button>
      </form>

      <p className="muted">{products.totalDocs} platen gevonden</p>
      {products.docs.length === 0 ? (
        <p className="notice">Geen platen gevonden. Probeer een andere zoekterm of categorie.</p>
      ) : (
        <div className="product-grid">
          {products.docs.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  )
}
