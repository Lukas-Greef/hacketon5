import Link from 'next/link'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong>Vinyl</strong>
          <p>De platenzaak van vader en zoon Stegemann.</p>
        </div>
        <div>
          <strong>Winkel</strong>
          <p>
            Molenstraat 12, Nijmegen
            <br />
            Di t/m za 10:00 – 18:00
          </p>
        </div>
        <div>
          <strong>Informatie</strong>
          <p>
            <Link href="/contact">Contact</Link>
            <br />
            <Link href="/privacy">Privacyverklaring</Link>
          </p>
        </div>
      </div>
      <p className="container copyright">© {new Date().getFullYear()} Vinyl – verzending € 4,95, gratis vanaf € 50</p>
    </footer>
  )
}
