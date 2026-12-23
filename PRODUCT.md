# Product

<!-- impeccable:product-schema 1 -->

File di lavoro (non pubblicato). Raccoglie i fatti di prodotto confermati il 23/12/2026. Non descrive
l'aspetto del sito: colori, font e componenti non stanno qui.

## Platform

web

## Users

Genitori di bambini da 0 a 12 anni che vivono a Muggiò e nei comuni vicini (Monza, Nova Milanese,
Cinisello Balsamo, Lissone, Desio).

Arrivano sul sito in quattro situazioni, tutte confermate come frequenti. Non è stato stabilito un
ordine di importanza tra loro (vedi "Decisioni aperte").

1. **Genitori con un dubbio.** Notano un segnale nel bambino, non hanno una diagnosi e cercano da soli
   su Google per capire se serve aiuto.
2. **Genitori inviati da pediatra o scuola.** Il pediatra, l'educatrice del nido o l'insegnante ha
   suggerito un approfondimento e cercano a chi rivolgersi.
3. **Genitori con una diagnosi già fatta.** Hanno una diagnosi (per esempio autismo o ADHD) e cercano
   una terapista privata, spesso per le liste d'attesa nel servizio pubblico.
4. **Genitori in fatica educativa.** Cercano un supporto per sé (crisi, regole, autonomie). Il bambino
   non è per forza seguito in studio.

Il compito è lo stesso per tutti: capire se questo è il posto giusto, che cosa succede in concreto,
quanto dura, quanto costa, e fare il primo passo.

## Product Purpose

Il sito presenta lo studio privato di Veronica Tresoldi, terapista della neuro e psicomotricità
dell'età evolutiva (TNPEE), e i suoi tre servizi: valutazione neuropsicomotoria, trattamento
neuropsicomotorio e supporto genitoriale.

Esiste per aiutare un genitore a riconoscere i segnali, capire il percorso e arrivare al primo
contatto.

**Successo**: la famiglia arriva al primo contatto. Prenotazione su Doctolib, messaggio dal modulo e
telefonata contano alla pari.

## Positioning

Due elementi distinguono Veronica da altri neuropsicomotricisti della zona (confermati):

- **Bambino e genitori insieme.** La stessa professionista segue il bambino in terapia e accompagna i
  genitori con il Parent Coaching (Master in Parent & Teen Coaching). Il supporto ai genitori è un
  servizio a sé, non un'aggiunta.
- **Autismo e neurosviluppo.** Master in Autismo e Disturbi dello Sviluppo ed esperienza in ASST e
  centri di riabilitazione in Lombardia.

Sono veri ma non sono stati scelti come elementi distintivi: l'accesso senza diagnosi né impegnativa,
i prezzi pubblici, la relazione scritta sempre inclusa, il lavoro in rete con scuola e specialisti.
Restano informazioni utili, non il motivo per scegliere Veronica.

## Operating Context

- **Come si arriva al sito**: ricerca locale su Google e Bing, scheda Google dello studio, profilo
  Doctolib, risposte degli assistenti AI (per questo esistono `llms.txt` e i dati strutturati).
- **Percorso reale con la famiglia**: primo contatto, valutazione (4-5 incontri), restituzione ai
  genitori, trattamento con verifiche periodiche.
- **Prenotazione**: avviene su Doctolib, fuori dal sito.
- **Contatto diretto**: modulo nella pagina "Contatti e prenotazioni" (oggi EmailJS, in migrazione
  verso Resend con un Cloudflare Worker) e telefono.
- **Chi non sa da dove iniziare**: quiz "Bussola Evolutiva" in tre passi (età del bambino, che cosa
  noti, di che cosa hai bisogno). Alla fine propone "Prenota su Doctolib" e, in alternativa,
  "Preferisco scriverti prima".
- **Studio**: Via Mazzini 5, Muggiò (MB). Dal lunedì al venerdì, 16:30-20:00, solo su appuntamento.
  Il supporto genitoriale si può fare anche online.
- **Chi lavora sul sito**: chi gestisce il repository fa le modifiche; Veronica legge e approva i
  testi.

## Capabilities and Constraints

**Funzioni esistenti**

- Pagine: home, chi sono, servizi (indice e tre pagine), domande frequenti, contatti e prenotazioni,
  privacy policy, cookie policy, 404.
- Domande frequenti generate dal front matter della pagina, insieme ai dati strutturati.
- Dati strutturati dello studio e di Veronica, `sitemap.xml` generata da sola, `llms.txt`.
- Quiz "Bussola Evolutiva" e modulo contatti.
- Due intenzioni tenute separate in tutto il sito: "non so da dove iniziare" (quiz) e "so già cosa
  mi serve" (Doctolib).

**Vincoli tecnici**

