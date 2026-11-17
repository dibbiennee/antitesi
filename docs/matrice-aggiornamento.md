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
- [x] Token in .claude/design.md
- [x] Hero + menu a schede + sezioni (index.html riscritto, JS di dati/lingua invariato)
- [x] Desktop largo (foto fissa a sinistra, contenuto a destra, da 1024px)
- [x] Pannello: nessun campo nuovo; la foto di apertura usa lo slot "Sfondo / anteprima social" (photos.hero)

## Fase 4-7: da fare

## Registro (BUG / REGRESSIONE / DISCREPANZA / FEATURE / DECISIONE)
- DECISIONE: layout largo su PC (richiesta cliente)
- DISCREPANZA: pannello-b00a249343fe.html obsoleto, da decidere

- DECISIONE: palette notte mare/sabbia/tramonto, Clash Display + Satoshi, via JetBrains Mono (approvata dal cliente)
- DATI: content.json photos.hero da /foto/hero.jpg a /foto/portrait-2.jpg (foto di apertura)
- FEATURE: voci del menu Date/Musica/Radio/Contatti (IT/EN, chiavi tabDates, tabMusic, tabRadio, tabContact, non modificabili dal pannello)
- DISCREPANZA: slot pannello "Foto profilo" e "Sfondo desktop" non sono piu' usati dalla pagina; la chiave testi "listen" ora e' solo il titolo nascosto dei social
- DISCREPANZA: la bio si legge ora nella sezione Contatti (prima sotto la tagline)
- DISCREPANZA: titolo sezione Radio fisso "Radio", non editabile
- BUG preesistente (non toccato): og:image relativo, dovrebbe essere assoluto; apple-touch-icon e P.IVA assenti; copertine caricate da 1400-1600px mostrate a ~160px; testo nel sorgente 351 caratteri (prima 320) sotto i 900 richiesti: serve una bio vera di Filippo
- NON VERIFICATO: /zaya non ridisegnata (stile vecchio)
- Controlli: audit-design 0 errori (27 avvisi, tutti preesistenti o di contenuto), controlla-testi nessun problema, prova-safari.py 7/7 su Safari iPhone 402x714

## Parere ChatGPT (via Claude in Chrome)
- Prima versione: 6,5/10. Le critiche "logo tagliato" e "copertina tagliata" erano un errore della mia schermata (Chrome headless), non del sito: scartate.
- Applicato: blu della Radio scurito e desaturato con filetto arancione; numeri delle date piu' grandi e nome del locale piu' leggero; email di booking in evidenza; ritmo verticale su telefono ridotto; selettore IT/EN piu' discreto.
- Dopo le modifiche, con schermate vere dal Safari iPhone: 7,8/10.
- Non applicato: frase d'artista nella hero (contenuto di Filippo, da chiedere); pulizia di cavi e fronde nella foto (scelta di inquadratura, non la ritocco io).
- Ricontrollo dopo le ultime modifiche: audit-design 0 errori, controlla-testi ok, prova-safari 7/7.

## Parere Claude chat (claude.ai via Claude in Chrome)
- Voto 6,5/10 sulle stesse schermate vere dal Safari iPhone.
- Applicato: logo ritagliato sul disegno (prima aveva un vuoto a sinistra e a destra e non stava sul margine); freccia della Radio a contorno (una sola azione piena per sezione); voci del menu uguali ai titoli (Tracce, Booking; IT e EN); voce attiva del menu piu' sensibile; footer allineato al centro.
- Non applicato: viewport-fit=cover con gradiente sotto la barra di stato (rischio sul menu fisso, da provare a parte); crop desktop (la mano nel viewport reale a 1440x900 non e' tagliata); raggi e icone social (scelta); linea d'orizzonte come firma (proposta, in attesa del cliente: ChatGPT consiglia di non aggiungere altri elementi).
- DECISIONE: nomi del menu cambiati da Musica/Contatti a Tracce/Booking.
- Ricontrollo: audit-design 0 errori, controlla-testi ok, prova-safari 7/7.

## Icone (richiesta cliente)
- Sostituite tutte le icone disegnate a mano con Phosphor duotone (YouTube, Spotify, SoundCloud, TikTok, Instagram, freccia Radio, play e pausa, Spotify nel link tracce). Un solo set, come da design.md.
- Radio nascosta dal pannello: ora spariscono anche titolo e voce del menu (difetto introdotto dal redesign, corretto e provato).
