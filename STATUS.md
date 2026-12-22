# STATUS — boekingenTON-v2

Overdrachtspunt tussen sessies. Werk dit bestand bij na elke ronde.

## Stand van zaken (22 december 2026)

- Nieuwe repo, nagemaakt van `boekingenTON` na audit van 22 december 2026.
  Audit-oordeel origineel: 7,5/10 als demo, 3/10 als live boekingssysteem.
- Eén `index.html` (HTML/CSS/JS), geen buildstap, geen backend.
  Boekingen staan alleen in `localStorage` (`devlerk_bookings_v2`),
  met 3 demo-boekingen als startdata.
- Fase 1 na feedback van Ton (22 dec 2026): één product (rij- en vaartocht
  1 uur Nijmegen, vast € 125 per rit, max. 4 passagiers), maatwerk-blok voor
  andere plaats/langer, volwassenen + kinderen met verplichte leeftijden,
  klantview ("Mijn boeking", alleen eigen boeking via nummer + e-mail) en
  adminview gescheiden, annuleren in beheer met verplichte reden,
  afgesproken prijs per boeking in beheer. Preview live op
  https://boekingen-ton-v2.pages.dev (Cloudflare Pages, noindex).
  Eerdere auditfixes (unieke nummers, data-sanering, toegankelijkheid)
  zijn behouden.

## Open vóór echte livegang (niet in deze demo opgelost)

1. **Backend + database** (bijv. Cloudflare Worker + D1): boekingen centraal
   opslaan, capaciteit server-side afdwingen, prijzen server-side berekenen.
   Zonder backend ziet Ton geen boekingen en is capaciteit per bezoeker apart.
2. **Beheer achter inlog** (bijv. Cloudflare Access) en "Mijn boekingen"
   alleen via inlog of boekingsnummer + e-mailadres.
3. **Echte data bevestigen met Ton**: bootcapaciteit, tochten, prijzen,
   vaartijden en opstapplaats. De demo rekent met 24 plekken en
   € 19,50–€ 39,50 p.p.; de bekende Splash & Go was max. 4 passagiers
   à € 125 per uur. Dat verschil moet eerst helder zijn.
4. **Bevestigingsmail** naar klant en melding naar Ton bij nieuwe boeking.
5. **Betaling of aanbetaling** als dat gewenst is, plus annuleringsvoorwaarden
   en privacytekst op de pagina.
6. Demo-boekingen (SEED) verwijderen en `CONFIG` vullen met echte datums.

## Werkwijze

- Code: eerst auditronde (alleen rapport), fixronde pas na expliciete
  goedkeuring van Ben. Eén builder per ronde.
- Commitberichten in het Nederlands. Niet deployen of klant benaderen
  zonder expliciete toestemming.
