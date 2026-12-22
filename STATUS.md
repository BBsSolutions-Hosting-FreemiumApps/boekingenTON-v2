# STATUS — boekingenTON-v2

Overdrachtspunt tussen sessies. Werk dit bestand bij na elke ronde.

## Stand van zaken (22 december 2026)

- Nieuwe repo, nagemaakt van `boekingenTON` na audit van 22 december 2026.
  Audit-oordeel origineel: 7,5/10 als demo, 3/10 als live boekingssysteem.
- Eén `index.html` (HTML/CSS/JS), geen buildstap, geen backend.
  Boekingen staan alleen in `localStorage` (`devlerk_bookings_v2`),
  met 3 demo-boekingen als startdata.
- Verwerkt uit de audit: live zoekfilter met focusbehoud, bevestiging bij
  annuleren/verwijderen, capaciteitshercheck bij bevestigen, overlap-aware
  bezetting (een vaart van 120 min blokkeert het volgende tijdslot mee),
  vaste actiekorting in plaats van een klant-toggle, unieke boekingsnummers,
  validatie/sanering van opgeslagen data, datums generiek met jaartal en
  verleden datums verborgen, toegankelijkheid (h1, labels, aria-pressed,
  focus-stijl, contrast, mobiele stappenbalk), demo-waarschuwingen in
  Mijn boekingen en Beheer, README/STATUS/CHANGELOG toegevoegd.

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
