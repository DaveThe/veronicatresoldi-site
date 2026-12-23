# Roadmap e attività in sospeso

File di lavoro (non pubblicato). Tiene traccia di decisioni prese e attività aperte tra una sessione
e l'altra.

## In attesa di qualcuno

- [ ] **Testi della home: risposta di Veronica** a `docs/proposte-testi-home.md` (10 proposte:
  pulsante del primo schermo, due righe su autismo e formazione, prezzi nelle schede, riga che
  rassicura, passo 1 del percorso, parole tecniche, testi del questionario). Nessuno di questi testi
  è sul sito. Dopo la risposta: applicarli e rifare la revisione con `/impeccable critique index.html`.
- [ ] **Blog ("Approfondimenti")**: le 8 bozze sono in `docs/bozze-articoli/` (non pubblicate).
  Veronica deve leggerle, correggerle e confermare i punti segnati **[DA VERIFICARE]**.
  Dopo l'approvazione: creare cartella `approfondimenti/` con una pagina per articolo, indice,
  dati strutturati `Article` con autore `#veronica`, link dalle pagine servizi. Partire con 2-3
  articoli, poi uno al mese.
- [ ] **Rilettura di Veronica** delle tre pagine servizi ampliate e delle due FAQ nuove
  ("Quanto costano gli incontri?", "Dove si trova lo studio?").
- [ ] **Modulo contatti con Resend**: codice e istruzioni pronti in `workers/contact-form/`.
  Mancano i passi del proprietario: account Resend + record DNS del dominio, Worker su Cloudflare
  con la chiave, poi indirizzo del Worker in `form_endpoint` (`_config.yml`). Fino ad allora il
  modulo usa EmailJS. A migrazione fatta: aggiornare privacy e cookie policy, togliere EmailJS.
- [ ] **Template EmailJS** (solo finché Resend non è attivo): copiare `email_template.html`
  aggiornato (campo `{{phone}}`) nella dashboard EmailJS, altrimenti il telefono non arriva.
- [ ] **Statistiche GoatCounter**: creare l'account e inserire il codice in `_config.yml`.
- [ ] **Privacy policy**: far rivedere il testo a un legale.
- [ ] **Recensioni**: chiedere alle famiglie una recensione Google. Quando ci sono recensioni vere,
  inserirle in home (testo, nome o iniziali, fonte Google/Doctolib). Niente testimonianze inventate.
- [ ] **Foto reali dello studio** (RICORDARLO al proprietario a ogni giro: al momento non ne ha): le intestazioni delle pagine servizi sono ancora disegni
  segnaposto e le foto sono di repertorio. Foto vere della stanza e dei materiali aiutano fiducia,
  scheda Google e ricerca per immagini.

- [ ] **Risposte di Veronica per Google e Doctolib** (messaggio pronto dal 2026-12-23, da inviare):
  - [x] ferie: dal 2026-12-23 al 2027-01-06 compreso. **Urgente**: su Doctolib il 30 e il 31 dicembre
    sono ancora prenotabili, Veronica deve bloccarli. Negli orari speciali di Google inserite il 2026-12-23;
  - [x] orari: mercoledì e giovedì, 16:30-21:00 (ultima seduta alle 20:15, da agenda Doctolib).
    Corretti su sito e scheda Google il 2026-12-23. Da correggere negli "Orari di apertura" del profilo
    Doctolib (ora lun-ven 9-19);
  - supporto genitoriale (60 €) da aggiungere tra le prestazioni prenotabili su Doctolib;
  - metodi di pagamento accettati;
  - conferma di parcheggio e ingresso accessibili in sedia a rotelle (già dichiarati su Google).

## Controlli da fare

- [ ] **Scheda Google** (dal 2026-12-24): servizi e area servita approvati dopo la revisione.
- [ ] **Bing** (dal 2026-12-26): in "Sitemaps" lo stato deve essere `Success`, con 10 URL.
- [ ] **Search Console** (verso il 2027-01-05): in "Pagine" devono comparire `faq` e
  `contatti-e-prenotazioni`; `chi-sono` e `servizi/valutazione` senza `.html`.

## Idee tecniche non ancora fatte

- Revisione della home (dicembre 2026): restano aperte le voci minori (P3) elencate in
  `.impeccable/critique/2026-12-23T00-38-58Z__index-html.md`.
