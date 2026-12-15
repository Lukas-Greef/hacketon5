import { APIError, type CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '../access'

export const ForumPosts: CollectionConfig = {
  slug: 'forum-posts',
  labels: { singular: 'Forumbericht', plural: 'Forumberichten' },
  admin: {
    useAsTitle: 'content',
    defaultColumns: ['content', 'topic', 'authorName', 'reported', 'hidden', 'createdAt'],
    group: 'Muziekforum',
    description: 'Gemelde berichten staan met een vinkje bij "Gemeld". Zet "Verborgen" aan om een bericht van het forum te halen.',
  },
  access: {
    // Bezoekers zien alleen berichten die niet verborgen zijn, beheerders zien alles
    read: ({ req: { user } }) => (user?.role === 'admin' ? true : { hidden: { not_equals: true } }),
    create: isLoggedIn,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        if (operation === 'create') {
          if (!data.content || data.content.trim().length < 2) throw new APIError('Je bericht is te kort.', 400)
          if (req.user && req.user.role !== 'admin') {
            data.author = req.user.id
            data.authorName = req.user.name
            data.reported = false
            data.hidden = false
          }
          if (!data.authorName && req.user) data.authorName = req.user.name
        }
        return data
      },
    ],
  },
  endpoints: [
    {
      // POST /api/forum-posts/:id/report  -> bericht melden bij ongewenste inhoud
      path: '/:id/report',
      method: 'post',
      handler: async (req) => {
        if (!req.user) return Response.json({ message: 'Log in om een bericht te melden.' }, { status: 401 })
        const id = req.routeParams?.id as string
        await req.payload.update({
          collection: 'forum-posts',
          id,
          data: { reported: true },
          overrideAccess: true,
        })
        return Response.json({ message: 'Bedankt, het bericht is gemeld bij de beheerder.' })
      },
    },
  ],
  fields: [
    { name: 'topic', label: 'Onderwerp', type: 'relationship', relationTo: 'forum-topics', required: true, index: true },
    { name: 'content', label: 'Bericht', type: 'textarea', required: true, maxLength: 2000 },
    { name: 'author', label: 'Auteur', type: 'relationship', relationTo: 'users', admin: { readOnly: true } },
    { name: 'authorName', label: 'Naam auteur', type: 'text', admin: { readOnly: true } },
    { name: 'reported', label: 'Gemeld', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'hidden', label: 'Verborgen', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
}
