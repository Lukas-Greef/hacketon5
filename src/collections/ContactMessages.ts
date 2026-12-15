import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '../access'

export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages',
  labels: { singular: 'Contactbericht', plural: 'Contactberichten' },
  admin: { useAsTitle: 'subject', defaultColumns: ['subject', 'name', 'email', 'createdAt'], group: 'Overig' },
  access: { create: anyone, read: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'name', label: 'Naam', type: 'text', required: true },
    { name: 'email', label: 'E-mail', type: 'email', required: true },
    { name: 'subject', label: 'Onderwerp', type: 'text', required: true },
    { name: 'message', label: 'Bericht', type: 'textarea', required: true },
  ],
}
