# DIO. UNA DOMANDA

Sorgenti Astro del [sito didattico](https://gigio-code.github.io/). La ricostruzione delle 42 pagine parte dalla [revisione approvata](https://github.com/Gigio-code/gigio-code.github.io/commit/6656c57111b28c4c127a3eb627b6271fb475b577). Le consegne di classe rimangono nell’app usata dal docente. Questo progetto contiene solo pagine pubbliche.

## Modificare il sito

- In `src/pages` ogni file Astro corrisponde a un indirizzo. Per esempio `src/pages/religioni/corpo.astro` genera `/religioni/corpo/`. La pagina iniziale è `src/pages/index.astro`.
- I testi e i laboratori stanno nella pagina della lezione. Gli stili alla fine del file valgono per quella pagina. Per le regole comuni si usano i file di `src/styles`.
- In `src/components` si trovano intestazione, piè di pagina, logo, domande guidate e integrazione di Gigio. Il menu è in `src/data/site.ts`. Il messaggio di accompagnamento si attiva con la proprietà `careNote` di BaseLayout.
- Il lettore Spotify si carica su richiesta. Il widget di Gigio viene caricato nella home. Per ogni modifica ai servizi esterni controllare anche `src/pages/privacy.astro`.
- I file in `public` sono copiati integralmente. Conservare il file di verifica Google, il logo e il file .nojekyll. Tenere fuori dal progetto credenziali, consegne e dati degli studenti.

## Prova locale

Con Node.js 24 e npm eseguire dalla radice del progetto

```sh
npm ci
npm run dev
```

Per verificare la versione statica eseguire

```sh
npm run build
npm run preview
```

La compilazione produce `dist` ed esegue `scripts/verify.mjs`. Il controllo confronta gli indirizzi con `scripts/routes.json`, verifica i collegamenti interni statici, le ancore, i riferimenti alle risorse generate, il menu degli anni e la mappa del sito. Aggiornare l’elenco solo per variazioni intenzionali degli indirizzi. Per ripetere il controllo sulla cartella già compilata usare `npm test`.

Prima di pubblicare provare anche i laboratori, il menu mobile, il cambio di domanda, la chat e il lettore podcast nel browser.

## Pubblicazione

Il [repository GitHub Pages](https://github.com/Gigio-code/gigio-code.github.io) è separato. Per una nuova pubblicazione confrontare il contenuto di `dist` con la versione online e rivedere le differenze su un ramo dedicato del repository pubblico. Conservare una copia della versione precedente. Trasferire solo il contenuto di `dist`, inclusi i file nascosti. Verificare che gli asset obsoleti siano rimossi, incluso il vecchio bundle ReservedArea.

Le correzioni della revisione sono già integrate nei sorgenti. Non occorre applicare lo script di trasformazione della bozza HTML. Per le modifiche successive partire da questi sorgenti, così il lavoro resta riproducibile.
