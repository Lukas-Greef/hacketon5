import { APIError, type CollectionConfig } from 'payload'
import { adminOrOwner, isAdmin, isLoggedIn } from '../access'

export const SHIPPING_COSTS = 4.95
export const FREE_SHIPPING_FROM = 50

const round = (n: number) => Math.round(n * 100) / 100

export const Orders: CollectionConfig = {
  slug: 'orders',
  labels: { singular: 'Bestelling', plural: 'Bestellingen' },
  admin: {
    useAsTitle: 'orderNumber',
    defaultColumns: ['orderNumber', 'customer', 'totalPrice', 'status', 'createdAt'],
    group: 'Webshop',
  },
  access: {
    create: isLoggedIn,
    read: adminOrOwner('customer'),
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        if (operation !== 'create') return data
        if (!req.user) throw new APIError('Je moet ingelogd zijn om te bestellen.', 401)
        if (!Array.isArray(data.items) || data.items.length === 0) {
          throw new APIError('Je winkelwagen is leeg.', 400)
        }

        // Prijzen en totaal altijd op de server bepalen, nooit vertrouwen op de browser
        let subtotal = 0
        for (const item of data.items) {
          const productId = typeof item.product === 'object' ? item.product.id : item.product
          const product = await req.payload.findByID({ collection: 'products', id: productId, req })
          const quantity = Math.max(1, Math.floor(Number(item.quantity) || 1))
          if (product.stock < quantity) {
            throw new APIError(`Niet genoeg voorraad van "${product.name}" (nog ${product.stock} op voorraad).`, 400)
          }
          item.product = product.id
          item.quantity = quantity
          item.price = product.price
          subtotal += product.price * quantity
        }

        const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COSTS
        data.customer = req.user.id
        data.subtotal = round(subtotal)
        data.shippingCosts = shipping
        data.totalPrice = round(subtotal + shipping)
        // Betaling wordt in deze versie gesimuleerd (nog geen echte betaalprovider gekoppeld)
        data.status = 'paid'
        data.orderNumber = `VNL-${Date.now().toString().slice(-8)}`
        return data
      },
    ],
    afterChange: [
      async ({ doc, req, operation }) => {
        if (operation !== 'create') return doc
        // Voorraad bijwerken
        for (const item of doc.items ?? []) {
          const productId = typeof item.product === 'object' ? item.product.id : item.product
          const product = await req.payload.findByID({ collection: 'products', id: productId, req })
          await req.payload.update({
            collection: 'products',
            id: productId,
            data: { stock: Math.max(0, product.stock - item.quantity) },
            req,
          })
        }
        // Bevestigingsmail (zonder e-mailadapter wordt deze alleen in de console gelogd)
        try {
          await req.payload.sendEmail({
            to: req.user?.email,
            subject: `Bevestiging bestelling ${doc.orderNumber}`,
            html: `<p>Bedankt voor je bestelling bij Vinyl!</p><p>Bestelnummer: <b>${doc.orderNumber}</b><br/>Totaal: € ${Number(doc.totalPrice).toFixed(2)}</p>`,
          })
        } catch (err) {
          req.payload.logger.error({ err, msg: 'Bevestigingsmail kon niet worden verstuurd' })
        }
        return doc
      },
    ],
  },
  fields: [
    { name: 'orderNumber', label: 'Bestelnummer', type: 'text', admin: { readOnly: true } },
    { name: 'customer', label: 'Klant', type: 'relationship', relationTo: 'users', admin: { readOnly: true } },
    {
      name: 'items',
      label: 'Bestelregels',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'product', label: 'Product', type: 'relationship', relationTo: 'products', required: true },
        { name: 'quantity', label: 'Aantal', type: 'number', required: true, min: 1 },
        { name: 'price', label: 'Prijs per stuk', type: 'number' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'subtotal', label: 'Subtotaal', type: 'number' },
        { name: 'shippingCosts', label: 'Verzendkosten', type: 'number' },
        { name: 'totalPrice', label: 'Totaalprijs', type: 'number' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: [
        { label: 'In afwachting', value: 'pending' },
        { label: 'Betaald', value: 'paid' },
        { label: 'Verzonden', value: 'shipped' },
        { label: 'Geannuleerd', value: 'cancelled' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'paymentMethod',
      label: 'Betaalmethode',
      type: 'select',
      options: [
        { label: 'iDEAL', value: 'ideal' },
        { label: 'Creditcard', value: 'creditcard' },
        { label: 'Betalen in de winkel', value: 'store' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'shipping',
      label: 'Verzendgegevens',
      type: 'group',
      fields: [
        { name: 'fullName', label: 'Naam', type: 'text', required: true },
        { name: 'address', label: 'Adres', type: 'text', required: true },
        { name: 'postalCode', label: 'Postcode', type: 'text', required: true },
        { name: 'city', label: 'Plaats', type: 'text', required: true },
      ],
    },
  ],
}