- Jekyll su GitHub Pages dal branch `main`. Le pagine sono HTML con front matter; Jekyll serve solo
  per gli include e per le esclusioni. Nessun layout, nessun Markdown pubblicato.
- I contenuti devono restare leggibili anche senza JavaScript.
- Font, icone e script sono ospitati sul sito. Niente cookie di tracciamento e niente Google
  Analytics. Le statistiche previste sono GoatCounter, senza cookie.
- Il repository è pubblico: anche i file non pubblicati si leggono su GitHub.

**Vincoli di contenuto**

- I testi approvati da Veronica non si cambiano senza una richiesta o un consenso esplicito.
- Nessun commit e nessun push automatico: le modifiche restano nella cartella di lavoro per la
  revisione (`AGENT_RULES.md`).
- I prezzi devono essere identici in tutti i punti del sito e uguali a quelli su Doctolib. L'elenco
  dei punti è nel `README.md`, sezione "Prezzi". Per non creare un'altra copia da aggiornare, i
  prezzi non sono ripetuti qui.
- Niente testimonianze inventate.

**Termini da usare**

- "Neuropsicomotricista", "TNPEE", "terapista della neuro e psicomotricità dell'età evolutiva".
- "Valutazione neuropsicomotoria", "trattamento neuropsicomotorio", "supporto genitoriale" (anche
  "Parent Coaching"), "restituzione".
- Veronica è una professionista sanitaria. Non è psicologa né psicoterapeuta, e non va confusa con
  omonime che fanno altri mestieri.

**Decisioni aperte**

- Quale delle quattro situazioni dei genitori viene prima, se una viene prima.
- Blog "Approfondimenti": otto bozze in attesa della lettura di Veronica.
- Migrazione del modulo a Resend: mancano i passi del proprietario.
- Statistiche: GoatCounter non è ancora attivo, quindi non ci sono dati sull'uso reale del sito.
- Privacy policy: revisione di un legale ancora da fare.

## Brand Commitments

- **Nome**: Veronica Tresoldi, neuropsicomotricista. Dominio `veronicatresoldi.it`.
- **Voce**: calda, in prima persona singolare, rivolta direttamente ai genitori (confermata).
- **Identità professionale**: iscrizione all'Albo TNPEE n. 578, mostrata con il link per verificarla.
- **Materiali esistenti**: logo (`images/logo.png`), favicon, immagine di condivisione
  (`images/og-image.jpg`), ritratto di Veronica (`images/veronica.webp`), sprite delle icone
  (`images/icons.svg`, Font Awesome Free, licenza CC BY 4.0).
- L'aspetto attuale del sito è quello in uso. Non è descritto in questo file.

## Evidence on Hand

**Materiale vero disponibile**

- Titoli di studio, master e iscrizione all'albo: `chi-sono.html`, `_includes/schema.html`.
- Ritratto reale di Veronica: `images/veronica.webp`.
- Dettagli e prezzi dei servizi, confermati da Veronica a dicembre 2026: pagine in `servizi/`.
- Domande frequenti: `faq.html` e le tre pagine servizi.
- Analisi di accessibilità fatta internamente: `WCAG-ANALYSIS.md`.

**Materiale non ancora approvato**

- Otto bozze di articoli in `docs/bozze-articoli/`, con punti segnati **[DA VERIFICARE]**.

**Assenze, da non inventare**

- Recensioni e testimonianze: nessuna pubblicata.
- Foto reali dello studio e dei materiali: non esistono ancora. Le foto dei servizi sono di
  repertorio e le intestazioni delle pagine servizi sono disegni segnaposto.
- Dati di utilizzo del sito.
- Collaborazioni con pediatri o neuropsichiatri della zona da citare per nome.

## Product Principles

1. **Dal dubbio al primo passo.** Ogni pagina aiuta il genitore a fare il passo successivo:
   prenotare, scrivere o telefonare, senza una via preferita.
2. **Bambino e famiglia insieme.** Il sito parla del bambino e dei genitori come di un'unica
   situazione. Il supporto ai genitori ha lo stesso peso degli altri servizi.
3. **Solo cose vere.** Niente recensioni inventate e niente immagini spacciate per lo studio. Le
   credenziali si possono verificare.
4. **Risposte pratiche e chiare.** Per chi è, come si svolge, quanto dura, quanto costa: il genitore
   lo trova scritto, prezzi compresi.
5. **Rispetto per chi legge.** Niente tracciamento con cookie, contenuti accessibili e leggibili
   anche senza JavaScript.

## Accessibility & Inclusion

Obiettivo: WCAG 2.1 livello AA (confermato). Lo stato attuale è descritto in `WCAG-ANALYSIS.md`,
che è un'analisi interna e non una verifica esterna. Il sito è solo in italiano.
