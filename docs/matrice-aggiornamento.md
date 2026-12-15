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

## Struttura KOMI con foto seppia (11/12/2026)

Richiesta di Edoardo: la struttura del sito fatto per Samm (KOMI), con la foto nuova sfumata in alto e una palette con contrasti migliori.

- DECISIONE: foto di apertura `foto/antitesi-seppia.jpg` (1200px, 157 KB); `content.json` photos.hero aggiornato. Il pannello la può ancora cambiare.
- DECISIONE: palette seppia notte #140E0C, schede #221A17, carta #EFE6D8, polvere #B8AB9C, ambra #E0A862 (scelta da Edoardo).
- DECISIONE: ordine Musica, Radio, Date, Booking, anche nel menu (scelta da Edoardo).
- FEATURE: se non ci sono date future si mostrano le ultime 6 passate col titolo "Date passate", senza link e attenuate; non vanno nei dati strutturati.
- FEATURE: riquadro data con mese, giorno, anno.
- DISCREPANZA: tolta la "luce del tramonto" che scaldava la foto scorrendo: su una foto seppia non ha senso. Il momento forte ora è la foto che si scioglie nel fondo.
- DISCREPANZA: icone social piccole senza cerchio, menu a pillole, tracce come schede con copertina sovrapposta, "Ascolta" al posto di "Ascolta su Spotify" (il nome completo resta nell'etichetta accessibile), riga "Antitesi, anno" sotto il titolo, Radio con riga "SoundCloud", booking dentro una scheda.
- Componenti progettati dall'agente UI Designer, adattati alla scala delle spaziature del sito. Non usate le sue frasi inventate.
- Merge di origin/main (7 commit del pannello): conflitto solo sul sorgente prerenderizzato, rigenerato.
- Controlli: audit-design 0 errori a 360/390/768/1280/1600 (33 avvisi, gli stessi di prima); controlla-testi nessun problema; prova-safari 7/7; prova a mano nel simulatore iPhone 17 dall'apertura al footer.

### Seconda versione: struttura copiata da ajna.komi.io (11/12/2026)

Edoardo: la prima versione non seguiva abbastanza il riferimento. Misurata la pagina vera di Ajna a 390 e 1280px e rifatta su quelle misure.
- DISCREPANZA: una colonna sola (640px su PC, al centro, foto 390px con angoli arrotondati e la stessa foto sfocata dietro). Tolta la foto fissa a sinistra.
- DISCREPANZA: foto 4:5 in cima, logo, tagline e icone centrati sopra la sfumatura; menu a pillole in maiuscolo (voce attiva con fondo ambra al 16%); titoli di sezione in maiuscolo.
- DISCREPANZA: "Ultima uscita" (la prima traccia) e "Altre uscite" come schede con copertina che sporge, play bianco sulla copertina e pillola "Ascolta".
- DISCREPANZA: Radio come scheda con la stessa forma delle tracce, pillola "Ascolta".
- DISCREPANZA: date in carosello a due righe con frecce, schede con miniatura mese/giorno/anno. Le locandine delle serate non compaiono più nella scheda (non c'è spazio): il dato resta nel pannello.
- DISCREPANZA: link Instagram e TikTok delle serate diventano pillole senza la freccia.
- Booking: scheda con "Booking: email" e il bottone; la bio di Filippo entra lì quando c'è.
- Controlli: audit-design 0 errori (5 larghezze), controlla-testi nessun problema, prova-safari 7/7, prova a mano in Safari iPhone 17 (apertura, menu, freccia del carosello).
- Parere ChatGPT sulla seconda versione: 8,2/10, fedeltà al riferimento 8,8. Applicato: schede al 10% di carta, titoli e città delle date più grandi, scheda booking più ariosa e bottone più alto, titolo della sezione non più attaccato al menu dopo un tocco. Scartato: foto al 44% dello schermo (Ajna la tiene al 58%, si perderebbe il riferimento) e 64px tra le sezioni (Ajna ne ha circa 40).
- Audit di accessibilità (agente Accessibility Auditor), tutto corretto: IT/EN leggibili sopra la foto (fondo della pillola più scuro, testo in carta) e con anello di focus a due colori; frecce del carosello con aria-disabled, così il focus non si perde ai bordi; etichette accessibili tradotte con la lingua; icona Instagram che dice "Instagram"; carosello con nome e ruolo; pillola della Radio con nome completo; scroll-padding sotto il menu; aria-current sulla voce attiva; header e footer fuori da main.
- Secondo parere ChatGPT: 8,8/10, fedeltà 9,2. Ha ritirato le due critiche scartate e consiglia di non rifare oltre. Applicato il titolo delle serate a 18px; lo spazio tra booking e footer è già 88px.
- BUG segnalato da Edoardo: toccando Tracce, Radio, Date o Booking la pagina saltava invece di scorrere (Safari iPhone non animava il salto dell'ancora). Ora lo scorrimento lo fa il JavaScript (da 380 a 750 ms, si ferma se si tocca lo schermo, salto secco con reduced motion). Provato nel simulatore iPhone con un video: 8 fotogrammi di movimento continuo.
- DECISIONE di Edoardo (11/12/2026): tolta la pagina /zaya. Cartella spostata in ~/Archivio/antitesi/zaya-2026-12-11; /zaya e /zaya/* rimandano alla home (redirect permanente in vercel.json). La sezione Zaya nel pannello resta ma non serve più.
- Anteprima dei link: grafica nuova 1200x630 (foto seppia sfumata a destra, logo e 'DJ & Producer, Roma' a sinistra) in foto/og-antitesi.jpg, con indirizzo completo. Tolto lo script che la riscriveva con la foto del sito. Canonical, og:url e dati strutturati passano da antitesi.vercel.app ad antitesi.link (BUG preesistente: Google veniva mandato sul dominio vercel).

### Pannello in stile vetro (11/12/2026, branch pannello-vetro)

Richiesta di Edoardo: pannello in stile Apple, vetro moderno, stessa struttura.
- DISCREPANZA: nuovo aspetto. Fondo con la foto seppia sfocata; vetro (sfocatura e luce sui bordi) solo su intestazione, menu, bottone Salva, fogli e avvisi. Le schede sono traslucide senza sfocatura, per non rallentare il telefono. Menu a pillole con il punto ambra sulle schede non salvate; Salva è un bottone fluttuante (ambra se ci sono modifiche, verde dopo il salvataggio); conferme come fogli dal basso. Tolto JetBrains Mono, restano Clash Display e Satoshi; icone Phosphor al posto di ▾ e ★, nessuna emoji.
- Pulizia: tolti i campi che il sito non usa più (foto oltre a quella in cima, "Ascolta" nei testi, etichetta/badge delle tracce); aggiunti nei Testi i titoli che il sito usa davvero (ultima uscita, altre uscite, date passate, testo del bottone booking). L'API accetta le chiavi nuove (api/content.js). Il campo vuoto mostra il testo di base del sito.
- Il vecchio pannello pannello-b00a249343fe.html (ancora online e funzionante con la password) è spostato in ~/Archivio/antitesi.
- BUG preesistente: le etichette non erano collegate ai campi (toccando l'etichetta non succedeva niente, i lettori di schermo non le leggevano). Ora si collegano da sole a ogni render.
- BUG preesistente: eliminare una data contava "19 modifiche non salvate" (confronto per posizione). Ora conta le voci aggiunte, tolte o cambiate.
- BUG preesistente: il viewport impediva lo zoom. Tolto maximum-scale.
- FEATURE: conferma di eliminazione col nome e la data ("Eliminare Zuma? La serata del 7 giugno 2026 sparisce dal sito al prossimo salvataggio"); conteggio "N in programma, M passate"; il menu sfuma sul bordo quando continua e centra la voce toccata; anteprima del booking aggiornata mentre si scrive.
- Aree di tocco portate a 44px (schede, Vedi sito, Elimina, Carica).
- Controlli: audit-design 0 errori a 360/390/768/1280 (6 avvisi: spaziature fuori scala e favicon mancante); controlla-testi nessun problema. Prova a mano in Safari iPhone 17 Pro (simulatore) con un server finto in memoria: modifica e salvataggio, eliminazione con conferma e salvataggio, foglio "Modifiche non salvate", anteprima del sito, schede Foto, Booking, Tracce, Testi.
- Parere ChatGPT: 6,5/10, poi 8/10. Applicato: conferma col nome, campo data a sinistra, Salva a 52px, indicatore del menu, "facoltativo", ordine delle tracce spiegato, margine di scorrimento sotto la barra. Scartato: alzare il contrasto (misurato, passa AA), "Nessuna prossima data · 17 passate" (punti centrali vietati dal design.md), "Salva modifiche" al posto di "Salva date".
- Non provato: caricamento vero di una foto (il simulatore non ha file da scegliere) e il salvataggio sul server vero.

### Nuovo ordine della home (12/12/2026)

Richiesta di Edoardo: prossima uscita, ultima uscita, uscite passate, radio, live set, prossime date, date passate, Paradise, booking.
- DISCREPANZA: ordine nuovo. "Prossima uscita" compare da sola quando una traccia ha la data di uscita nel futuro; "Prossime date" e "Date passate" sono due blocchi separati (prima si mostrava l'uno o l'altro), le passate tutte nel carosello. Un blocco senza contenuto sparisce.
- FEATURE: sezione Live set con voce "Live" nel menu. Primo set: Sunset DJ Set al Mediterraneo Beach Resort (YouTube), copertina ritagliata dal video in foto/live-sunset-mediterraneo.jpg. Dati in content.json (liveSets); l'API li conserva quando si salva dal pannello, ma dal pannello non si modificano ancora.
- FEATURE: blocco Paradise prima del booking: logo che porta a paradise.satoshiweb.it e icona Instagram di @danceintoparadise. Logo preso dal sito di Paradise (foto/paradise-logo.png).
- DECISIONE di Edoardo: tolto "DJ & Producer" sotto il logo e tolte le icone play sopra le copertine.
- Titolo "Tracce" delle uscite precedenti cambiato in "Uscite passate" / "Past releases" (anche nel pannello).
- Aperto: l'icona Instagram in alto porta ancora a @danceintoparadise; Edoardo ha scelto di metterci l'Instagram di Antitesi, manca il nome utente.
- Controlli: audit-design 0 errori a 360/390/1280 (avvisi preesistenti: copertine pesanti, apple-touch-icon, P.IVA); controlla-testi nessun problema; prova in Safari iPhone 17 Pro (simulatore): apertura, Radio, Live set, Date passate, Paradise, Booking; blocchi "Prossima uscita" e "Prossime date" provati con dati finti nel browser.
- Ripetizioni tolte (richiesta di Edoardo): "Booking:" davanti all'email sotto il titolo Booking; "Antitesi," prima dell'anno sotto ogni traccia (resta solo l'anno). Provato in Safari iPhone 17 Pro sul server locale.
- Live set: il video di YouTube si guarda nella pagina (player youtube-nocookie, caricato solo avvicinandosi). Provato al tocco con un "si apri e poi play" che su iPhone chiedeva due tocchi: scartato per il player diretto, un tocco solo. Provato in Safari iPhone 17 Pro: parte nella pagina.
- Paradise rifatto da format esterno: scheda centrata sul rosso scuro di Paradise (#3A0F0C), riga "Il format di Antitesi", logo grande, pillole "Scopri Paradise" e "@danceintoparadise".
- Booking rifatto come chiusura della pagina: niente scheda, centrato, titolo grande, bottone 'Scrivi ad Antitesi' come azione principale e l'email sotto. Provato in Safari iPhone 17 Pro.
- Live set: solo il video, senza titolo e luogo sotto. Paradise: tolta la riga 'Il format di Antitesi', fondo blu del mare la sera (#1F4A61) al posto del rosso. Provato in Safari iPhone 17 Pro.
- Booking: titolo ridotto a 2rem, in proporzione con i titoli di sezione; bottone a 52px.
- Footer separato dal booking con un filetto (come quello sopra il booking).
- Paradise: scheda meno alta (logo più piccolo, meno spazio), stessa larghezza.
- Footer: 'by satoshiweb.it' sostituito con la firma Satoshi Web (Realizzato da / Powered by + logo), blocco da ~/Lavoro/satoshi/firma-satoshi.
- Instagram in alto: @filipponocchia (prima puntava a @danceintoparadise, che resta solo nella scheda Paradise).
- 13/12: Ascolta senza icona; IT/EN piu' piccolo (36px, area di tocco 44); Paradise come una traccia (copertina blu col logo, Scopri Paradise e IG); Booking come sezione normale con la mail in una scheda.
- 13/12 dopo parere ChatGPT (6,5/10): menu intero senza voce tagliata, Scopri Paradise pieno (azione principale), firma Satoshi piu' piccola e footer piu' corto.
- 13/12: copertina Paradise su fondo nero.
- 13/12: copertina Paradise bianca con logo nero.
- 14/12: piu' spazio sopra Ultima uscita e Uscite passate (e dopo Prossima uscita quando c'e').
- 14/12: la traccia passa da Prossima a Ultima uscita il giorno della data (prima il giorno dopo); tolta la posizione manuale a Zaya e Stranger, cosi' vanno per data.
- 15/12: il titolo Prossima uscita ha la stessa distanza dalla scheda degli altri titoli (24 px, prima 0).
- 15/12: sulla Prossima uscita il tasto dice Pre-save (Ascolta per le uscite gia' fuori).
