import type { Metadata } from 'next'
import { CartProvider } from '@/components/CartProvider'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'Vinyl – Platenzaak', template: '%s | Vinyl' },
  description: 'Vinyl is de platenzaak van vader en zoon Stegemann: webshop en muziekforum voor vinylliefhebbers.',
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body>
        <CartProvider>
          <Header />
          <main className="container main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
