# Acopunture website

A static-first Astro site with a Keystatic admin UI. Non-technical editors can
create pages and compose them from pre-built, responsive blocks at `/keystatic`
without touching code.

- **Astro 7** — static output; every public page is prerendered.
- **Tailwind CSS 4** — mobile-first responsive block components.
- **Keystatic** — local filesystem storage in development, GitHub storage in
  production.
- **Cloudflare Workers Static Assets** — free hosting; only the Keystatic admin
  and its API run on demand.

## Quick start

```sh
npm install
npm run dev
```

Open <http://127.0.0.1:4321/keystatic> to edit content. In development Keystatic
writes JSON files straight to `src/content/pages/`. The public pages are at
`/` (the `home` page), `/about`, and any other page you create.

```sh
npm run build     # prerender the site + bundle the admin routes
npm run preview   # preview the production build locally (Cloudflare runtime)
```

### Install from scratch

```sh
# Astro integrations and CMS
npm install astro @astrojs/react @astrojs/markdoc @keystatic/core @keystatic/astro

# Cloudflare adapter + CLI
npm install @astrojs/cloudflare
npm install -D wrangler

# Styling and Markdown rendering
npm install tailwindcss @tailwindcss/vite @tailwindcss/typography marked
```

## How pages work

Each page is a JSON file in `src/content/pages/`:

```json
{
  "title": "Home",
  "description": "SEO description",
  "blocks": [
    { "discriminant": "hero", "value": { "...": "..." } }
  ]
}
```

`src/pages/index.astro` renders the page whose slug is `home`.
`src/pages/[slug].astro` generates every other page with `getStaticPaths()`.
`src/components/PageBlocks.astro` maps each block `discriminant` to its Astro
component in `src/components/blocks/`.

Blocchi disponibili:

| Blocco                              | Cosa fa e come appare                                                                                                                                                         | Quando usarlo                                                                 |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| **Hero**                            | Hero a tutto schermo con foto, titolo, sottotitolo e fino a due pulsanti (primario e secondario). Senza immagine mostra un'intestazione più semplice per le pagine interne. | Apertura principale di una pagina; una sola per pagina.                      |
| **Image hero**                      | Hero con sola immagine a tutta larghezza sotto la navigazione. Può mostrare elenchi o singoli pulsanti flottanti in `top`, `bottom`, `center` (in riga) o `left`, `right` (in colonna), con spostamenti personalizzati in unità CSS. | Copertina visiva con collegamenti rapidi a sezioni o pagine.                 |
| **Split hero**                      | Apertura a due colonne: occhiello, titolo, testo Markdown e fino a due pulsanti da un lato, fotografia verticale dall'altro; il lato dell'immagine è invertibile e su mobile si impila. | Pagine di destinazione con un breve testo introduttivo accanto a una foto.   |
| **Value strip**                     | Striscia sottile con bordo, etichetta e riga di punti con segno di spunta, ciascuno con titolo e dettaglio breve opzionale.                                                  | 3–6 messaggi rapidi di fiducia o vantaggi sotto l'hero.                      |
| **Features grid**                   | Titolo centrato e griglia di 1–12 schede con icona, titolo e testo (fino a 3 colonne su desktop).                                                                            | Vantaggi, motivi per sceglierci, servizi in sintesi.                         |
| **Media + text**                    | Sezione a due colonne: occhiello, titolo, testo Markdown, collegamenti a pillola e pulsante accanto a una foto; immagine a sinistra o destra, si impila su mobile.           | Sezioni esplicative, “perché sceglierci”, biografia, introduzione con link rapidi. |
| **Card grid**                       | Titolo, introduzione e schede su 2 o 3 colonne. Ogni scheda ha immagine 4:3 opzionale, titolo, testo e collegamento.                                                        | Panoramica di specialità, servizi, disturbi o membri del team.               |
| **Logo strip**                      | Striscia con loghi in 2/3/5 colonne responsive, ciascuno collegabile.                                                                                                        | Credenziali, certificazioni, partner o loghi di stampa.                      |
| **Steps**                           | Titolo e processo numerato (01, 02, 03…) su 3 colonne, con immagini opzionali sui singoli passi e un'immagine più larga opzionale sotto.                                    | “Cosa aspettarsi”, prima visita o percorso di cura.                          |
| **Treatments & pricing**            | A sinistra l'elenco dei trattamenti (nome, durata/prezzo a destra, descrizione opzionale), nota e pulsante; a destra una foto opzionale.                                    | Listini prezzi, menu dei trattamenti e dettagli sulle consulenze.            |
| **Stats**                           | Titolo centrato sopra un pannello color sabbia con numeri grandi ed etichette (più dettaglio opzionale), in colonne responsive.                                             | Numeri di credibilità: anni di esperienza, pazienti, soddisfazione.          |
| **Testimonials**                    | Titolo centrato, riga riassuntiva delle recensioni con link opzionale e schede con citazione, valutazione in stelle opzionale, autore e dettaglio, su 1/2/3 colonne.       | Prova sociale e recensioni dei pazienti.                                     |
| **FAQ**                             | Titolo e introduzione sopra una griglia a due colonne di schede sempre visibili con domande e risposte in Markdown.                                                          | Domande frequenti su prezzi, preparazione, politiche.                        |
| **Statement**                       | Sezione scura a tutta larghezza con etichetta piccola, frase grande e una parola evidenziata nel colore accento.                                                            | Una singola dichiarazione di marca, filosofia o missione; di solito una per pagina. |
| **Photo pair**                      | Titolo/introduzione sopra esattamente due foto 4:3 affiancate.                                                                                                              | Mostrare lo studio, la sala di trattamento o coppie di immagini.             |
| **Callout / CTA banner**            | Pannello arrotondato con stile (`neutral`, `highlight`, `notice`), icona, etichetta, messaggio in Markdown e pulsante a pillola opzionale.                                  | Note pratiche (prezzi, assicurazione, cosa portare) o invito all'azione.     |
| **Hours & contact**                 | Scheda bianca con orari di apertura da un lato e, dall'altro, elenchi di sedi (nome, indirizzo, link per prenotare, indicazioni stradali), telefono ed email.           | Pagine di contatto, sede e orari.                                            |
| **Rich text**                       | Articolo lungo in Markdown centrato (titoli, elenchi, link, citazioni, codice, immagini) con larghezza di lettura confortevole.                                             | Articoli, guide, politiche e contenuti editoriali lunghi.                    |
| **Blog list**                       | Elenco di tutti gli articoli del blog: immagine 4:3 opzionale, titolo, breve descrizione e pulsante "Leggi l'articolo" verso `/blog/<slug>`.                                  | Pagina indice del blog (`/blog`).                                            |

