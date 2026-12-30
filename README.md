# DeutschStart 3.7.1 – Korrektur der Modulreihenfolge

## Behobener Fehler
Die Reihenfolge der Lernbereiche und die Navigationsschaltflächen auf der Startseite werden jetzt synchronisiert. Jede Verschiebung über Drag-and-drop oder ↑/↓ aktualisiert sofort die Menü-Reihenfolge. Die Einstellung wird im Browser gespeichert und beim nächsten Laden wiederhergestellt.

## Installation
1. GitHub-Repository `boltpat2024/DeutschStart` sichern.
2. Alle Dateien aus `site/` in das Root-Verzeichnis hochladen, gleichnamige ersetzen und **Commit changes** ausführen.
3. Browser hart neu laden. Unter **🎨 Design** den Bearbeitungsmodus aktivieren und die Reihenfolge ändern.
4. Anschliessend **💾 Design speichern** klicken, Seite neu laden und die Reihenfolge prüfen.

**Hinweis:** Die Navigation zeigt weiterhin nur die Hauptmodule. Zusätzliche Unterrichtsübungen ohne eigene Navigationsschaltfläche werden im Inhaltsbereich sortiert, aber nicht als neuer Menüpunkt erzeugt. Der Cloudflare Worker bleibt unverändert. Browser- und iPhone-Livetest steht noch aus.
