"""Erzeugt die Ansagen in stimme/ und das Verzeichnis js/stimme.js.

Nur nötig, wenn neue Ansagen oder Wörter dazukommen. Das Spiel selbst braucht dieses Werkzeug nicht.

  pip install piper-tts        (außerdem muss ffmpeg installiert sein)
  Stimme "Thorsten" (CC0) laden, beide Dateien in denselben Ordner:
  https://huggingface.co/rhasspy/piper-voices/tree/main/de/de_DE/thorsten/medium
  python werkzeuge/ansagen.py /pfad/zu/de_DE-thorsten-medium.onnx

Bereits vorhandene Dateien bleiben unangetastet, auch selbst eingesprochene.
Zum Neuerzeugen die Datei in stimme/ löschen.
"""
import json, re, subprocess, sys, tempfile, wave
from pathlib import Path

ZIEL = Path(__file__).resolve().parent.parent
TIERE = {'den Fuchs': 'zur Erdbeere', 'den Hasen': 'zur Karotte', 'die Katze': 'zum Fisch', 'den Bären': 'zum Honig',
         'den Frosch': 'zur Melone', 'den Pinguin': 'zum Eis', 'den Dino': 'zum Blatt', 'das Einhorn': 'zum Törtchen'}
FUNDE = ['eine rote Blume', 'einen Seestern', 'einen Schmetterling', 'einen Pilz', 'einen Krebs', 'eine blaue Blume', 'ein Windrad', 'eine Muschel']

ANSAGEN = [
    *(f'Bring {wen} {wohin}! Drück die Pfeiltasten.' for wen, wohin in TIERE.items()),
    'Befreie die Küken! Berühr die Seifenblasen mit der Maus.', 'Befreie die Küken! Klick auf die Seifenblasen.',
    'Wer mag was? Halt die Maustaste fest und zieh das Essen zum Tier.',
    'Drück auf der Tastatur den Buchstaben, der leuchtet.', 'Such die Buchstaben auf der Tastatur.',
    'Geh mit der Pfeiltaste nach rechts. Mit der Leertaste kannst du springen.',
    'Willkommen auf der Abenteuerinsel!', 'Wohin möchtest du? Lauf mit den Pfeiltasten.', 'Wer möchtest du sein?',
    'Geschafft!', 'Super gemacht!', 'Das hast du toll gemacht!', 'Toll!', 'Prima!',
    *(f'Für deine Insel gibt es {fund}.' for fund in FUNDE),
    # Orte, Tiere, Farben, Schmuck
    'Labyrinth', 'Seifenblasen', 'Picknick', 'Buchstabenboot', 'Hüpfpfad', 'Figur aussuchen',
    'Fuchs', 'Hase', 'Katze', 'Bär', 'Frosch', 'Pinguin', 'Dino', 'Einhorn',
    'wie in echt', 'rosa', 'blau', 'grün', 'gelb', 'lila',
    'nichts', 'Krone', 'Schleife', 'Strohhut', 'Piratentuch', 'Brille', 'Schal',
    # Wörter im Buchstabenboot, die oben noch fehlen
    'Eis', 'Fisch', 'Honig', 'Blatt', 'Melone', 'Karotte',
    *'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ',
]
# Wie es gesprochen werden soll, wenn die Schreibweise nicht reicht
AUSSPRACHE = {
    'A': 'Ah', 'B': 'Beh', 'C': 'Zeh', 'D': 'Deh', 'E': 'Eh', 'F': 'Eff', 'G': 'Geh', 'H': 'Hah', 'I': 'Ih', 'J': 'Jott', 'K': 'Kah',
    'L': 'Ell', 'M': 'Emm', 'N': 'Enn', 'O': 'Oh', 'P': 'Peh', 'Q': 'Kuh', 'R': 'Err', 'S': 'Ess', 'T': 'Teh', 'U': 'Uh', 'V': 'Fau',
    'W': 'Weh', 'X': 'Iks', 'Y': 'Üpsilon', 'Z': 'Zett', 'Ä': 'Äh', 'Ö': 'Öh', 'Ü': 'Üh',
    # Einzelne Wörter klingen in einer kleinen Einbettung deutlicher
    'Labyrinth': 'Das Labyrinth', 'Seifenblasen': 'Die Seifenblasen', 'Picknick': 'Das Picknick', 'Buchstabenboot': 'Das Buchstabenboot',
    'Hüpfpfad': 'Komm mit auf den Hüpfpfad', 'Figur aussuchen': 'Hier kannst du deine Figur aussuchen',
    'Fuchs': 'Der Fuchs', 'Hase': 'Der Hase', 'Katze': 'Die Katze', 'Bär': 'Ein kleiner Bär', 'Frosch': 'Der Frosch', 'Pinguin': 'Der Pinguin',
    'Dino': 'Der Dino', 'Einhorn': 'Das Einhorn', 'wie in echt': 'So wie in echt',
    'rosa': 'In Rosa', 'blau': 'In Blau', 'grün': 'In Grün', 'gelb': 'In Gelb', 'lila': 'In Lila',
    'nichts': 'Ohne Schmuck', 'Krone': 'Mit einer Krone', 'Schleife': 'Mit einer Schleife', 'Strohhut': 'Mit einem Strohhut',
    'Piratentuch': 'Mit einem Piratentuch', 'Brille': 'Mit einer Brille', 'Schal': 'Mit einem Schal',
    'Eis': 'Das Eis', 'Fisch': 'Der Fisch', 'Honig': 'Ein Glas Honig', 'Blatt': 'Das Blatt', 'Melone': 'Die Melone', 'Karotte': 'Die Karotte',
}


