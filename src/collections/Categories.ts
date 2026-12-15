import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '../access'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Categorie', plural: 'Categorieën' },
  admin: { useAsTitle: 'name', group: 'Webshop' },
  access: { read: anyone, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'name', label: 'Naam', type: 'text', required: true, unique: true },
    { name: 'description', label: 'Omschrijving', type: 'textarea' },
  ],
}
