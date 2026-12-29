# QR-Code erstellen

Erstellt QR-Codes für Links, WLAN, Überweisungen (GiroCode) und Texte, auf Wunsch mit eigenem Bild in der Mitte und Text darunter.

Der Inhalt steht direkt im Code, ohne Umweg über einen Anbieter. Deshalb läuft der Code nie ab. Alles steckt in einer Datei, `qr-code.html`, und die Eingaben werden nicht übertragen.

- **Im Browser:** https://maphinf.de/qr-code/
- **iPad:** die Adresse in Safari öffnen, dann Teilen → „Zum Home-Bildschirm“
- **Tests:** `node --test tests/*.mjs`

`index.html` und die Logos (`icon.svg`, daraus erzeugt `icon.png`) werden nur für die Webadresse gebraucht.

## Lizenz

© 2026 Patrick Hetzel. Freie Software unter der GNU General Public License, Version 3 oder neuer (siehe `LICENSE`). Jeder darf das Programm nutzen, weitergeben und verändern. Wer es weitergibt, auch verändert, muss den Quellcode unter derselben Lizenz mitgeben und den Urheber nennen.
