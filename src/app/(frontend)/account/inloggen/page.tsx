import { Suspense } from 'react'
import { LoginForm } from '../LoginForm'

export const metadata = { title: 'Inloggen' }

export default function LoginPage() {
  return (
    <>
      <h1>Inloggen</h1>
      <Suspense>
        <LoginForm />
      </Suspense>
    </>
  )
}
