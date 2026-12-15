import type { Payload } from 'payload'

const categories = [
  { name: 'Rock', description: 'Van classic rock tot alternatief.' },
  { name: 'Jazz', description: 'Klassiekers en moderne jazz.' },
  { name: 'Soul & Funk', description: 'Groove, soul en funk.' },
  { name: 'Hip-hop', description: 'Hip-hop en rap op vinyl.' },
  { name: 'Elektronisch', description: 'Elektronische muziek en ambient.' },
  { name: 'Nederlandstalig', description: 'Platen van Nederlandse bodem.' },
]

const products = [
  { name: 'Rumours', artist: 'Fleetwood Mac', year: 1977, price: 29.99, stock: 8, category: 'Rock', featured: true },
  { name: 'Abbey Road', artist: 'The Beatles', year: 1969, price: 32.5, stock: 5, category: 'Rock', featured: true },
  { name: 'The Dark Side of the Moon', artist: 'Pink Floyd', year: 1973, price: 34.99, stock: 3, category: 'Rock' },
  { name: 'Kind of Blue', artist: 'Miles Davis', year: 1959, price: 27.5, stock: 6, category: 'Jazz', featured: true },
  { name: 'A Love Supreme', artist: 'John Coltrane', year: 1965, price: 26.99, stock: 4, category: 'Jazz' },
  { name: "What's Going On", artist: 'Marvin Gaye', year: 1971, price: 28.0, stock: 5, category: 'Soul & Funk', featured: true },
  { name: 'Songs in the Key of Life', artist: 'Stevie Wonder', year: 1976, price: 39.99, stock: 2, category: 'Soul & Funk' },
  { name: 'Illmatic', artist: 'Nas', year: 1994, price: 31.0, stock: 7, category: 'Hip-hop' },
  { name: 'The Low End Theory', artist: 'A Tribe Called Quest', year: 1991, price: 29.5, stock: 0, category: 'Hip-hop' },
  { name: 'Discovery', artist: 'Daft Punk', year: 2001, price: 36.99, stock: 6, category: 'Elektronisch' },
  { name: 'Selected Ambient Works 85-92', artist: 'Aphex Twin', year: 1992, price: 33.5, stock: 3, category: 'Elektronisch' },
  { name: 'Alles is liefde', artist: 'Doe Maar', year: 1982, price: 22.5, stock: 4, category: 'Nederlandstalig' },
]

export async function seed(payload: Payload) {
  const existing = await payload.count({ collection: 'categories' })
  if (existing.totalDocs > 0) return

  payload.logger.info('Database is leeg – voorbeelddata wordt aangemaakt...')

  const admin = await payload.create({
    collection: 'users',
    data: {
      name: 'Beheerder Vinyl',
      email: 'admin@vinyl.nl',
      password: process.env.SEED_ADMIN_PASSWORD || 'Vinyl2026!',
      role: 'admin',
    },
  })

  const klant = await payload.create({
    collection: 'users',
    data: { name: 'Sanne de Vries', email: 'klant@vinyl.nl', password: 'Klant2026!', role: 'customer' },
  })

  const catIds: Record<string, number | string> = {}
  for (const c of categories) {
    const doc = await payload.create({ collection: 'categories', data: c })
    catIds[c.name] = doc.id
  }

  for (const p of products) {
    await payload.create({
      collection: 'products',
      data: {
        ...p,
        category: catIds[p.category] as number,
        description: `${p.name} van ${p.artist} uit ${p.year}. Nieuw en geseald, 180 grams persing.`,
      },
    })
  }

  const topic = await payload.create({
    collection: 'forum-topics',
    data: { title: 'Welke plaat draaien jullie deze week?', subject: 'albums', author: klant.id, authorName: klant.name },
  })
  await payload.create({
    collection: 'forum-posts',
    data: {
      topic: topic.id,
      content: 'Ik heb deze week Kind of Blue weer eens opgezet. Blijft een prachtige plaat! Wat draaien jullie?',
      author: klant.id,
      authorName: klant.name,
    },
  })
  await payload.create({
    collection: 'forum-posts',
    data: {
      topic: topic.id,
      content: 'Welkom op het forum van Vinyl! Houd het gezellig en respectvol. Veel luisterplezier.',
      author: admin.id,
      authorName: admin.name,
    },
  })
  const topic2 = await payload.create({
    collection: 'forum-topics',
    data: { title: 'Tips voor een eerste platenspeler', subject: 'apparatuur', author: klant.id, authorName: klant.name },
  })
  await payload.create({
    collection: 'forum-posts',
    data: {
      topic: topic2.id,
      content: 'Ik wil beginnen met vinyl verzamelen. Welke platenspeler raden jullie aan voor een beginner?',
      author: klant.id,
      authorName: klant.name,
    },
  })

  payload.logger.info('Voorbeelddata aangemaakt. Beheerder: admin@vinyl.nl')
}
