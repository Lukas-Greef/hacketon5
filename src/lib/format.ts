export const formatPrice = (value: number) =>
  new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(value || 0)

export const formatDate = (value: string) =>
  new Intl.DateTimeFormat('nl-NL', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))

export const SHIPPING_COSTS = 4.95
export const FREE_SHIPPING_FROM = 50

/** Voorkomt dat een redirect-parameter naar een andere website verwijst. */
export const safeRedirect = (value: string | null | undefined, fallback = '/account') =>
  value && value.startsWith('/') && !value.startsWith('//') ? value : fallback
