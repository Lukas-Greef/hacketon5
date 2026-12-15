# Vinyl – Platenzaak website (Payload CMS)

Website met webshop en muziekforum voor platenzaak Vinyl (familie Stegemann).
Gebouwd volgens het ontwerpdocument v1.1 met **Payload CMS 3** als headless CMS en **Next.js / React** als frontend.

## Installeren en starten

Benodigd: **Node.js 20.18 of hoger** (`node -v` om te controleren).

```bash
npm install
npm run dev
```

Open daarna:

- Website: http://localhost:3000
- Payload-beheerpaneel: http://localhost:3000/admin

Bij de eerste start wordt automatisch een SQLite-database (`vinyl.db`) aangemaakt met voorbeelddata.
Het bestand `.env` bevat de instellingen (kopie van `.env.example`). Verander `PAYLOAD_SECRET` voordat de site online gaat.

Wil je opnieuw beginnen met lege voorbeelddata? Stop de server, verwijder `vinyl.db` en start opnieuw.

## Testaccounts

| Rol       | E-mail          | Wachtwoord  |
|-----------|-----------------|-------------|
| Beheerder | admin@vinyl.nl  | Vinyl2026!  |
| Klant     | klant@vinyl.nl  | Klant2026!  |

Alleen beheerders kunnen inloggen op `/admin`.

## Structuur

```
src/
├── payload.config.ts        Payload-configuratie (database, collections, taal)
├── access/                  Toegangsregels (Access Control)
├── collections/             Payload Collections (datamodel uit het ERD)
│   ├── Users.ts             USER – klanten en beheerders (rol: customer/admin)
│   ├── Products.ts          PRODUCT – vinylplaten
│   ├── Categories.ts        CATEGORY
│   ├── Orders.ts            ORDER + ORDER_ITEM (bestelregels als array-veld)
│   ├── ForumTopics.ts       FORUM_TOPIC
│   ├── ForumPosts.ts        FORUM_POST (+ melden en verbergen)
│   ├── ContactMessages.ts   Berichten van het contactformulier
│   └── Media.ts             Productafbeeldingen
├── seed/                    Voorbeelddata bij de eerste start
├── components/              Header, footer, winkelwagen, productkaart
└── app/
    ├── (frontend)/          Bezoekerswebsite
    └── (payload)/           Beheerpaneel en API (standaard Payload)
```

## Pagina's (navigatiestructuur 4.3)

| Pagina            | URL                      |
|-------------------|--------------------------|
| Home              | `/`                      |
| Webshop           | `/webshop`               |
| Productdetails    | `/webshop/[slug]`        |
| Winkelwagen       | `/winkelwagen`           |
| Afrekenen         | `/afrekenen`             |
| Bevestiging       | `/bestelling/[id]`       |
| Muziekforum       | `/forum`, `/forum/[id]`, `/forum/nieuw` |
| Mijn account      | `/account`, `/account/inloggen`, `/account/registreren` |
| Over Vinyl        | `/over`                  |
| Contact           | `/contact`               |

## Koppeling met de eisen (PvE)

| Eis | Uitwerking |
|-----|------------|
| F01 Assortiment bekijken | Webshop-overzicht en productpagina |
| F02 Zoeken en filteren | Zoeken op titel/artiest, filter op categorie en voorraad, sorteren |
| F03 Winkelwagen | Winkelwagen in de browser, aantallen aanpassen |
| F04 Bestelling plaatsen | Afrekenpagina; prijzen, totaal en voorraad worden op de server gecontroleerd (hook) |
| F05 Account | Registreren, inloggen, uitloggen, naam aanpassen, bestellingen bekijken |
| F06/F07 Forum | Onderwerpen bekijken, starten en reageren (alleen ingelogd) |
| F08 Producten beheren | Payload-beheerpaneel → Webshop → Vinylplaten |
| F09 Bestellingen beheren | Payload-beheerpaneel → Webshop → Bestellingen (status aanpassen) |
| F10 Modereren | Gebruikers melden berichten; beheerder zet "Verborgen" aan of verwijdert |
| F11 Informatie | Over Vinyl en Contact |
| F12 Bevestiging | Bevestigingspagina + bevestigingsmail via Payload |

## Beveiliging (9.4)

- Wachtwoorden worden door Payload gehasht opgeslagen; na 5 foute pogingen wordt een account tijdelijk geblokkeerd.
- Access Control: klanten zien alleen hun eigen gegevens en bestellingen; alleen beheerders kunnen producten, bestellingen en forumberichten aanpassen.
- Een klant kan zijn eigen rol niet veranderen (veldtoegang op `role`).
- Prijzen en totalen worden altijd op de server berekend, niet in de browser.

## Handige commando's

```bash
npm run dev              # ontwikkelserver
npm run build            # productieversie bouwen
npm run start            # productieversie starten
npm run generate:types   # TypeScript-types opnieuw genereren na wijzigen van collections
```
