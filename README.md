# DeutschStart 3.7.0 – Design speichern und Deutsch/Russisch

## Korrektur
Im Menü **🎨 Design** steht jetzt ganz oben **💾 Design speichern** mit einer sichtbaren Erfolgsmeldung. Alle Design-Einstellungen werden als Gesamt-Snapshot im Browser gespeichert. **Gespeichertes Design laden** stellt die letzte gespeicherte Fassung wieder her. Zusätzlich gibt es **Gesamtes Design exportieren** und **importieren** als JSON-Datei. Nach Import oder Laden aktualisiert sich die Seite.

Gespeichert werden Basisdesign, Layout, erweiterte Farben/Typografie, Vorlagen, Drag-and-drop-Reihenfolge und Sprachauswahl. Die normalen Module speichern ihre Einstellungen weiterhin beim Ändern; der neue Button erstellt zusätzlich einen expliziten Wiederherstellungspunkt.

## Sprache
Oben **🌐 Sprache / Язык → Deutsch** auswählen. Menüs, Beschriftungen und bekannte Statusmeldungen werden übersetzt. Freie KI-Antworten und unbekannte russische Erklärungstexte werden nicht automatisch vollständig übersetzt.

## Installation
1. GitHub-Repository `boltpat2024/DeutschStart` sichern.
2. Alle Dateien aus `site/` ins Root-Verzeichnis hochladen, bestehende ersetzen und **Commit changes** ausführen.
3. Seite neu laden. Unter **🎨 Design** Einstellungen ändern, dann **💾 Design speichern** klicken.
4. Browser schliessen und wieder öffnen. Wenn nötig **Gespeichertes Design laden** verwenden.

**Wichtig:** Browser-localStorage ist gerätebezogen und kann im privaten Modus oder durch das Löschen von Websitedaten verloren gehen. Exportiere das Design als JSON zur Sicherung. Cloudflare Worker und Telegram-Bot bleiben unverändert.

Prüfungen: JavaScript-Syntax, HTML-Dateiverweise und ZIP-Integrität. Browser-/iPhone-Livetest ausstehend.