Ancore create dai blocchi: gli id sono impostati da Keystatic su ogni blocco (in `src/content/pages/`): `#cura` (Statement), `#come-funziona` (Steps), `#cure-agopuntura` e `#studio` (Card grid), `#domande` (FAQ).

Gli editor possono aggiungere, rimuovere e riordinare i blocchi in ogni pagina da Keystatic.

## Blog

Gli articoli vivono in `src/content/blog/` come file JSON (titolo, breve descrizione, immagine di copertina, testo in Markdown) e si gestiscono dalla raccolta **Blog** di Keystatic.

- `/blog` è la pagina `blog` in `src/content/pages/blog.json`: un Hero più il blocco **Blog list** che elenca tutti gli articoli.
- `src/pages/blog/[slug].astro` genera la pagina di ogni articolo su `/blog/<slug>` con immagine, titolo e testo completo in Markdown.
- La voce "Blog" compare da sola nel menu e nel footer perché è una pagina della raccolta `pages`.

## Key files

| File                              | Purpose                                        |
| --------------------------------- | ---------------------------------------------- |
| `keystatic.config.ts`             | CMS storage + page/block schema                |
| `src/content/config.ts`           | Zod validation mirroring the Keystatic schema  |
| `src/content.config.ts`           | Astro 7 content config entry point             |
| `src/components/blocks/*.astro`   | Responsive block renderers                     |
| `src/pages/[slug].astro`          | Dynamic page route                             |
| `src/pages/blog/[slug].astro`     | Blog article route (`/blog/<slug>`)            |
| `wrangler.jsonc`                  | Cloudflare Worker configuration                |

Deployment, GitHub App setup, and environment variables are documented in
[DEPLOYMENT.md](./DEPLOYMENT.md).

## Commands

| Command           | Action                                             |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Start the dev server and Keystatic at `/keystatic` |
| `npm run build`   | Build the static site and admin routes to `dist/`  |
| `npm run preview` | Preview the production build locally               |
| `npm run deploy`  | Build and deploy with Wrangler                     |



### Info Sito

Sito esempio: https://willowtreeclinic.com/

Studi:
- Poliambulatorio Castiglione (Futura 360, Via Donatori di Sangue 9/E, 46043 Castiglione delle Stiviere)
- Affi (Studio Dott. Cappellari, Via Napoleone 8, Affi 37010)

So when agopuntura
Gabriele Piuri Agopuntura

#### Testo

