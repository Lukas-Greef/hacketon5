import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/payload'
import { NewTopicForm } from '../ForumForms'

export const metadata = { title: 'Nieuw onderwerp' }

export default async function NewTopicPage() {
  const user = await getCurrentUser()
  if (!user) redirect('/account/inloggen?next=/forum/nieuw')
  return (
    <>
      <h1>Nieuw onderwerp starten</h1>
      <NewTopicForm />
    </>
  )
}
