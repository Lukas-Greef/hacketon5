import { APIError, type CollectionConfig } from 'payload'
import { anyone, isAdmin, isLoggedIn } from '../access'

export const ForumTopics: CollectionConfig = {
  slug: 'forum-topics',
  labels: { singular: 'Forumonderwerp', plural: 'Forumonderwerpen' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'subject', 'authorName', 'createdAt'], group: 'Muziekforum' },
  access: { read: anyone, create: isLoggedIn, update: isAdmin, delete: isAdmin },
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        if (operation === 'create' && req.user && req.user.role !== 'admin') {
          data.author = req.user.id
          data.authorName = req.user.name
        }
        if (operation === 'create' && !data.authorName && req.user) data.authorName = req.user.name
        if (data.title && data.title.trim().length < 5) throw new APIError('De titel moet minimaal 5 tekens zijn.', 400)
        return data
      },
    ],
  },
  fields: [
    { name: 'title', label: 'Titel', type: 'text', required: true, maxLength: 120 },
    {
      name: 'subject',
      label: 'Onderwerp',
      type: 'select',
      defaultValue: 'algemeen',
      options: [
        { label: 'Algemeen', value: 'algemeen' },
        { label: 'Artiesten', value: 'artiesten' },
        { label: 'Albums', value: 'albums' },
        { label: 'Apparatuur', value: 'apparatuur' },
      ],
    },
    { name: 'author', label: 'Gestart door', type: 'relationship', relationTo: 'users', admin: { readOnly: true } },
    { name: 'authorName', label: 'Naam auteur', type: 'text', admin: { readOnly: true } },
  ],
}
