# Roadmap e attività in sospeso

File di lavoro (non pubblicato). Tiene traccia di decisioni prese e attività aperte tra una sessione
e l'altra.

## In attesa di qualcuno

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
- [ ] **Link "verifica l'iscrizione all'albo"** (in attesa del sì del proprietario): la ricerca
  iscritti dell'Ordine è https://albo.alboweb.net/registry/search ma non dà una pagina dedicata per
  ogni iscritto, quindi NON va in `sameAs`. Possibile solo un link visibile accanto al numero
  d'albo in "Chi sono".

## Idee tecniche non ancora fatte

- Pagina "Dove ricevo" dedicata (mappa, parcheggio, comuni vicini).
- CSS: `styles.css` pesa 53 KB con regole non più usate; si può ripulire e minimizzare.
- Sezione "In breve" in cima alle pagine servizi (3 righe: per chi, quanto dura, quanto costa).
- IndexNow per avvisare Bing a ogni pubblicazione.

## Fatto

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

- Google Search Console e Bing Webmaster Tools: verificare il dominio, inviare `sitemap.xml`.
  Bing conta anche per le risposte di ChatGPT e Copilot.
- Scheda Google Business: categoria, foto, orari, servizi con prezzi, post periodici, recensioni.
- Iscrizione agli elenchi: neuropsicomotricista.it, MioDottore, Pagine Gialle, elenco TNPEE dell'Ordine.
  Nome, indirizzo e telefono identici ovunque.
- Repository GitHub pubblico: i file "non pubblicati" (questo incluso) restano leggibili su GitHub.
