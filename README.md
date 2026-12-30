# DeutschStart 3.6.0 – Drag-and-drop für Lernbereiche

## Neu
Im Bereich **Design** die Option **Bearbeitungsmodus aktivieren** wählen. Danach lassen sich die Unterrichtsbereiche auf dem Desktop per Drag-and-drop neu anordnen. Auf iPhone und anderen Touchgeräten können sie mit **↑** und **↓** verschoben werden. Die Reihenfolge wird lokal im Browser gespeichert und kann zurückgesetzt werden.

Die Navigation bleibt funktional. Die Bereiche werden in der DOM-Reihenfolge verschoben; es handelt sich nicht um freie Pixelpositionierung. Der Bearbeitungsmodus ist standardmässig ausgeschaltet, damit Übungen und Eingabefelder normal bedienbar bleiben. Nur vorhandene Bereiche werden sortiert.

## Installation
1. Repository `boltpat2024/DeutschStart` sichern.
2. Alle Dateien aus `site/` in das Root-Verzeichnis des GitHub-Pages-Repositories hochladen und `Commit changes` ausführen.
3. Webseite neu laden, **🎨 Design** öffnen, Bearbeitungsmodus aktivieren und die Bereiche verschieben.

Alle Lernmodule, Sprachschalter, Designvorlagen, gespeicherte Fortschritte, KI-Anbindung und Audio bleiben im Frontend. Cloudflare Worker und Telegram-Bot wurden nicht verändert. Ein Live-Test auf iPhone und Desktop steht noch aus.
