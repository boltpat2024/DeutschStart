# DeutschStart 3.2.0 – integriertes Frontend

## Enthalten
15 A1-Lektionen, Übungszähler und gespeicherter Fortschritt, Grammatik, persönlicher Lernplan, zusätzliche Unterrichtsübungen (Übersetzen, Schreiben, Hören), KI-Dialog, russisch-deutsches Übersetzungs-Popup, Audio, Diagnose, Zugangscode-Speicherung, Design-Editor inklusive Breite/Ausrichtung/Abstände, PWA-Manifest und Icons.

## Installation
1. Repository `boltpat2024/DeutschStart` sichern.
2. **Alle Dateien aus `site/`** in das Root-Verzeichnis des GitHub-Pages-Repositories hochladen, bestehende Dateien ersetzen und `Commit changes` ausführen.
3. `site` nicht als Unterordner hochladen. Auf `https://boltpat2024.github.io/DeutschStart/` neu laden.
4. Alte Einzelmodule `grammar-trainer.js`, `learning-plan.js`, `design-editor.js`, `access-code.js` nicht zusätzlich in HTML laden. Die Funktionen sind bereits in `app.js` integriert.
5. Bestehende lokale Fortschrittswerte unter `deutschstart.v3.*` bleiben erhalten. Nicht Browserdaten löschen.

## Noch nicht automatisch aktiv
- KI-Dialog benötigt den existierenden Cloudflare Worker und gültige Zugangsdaten.
- Freie Übersetzungen benötigen den Worker-Endpunkt `POST /translate`.
- Telegram-Erinnerungen waren bisher ein **separater Bot-Prototyp**, nicht Teil der laufenden Web-App. Für die Aktivierung sind BotFather-Token, eigener Worker, D1 und Cron/Webhook erforderlich. Kein Bot-Secret in GitHub Pages speichern.
- Cloudflare-Worker wurde bewusst nicht ersetzt.

## Prüfung
JavaScript-Syntax, HTML-Verweise, eindeutige statische HTML-IDs und ZIP-Integrität geprüft. Browser-, iPhone-, Cloudflare- und Telegram-Livetests stehen aus. Quelle sind die hier verfügbaren Projektdateien, kein vollständiger Online-Klon des aktuellen GitHub-HEAD.
