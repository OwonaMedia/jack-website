# Betreiberanleitung

So änderst du Inhalte ohne Programmierkenntnisse. Änderungen machst du direkt auf GitHub (Stift-Symbol) und speicherst mit "Commit changes". Vercel baut danach automatisch neu.

## Telefonnummer, E-Mail, Domain
In Vercel: Projekt `jack-website` → Settings → Environment Variables.

| Variable | Bedeutung | Beispiel |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp-Nummer mit Ländervorwahl, nur Ziffern | `237XXXXXXXXX` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Öffentliche Kontakt-E-Mail | `hello@example.com` |
| `NEXT_PUBLIC_SITE_URL` | Adresse der Website | `https://jack.owona.de` |

Solange die WhatsApp-Nummer leer ist, wird der WhatsApp-Button nicht angezeigt. Nach einer Änderung neu deployen.

## Preise und Pakete
Datei: `src/config/pricing.ts`. Dort stehen Monats- und Einmalpreise sowie die Leistungen je Paket (Englisch und Französisch). Zahlen ändern, speichern, fertig.

## Texte
- Englisch: `src/content/en.ts`
- Französisch: `src/content/fr.ts`

Beide Dateien haben dieselbe Struktur. Wenn du einen Text in einer Datei änderst, ändere ihn in der anderen ebenfalls.

## Hinweise
- Keine Passwörter oder API-Schlüssel in Dateien eintragen, nur als Environment Variables in Vercel.
- Nach jeder Änderung prüft Vercel den Build. Schlägt er fehl, bleibt die alte Version online.
