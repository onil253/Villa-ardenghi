# Villa Ardenghi, 1936

Giallo da tavolo a deduzione sociale per 4–10 adulti, 90–100 minuti. Uno degli ospiti è l'assassino: gli altri devono scoprire chi, arma, orario, luogo e movente, con un solo tentativo.

- **Gioca**: https://onil253.github.io/Villa-ardenghi
- **Versione con un solo telefono**: https://onil253.github.io/Villa-ardenghi/un-telefono/
- **Prova su un solo computer** (ogni scheda del browser è un telefono, nessun database): https://onil253.github.io/Villa-ardenghi/?prova

## Come si gioca
1. Chi ospita la serata apre il sito e tocca **Crea una stanza**. Compare un codice di 4 lettere con il QR code.
2. Gli altri inquadrano il QR (o aprono il sito e scrivono il codice), scrivono il nome e scelgono il personaggio.
3. Chi ha creato la stanza sistema l'ordine dei turni, sceglie il narratore e avvia.
4. **Il telefono di chi ha creato la stanza custodisce la soluzione**: deve restare acceso, con il sito aperto, per tutta la partita. Se si chiude, la partita si ferma e riprende quando lo si riapre.

## Struttura del progetto
| File | Cosa contiene |
| --- | --- |
| `index.html` | pagina e stile |
| `js/data.js` | personaggi, armi, stanze, moventi, enigmi, testi, ritratti e pianta |
| `js/engine.js` | regole del gioco (gira sul telefono di chi crea la stanza) |
| `js/app.js` | interfaccia e sincronizzazione |
| `js/db.js` | collegamento a Firebase |
| `js/mockdb.js` | database finto per le prove (`?prova`) |
| `firebase-config.js` | chiavi del progetto Firebase |
| `database.rules.json` | regole di sicurezza da copiare in Firebase |

## Configurazione (una volta sola)
1. In Firebase: **Realtime Database** (Europa), **Authentication › Anonimo** attivo.
2. Incolla i valori della tua app web in `firebase-config.js`.
3. In Firebase, **Realtime Database › Regole**: incolla il contenuto di `database.rules.json` e pubblica.
4. Su GitHub: **Settings › Pages › Branch: main / root** e salva.
