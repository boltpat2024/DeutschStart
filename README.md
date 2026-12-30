# DeutschStart 3.3.0 – Sprachschalter Deutsch / Russisch

**Neu:** Über der Navigation die Sprache wählen. Auswahl bleibt lokal im Browser gespeichert. Bedienoberfläche, fest hinterlegte Beschriftungen und bekannte Statusmeldungen werden ins Deutsche übertragen. Dynamisch erzeugte Beschriftungen werden ebenfalls erfasst, soweit sie im Übersetzungswörterbuch enthalten sind.

**Wichtige Grenze:** Es ist keine automatische vollständige Übersetzung aller freien Texte. Unbekannte russische Erklärungstexte, freie KI-Antworten und die russischen Vokabelübersetzungen bleiben unverändert. So werden Lerninhalte nicht verfälscht. Das Wörterbuch kann in `language-switch.js` ergänzt werden.

## Installation
1. Repository `boltpat2024/DeutschStart` sichern.
2. Alle Dateien aus `site/` ins Root des GitHub-Pages-Repositories hochladen, gleichnamige ersetzen, `Commit changes`.
3. Browser hart neu laden. Menü `🌐 Sprache / Язык` oben wählen.
4. Cloudflare Worker unverändert lassen. `POST /translate` wird für freie Übersetzungen weiterhin benötigt. Telegram-Bot ist weiterhin separat und nicht live eingerichtet.

**Erhalten:** Lektionen, Übungen, Grammatik, Lernplan, KI-Dialog, Diagnose, Design, Audio, Zugangscode, Übersetzungs-Popup, App-Icons und lokale Fortschrittsdaten. Alte separate Skripte nicht zusätzlich laden.

**Prüfungen:** JS-Syntax, HTML-Dateiverweise, doppelte statische IDs und ZIP-Integrität. Kein vollständiger iPhone-/Backend-Livetest.
