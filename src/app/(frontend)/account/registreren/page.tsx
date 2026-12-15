import { Suspense } from 'react'
import { RegisterForm } from '../RegisterForm'

export const metadata = { title: 'Registreren' }

export default function RegisterPage() {
  return (
    <>
      <h1>Account aanmaken</h1>
      <Suspense>
        <RegisterForm />
      </Suspense>
    </>
  )
}