Medicina Tradizionale Cinese e Agopuntura

Una medicina millenaria, una realtà terapeutica riconosciuta dalla medicina moderna

La Medicina Tradizionale Cinese (MTC) è un sistema medico dalle origini millenarie che considera la persona nella sua globalità, attraverso una visione integrata dell'equilibrio tra corpo, mente e funzioni fisiologiche.

Tra le sue principali metodiche, l'agopuntura è oggi una delle più conosciute e studiate anche dalla medicina scientifica occidentale. È praticata in numerosi Paesi e trova spazio anche in ambito ospedaliero, nei centri di terapia del dolore e nei servizi di medicina integrata.

La ricerca scientifica ha documentato la sua efficacia in diverse condizioni cliniche, soprattutto nella gestione del dolore, riconoscendole un ruolo terapeutico che può affiancarsi e integrarsi con i trattamenti della medicina convenzionale.

Che cos'è l'agopuntura?

L'agopuntura è una metodica terapeutica che consiste nell'inserimento di aghi sottilissimi e sterili, rigorosamente monouso, in specifici punti del corpo.

La stimolazione di questi punti attiva meccanismi neurofisiologici complessi che coinvolgono il sistema nervoso centrale e periferico, favorendo la modulazione del dolore e influenzando diversi processi di regolazione dell'organismo.

I suoi effetti sono stati studiati attraverso numerosi studi clinici e ricerche scientifiche, che ne hanno approfondito i meccanismi d'azione e le applicazioni terapeutiche.

Le principali applicazioni terapeutiche

L'agopuntura trova indicazione in numerose condizioni cliniche. Le evidenze scientifiche più consolidate riguardano in particolare:

Dolore muscolo-scheletrico: lombalgia, cervicalgia, dorsalgia, fibromialgia, tendinopatie, contratture muscolari e altre forme di dolore cronico.
Artrosi: in particolare dell'anca e del ginocchio, per la riduzione del dolore e il miglioramento della funzionalità.
Cefalee ed emicrania: nella prevenzione degli attacchi e nella riduzione della frequenza degli episodi.
Dolore cronico: per diverse sindromi dolorose persistenti, anche quando i trattamenti convenzionali non hanno ottenuto risultati soddisfacenti.
Dolore postoperatorio e nausea: per la gestione di alcuni sintomi associati agli interventi chirurgici e ai trattamenti medici.
Disturbi ginecologici: sindrome premestruale, nausea gravidica, supporto ai percorsi di procreazione medicalmente assistita, gestione di alcuni sintomi della menopausa, come le vampate di calore.
Disturbi psichici: Ansia, depressione, rimuginio psichico, disturbo post-traumatico da stress.
L'agopuntura viene inoltre utilizzata con risultati clinici interessanti in altri ambiti:

Alcuni disturbi funzionali gastrointestinali: stipsi cronica, dispepsia funzionale, distensione addominale, colon irritabile.
Rinite allergica, sinusite cronica, asma bronchiale
Incontinenza urinaria, sindrome del dolore pelvico cronico.
Sintomi associati ai trattamenti oncologici, come nausea, dolore e affaticamento.
Un approccio integrato alla salute

L'agopuntura non si pone in alternativa alla medicina convenzionale, ma rappresenta una risorsa terapeutica complementare che può contribuire a migliorare l'efficacia complessiva dei percorsi di cura.

All'interno di un approccio multidisciplinare, può essere integrata con le altre terapie e competenze specialistiche, con l'obiettivo di affrontare i disturbi della persona in maniera completa e personalizzata.

Il trattamento

Ogni percorso inizia con un colloquio e una valutazione clinica individuale, necessari per comprendere le esigenze del paziente e individuare le indicazioni terapeutiche più appropriate.

Il trattamento viene eseguito mediante aghi sterili monouso, con tecniche e modalità definite in base alla condizione da trattare e alle caratteristiche della persona.

L'agopuntura è generalmente ben tollerata, presenta un profilo di sicurezza favorevole quando praticata da personale medico adeguatamente formato e può essere associata alle terapie farmacologiche e riabilitative, quando indicato.

Tempi e modalità del trattamento

La risposta all'agopuntura varia in base alla condizione trattata, alla sua durata e alle caratteristiche individuali della persona.

In alcuni casi il beneficio può manifestarsi già dopo le prime sedute, mentre per altre condizioni è necessario un ciclo di 3-4 trattamenti per ottenere un miglioramento progressivo e consolidare i risultati nel tempo.

Il numero e la frequenza delle sedute vengono definiti durante la valutazione iniziale e adattati in base alla risposta individuale al trattamento.
