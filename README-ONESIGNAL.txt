INTEGRAZIONE ONESIGNAL - OUR WINTER LOVE TRIP

File aggiornati:
- index.html: SDK OneSignal Web v16, inizializzazione con App ID pubblico e pulsante "Attiva notifiche".
- onesignal/OneSignalSDKWorker.js: service worker OneSignal.

Importante:
- Il service worker PWA originale sw.js resta invariato.
- Il worker OneSignal usa uno scope dedicato /our-winter-love-trip/onesignal/ per evitare conflitti con il service worker PWA che controlla /our-winter-love-trip/.
- Non inserire mai la REST API Key nel codice pubblico.

Pubblicazione:
1. Estrai lo ZIP.
2. Nel repository GitHub carica/sostituisci i file mantenendo la struttura delle cartelle.
3. Verifica che siano pubblicamente raggiungibili:
   https://simonir94.github.io/our-winter-love-trip/onesignal/OneSignalSDKWorker.js
4. Apri la webapp e premi "Attiva notifiche" su ciascun dispositivo, poi consenti le notifiche.

Nota:
Questa integrazione abilita l'iscrizione Web Push. La pianificazione automatica degli avvisi 10 minuti prima delle tappe richiederà un servizio/server che invii le notifiche agli orari previsti; non è inclusa in questo ZIP.