- `images/trenino-header.webp` e `images/trenino-header-960.webp` non sono più usate da nessuna
  pagina: si possono togliere.
- Pagina "Dove ricevo" dedicata (mappa, parcheggio, comuni vicini).
- CSS: `styles.css` pesa 53 KB con regole non più usate; si può ripulire e minimizzare.
- Sezione "In breve" in cima alle pagine servizi (3 righe: per chi, quanto dura, quanto costa).
- IndexNow per avvisare Bing a ogni pubblicazione.

## Fatto

- 2026-12: intestazione stabile (le voci del menu non cambiano posto tra una pagina e l'altra, testi
  di link e pulsanti sulla stessa riga, testo centrato in tutti i pulsanti); quiz "Da dove inizio?"
  anche sulla pagina Contatti, dove le risposte finiscono direttamente nel modulo.
- 2026-12-23: scheda Google Business (account di Veronica): tolta la categoria "Neuropsicologo",
  rifiutata da Google; area servita da "Italia" a Muggiò, Monza, Nova Milanese, Cinisello Balsamo,
  Lissone e Desio; inseriti i tre servizi con prezzi (valutazione 60 €, trattamento 50 €, supporto
  genitoriale 60 €). I primi due prezzi coincidono con Doctolib, il terzo lì non è presente.
- 2026-12-23: Google Search Console (account di Veronica): proprietà verificata, sitemap già letta;
  richiesta l'indicizzazione di FAQ, contatti, chi sono, servizi e delle tre pagine servizi.
- 2026-12-23: Bing Webmaster Tools: proprietà verificata con il tag `msvalidate.01` (da non
  togliere), sitemap inviata, inviati 6 URL (FAQ, contatti, pagine servizi).
- 2026-12-23: "Enforce HTTPS" attivo su GitHub Pages: `http://` passa a `https://` con 301.
- 2026-12: home rivista dopo la revisione di design (testi invariati). Primo schermo su fondo verde
  con la frase di Veronica, la firma e il ritratto; pulsante "Da dove inizio?" con la scritta nel
  menu, nel primo schermo e dopo i segnali, al posto del pulsante tondo; tre contatti alla pari in
  fondo (Doctolib, messaggio, telefono); albo con link di verifica nell'anteprima "Chi sono";
  recensione ridotta a nota finale; corallo più scuro (`#b85252`, contrasto 4,81:1 con il bianco);
  menu a hamburger e barra in basso fino a 1199 px; questionario usabile da tastiera (Esc, focus,
  "Indietro" nel risultato); contenuti visibili anche se `script.js` non si carica.
- 2026-12: link "verifica l'iscrizione" accanto al numero d'albo in "Chi sono", verso la ricerca
  iscritti https://albo.alboweb.net/registry/search (non dà una pagina per iscritto, quindi non è
  in `sameAs`).
- 2026-12: pulsanti, opzione A: barra fissa in basso su telefono e tablet ("Da dove inizio?" +
  "Prenota"), "Prenota online" nel menu su computer, tolto il pulsante Doctolib flottante;
  LinkedIn nei dati strutturati; modulo contatti pronto per Resend; bozze degli 8 articoli.
- 2026-12: pagine servizi ampliate con le risposte di Veronica (età, passi, durata, prezzi, FAQ);
  FAQ generate dal front matter; prezzi nei dati strutturati; `llms.txt`; contenuti visibili anche
  senza JavaScript; percorso di navigazione visibile; titoli e descrizioni accorciati; gerarchia dei
  titoli corretta.
- 2026-10: audit, ottimizzazione immagini, Jekyll con include ed esclusioni, dati strutturati unificati,
  FAQ allineate, privacy e cookie policy aggiornate, modulo contatti migliorato, pagina 404, font e icone
  ospitati sul sito, albo n. 578, sezione "Dove si trova lo studio", testimonianze di esempio rimosse.

## Da fare fuori dal sito (a cura del proprietario)

- Scheda Google Business: foto degli interni, LinkedIn tra i profili social,
  attributi (pagamenti, parcheggio, bambini), post periodici, recensioni (al 2026-12-23: nessuna).
- Iscrizione agli elenchi: neuropsicomotricista.it, MioDottore, Pagine Gialle, elenco TNPEE dell'Ordine.
  Nome, indirizzo e telefono identici ovunque.
- Repository GitHub pubblico: i file "non pubblicati" (questo incluso) restano leggibili su GitHub.
