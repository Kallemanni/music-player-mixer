<img width="1746" height="957" alt="player" src="https://github.com/user-attachments/assets/7fab9288-7330-4f97-9834-3e9b0c8eb9ed" />



# Musik-Player mit Mixer im Teenage Engineering Style (inoffizielles Fan-Projekt)

> **Hinweis:** Dies ist ein inoffizielles Fan- und Lernprojekt. Es steht in keiner Verbindung zu
> Teenage Engineering und wird von dort weder unterstützt noch empfohlen. „Teenage Engineering“,
> „BC–1“, „K.O.–sidekick“ und „EP–136“ sind Bezeichnungen bzw. Marken des jeweiligen Rechteinhabers
> und werden hier nur genannt, um die Inspiration zu benennen. Das Projekt enthält keine Fotos,
> Logos, Schriften oder Handbuchtexte des Herstellers, alle Oberflächen sind selbst gezeichnet.
> Nicht kommerziell. Teile des Codes wurden mit Hilfe von KI erstellt.

Zwei CD-Player und ein 2-Kanal-Mixer in einer einzigen HTML-Datei, ohne Abhängigkeiten.
Dazu eine Desktop-Hülle (Electron) für Windows und Linux. **Proof of Concept, wenig getestet.**

## Funktionen

**Player (zweimal vorhanden)**
- Ordner oder Dateien laden (MP3, FLAC, WAV, OGG, M4A, AAC, Opus), besser per Drag & Drop
- Cover aus dem Ordner oder aus den Datei-Tags, drehende CD
- Track-Anwahl per Zifferblock, Lauf-/Restzeit, Repeat, Trackinfo
- Drei CUE-Slots mit Loop-Aufnahme und Feinjustage des Startpunkts
- Varispeed, Jog, Level, 5-Band-Equalizer, Effekte (Echo, Raum/Hall, Tape, Wide)
- Weitere Funktionen via Tastatur (für bessere Handhabung und kombinierte Aktionen)

**Mixer**
- Gain, 3-Band-EQ und Fader pro Kanal, Volume, CUE-Vorhören
- Auswahl des Ausgabegeräts für Hauptmix und Cue (Kopfhörer)
- BPM-Erkennung, Tap-Tempo, SYNC (Tempoangleichung), Nudge per Tastatur
- Hintergrundfarbe, Tastatursteuerung
- Mod-Stick und Force Pad sind bisher nur Optik

Zwei Kurzanleitung stehen in der App (Klick auf `DATA` am linken Player bzw. auf die helle
Karte im Mixer).

## Benutzen

**Im Browser:** `index.html` öffnen. Für die Ausgabegeräte-Auswahl muss die Seite lokal oder über
`https` laufen (zum Beispiel über GitHub Pages). Chrome/Brave fragen dafür einmalig nach dem
Mikrofon (es wird nichts aufgenommen), Firefox bietet einen eigenen Dialog.

Hier direkt testen: https://kallemanni.github.io/music-player-mixer/


**Als Desktop-App:** Fertige Programme (falls vorhanden) unter „Releases“, oder selbst bauen.

## Selbst bauen

Voraussetzung: [Node.js](https://nodejs.org/)

```bash
npm ci
npm start             # App starten
npm run build:win     # Windows-Ordner in dist/
npm run build:linux   # Linux-Ordner in dist/
```

Unter Linux startet man das Programm am besten mit `--no-sandbox`, falls die Sandbox gesperrt ist
(z. B. Ubuntu 24.04+). Das GitHub-Workflow-File baut beide Plattformen automatisch, wenn ein
Tag wie `v1.0.0` gepusht wird.

## Bekannte Einschränkungen

- Loops springen per Suchlauf zurück, ein kurzer hörbarer Versatz ist möglich.
- Die BPM-Erkennung ist eine Schätzung (am besten bei gleichmäßiger elektronischer Musik).
- Varispeed ändert die Tonhöhe.
- Echte Audio-CDs werden nicht gelesen, nur Dateien!

## Lizenz

[MIT](LICENSE). Drittanbieter-Software: siehe [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
