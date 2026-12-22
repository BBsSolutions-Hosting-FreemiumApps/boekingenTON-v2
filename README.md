# boekingenTON-v2

Boekingsdemo voor De Vlerk (amfibieboten Nijmegen): één rij- en vaartocht
van 1 uur voor vast € 125 per rit (max. 4 passagiers), boekingswizard in
3 stappen, "Mijn boeking" (alleen eigen boeking via nummer + e-mailadres)
en een beheerweergave met bezetting en omzetwaarde.
Preview: https://boekingen-ton-v2.pages.dev
Nagemaakt van [boekingenTON](https://github.com/BBsSolutions-Hosting-FreemiumApps/boekingenTON)
na een audit op 22 december 2026, met de auditpunten verwerkt (zie `CHANGELOG.md`).

## Status: demo, geen live boekingssysteem

- Eén statisch bestand (`index.html`), geen buildstap. Open het in een browser
  of zet het op Cloudflare Pages / GitHub Pages.
- Boekingen worden alleen in `localStorage` van de browser opgeslagen.
  Er wordt niets verstuurd, geen e-mail, geen betaling, geen inlog.
- Beheer is in deze demo voor iedereen zichtbaar en wijzigbaar.
- Tochten, prijzen, datums en capaciteit staan als **demo-data** in het
  `CONFIG`-blok bovenaan het script in `index.html` en zijn niet bevestigd
  door De Vlerk. Zie `STATUS.md` voor wat er vóór livegang moet gebeuren.

## Structuur

| Bestand | Inhoud |
|---|---|
| `index.html` | Complete pagina: HTML, CSS en JS in één bestand |
| `STATUS.md` | Overdrachtspunt: stand van zaken en open punten |
| `CHANGELOG.md` | Wijzigingen per ronde |