def dateiname(text):
    s = text.lower()
    if len(s) == 1:
        s = 'buchstabe ' + s
    for a, b in {'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss'}.items():
        s = s.replace(a, b)
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')[:60] + '.mp3'


def sprich(stimme, text, ziel):
    from piper import SynthesisConfig
    gesprochen = AUSSPRACHE.get(text, text)
    if gesprochen[-1] not in '.!?':
        gesprochen += '.'
    # Etwas langsamer als normal, für junge Ohren
    art = SynthesisConfig(length_scale=1.2 if len(gesprochen) < 24 else 1.12, noise_scale=.5, noise_w_scale=.6)
    with tempfile.NamedTemporaryFile(suffix='.wav') as roh:
        with wave.open(roh.name, 'wb') as w:
            stimme.synthesize_wav(gesprochen, w, syn_config=art)
        # Stille am Rand kürzen, gleich laut machen, klein speichern
        rand = 'silenceremove=start_periods=1:start_threshold=-55dB:start_silence=0.06'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', roh.name, '-af',
                        f'{rand},areverse,{rand},areverse,apad=pad_dur=0.12,loudnorm=I=-17:TP=-2', '-ar', '22050', '-ac', '1', '-b:a', '48k',
                        '-map_metadata', '-1', str(ziel)], check=True)


def main():
    from piper import PiperVoice
    stimme = PiperVoice.load(sys.argv[1])
    ordner = ZIEL / 'stimme'
    ordner.mkdir(exist_ok=True)
    namen = {t: dateiname(t) for t in ANSAGEN}
    assert len(set(namen.values())) == len(namen), 'Zwei Ansagen hätten denselben Dateinamen'
    for text, name in namen.items():
        if not (ordner / name).exists():
            sprich(stimme, text, ordner / name)
    zeilen = ',\n'.join(f'  {json.dumps(t, ensure_ascii=False)}: {json.dumps(n)}' for t, n in namen.items())
    (ZIEL / 'js/stimme.js').write_text('// Welche Ansage in welcher Datei steckt. Erzeugt von werkzeuge/ansagen.py.\nconst Stimme = {\n' + zeilen + ',\n};\n')
    print(len(namen), 'Ansagen')


if __name__ == '__main__':
    main()
