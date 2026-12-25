// Picknick: Jedem Tier sein Essen bringen, mit gedrückter Maustaste ziehen.
{
  const { neu, setze, mische, ton } = Insel;

  // Hier lassen sich die Stufen ändern: wie viele Gäste, wie viele Wünsche je Gast
  const STUFEN = { 1: { gaeste: 3, wuensche: 1 }, 2: { gaeste: 4, wuensche: 1 }, 3: { gaeste: 4, wuensche: 2 } };

  Insel.spiele.push({
    id: 'picknick', titel: 'Picknick', zeichen: 'ziehen',
    ansage: () => 'Wer mag was? Halt die Maustaste fest und zieh das Essen zum Tier.',

    start(k) {
      const S = STUFEN[k.stufe], ich = Insel.figur();
      neu(k.buehne, `<defs><linearGradient id="hell" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-60" y2="470"><stop stop-color="#7fd3f3"/><stop offset="1" stop-color="#dcf6ee"/></linearGradient></defs>
        <rect x="-1600" y="-1600" width="4800" height="2100" fill="url(#hell)"/>
        <path d="M-1600 420Q-700 250 100 370T1100 330 3200 400V2600H-1600Z" fill="#b4e3a0"/>
        <path d="M-1600 470Q-500 380 500 440T1500 410 3200 470V2600H-1600Z" fill="#8fd163"/>
        <path d="M-60 520Q-40 340-80 140H20Q0 340 40 520Z" fill="#a9693c"/><path d="M-20 520Q-10 330-20 140H20Q0 340 40 520Z" fill="#8a5230"/>
        <path d="M-420 160Q-440-60-220-80-160-300 60-220 280-250 270-40 330 130 130 170 20 230-90 170-300 260-420 160Z" fill="#3f9e46"/><path d="M-420 160Q-440-60-220-80-160-300 60-220 170-230 210-150 60-150 20-20-120-40-160 90-300 80-420 160Z" fill="#69bf52"/>
        <path d="M1560 520Q1590 380 1560 220H1650Q1620 380 1670 520Z" fill="#a9693c"/><path d="M1370 240Q1350 60 1500 40 1560-110 1720-50 1940-60 1900 120 1950 270 1760 260 1640 310 1560 250 1420 290 1370 240Z" fill="#46a64a"/>
        <path d="M-1600 560Q0 500 900 545T3200 540V2600H-1600Z" fill="#7cc254"/>
        <path d="M250 625H1350L1540 960H60Z" fill="#4f9a3c" transform="translate(0 16)"/>
        <path d="M250 625H1350L1540 960H60Z" fill="#fff"/>
        <g fill="#ff6b57" opacity=".62"><path d="M390 625H530L470 960H290ZM670 625H800V960H650ZM940 625H1070L1160 960H980ZM1210 625H1350L1540 960H1340Z"/><path d="M212 692H1388L1424 756H176ZM136 826H1464L1506 900H94Z"/></g>`);

      // --- Gäste: die eigene Figur ist immer dabei ---
      const andere = mische(Object.keys(Figuren.ARTEN).filter(a => a !== ich.art)).slice(0, S.gaeste - 1);
      const arten = mische([ich.art, ...andere]);
      const alleSpeisen = Object.keys(Figuren.SPEISEN);
      const vergeben = new Set(arten.map(a => Figuren.ARTEN[a].mag));
      const zusatz = mische(alleSpeisen.filter(s => !vergeben.has(s)));
      const breite = 1240 / S.gaeste;
      const gaeste = arten.map((art, i) => {
        const x = 180 + breite * (i + .5), will = [Figuren.ARTEN[art].mag];
        if (S.wuensche === 2) will.push(zusatz.pop());
        const figur = Insel.figurAuf(k.buehne, art === ich.art ? ich : { art }, x, 590, 1);
        const blase = neu(k.buehne, '', { x: x + 20, y: 205 });
        const b = S.wuensche === 2 ? 112 : 78;
        const innen = neu(blase, `<circle cx="-24" cy="98" r="9" fill="#fff"/><circle cx="-8" cy="78" r="15" fill="#fff"/><rect x="${-b}" y="-72" width="${b * 2}" height="136" rx="66" fill="#fff"/>`);
        const bilder = Object.fromEntries(will.map((s, j) => {
          const g = neu(innen, `<g>${Figuren.speise(s)}</g>`);
          setze(g, S.wuensche === 2 ? j * 104 - 52 : 0, -4, S.wuensche === 2 ? .95 : 1.05);
          return [s, g];
        }));
        return { x, art, will: new Set(will), figur, blase, bilder };
      });

      // --- Essen auf der Decke ---
      const speisen = mische(gaeste.flatMap(g => [...g.will]));
      const reihen = speisen.length > 4 ? 2 : 1, proReihe = speisen.length / reihen;
      let uebrig = speisen.length, zieht = null, hand;
      const naechster = p => gaeste.find(g => Math.abs(p.x - g.x) < breite * .46 && p.y < 620 && p.y > 100);

      const essen = speisen.map((s, i) => {
        const r = Math.floor(i / proReihe), x = 800 + (i % proReihe - (proReihe - 1) / 2) * (r ? 270 : 250), y = reihen === 2 ? 705 + r * 130 : 765;
        const g = neu(k.buehne, `<g class="innen"><circle r="68" fill="#ffffff01"/><ellipse cy="46" rx="44" ry="11" fill="#17405a" opacity=".18"/><g transform="scale(1.250)">${Figuren.speise(s)}</g></g>`, { klasse: 'greifbar' });
        const teil = { s, g, x, y, hx: x, hy: y };
        setze(g, x, y);
        k.hoere(g, 'pointerdown', e => {
          if (zieht || teil.weg) return;
          const p = Insel.punkt(e);
          zieht = { teil, id: e.pointerId, dx: teil.x - p.x, dy: teil.y - p.y };
          g.style.transition = 'none';
          k.buehne.append(g); // nach ganz vorne
          try { k.buehne.setPointerCapture(e.pointerId); } catch { /* geht auch ohne */ }
          ton.klick(); hand?.remove(); hand = null;
          setze(g, teil.x, teil.y, 1.15);
        });
        return teil;
      });

      const bewege = e => {
        if (!zieht || e.pointerId !== zieht.id) return;
        const p = Insel.punkt(e), t = zieht.teil;
        t.x = Math.max(60, Math.min(1540, p.x + zieht.dx));
        t.y = Math.max(110, Math.min(850, p.y + zieht.dy));
        setze(t.g, t.x, t.y, 1.15);
        const ziel = naechster(t);
        for (const g of gaeste) if (!g.froh) g.figur.setze(g.x, 590, g === ziel ? 1.09 : 1);
      };
      const lassLos = e => {
        if (!zieht || e.pointerId !== zieht.id) return;
        const t = zieht.teil, gast = naechster(t);
        zieht = null;
        for (const g of gaeste) g.figur.setze(g.x, 590, 1);
        if (!gast) { setze(t.g, t.x, t.y); return; } // bleibt liegen, dort geht es weiter
        if (!gast.will.has(t.s)) {
          ton.boing();
          gast.figur.tut('nein'); k.nach(520, () => gast.figur.tut(gast.froh ? 'huepft' : 'atmet'));
          t.g.style.transition = 'transform .5s ease-in-out';
          t.x = t.hx; t.y = t.hy;
          setze(t.g, t.x, t.y);
          return;
        }
        gast.will.delete(t.s);
        t.weg = true; t.g.remove(); uebrig--;
        ton.mampf(); k.nach(380, ton.pling);
        gast.bilder[t.s].style.opacity = .18;
        gast.figur.tut('huepft');
        if (!gast.will.size) {
          gast.froh = true;
          gast.blase.innerHTML = '<g class="plopp"><path d="M0 52C-60 12-66-44-32-54-12-58 0-40 0-34 0-40 12-58 32-54 66-44 60 12 0 52Z" fill="#ff5a6e"/><path d="M-36-38Q-46-26-38-10" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/></g>';
        } else k.nach(900, () => gast.figur.tut('atmet'));
        if (!uebrig) k.nach(1600, k.fertig);
      };
      k.hoere(k.buehne, 'pointermove', bewege);
      k.hoere(k.buehne, 'pointerup', lassLos);
      k.hoere(k.buehne, 'pointercancel', lassLos);

      // --- Vormachen: eine Geistermaus zeigt das Ziehen, bis das Kind selbst greift ---
      if (k.stufe === 1) {
        const t = essen[0], g = gaeste.find(g => g.will.has(t.s));
        hand = neu(k.buehne, `<g class="zeigt" style="--ax:${t.x}px;--ay:${t.y}px;--bx:${g.x}px;--by:470px"><g opacity=".75" transform="scale(1.100)">${Figuren.speise(t.s)}</g><path d="M10 6V66L27 53 38 79 53 72 42 48H64Z" fill="#fff" stroke="#17405a" stroke-width="6" stroke-linejoin="round"/></g>`);
        hand.style.pointerEvents = 'none';
      }
    },
  });
}
