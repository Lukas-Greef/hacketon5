import type { CollectionConfig } from 'payload'
import { adminOrOwner, anyone, isAdmin, isAdminField } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Gebruiker', plural: 'Gebruikers' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'role'],
    group: 'Accounts',
  },
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7, // 1 week
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    // Alleen beheerders mogen het Payload-beheerpaneel gebruiken
    admin: ({ req: { user } }) => user?.role === 'admin',
    create: anyone, // registreren
    read: adminOrOwner('id'),
    update: adminOrOwner('id'),
    delete: isAdmin,
  },
  fields: [
    { name: 'name', label: 'Naam', type: 'text', required: true },
    {
      name: 'role',
      label: 'Rol',
      type: 'select',
      required: true,
      defaultValue: 'customer',
      options: [
        { label: 'Klant', value: 'customer' },
        { label: 'Beheerder', value: 'admin' },
      ],
      saveToJWT: true,
      access: {
        create: isAdminField,
        update: isAdminField,
      },
    },
  ],
}
