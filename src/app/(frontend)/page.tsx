import Link from 'next/link'
import { ProductCard } from '@/components/ProductCard'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayloadClient()
  const [featured, newest] = await Promise.all([
    payload.find({ collection: 'products', where: { featured: { equals: true } }, limit: 4 }),
    payload.find({ collection: 'products', sort: '-createdAt', limit: 4 }),
  ])

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Platenzaak sinds vader & zoon</p>
          <h1>Muziek klinkt beter op vinyl.</h1>
          <p className="lead">
            Bij Vinyl vind je klassiekers en nieuwe releases, met de persoonlijke aandacht van de familie Stegemann.
            Bestel online of praat mee met andere muziekliefhebbers op ons forum.
          </p>
          <div className="hero__actions">
            <Link href="/webshop" className="btn">Naar de webshop</Link>
            <Link href="/forum" className="btn btn--ghost">Naar het muziekforum</Link>
          </div>
        </div>
        <div className="hero__record" aria-hidden>
          <div className="hero__label">VINYL</div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Uitgelicht</h2>
          <Link href="/webshop">Alle platen →</Link>
        </div>
        <div className="product-grid">
          {featured.docs.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Nieuw binnen</h2>
          <Link href="/webshop?sort=-createdAt">Bekijk nieuw →</Link>
        </div>
        <div className="product-grid">
          {newest.docs.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="split">
        <div className="panel">
          <h2>Praat mee op het forum</h2>
          <p>Deel je favoriete albums, vraag advies over apparatuur of ontdek nieuwe artiesten.</p>
          <Link href="/forum" className="btn btn--ghost">Bekijk discussies</Link>
        </div>
        <div className="panel">
          <h2>Kom langs in de winkel</h2>
          <p>Molenstraat 12, Nijmegen. Dinsdag t/m zaterdag van 10:00 tot 18:00.</p>
          <Link href="/contact" className="btn btn--ghost">Contact & openingstijden</Link>
        </div>
      </section>
    </>
  )
}
