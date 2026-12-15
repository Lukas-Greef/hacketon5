import { ContactForm } from './ContactForm'

export const metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <>
      <h1>Contact</h1>
      <div className="split">
        <section className="panel">
          <h2>Contactgegevens</h2>
          <p>
            Vinyl – Platenzaak Stegemann
            <br />
            Molenstraat 12
            <br />
            6511 HB Nijmegen
            <br />
            Telefoon: 024 123 45 67
            <br />
            E-mail: info@vinyl.nl
          </p>
          <h2>Openingstijden</h2>
          <table className="hours">
            <tbody>
              <tr><td>Maandag</td><td>Gesloten</td></tr>
              <tr><td>Dinsdag t/m vrijdag</td><td>10:00 – 18:00</td></tr>
              <tr><td>Zaterdag</td><td>10:00 – 17:00</td></tr>
              <tr><td>Zondag</td><td>Gesloten</td></tr>
            </tbody>
          </table>
        </section>
        <section className="panel">
          <h2>Stuur ons een bericht</h2>
          <ContactForm />
        </section>
      </div>
    </>
  )
}
