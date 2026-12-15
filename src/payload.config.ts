import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import sharp from 'sharp'
import { nl } from '@payloadcms/translations/languages/nl'
import { en } from '@payloadcms/translations/languages/en'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Categories } from './collections/Categories'
import { Products } from './collections/Products'
import { Orders } from './collections/Orders'
import { ForumTopics } from './collections/ForumTopics'
import { ForumPosts } from './collections/ForumPosts'
import { ContactMessages } from './collections/ContactMessages'
import { seed } from './seed'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' – Vinyl beheer' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Products, Categories, Media, Orders, Users, ForumTopics, ForumPosts, ContactMessages],
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URI || 'file:./vinyl.db' },
  }),
  sharp,
  i18n: {
    supportedLanguages: { nl, en },
    fallbackLanguage: 'nl',
  },
  onInit: async (payload) => {
    await seed(payload)
  },
})
