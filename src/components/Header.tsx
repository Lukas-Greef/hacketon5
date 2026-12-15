import Link from 'next/link'
import { getCurrentUser } from '@/lib/payload'
import { CartLink } from './CartLink'

export async function Header() {
  const user = await getCurrentUser()
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="logo">
          <span className="logo__disc" aria-hidden /> Vinyl
        </Link>
        <nav className="main-nav" aria-label="Hoofdmenu">
          <Link href="/webshop">Webshop</Link>
          <Link href="/forum">Muziekforum</Link>
          <Link href="/over">Over Vinyl</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/account">{user ? `Hoi, ${user.name.split(' ')[0]}` : 'Inloggen'}</Link>
          <CartLink />
        </nav>
      </div>
    </header>
  )
}
