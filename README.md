# DeutschStart 3.0.1 – korrigiertes Frontend

## Installation
1. Repository `boltpat2024/DeutschStart` als Backup sichern.
2. Alle Dateien aus `site/` in das **Root-Verzeichnis** des GitHub-Pages-Repositories hochladen (nicht den Ordner `site` selbst).
3. Gleichnamige Dateien ersetzen und `Commit changes` ausführen.
4. Alte eigenständige Zusatzmodule (`grammar-trainer.js`, `learning-plan.js`, `design-editor.js`, `access-code.js`) **nicht** zusätzlich in `index.html` einbinden: ihre Kernfunktionen sind bereits in `app.js` enthalten. Alte Dateien dürfen im Repo verbleiben, solange sie nicht geladen werden.
5. Seite neu laden, ggf. Browser-Cache löschen. Lernfortschritt bleibt unter dem bisherigen `deutschstart.v3.`-Speicherschlüssel erhalten.

## Inhalt
- 15 Lektionen, Übungszähler, Grammatik, Lernplan, KI-Dialog, Design, Diagnose und Zugangscode aus `app.js`.
- `learning-studio.js`: zusätzliche Unterrichtsübungen.
- `translate-popup.js`: Übersetzung russischer Wörter/Markierungen. Für beliebige Texte ist ein funktionierendes Cloudflare `POST /translate` erforderlich.
- Manifest und drei App-Icons, responsives CSS.

## Grenzen
Der laufende Cloudflare Worker wurde nicht geändert und war nicht als aktueller Quellcode verfügbar. KI-Dialog und Übersetzung müssen nach Veröffentlichung mit dem echten Backend getestet werden. Zugangscode nur auf privaten Geräten speichern; localStorage ist nicht verschlüsselt. Dies ist ein korrigiertes Frontend auf Basis der bereitgestellten 3.0-Dateien, kein unabhängig geklonter GitHub-HEAD.
