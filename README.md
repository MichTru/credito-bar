# Bar Stuoie — Conti

App per segnare i conti dei clienti del Bar Stuoie: chi deve pagare,
quanto, e lo storico di ogni riga. Pensata per il bancone: telefono o
tablet, pochi tocchi, nomi grandi.

- `index.html` — tutta l'app (grafica e logica)
- `manifest.webmanifest` + `sw.js` — installazione sulla Home e apertura
  anche con rete debole (i dati arrivano sempre dal server)
- Dati e regole stanno su **Supabase** e si raggiungono solo tramite
  funzioni server (RPC) protette da PIN: la pagina non accede mai
  direttamente alle tabelle.

## Come si usa

1. Apri l'app e scrivi il **PIN dei baristi** (4 numeri). Resta salvato
   su quel telefono finché non tocchi *Impostazioni → Esci*.
2. Cerca il cliente (o aggiungilo con **Nuovo**; l'app avvisa se esiste
   già un nome simile).
3. **Aggiungi al conto** dal listino o con la calcolatrice,
   **Ha pagato una parte**, oppure **Ha pagato tutto**.
4. Una riga sbagliata si annulla dallo storico entro 5 minuti; dopo
   serve il **PIN del titolare**.
5. Solo il titolare può: cambiare listino e PIN, vedere le righe
   annullate, scaricare i conti in CSV.

Sulla Home vedi sempre totale da incassare e ora dell'ultimo
aggiornamento. Se la connessione cade, l'app lo dice in chiaro:
**non segnare finché non torna**, perché senza rete niente viene salvato.

## Installarla sul telefono / tablet

- **iPhone/iPad**: apri il link in Safari → Condividi → *Aggiungi alla
  schermata Home*.
- **Android**: apri il link in Chrome → menu ⋮ → *Installa app* (o
  *Aggiungi a schermata Home*).

## Sicurezza, in breve

- Due PIN diversi: baristi e titolare. Vanno cambiati prima del lancio
  (*Impostazioni*, serve il PIN titolare) e mai scritti in questa repo.
- Troppi PIN sbagliati bloccano l'app per 10 minuti (lato server).
- Il PIN baristi resta sul dispositivo: se un telefono si perde, il
  titolare cambia il PIN e tutti devono reinserirlo.
- La chiave nel codice è quella *pubblicabile* di Supabase: da sola non
  dà accesso ai dati, servono i PIN e le funzioni server.

## Il punto debole da chiudere prima del lancio

Lo schema del database e le 14 funzioni server (`accedi`,
`elenco_clienti`, `nuovo_movimento`, ecc.) **non sono in questa repo**:
vivono solo nel progetto Supabase. Finché non vengono esportati e
versionati qui (cartella `supabase/`), se quel progetto si perde o va
modificata una regola lato server, si riparte alla cieca.

Vedi `docs/LANCIO.md` per la checklist completa.
