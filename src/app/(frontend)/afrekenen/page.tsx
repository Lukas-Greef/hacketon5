import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/payload'
import { CheckoutForm } from './CheckoutForm'

export const metadata: Metadata = { title: 'Afrekenen' }

export default async function CheckoutPage() {
  const user = await getCurrentUser()
  if (!user) redirect('/account/inloggen?next=/afrekenen')

  return (
    <>
      <h1>Afrekenen</h1>
      <CheckoutForm defaultName={user.name} email={user.email} />
    </>
  )
}
