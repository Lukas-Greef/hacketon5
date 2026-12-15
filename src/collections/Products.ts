import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '../access'

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Vinylplaat', plural: 'Vinylplaten' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'artist', 'category', 'price', 'stock', 'featured'],
    group: 'Webshop',
  },
  access: { read: anyone, create: isAdmin, update: isAdmin, delete: isAdmin },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && !data.slug && data.name) {
          data.slug = slugify(`${data.artist ?? ''} ${data.name}`)
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'name', label: 'Albumtitel', type: 'text', required: true },
    { name: 'artist', label: 'Artiest', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Wordt automatisch gemaakt als je dit leeg laat.' },
    },
    { name: 'description', label: 'Omschrijving', type: 'textarea' },
    {
      type: 'row',
      fields: [
        { name: 'price', label: 'Prijs (€)', type: 'number', required: true, min: 0 },
        { name: 'stock', label: 'Voorraad', type: 'number', required: true, min: 0, defaultValue: 0 },
        { name: 'year', label: 'Jaar', type: 'number' },
      ],
    },
    { name: 'category', label: 'Categorie', type: 'relationship', relationTo: 'categories', required: true },
    { name: 'image', label: 'Hoesafbeelding', type: 'upload', relationTo: 'media' },
    {
      name: 'featured',
      label: 'Uitgelicht op homepagina',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
  ],
}
