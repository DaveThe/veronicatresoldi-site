# Roadmap e attività in sospeso

File di lavoro (non pubblicato). Tiene traccia di decisioni prese e attività aperte tra una sessione
e l'altra.

## In attesa di qualcuno

- [ ] **Sezione "Approfondimenti" (blog)**: in attesa del via di Veronica.
  Argomenti proposti (1–2 articoli al mese, 600–1000 parole, con link alle pagine servizi):
  1. Quando preoccuparsi se il bambino impugna male la matita
  2. Differenza tra neuropsicomotricista e psicomotricista
  3. Le tappe dello sviluppo motorio da 0 a 3 anni
  4. Quanto costa una valutazione neuropsicomotoria (e come funziona la detrazione)
  5. Neuropsicomotricità e autismo: come può aiutare
  6. Bambino goffo o disprassia? Segnali e cosa fare
  7. Crisi di rabbia a 3–5 anni: strategie pratiche per i genitori
  8. Cosa succede durante la prima valutazione
  Struttura tecnica prevista: cartella `approfondimenti/` con una pagina per articolo, indice,
  dati strutturati `Article` con autore `#veronica`.
- [ ] **Rilettura di Veronica** delle tre pagine servizi ampliate e delle due FAQ nuove
  ("Quanto costano gli incontri?", "Dove si trova lo studio?").
- [ ] **Posizione dei pulsanti** (Doctolib / quiz / contatti): scegliere un'opzione in
  `docs/proposte-pulsanti.md`.
- [ ] **Template EmailJS**: copiare `email_template.html` aggiornato (campo `{{phone}}`) nella
  dashboard EmailJS.
- [ ] **Statistiche GoatCounter**: creare l'account e inserire il codice in `_config.yml`.
- [ ] **Privacy policy**: far rivedere il testo a un legale.
- [ ] **Recensioni**: chiedere alle famiglie una recensione Google.
- [ ] **Foto reali dello studio**: le intestazioni delle pagine servizi sono ancora disegni
  segnaposto e le foto sono di repertorio. Foto vere della stanza e dei materiali aiutano fiducia,
  scheda Google e ricerca per immagini.
- [ ] **Link ai profili ufficiali** da aggiungere in `_includes/schema.html` (`sameAs`): scheda
  nell'elenco dell'Ordine TSRM-PSTRP, LinkedIn, eventuali altri profili. Servono a distinguere
  Veronica dalle omonime (c'è una psicologa con lo stesso nome).

## Idee tecniche non ancora fatte

- Pagina "Dove ricevo" dedicata (mappa, parcheggio, comuni vicini).
- CSS: `styles.css` pesa 53 KB con regole non più usate; si può ripulire e minimizzare.
- Sezione "In breve" in cima alle pagine servizi (3 righe: per chi, quanto dura, quanto costa).
- IndexNow per avvisare Bing a ogni pubblicazione.

## Fatto

- 2026-12: pagine servizi ampliate con le risposte di Veronica (età, passi, durata, prezzi, FAQ);
  FAQ generate dal front matter; prezzi nei dati strutturati; `llms.txt`; contenuti visibili anche
  senza JavaScript; percorso di navigazione visibile; titoli e descrizioni accorciati; gerarchia dei
  titoli corretta.
- 2026-10: audit, ottimizzazione immagini, Jekyll con include ed esclusioni, dati strutturati unificati,
  FAQ allineate, privacy e cookie policy aggiornate, modulo contatti migliorato, pagina 404, font e icone
  ospitati sul sito, albo n. 578, sezione "Dove si trova lo studio", testimonianze di esempio rimosse.

## Da fare fuori dal sito (a cura del proprietario)

- Google Search Console e Bing Webmaster Tools: verificare il dominio, inviare `sitemap.xml`.
  Bing conta anche per le risposte di ChatGPT e Copilot.
- Scheda Google Business: categoria, foto, orari, servizi con prezzi, post periodici, recensioni.
- Iscrizione agli elenchi: neuropsicomotricista.it, MioDottore, Pagine Gialle, elenco TNPEE dell'Ordine.
  Nome, indirizzo e telefono identici ovunque.
- Repository GitHub pubblico: i file "non pubblicati" (questo incluso) restano leggibili su GitHub.
