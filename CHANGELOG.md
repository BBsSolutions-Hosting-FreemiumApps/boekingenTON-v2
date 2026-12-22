# CHANGELOG — boekingenTON-v2

## 22 december 2026 — Nieuwe repo na audit van boekingenTON

Nagemaakt van `boekingenTON` (één `index.html`, 592 regels) met de
auditpunten van 22 december 2026 verwerkt:

- Zoekveld in Mijn boekingen filtert nu live, met focusbehoud tijdens typen.
- Annuleren en verwijderen vragen eerst om bevestiging.
- Capaciteit wordt bij bevestigen opnieuw gecontroleerd; negatieve
  beschikbaarheid kan niet meer worden getoond of geboekt.
- Bezetting is overlap-aware: een vaart blokkeert de volle vaartijd,
  dus Luxe Vaart (120 min) om 14:30 telt ook mee om 16:00.
  Eindtijd staat nu bij tijdslot en samenvatting.
- Actiekorting is vast (CONFIG) in plaats van een toggle voor de klant.
- Boekingsnummers worden gecontroleerd op uniciteit.
- Opgeslagen boekingen worden gevalideerd/gesaneerd bij het laden;
  kapotte of oude data laat de pagina niet meer crashen.
- Datums zijn generiek (maand + jaartal), verleden datums worden verborgen,
  en zonder boekbare datums staat er een nette melding.
- Toegankelijkheid: één h1, labels gekoppeld aan velden, `aria-pressed`
  op keuzeknoppen, `aria-current` op stappen en menu, zichtbare
  focus-stijl, beter kleurcontrast, grotere tikvlakken, stappenbalk
  loopt op mobiel niet meer over.
- Formulier: autocomplete-attributen, telefoonvalidatie, foutmelding
  met `role="alert"` en specifieke melding per probleem.
- Demo-waarschuwingen in Mijn boekingen en Beheer; omzet heet nu
  "waarde actief" omdat er geen betalingen binnenkomen.
- Alle instelbare data staat in één `CONFIG`-blok met waarschuwing dat
  het demo-data is; favicon, theme-color en Open Graph toegevoegd.
- Tekstfix: "De complete amfibie-ervaring"; extra-prijs leest nu
  "p.p." of "per boeking".
- README.md, STATUS.md en CHANGELOG.md toegevoegd.

Niet opgelost in deze demo (bewust, zie STATUS.md): backend/database,
inlog voor Beheer, bevestigingsmail, betaling en echte De Vlerk-data.
