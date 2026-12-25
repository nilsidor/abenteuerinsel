// Labyrinth: Mit den Pfeiltasten durch die Hecken zum Lieblingsessen.
{
  const { neu, setze, zufall, ton } = Insel;

  // Hier lässt sich die Größe ändern: [Spalten, Zeilen] je Stufe
  const GROESSE = { 1: [4, 3], 2: [6, 4], 3: [9, 6] };
  const FELD = { x: 70, y: 125, b: 1130, h: 735 };
  const TASTEN = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };

  const meineArt = () => Figuren.ARTEN[Insel.figur().art];

  Insel.spiele.push({
    id: 'labyrinth', titel: 'Labyrinth', zeichen: 'pfeile',
    ansage: () => `Bring ${meineArt().wen} ${Figuren.SPEISEN[meineArt().mag].wohin}! Drück die Pfeiltasten.`,

    start(k) {
      const [sp, ze] = GROESSE[k.stufe];
      const c = Math.min(FELD.b / sp, FELD.h / ze);
      const x0 = FELD.x + (FELD.b - c * sp) / 2, y0 = FELD.y + (FELD.h - c * ze) / 2;
      const nr = (x, y) => y * sp + x;
      const mitte = (x, y) => [x0 + (x + .5) * c, y0 + (y + .5) * c];

      // --- Wege graben: jedes Feld ist erreichbar, es gibt immer genau einen Weg ---
      const offen = Array.from({ length: sp * ze }, () => new Set());
      const besucht = new Set([0]), stapel = [[0, 0]];
      while (stapel.length) {
        const [x, y] = stapel.at(-1);
        const frei = Object.values(TASTEN).filter(([dx, dy]) => x + dx >= 0 && x + dx < sp && y + dy >= 0 && y + dy < ze && !besucht.has(nr(x + dx, y + dy)));
        if (!frei.length) { stapel.pop(); continue; }
        const [dx, dy] = frei[zufall(frei.length)], n = nr(x + dx, y + dy);
        offen[nr(x, y)].add(n); offen[n].add(nr(x, y));
        besucht.add(n); stapel.push([x + dx, y + dy]);
      }
      const abstand = von => {
        const d = { [von]: 0 }, schlange = [von];
        for (const a of schlange) for (const b of offen[a]) if (!(b in d)) { d[b] = d[a] + 1; schlange.push(b); }
        return d;
      };
      const ecken = [[0, 0], [sp - 1, 0], [0, ze - 1], [sp - 1, ze - 1]];
      let [px, py] = ecken[zufall(4)];
      const vomStart = abstand(nr(px, py));
      const ziel = +Object.keys(vomStart).reduce((a, b) => vomStart[b] > vomStart[a] ? b : a);
      const zumZiel = abstand(ziel);

      // --- Hecken zeichnen ---
      let hecke = '', blumen = '';
      const strich = (x1, y1, x2, y2) => {
        hecke += `M${x0 + x1 * c} ${y0 + y1 * c}L${x0 + x2 * c} ${y0 + y2 * c}`;
        if (zufall(3) === 0) blumen += `<circle cx="${x0 + (x1 + x2) / 2 * c - 4}" cy="${y0 + (y1 + y2) / 2 * c - 7}" r="${c * .045 + 3}" fill="${['#ff9cc2', '#fff', '#ffd84d'][zufall(3)]}"/>`;
      };
      for (let y = 0; y < ze; y++) for (let x = 0; x < sp; x++) {
        if (!offen[nr(x, y)].has(nr(x + 1, y)) || x === sp - 1) strich(x + 1, y, x + 1, y + 1);
        if (!offen[nr(x, y)].has(nr(x, y + 1)) || y === ze - 1) strich(x, y + 1, x + 1, y + 1);
        if (x === 0) strich(0, y, 0, y + 1);
        if (y === 0) strich(x, 0, x + 1, 0);
      }
      const w = c * .17 + 8;
      const halme = Array.from({ length: 70 }, () => { const x = -700 + zufall(3000), y = -500 + zufall(1900); return `M${x} ${y}q4-20 10-22M${x + 6} ${y}q8-14 16-14`; }).join('');
      neu(k.buehne, `<rect x="-1600" y="-1600" width="4800" height="4200" fill="#8fd163"/>
        <g fill="#7cc254"><ellipse cx="1500" cy="180" rx="380" ry="200"/><ellipse cx="60" cy="980" rx="560" ry="170"/><ellipse cx="-420" cy="300" rx="300" ry="260"/></g>
        <path d="${halme}" stroke="#62ab44" stroke-width="5" fill="none" stroke-linecap="round"/>
        <rect x="${x0}" y="${y0}" width="${c * sp}" height="${c * ze}" rx="20" fill="#fbe0a0"/>`);
      const spuren = neu(k.buehne, '');
      neu(k.buehne, `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${hecke}" stroke="#c99a4e" stroke-width="${w}" transform="translate(7 12)"/><path d="${hecke}" stroke="#2f8a4a" stroke-width="${w}"/><path d="${hecke}" stroke="#4fb35c" stroke-width="${w * .66}" transform="translate(${-w * .07} ${-w * .12})"/></g>${blumen}`);

      // --- Ziel, Muscheln in Sackgassen, Figur ---
      const zx = ziel % sp, zy = Math.floor(ziel / sp);
      const essen = neu(k.buehne, `<circle r="50" fill="#fff" opacity=".7"/><g class="pocht">${Figuren.speise(meineArt().mag)}</g>`);
      setze(essen, ...mitte(zx, zy), c / 165);
      const extras = new Map();
      offen.forEach((o, n) => { if (o.size === 1 && n !== ziel && n !== nr(px, py) && extras.size < 4) extras.set(n, 0); });
      for (const n of extras.keys()) {
        const g = neu(k.buehne, `<g>${Figuren.schatz(7)}</g>`);
        setze(g, ...mitte(n % sp, Math.floor(n / sp)), c / 260);
        extras.set(n, g);
      }
      const s = c / 310, fuss = c * .36;
      const ort = () => { const [mx, my] = mitte(px, py); return [mx, my + fuss]; };
      const held = Insel.figurAuf(k.buehne, Insel.figur(), ...ort(), s);
      held.g.style.transition = 'transform .2s ease-in-out';

      // --- Pfeiltasten-Bild rechts: leuchtet mit und lässt sich anklicken ---
      const tasten = {};
      const block = neu(k.buehne, '', { x: 1400, y: 620 });
      for (const [taste, x, y, r] of [['ArrowUp', 0, -118, 0], ['ArrowLeft', -118, 0, 270], ['ArrowDown', 0, 0, 180], ['ArrowRight', 118, 0, 90]]) {
        const g = neu(block, `<g><rect x="-52" y="-46" width="104" height="104" rx="24" fill="#17405a"/><rect class="kappe" x="-52" y="-54" width="104" height="104" rx="24" fill="#fff"/><path d="M0-32 27 4H11V28H-11V4H-27Z" transform="translate(0 -2) rotate(${r})" fill="#ff5a4d"/></g>`, { x, y, klasse: 'tastbar' });
        tasten[taste] = g;
        k.hoere(g, 'pointerdown', () => druecke(taste));
      }
      const leuchte = taste => {
        const kappe = tasten[taste].querySelector('.kappe');
        kappe.setAttribute('fill', '#ffc933');
        k.nach(220, () => kappe.setAttribute('fill', '#fff'));
      };

      // --- Hilfe: Wer lange zögert, dem winkt die richtige Taste ---
      let hilfe;
      const warte = () => {
        k.halt(hilfe);
        Object.values(tasten).forEach(g => g.firstElementChild.removeAttribute('class'));
        hilfe = k.nach(9000, () => {
          const n = nr(px, py), weiter = [...offen[n]].find(m => zumZiel[m] < zumZiel[n]);
          const t = Object.keys(TASTEN).find(t => nr(px + TASTEN[t][0], py + TASTEN[t][1]) === weiter);
          tasten[t]?.firstElementChild.setAttribute('class', 'pocht');
        });
      };

      // --- Laufen ---
      let laeuft = false, danach = null, amZiel = false;
      function druecke(taste) {
        if (amZiel) return;
        if (laeuft) { danach = taste; return; }
        leuchte(taste); warte();
        const [dx, dy] = TASTEN[taste], von = nr(px, py), nx = px + dx, ny = py + dy;
        laeuft = true;
        held.schau(dx);
        if (nx < 0 || ny < 0 || nx >= sp || ny >= ze || !offen[von].has(nr(nx, ny))) {
          // Hecke im Weg: kurz anstupsen und zurück
          ton.boing();
          const [ox, oy] = ort();
          held.setze(ox + dx * c * .13, oy + dy * c * .13);
          k.nach(130, () => held.setze(ox, oy));
          k.nach(300, frei);
          return;
        }
        const [ax, ay] = mitte(px, py);
        neu(spuren, `<g transform="translate(${ax} ${ay}) rotate(${Math.atan2(dy, dx) * 57.3 + 90}) scale(${c / 170})" fill="#dcae62"><circle r="11" cy="6"/><circle cx="-13" cy="-9" r="5.500"/><circle cy="-14" r="5.500"/><circle cx="13" cy="-9" r="5.500"/></g>`);
        px = nx; py = ny;
        ton.schritt();
        held.tut('laeuft');
        held.setze(...ort());
        k.nach(210, () => {
          const fund = extras.get(nr(px, py));
          if (fund) { fund.remove(); extras.delete(nr(px, py)); ton.pling(); }
          if (nr(px, py) === ziel) {
            amZiel = true;
            k.halt(hilfe);
            essen.remove(); ton.mampf(); held.tut('huepft');
            k.nach(1100, k.fertig);
          } else frei();
        });
      }
      function frei() {
        laeuft = false;
        const t = danach; danach = null;
        if (t) druecke(t); else held.tut('atmet');
      }
      k.hoere(window, 'keydown', e => {
        if (!TASTEN[e.key] || (e.repeat && laeuft)) return;
        druecke(e.key);
      });
      warte();
    },
  });
}
