# Modulo contatti con Resend

Questa cartella non viene pubblicata sul sito (è in `exclude` di `_config.yml`).

## Perché serve una funzione

Resend invia le email usando una **chiave segreta**. Il sito è fatto di sole pagine statiche
(GitHub Pages): se la chiave fosse nel codice della pagina, chiunque potrebbe leggerla e usarla per
spedire email a nome di Veronica. Serve quindi un piccolo intermediario che custodisca la chiave:
qui è un **Cloudflare Worker** (gratuito fino a 100.000 richieste al giorno).

```
modulo sul sito  →  Cloudflare Worker (ha la chiave)  →  Resend  →  casella di Veronica
```

Finché `form_endpoint` in `_config.yml` è vuoto, il modulo continua a usare EmailJS: si può
preparare tutto con calma e passare a Resend solo quando funziona.

## Passi

### 1. Resend
1. Creare un account su resend.com (piano gratuito: 3.000 email al mese, 100 al giorno).
2. **Domains → Add domain** → `veronicatresoldi.it` (regione EU). Resend mostra alcuni record DNS
   (un TXT per DKIM, un MX e un TXT per SPF sul sottodominio `send`).
3. Aggiungere quei record nel pannello del gestore del dominio (dove sono già impostati i record
   per GitHub Pages), poi premere **Verify** in Resend. Può volerci da pochi minuti a qualche ora.
   I record sono su sottodomini dedicati: non toccano il sito né altre caselle email.
4. **API Keys → Create API key**, permesso "Sending access", limitata al dominio. Copiarla: si vede
   una volta sola. Non va mai scritta nel repository, in chat o in email.

### 2. Cloudflare Worker
1. Creare un account su cloudflare.com (non serve spostare il dominio su Cloudflare).
2. **Workers & Pages → Create → Worker** (modello "Hello World"), nome
   `veronicatresoldi-contact-form` → Deploy.
3. **Edit code**: sostituire tutto con il contenuto di `worker.js` → Deploy.
4. **Settings → Variables and Secrets**, aggiungere:
   | Nome | Tipo | Valore |
   |---|---|---|
   | `RESEND_API_KEY` | Secret | la chiave creata in Resend |
   | `TO_EMAIL` | Text | `veronicatresoldi.tnpee@gmail.com` |
   | `FROM_EMAIL` | Text | `Sito Veronica Tresoldi <modulo@veronicatresoldi.it>` |
   | `ALLOWED_ORIGIN` | Text | `https://veronicatresoldi.it` |
5. Copiare l'indirizzo del Worker (tipo
   `https://veronicatresoldi-contact-form.NOME.workers.dev`).

In alternativa, da terminale in questa cartella: `npx wrangler deploy` e
`npx wrangler secret put RESEND_API_KEY`.

### 3. Sito
1. In `_config.yml` impostare `form_endpoint: "https://…workers.dev"`.
2. Pubblicare, inviare un messaggio di prova dal sito e verificare che arrivi (controllare anche
   lo spam la prima volta) e che "Rispondi" scriva alla persona che ha compilato il modulo.
3. Quando funziona:
   - aggiornare `privacy-policy.html` e `cookie-policy.html`: Resend e Cloudflare al posto di
     EmailJS tra i fornitori che trattano i dati del modulo;
   - eliminare `js/emailjs-4.4.1.min.js`, `email_template.html` e il ramo EmailJS in `script.js`
     e `contatti-e-prenotazioni.html`;
   - chiudere l'account EmailJS.

## Cosa fa la funzione

- accetta solo richieste dal sito (`ALLOWED_ORIGIN`);
- scarta i bot che compilano il campo trappola `website`;
- controlla nome, email, messaggio e consenso privacy, e limita la lunghezza dei campi;
- invia a `TO_EMAIL` un'email con `reply_to` = email della persona;
- non salva nulla: i dati passano e basta.

Se arrivasse spam nonostante il campo trappola, il passo successivo è aggiungere Cloudflare
Turnstile (verifica anti-bot gratuita e senza cookie di profilazione).
