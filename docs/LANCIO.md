# Lancio — checklist

Da spuntare in ordine. Niente lancio "vero" finché i punti 1–3 non
sono chiusi.

## 1. Backend sotto controllo (bloccante)

- [ ] Esportare da Supabase schema e funzioni e versionarli in
      `supabase/` in questa repo (o in una privata). Senza, un guasto
      al progetto Supabase = conti persi e regole da reinventare.
- [ ] Verificare che le tabelle non siano leggibili con la sola chiave
      pubblicabile (solo RPC con PIN) e che RLS sia attiva.
- [ ] Backup: almeno un export CSV dei conti a settimana dal titolare
      (*Impostazioni → Scarica i conti*), finché non c'è un backup
      automatico del database.

## 2. PIN e persone

- [ ] Cambiare PIN baristi e PIN titolare (devono essere diversi).
- [ ] Decidere chi conosce il PIN titolare: solo il titolare.
- [ ] Sapere cosa fare se un telefono si perde: cambiare PIN baristi.

## 3. Prova generale con un cliente finto

Sul telefono/tablet vero del bancone, con la rete del bar:

- [ ] Entra col PIN, aggiungi "Prova Prova" (controllo nomi simili).
- [ ] Segna dal listino e con la calcolatrice (es. 5 × 1,30).
- [ ] Paga una parte, poi paga tutto: saldo a zero.
- [ ] Annulla una riga entro 5 minuti; riprova dopo: deve chiedere il
      PIN titolare.
- [ ] Metti il telefono in modalità aereo: l'app deve dire che è
      offline e non far credere di aver salvato.
- [ ] Scarica il CSV e aprilo: saldi giusti.
- [ ] Togli "Prova Prova" dalla lista (conto a zero).

## 4. Dati veri

- [ ] Caricare il listino prezzi reale (titolare).
- [ ] Inserire i clienti con conto aperto e il saldo di partenza,
      segnandolo come prima riga con nota chiara (es. "Saldo iniziale").
- [ ] Installare l'app sulla Home di ogni dispositivo del bancone e
      fare il primo accesso insieme ai baristi.

## 5. Prima settimana

- [ ] Tenere il quaderno cartaceo in parallelo per qualche giorno e
      confrontare i totali la sera.
- [ ] Segnare ogni intoppo (lentezza, nomi confusi, tocchi sbagliati):
      sono le prossime modifiche, in ordine di fastidio reale.

## Idee dopo il lancio (non prima)

- Incassato del giorno/mese per il titolare.
- Avviso sui debiti fermi da più di X giorni.
- Chi ha segnato ogni riga (PIN personale per barista).
- Coda offline con sincronizzazione sicura (richiede idempotenza lato
  server: da fare solo con lo schema versionato).
