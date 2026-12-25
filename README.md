# Abenteuerinsel

Kleine Computerspiele für Vorschulkinder, um Maus und Tastatur kennenzulernen.
Das Kind sucht sich ein Tier aus, gibt ihm Farbe und Schmuck und spaziert damit über eine Insel.
Für jedes geschaffte Spiel taucht dort ein neues Fundstück auf.

Es gibt keine Uhr, keine Punkte und kein Verlieren.

## Starten

`index.html` im Browser öffnen (Doppelklick genügt). Es wird nichts installiert, Internet ist nicht nötig.
Der Knopf mit den vier Ecken schaltet auf Vollbild.

Die Ansagen liegen als Audiodateien in `stimme/` und klingen in jedem Browser gleich. Fehlt eine, spricht der Browser,
sofern er eine deutsche Stimme hat.

Auf der Insel läuft die Figur mit den Pfeiltasten umher. Leuchtet über ihr die Leertaste auf, geht es damit hinein.
Anklicken geht auch.

## Die Spiele

| Spiel | Geübt wird | ● | ●● | ●●● |
|---|---|---|---|---|
| Labyrinth | Pfeiltasten | 4 × 3 Felder | 6 × 4 | 9 × 6 |
| Seifenblasen | Maus bewegen, klicken | nur berühren | anklicken | kleiner und schneller |
| Picknick | ziehen und loslassen | 3 Gäste | 4 Gäste | 4 Gäste, je 2 Wünsche |
| Buchstabenboot | Tasten finden | Taste leuchtet sofort | leuchtet nach 4 s | leuchtet nach 9 s |
| Hüpfpfad | Pfeiltaste und Leertaste | kurzer Weg | mehr Stufen und Bäche | langer Weg mit Trampolin-Pilzen |

Der Hüpfpfad ist ein Jump and Run ohne Zeitdruck: Ein Tastendruck ist ein Schritt oder ein Sprung, dazwischen
wartet die Welt. Herunterfallen kann man nicht. Die Pfeiltaste nach oben springt ebenfalls.

Hinter dem Zahnrad lässt sich der Name des Kindes eintragen. Er steht dann auf der Fahne
der Insel („Miras Abenteuerinsel“) und kommt im Buchstabenboot vor (● und ●●).
Alles Gespeicherte bleibt im Browser auf diesem Computer.

## Gemeinsam weiterbauen

Datei ändern, speichern, im Browser neu laden:

- **Wörter:** `WOERTER` in `js/spiele/buchstabenboot.js`
- **Größe der Labyrinthe:** `GROESSE` in `js/spiele/labyrinth.js`
- **Größe und Tempo der Blasen:** `STUFEN` in `js/spiele/seifenblasen.js`
- **Wege im Hüpfpfad:** `STUFEN` in `js/spiele/huepfpfad.js`. Jeder Weg ist eine Zeichenkette, die Zeichen sind dort erklärt
- **Farben und Lieblingsessen der Tiere:** `FARBEN` und `ARTEN` in `js/figuren.js`
- **Eigene Stimme:** eine Datei in `stimme/` durch eine eigene MP3-Aufnahme mit demselben Namen ersetzen.
  Welche Ansage wo steckt, steht in `js/stimme.js`
- **Neue Ansagen erzeugen:** `werkzeuge/ansagen.py`, Anleitung am Dateianfang
- **Fundstücke:** `SCHAETZE` in `js/figuren.js`

Ein neues Spiel ist eine Datei in `js/spiele/`, die sich mit `Insel.spiele.push({ id, titel, zeichen, ansage, start })`
anmeldet. Dazu kommen eine Zeile in `index.html` und in `js/insel.js` ein Platz (`ORTE`) und ein Bild (`BILDER`).
Ist eine Runde geschafft, ruft das Spiel `k.fertig()` auf.

Schrift: Baloo 2, SIL Open Font License (`schrift/LICENSE.txt`).
Stimme: erzeugt mit Piper und der Stimme „Thorsten“ (CC0) aus dem Projekt Thorsten-Voice.
