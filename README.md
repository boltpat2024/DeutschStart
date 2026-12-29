# DeutschStart 1.5.0: KI-Gesprächstrainer

Bestehende Module 1-4 bleiben erhalten. Modul 5 ergänzt freie Gespräche und individuelle Korrekturen auf Russisch. Die Web-App bleibt auf GitHub Pages, der API-Schlüssel liegt **nicht** im Browser, sondern als Cloudflare-Worker-Secret.

## 1. Backend bereitstellen
1. Kostenloses Cloudflare-Konto erstellen, Bereich **Workers & Pages** öffnen, einen Worker `deutschstart-ai` anlegen.
2. Inhalt von `backend/worker.js` als Worker-Code einfügen und deployen. Alternativ Wrangler CLI im `backend`-Ordner nutzen: `npx wrangler login`, `npx wrangler deploy`.
3. Unter Worker > Settings > Variables and Secrets zwei **Secrets** anlegen: `OPENAI_API_KEY` (eigener API-Schlüssel) und `ACCESS_CODE` (langes zufälliges Zugangspasswort). Niemals in GitHub einchecken!
4. Worker-URL notieren, etwa `https://deutschstart-ai.<subdomain>.workers.dev`.
5. In der Web-App diese Worker-URL und den Zugangscode eingeben. Der Code wird nicht im Local Storage gespeichert.
6. Falls das verwendete Modell nicht verfügbar ist, `AI_MODEL` als normale Worker-Variable auf ein in deinem OpenAI-Konto verfügbares Responses-kompatibles Modell umstellen.

## 2. Frontend aktualisieren
Die Dateien `index.html`, `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png` und optional `README.md` im öffentlichen Repository `boltpat2024/DeutschStart` ersetzen. **Den Ordner `backend` nicht als Website-Frontend verwenden.** Die `worker.js` enthält keine Schlüssel, gehört aber zum separat betriebenen Worker.

## 3. Test
Startseite öffnen und `Версия приложения: 1.5.0` prüfen. Unten Modul 5 öffnen, Worker-Adresse und Zugangscode eintragen, Thema wählen und **Начать разговор**. Danach auf Deutsch antworten. Russische Korrektur erscheint unter der deutschen Antwort. Auf dem iPhone Spracheingabe nur, wenn Safari/iOS sie unterstützt; sonst Text oder iOS-Tastaturdiktat verwenden.

## Betrieb, Sicherheit und Kosten
- GitHub Pages und Cloudflare Workers haben kostenlose Nutzungsoptionen, aber die **OpenAI API verursacht nutzungsabhängige Kosten** und benötigt ein eigenes API-Konto mit Abrechnung.
- `ACCESS_CODE` ist eine einfache Zugangsschranke für eine kleine private Lerngruppe, **kein vollständiges Benutzermanagement**. Für öffentliche Nutzung: Cloudflare Turnstile, echtes Login, Rate Limiting und Kostenlimits ergänzen.
- Der Worker akzeptiert Browseranfragen nur von `https://boltpat2024.github.io`; dies ist keine starke Authentifizierung, daher zusätzlich Zugangscode und Limits verwenden.
- Keine persistente Gesprächsspeicherung in der App. Die letzten 12 Chat-Nachrichten werden zur Kontextbildung mitgesendet; der KI-Anbieter verarbeitet diese Daten. Keine vertraulichen Inhalte eingeben.
- Spracheingabe erfolgt über Browser-Spracherkennung und kann extern verarbeitet werden. Textkorrektur ist **keine phonetische Aussprachebewertung**.
- Vorherige Fortschrittsdaten unter `deutschstart_completed` bleiben im selben Browser erhalten.
