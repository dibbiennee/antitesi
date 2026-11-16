# Redesign Antitesi (branch redesign-2026)

Taglia: redesign, tutte e 7 le fasi. Riferimento struttura: sammmusic.komi.io. Mobile first, poi desktop largo.

## Fase 1 Baseline
- [x] Branch redesign-2026 da main (e0b09b5)
- [x] Screenshot prima (docs/baseline/prima-mobile.png, prima-desktop.png; la catturata headless mostra solo la prima schermata: le sezioni sotto compaiono allo scroll)
- [ ] Inventario: rotte (/, /zaya), API (content, events, tracks, auth, upload, ricostruisci), pannello
- [ ] Flussi critici: lingua IT/EN, tracce con play clip, date, link, booking mailto, pannello salva
- [ ] Dati riproducibili: content.json, events.json, tracks.json in repo

## Fase 2 Mappatura design e realta
- [ ] Cosa del riferimento esiste per Antitesi (uscite 2, date 4, radio, link) e cosa no (merch, live set, management)

## Fase 3 Redesign controllato
- [ ] Token in .claude/design.md
- [ ] Hero + menu a schede + sezioni
- [ ] Desktop largo
- [ ] Pannello: nuovi campi solo se servono

## Fase 4-7: da fare

## Registro (BUG / REGRESSIONE / DISCREPANZA / FEATURE / DECISIONE)
- DECISIONE: layout largo su PC (richiesta cliente)
- DISCREPANZA: pannello-b00a249343fe.html obsoleto, da decidere
