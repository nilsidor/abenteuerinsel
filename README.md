# Abenteuerinsel

Kleine Computerspiele für Vorschulkinder, um Maus und Tastatur kennenzulernen.
Das Kind sucht sich ein Tier aus, gibt ihm Farbe und Schmuck und spaziert damit über eine Insel.
Für jedes geschaffte Spiel taucht dort ein neues Fundstück auf.

Es gibt keine Uhr, keine Punkte und kein Verlieren.

## Starten

`index.html` im Browser öffnen (Doppelklick genügt). Es wird nichts installiert, Internet ist nicht nötig.
Der Knopf mit den vier Ecken schaltet auf Vollbild.

Ansagen werden vorgelesen, wenn der Browser eine deutsche Stimme hat. Sonst stehen sie oben im Bild.

## Die Spiele

| Spiel | Geübt wird | ● | ●● | ●●● |
|---|---|---|---|---|
| Labyrinth | Pfeiltasten | 4 × 3 Felder | 6 × 4 | 9 × 6 |
| Seifenblasen | Maus bewegen, klicken | nur berühren | anklicken | kleiner und schneller |
| Picknick | ziehen und loslassen | 3 Gäste | 4 Gäste | 4 Gäste, je 2 Wünsche |
| Buchstabenboot | Tasten finden | Taste leuchtet sofort | leuchtet nach 4 s | leuchtet nach 9 s |

Hinter dem Zahnrad lässt sich der Name des Kindes eintragen. Er kommt dann im Buchstabenboot vor (● und ●●).
Alles Gespeicherte bleibt im Browser auf diesem Computer.

## Gemeinsam weiterbauen

Datei ändern, speichern, im Browser neu laden:

- **Wörter:** `WOERTER` in `js/spiele/buchstabenboot.js`
- **Größe der Labyrinthe:** `GROESSE` in `js/spiele/labyrinth.js`
- **Größe und Tempo der Blasen:** `STUFEN` in `js/spiele/seifenblasen.js`
- **Farben und Lieblingsessen der Tiere:** `FARBEN` und `ARTEN` in `js/figuren.js`
- **Fundstücke:** `SCHAETZE` in `js/figuren.js`

Ein neues Spiel ist eine Datei in `js/spiele/`, die sich mit `Insel.spiele.push({ id, titel, zeichen, ansage, start })`
anmeldet. Dazu kommen eine Zeile in `index.html` und in `js/insel.js` ein Platz (`ORTE`) und ein Bild (`BILDER`).
Ist eine Runde geschafft, ruft das Spiel `k.fertig()` auf.

Schrift: Baloo 2, SIL Open Font License (`schrift/LICENSE.txt`).
