import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Afbeelding', plural: 'Afbeeldingen' },
  admin: { group: 'Webshop' },
  access: { read: anyone, create: isAdmin, update: isAdmin, delete: isAdmin },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/*'],
    imageSizes: [{ name: 'thumbnail', width: 400, height: 400, position: 'centre' }],
  },
  fields: [{ name: 'alt', label: 'Alternatieve tekst', type: 'text', required: true }],
}
