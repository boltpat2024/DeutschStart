# DeutschStart 1.5.2 - Diagnosemodul und Logging

Dieses Update ergänzt die bestehende DeutschStart-Web-App um eine separate Diagnose-Seite und einen Worker mit strukturierten, datensparsamen Logs. **Die bisherige `index.html` bleibt unverändert**, alle Lektionen und die KI-Chat-Oberfläche bleiben erhalten. Es gibt keinen neuen API-Anbieter.

## Installation
1. Im Cloudflare Dashboard `Workers & Pages > deutschstart-ai > Edit code` öffnen. Vorhandenen Code vollständig durch `worker.js` ersetzen, **Deploy**.
2. Unter `Settings > Bindings` das **Workers AI** Binding mit Namen `AI` prüfen/erstellen. Unter `Variables and Secrets` den Secret `ACCESS_CODE` setzen. Einen zuvor in Logs offengelegten Code unbedingt rotieren.
3. In Cloudflare unter `Observability > Logs` Logging aktivieren. Die Wrangler-Konfiguration enthält `[observability] enabled = true` für CLI-Deployments.
4. Nur `diagnose.html` ins Hauptverzeichnis des öffentlichen GitHub-Repositories `boltpat2024/DeutschStart` hochladen und committen. `worker.js`, `wrangler.toml` und Secrets **nicht** als Webseite hochladen.
5. Diagnose öffnen: `https://boltpat2024.github.io/DeutschStart/diagnose.html`. Worker-Adresse ist vorbelegt. Neuen Zugangscode eingeben. Zuerst **Verbindung und Binding prüfen**, danach **KI-Modell testen**.
6. **Bereinigtes Diagnoseprotokoll herunterladen** erzeugt eine JSON-Datei ohne Zugangscode, Chatnachrichten oder IP-Adresse. Die Request-ID kann mit den Cloudflare Logs korreliert werden.

## Optional: Link auf der Startseite
Im bestehenden `index.html` direkt vor `</main>` einfügen:
`<p><a href="diagnose.html">🩺 Diagnose und Logs (Version 1.5.2)</a></p>`

## Fehlercodes
- `401 ACCESS_DENIED`: Zugangscode falsch.
- `503 ACCESS_CODE_MISSING`: Secret fehlt.
- `503 AI_BINDING_MISSING`: AI-Binding fehlt oder heisst nicht `AI`.
- `502 AI_RUN_FAILED`: Modellaufruf fehlgeschlagen. Request-ID in Cloudflare Logs suchen, Kontingent und Modellberechtigung prüfen.
- `502 MODEL_JSON_INVALID` oder `MODEL_FIELDS_MISSING`: Antwortformat des Modells unpassend.
- Netzwerkfehler: HTTPS-Adresse, CORS, Erreichbarkeit und Browser-Konsole prüfen.

## Datenschutz und Grenzen
Die Diagnose-Seite speichert nichts dauerhaft und exportiert keine Secrets. Cloudflare selbst kann in automatisch erfassten Request-Logs Header protokollieren; deshalb **niemals vollständige Rohlogs teilen**. Vor Weitergabe Logeinträge auf Tokens, IP-Adressen und personenbezogene Inhalte prüfen. Kein echtes Cloudflare-Deployment oder iPhone-Test wurde durchgeführt.
