<h1 align="center">Abenteuerinsel</h1>

<p align="center">
  Fünf kleine Computerspiele für Kinder ab etwa vier Jahren,<br>
  um Maus und Tastatur kennenzulernen.
</p>

<h3 align="center"><a href="https://nilsidor.github.io/abenteuerinsel/">▶ Jetzt im Browser spielen</a></h3>

<p align="center">
  <a href="https://nilsidor.github.io/abenteuerinsel/"><img src="bilder/insel.webp" width="860" alt="Die Insel mit Hütte, Heckenlabyrinth, Seifenblasen, Picknickdecke, Hüpfpfad und Segelboot. Auf einer roten Fahne steht „Miras Abenteuerinsel“."></a>
</p>

- **Keine Uhr, keine Punkte, kein Verlieren.** Das Spiel wartet, so lange es eben dauert.
- **Lesen muss man nicht können.** Alle Anleitungen werden vorgesprochen, und wer zögert, bekommt in vielen Spielen einen Wink.
- **Die Insel wächst mit.** Nach jeder geschafften Runde taucht ein neues Fundstück auf.
- **Nichts zu installieren.** Das Spiel läuft im Browser, auch ohne Internet. Es gibt keine Werbung und keine Anmeldung.

## Losspielen

**Direkt im Browser:** [nilsidor.github.io/abenteuerinsel](https://nilsidor.github.io/abenteuerinsel/)

**Ohne Internet:**

1. Oben auf **Code** klicken und **Download ZIP** wählen.
2. Die ZIP-Datei entpacken.
3. `index.html` doppelt anklicken.

Der Knopf mit den vier Ecken schaltet auf Vollbild. Name und Fundstücke merkt sich das Spiel für beide Wege getrennt.

## Wer möchtest du sein?

<img src="bilder/figur.webp" width="560" align="right" alt="Auswahl der Spielfigur: acht Tiere, sechs Farben und Schmuck. Links steht ein Einhorn mit rotem Schal.">

Zuerst sucht sich das Kind ein Tier aus und gibt ihm Farbe und Schmuck. Diese Figur spielt überall mit.

Auf der Insel genügt ein Druck auf eine Pfeiltaste, und sie läuft in dieser Richtung zum nächsten Spiel. Mit der Leertaste geht es hinein. Anklicken geht auch.

Hinter dem Zahnrad lässt sich der Name des Kindes eintragen. Er steht dann auf der Fahne und kommt im Buchstabenboot vor.

<br clear="all">

## Die Spiele

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="bilder/labyrinth.webp" alt="Ein blauer Hase läuft durch ein Heckenlabyrinth zur Karotte.">
      <h3>Labyrinth</h3>
      Das Tier durch die Hecken zu seinem Lieblingsessen bringen. Jedes Labyrinth ist neu.<br><br>
      <b>Übt:</b> die vier Pfeiltasten
    </td>
    <td width="50%" valign="top">
      <img src="bilder/seifenblasen.webp" alt="Bunte Küken schweben in Seifenblasen über dem Strand, daneben steht ein Pinguin.">
      <h3>Seifenblasen</h3>
      Küken aus Seifenblasen befreien. Am Anfang reicht es, sie zu berühren.<br><br>
      <b>Übt:</b> Maus bewegen und klicken
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="bilder/picknick.webp" alt="Katze, Hase und Einhorn wünschen sich beim Picknick Fisch, Karotte und Törtchen.">
      <h3>Picknick</h3>
      Jedem Gast bringen, was er sich wünscht. Rutscht das Essen aus der Hand, bleibt es einfach liegen.<br><br>
      <b>Übt:</b> ziehen und loslassen
    </td>
    <td valign="top">
      <img src="bilder/buchstabenboot.webp" alt="Ein Bär im Segelboot. Auf Wimpeln steht MIRA, auf der Tastatur leuchtet das R.">
      <h3>Buchstabenboot</h3>
      Wörter und den eigenen Namen tippen, dann segelt das Boot weiter.<br><br>
      <b>Übt:</b> Buchstaben auf der Tastatur finden
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="bilder/huepfpfad.webp" alt="Ein Dino mit Strohhut springt durch eine Wiesenlandschaft, ein rosa Küken läuft hinterher.">
      <h3>Hüpfpfad</h3>
      Ein Jump and Run ohne Zeitdruck: Ein Tastendruck ist ein Schritt oder ein Sprung, dazwischen wartet die Welt. Herunterfallen kann man nicht. Und was macht wohl der schlafende Igel, wenn man ihn anstupst?<br><br>
      <b>Übt:</b> Pfeiltaste und Leertaste
    </td>
    <td valign="top">
      <h3>Drei Stufen</h3>
      Die Punkte oben rechts stellen jedes Spiel leichter oder schwerer.<br><br>
      <b>Labyrinth:</b> 4 × 3, 6 × 4 oder 9 × 6 Felder<br><br>
      <b>Seifenblasen:</b> berühren, anklicken, dann kleiner und schneller<br><br>
      <b>Picknick:</b> 3 Gäste, 4 Gäste, dann je 2 Wünsche<br><br>
      <b>Buchstabenboot:</b> Die gesuchte Taste leuchtet sofort, nach 4 oder nach 9 Sekunden<br><br>
      <b>Hüpfpfad:</b> kurz, mit mehr Stufen und Bächen, dann lang mit Trampolin-Pilzen
    </td>
  </tr>
</table>

## Für Eltern

Name, Figur und Fundstücke bleiben im Browser auf dem eigenen Computer, das Spiel verschickt nichts.
Hinter dem Zahnrad lassen sich Geräusche und Ansagen ausschalten und die Insel leer räumen.

## Gemeinsam weiterbauen

Vieles lässt sich zusammen mit dem Kind ändern: Datei bearbeiten, speichern, im Browser neu laden.

| Was | Wo |
|---|---|
| Wörter zum Tippen | `WOERTER` in `js/spiele/buchstabenboot.js` |
| Wege im Hüpfpfad | `STUFEN` in `js/spiele/huepfpfad.js`, jedes Zeichen ist ein Feld |
| Größe der Labyrinthe | `GROESSE` in `js/spiele/labyrinth.js` |
| Größe und Tempo der Blasen | `STUFEN` in `js/spiele/seifenblasen.js` |
| Farben und Lieblingsessen der Tiere | `FARBEN` und `ARTEN` in `js/figuren.js` |
| Fundstücke | `SCHAETZE` in `js/figuren.js` |
| Ansagen selbst einsprechen | MP3 in `stimme/` durch eine eigene mit demselben Namen ersetzen, Verzeichnis in `js/stimme.js` |

<details>
<summary><b>Neue Ansagen erzeugen</b></summary>

`werkzeuge/ansagen.py` vertont neue Wörter und Sätze, die Anleitung steht am Dateianfang.
Fehlt zu einem Wort die Aufnahme, spricht es der Browser, sofern er eine deutsche Stimme hat.

</details>

<details>
<summary><b>Ein neues Spiel hinzufügen</b></summary>

Ein Spiel ist eine Datei in `js/spiele/`, die sich mit `Insel.spiele.push({ id, titel, zeichen, ansage, start })`
anmeldet. Dazu kommen eine Zeile in `index.html` und in `js/insel.js` ein Platz (`ORTE`), die Pfeile dorthin (`WEGE`) und ein Bild (`BILDER`).
Ist eine Runde geschafft, ruft das Spiel `k.fertig()` auf.

</details>

## Lizenz und Dank

Das Spiel steht unter der [MIT-Lizenz](LICENSE): benutzen, verändern und weitergeben ist erlaubt.

- Schrift: [Baloo 2](https://github.com/EkType/Baloo2), SIL Open Font License, siehe `schrift/LICENSE.txt`
- Stimme: „Thorsten“ aus dem Projekt [Thorsten-Voice](https://github.com/thorstenMueller/Thorsten-Voice) (CC0), erzeugt mit Piper
