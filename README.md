# DeutschStart 3.4.0 – Deutsch/Russisch + erweiterter Design-Editor

## Funktionen
- Sprachschalter Deutsch / Русский über der Navigation. Auswahl wird lokal gespeichert.
- Deutsch für hinterlegte Menüs, Schaltflächen, Felder und bekannte dynamische Statusmeldungen.
- Erweiterter Design-Editor: Hintergrund, Karten, Text, Kopfzeile, Überschriften, Rahmen, Zeilenhöhe, Rundungen, Schatten, Navigation, Button-Schriftstärke, Hell/Dunkel, Inhaltsbreite, Ausrichtung, Abstände, Schrift und Akzentfarbe.
- Design als JSON exportieren/importieren oder zurücksetzen. Einstellungen lokal im Browser.
- Bestehende Lektionen, Übungen, Grammatik, Lernplan, KI-Dialog, Audio, Diagnose, Zugangscode, Übersetzungs-Popup und PWA-Icons bleiben erhalten.

## Installation
1. GitHub-Repository `boltpat2024/DeutschStart` sichern.
2. Alle Dateien aus `site/` in das Root des GitHub-Pages-Repositories hochladen, gleichnamige ersetzen, `Commit changes`.
3. Seite neu laden. Oben `🌐 Sprache / Язык` auswählen; unter `🎨 Design` die zusätzlichen Einstellungen öffnen.
4. Cloudflare Worker nicht ersetzen. Der freie Übersetzer benötigt weiterhin `POST /translate`. Telegram-Bot bleibt separat.

## Grenzen
Die Sprachumschaltung deckt feste und bekannte dynamische Oberflächentexte ab. Unbekannte russische Inhalte, freie KI-Antworten und Vokabelübersetzungen werden nicht automatisch vollständig übersetzt. Ein Browser- oder iPhone-Livetest wurde nicht durchgeführt. JavaScript-Syntax, HTML-Verweise und ZIP-Integrität wurden geprüft.
