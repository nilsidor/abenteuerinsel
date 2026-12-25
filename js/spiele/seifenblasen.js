// Seifenblasen: Küken befreien. Erst nur mit der Maus berühren, dann anklicken.
{
  const { neu, setze, zufall, ton } = Insel;

  // Hier lassen sich die Stufen ändern
  const STUFEN = {
    1: { radius: 100, tempo: 55, klicken: false },
    2: { radius: 92, tempo: 60, klicken: true },
    3: { radius: 60, tempo: 115, klicken: true },
  };
  const KUEKEN = 8, GLEICHZEITIG = 4;

  Insel.spiele.push({
    id: 'seifenblasen', titel: 'Seifenblasen', zeichen: 'maus',
    ansage: stufe => STUFEN[stufe].klicken ? 'Befreie die Küken! Klick auf die Seifenblasen.' : 'Befreie die Küken! Berühr die Seifenblasen mit der Maus.',

    start(k) {
      const S = STUFEN[k.stufe];
      neu(k.buehne, `<defs>
          <linearGradient id="abend" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-60" y2="555"><stop stop-color="#5cc4f0"/><stop offset="1" stop-color="#d8f5f4"/></linearGradient>
          <linearGradient id="bucht" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="555" y2="740"><stop stop-color="#52cbd8"/><stop offset="1" stop-color="#1794b3"/></linearGradient>
          <radialGradient id="seife" cx=".35" cy=".3"><stop stop-color="#ffffff" stop-opacity=".05"/><stop offset=".7" stop-color="#ffffff" stop-opacity=".16"/><stop offset=".88" stop-color="#ffc4ec" stop-opacity=".5"/><stop offset="1" stop-color="#ffffff" stop-opacity=".9"/></radialGradient></defs>
        <rect x="-1600" y="-1600" width="4800" height="2200" fill="url(#abend)"/>
        <circle cx="240" cy="230" r="120" fill="#ffe58a" opacity=".6"/><circle cx="240" cy="230" r="82" fill="#ffd23f"/>
        <g fill="#fff" opacity=".9"><path d="M1060 260Q1030 220 1080 206 1100 156 1154 176 1200 150 1224 196 1272 204 1254 250 1246 262 1230 262H1076Z"/><path d="M560 190Q540 164 574 154 590 120 626 134 660 118 676 148 708 154 696 184 690 192 680 192H572Z"/></g>
        <path d="M1160 560Q1290 440 1420 480 1560 400 1800 560Z" fill="#7cc3c4"/>
        <rect x="-1600" y="555" width="4800" height="500" fill="url(#bucht)"/>
        <path d="M200 610q18-14 36 0t36 0M900 640q18-14 36 0t36 0M1300 600q18-14 36 0t36 0M560 590q18-14 36 0t36 0" stroke="#d5f7f7" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M-1600 720Q-600 660 200 700T1100 690 3200 710V2600H-1600Z" fill="#c4f3ee"/>
        <path d="M-1600 738Q-600 680 200 718T1100 708 3200 728V2600H-1600Z" fill="#ffe2a6"/>
        <path d="M-1600 860Q0 800 800 850T3200 850V2600H-1600Z" fill="#f7cf85"/>`);
      neu(k.buehne, `<g transform="scale(.9)">${Figuren.schatz(1)}</g>`, { x: 1500, y: 815 });
      neu(k.buehne, `<g transform="scale(.7)">${Figuren.schatz(7)}</g>`, { x: 90, y: 800 });

      const held = Insel.figurAuf(k.buehne, Insel.figur(), 230, 850, .95);
      const nester = neu(k.buehne, ''), luft = neu(k.buehne, '');
      const blasen = new Set();
      let gestartet = 0, frei = 0;

      const neueBlase = (y) => {
        const nr = gestartet++;
        const g = neu(luft, `<circle r="${S.radius}" fill="url(#seife)"/><g transform="scale(${S.radius / 78})">${Figuren.kueken(nr)}</g><circle r="${S.radius}" fill="#ffffff10" stroke="#fff" stroke-width="4"/><path d="M${-S.radius * .68} ${-S.radius * .28}A${S.radius * .74} ${S.radius * .74} 0 0 1 ${-S.radius * .2} ${-S.radius * .7}" stroke="#fff" stroke-width="${S.radius * .12}" fill="none" stroke-linecap="round"/>`, { klasse: 'blase' });
        // Jede Blase hat ihre eigene Spalte, damit sich keine überdecken.
        const belegt = new Set([...blasen].map(b => b.spalte));
        const spalten = [0, 1, 2, 3, 4].filter(s => !belegt.has(s));
        const b = { g, nr, spalte: spalten[zufall(spalten.length)], y, phase: Math.random() * 6 };
        blasen.add(b);
        k.hoere(g, 'pointerdown', e => { e.stopPropagation(); platze(b); });
        if (!S.klicken) { k.hoere(g, 'pointerenter', () => platze(b)); k.hoere(g, 'pointermove', () => platze(b)); }
      };

      const platze = b => {
        if (!blasen.delete(b)) return;
        ton.plopp();
        b.g.remove();
        neu(luft, `<g class="ring"><circle r="${S.radius * 1.5}" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="26 34"/></g>`, { x: b.x, y: b.y });
        const platz = frei++;
        const kueken = neu(nester, `<g class="huepft">${Figuren.kueken(b.nr)}</g>`, { x: b.x, y: b.y });
        kueken.style.transition = 'transform 1.1s cubic-bezier(.4,0,.6,1)';
        k.nach(30, () => setze(kueken, 420 + platz * 135, 800 + (platz % 2) * 28, 1.25));
        k.nach(1200, () => { ton.taste(platz); kueken.firstElementChild.setAttribute('class', 'atmet'); });
        held.tut('huepft');
        k.nach(900, () => { if (frei < KUEKEN) held.tut('atmet'); });
        if (gestartet < KUEKEN) k.nach(500, () => neueBlase(980));
        if (frei === KUEKEN) k.nach(2300, k.fertig);
      };

      // Daneben geklickt? Ein kleiner Ring zeigt: Der Klick ist angekommen.
      k.hoere(k.buehne, 'pointerdown', e => {
        const p = Insel.punkt(e);
        const r = neu(k.buehne, '<g class="ring"><circle r="46" fill="none" stroke="#fff" stroke-width="8"/></g>', { x: p.x, y: p.y });
        r.style.pointerEvents = 'none';
        ton.klick();
        k.nach(500, () => r.remove());
      });

      for (let i = 0; i < GLEICHZEITIG; i++) neueBlase(560 + i * 170);
      k.jedesBild((dt, t) => {
        for (const b of blasen) {
          b.y -= S.tempo * dt;
          if (b.y < -S.radius - 20) b.y = 1000; // oben raus, unten wieder rein
          b.x = 440 + b.spalte * 245 + Math.sin(t * .9 + b.phase) * 34;
          setze(b.g, b.x, b.y);
        }
      });
    },
  });
}
