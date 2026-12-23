# Veronica Tresoldi - Neuropsicomotricista

Sito di [veronicatresoldi.it](https://veronicatresoldi.it), pubblicato con GitHub Pages dal branch `main`.

## Come è fatto

Le pagine sono HTML normale. GitHub Pages le passa attraverso **Jekyll** solo per due motivi:

1. **Parti condivise** in `_includes/` (modificandole si aggiornano tutte le pagine):
   - `head.html`: meta tag SEO, Open Graph, favicon, CSS
   - `schema.html`: dati strutturati dello studio e di Veronica (indirizzo, orari, albo…)
   - `nav.html`: menu (la voce attiva dipende da `nav:` nel front matter della pagina)
   - `footer.html`: footer, pulsante Doctolib, script
   - `icon.html`: icona dallo sprite `images/icons.svg`, es. `{% include icon.html name="phone" %}`
   - `faq.html`: domande frequenti della pagina + dati strutturati
   - `service-cta.html`, `breadcrumb.html`: box finale e percorso di navigazione
2. **Esclusioni**: i file elencati in `_config.yml` sotto `exclude` restano nel repository ma non
   vengono pubblicati (documentazione, `email_template.html`, `images/originali/`…).

Ogni pagina inizia con un front matter:

```yaml
---
nav: "faq"                  # voce di menu attiva
title: "Titolo della pagina"
description: "Descrizione per Google (150-160 caratteri)"
preload_image: "/images/..." # immagine dell'intestazione
updated: 2026-10-22          # data di ultima modifica, finisce nella sitemap
---
```

`sitemap.xml` si genera da solo con tutte le pagine (tranne quelle con `noindex: true`).

## Struttura

```
├── _config.yml                    # impostazioni, link Doctolib/Google, esclusioni
├── _includes/                     # parti condivise (vedi sopra)
├── index.html                     # Home
├── chi-sono.html
├── servizi/
│   ├── index.html
│   ├── valutazione.html
│   ├── trattamento.html
│   └── supporto-genitoriale.html
├── contatti-e-prenotazioni.html   # modulo EmailJS
├── faq.html
├── privacy-policy.html
├── cookie-policy.html
├── 404.html
├── styles.css
├── script.js                      # menu, FAQ, quiz "Bussola Evolutiva", modulo contatti
├── js/emailjs-4.4.1.min.js        # SDK EmailJS ospitato sul sito
├── fonts/                         # Lato, Arvo, Merriweather (woff2, ospitati sul sito)
├── images/
│   ├── icons.svg                  # icone (Font Awesome Free, CC BY 4.0)
│   └── originali/                 # foto ad alta risoluzione, NON pubblicate
├── docs/                          # proposte da approvare (non pubblicate)
├── PRODUCT.md                     # per chi è il sito e che cosa deve ottenere (non pubblicato)
├── ROADMAP.md                     # attività in sospeso (non pubblicato)
└── email_template.html            # copia del template EmailJS (non pubblicato)
```

## Attività frequenti

### Aggiungere o cambiare una foto
1. Metti l'originale in `images/originali/`.
2. Crea una versione ridimensionata in WebP (larghezza massima: 1920px per le intestazioni,
   800px per le altre, più una da 400px per i telefoni) e mettila in `images/`.
   Una foto pubblicata non dovrebbe superare circa 150 KB.

### Modificare una FAQ
Le domande sono nell'elenco `faqs:` in cima alla pagina (`faq.html` e le tre pagine servizi):
`q` è la domanda, `a` la risposta. La parte visibile e i dati per Google si generano da lì
(`_includes/faq.html`), quindi restano sempre allineati.

### Prezzi
I prezzi compaiono in: pagine servizi (testo, FAQ e blocco JSON-LD `offers`), `servizi/index.html`,
`faq.html`, `_includes/schema.html` (`hasOfferCatalog`) e `llms.txt`. Se cambiano, aggiornali ovunque
(cerca `€` e `"price"`), e tienili uguali a quelli su Doctolib.

### llms.txt
`llms.txt` è un riassunto del sito pensato per gli assistenti AI (ChatGPT, Claude, Perplexity…).
Va aggiornato quando cambiano servizi, prezzi, orari o contatti.

### Modulo contatti (EmailJS, in migrazione verso Resend)
Finché `form_endpoint` in `_config.yml` è vuoto il modulo usa EmailJS: service ID e template ID sono
in `script.js`, la public key in `contatti-e-prenotazioni.html`; `email_template.html` è una copia
di riferimento del template.
Quando `form_endpoint` contiene l'indirizzo della funzione in `workers/contact-form/` (Cloudflare
Worker che invia con Resend), il modulo usa quella e EmailJS non viene più caricato.
Istruzioni complete in `workers/contact-form/README.md`.

### Menu, barra in basso e pulsanti "Da dove inizio?"
- Fino a 1199 px di larghezza il menu è "a hamburger" e compare la barra fissa in basso. La soglia
  è scritta in tre punti che devono restare uguali: le due regole `@media (max-width: 1199px)` in
  `styles.css` (menu e barra) e `mobileNav` in `script.js`.
- Il questionario si apre da qualunque pulsante con l'attributo `data-open-quiz="nome"`. Nell'HTML
  il pulsante ha anche `hidden`: lo mostra `script.js` quando il questionario è pronto, così senza
  JavaScript non resta un pulsante che non fa nulla. Il nome finisce nelle statistiche
  (`quiz-aperto-nome`).
- Alla fine del questionario, "Preferisco scriverti prima" porta le risposte nel modulo contatti
  (`fillContactForm` in `script.js`). Sulla pagina Contatti lo fa sul posto, senza ricaricare; dalle
  altre pagine le risposte passano da `localStorage` e vengono cancellate appena scritte nel modulo.

### Statistiche (GoatCounter, senza cookie)
1. Crea un account gratuito su [goatcounter.com](https://www.goatcounter.com) (es. codice `veronicatresoldi`).
2. Inserisci il codice in `_config.yml` → `goatcounter_code: "veronicatresoldi"`.

Vengono contati anche i click sui pulsanti Doctolib, sul telefono in fondo alla home, sul quiz e
l'invio del modulo.
Non è stato usato Google Analytics: richiederebbe un banner cookie e il consenso preventivo.

## Sviluppo locale

```bash
gem install jekyll
jekyll serve
```

Poi apri http://localhost:4000.
