// Hüpfpfad: Schritt für Schritt durch die Landschaft.
// Ein Tastendruck ist ein Schritt oder ein Sprung. Dazwischen wartet die Welt.
{
  const { neu, zufall, mische, ton } = Insel;

  // Der Weg besteht aus Bausteinen, ein Zeichen ist ein Feld:
  //   .  leer          *  Essen am Boden     ^  Essen in der Luft (hochspringen)
  //   ?  Geschenk über dem Kopf (hochspringen, darin sitzt ein Küken)
  //   i  schlafender Igel    b  Baumstamm    _  Bach     (alle drei: drüberspringen)
  //   /  eine Stufe hoch     \  eine Stufe runter
  //   T  Trampolin-Pilz, danach immer  U  zwei Stufen hoch
  // Jeder Baustein endet auf einem leeren Feld oder * und wieder ganz unten.
  const STUFEN = {
    1: { hilfe: 2500, teile: ['i*', '?.', '_.', String.raw`/^.\.`, '*.', '?.'] },
    2: { hilfe: 6000, teile: ['i*', '?.', '_*', String.raw`/^.\.`, 'b.', '?.', String.raw`//*.\\.`, '_.', '^.', '?.'] },
    3: { hilfe: 10000, teile: ['i*', '?.', '_._*', String.raw`TU*.\\.`, 'b.i*', '?.', String.raw`//^.\\.`, '_.b.', String.raw`/i.^.\.`, '?.', String.raw`TU^.\\.`, '?.'] },
  };
  const LAENDER = [
    { himmel: ['#5cc4f0', '#dff6f1'], fern: '#a6dcc4', nah: '#93d46a', gras: '#6cc24a', grasH: '#93dc68', erde: '#cf9159', erdeD: '#ab6f41', krone: ['#3f9e46', '#69bf52'], zier: [0, 5] },
    { himmel: ['#74c3e8', '#ffecce', '#d3edf3'], fern: '#f3cc97', nah: '#eeb35f', gras: '#e39a33', grasH: '#f6c257', erde: '#a9663f', erdeD: '#854c2e', krone: ['#d9582f', '#f08a3c'], zier: [3, 3] },
    { himmel: ['#7fb6ec', '#eef6fc'], fern: '#c5daf0', nah: '#dcebf8', gras: '#ffffff', grasH: '#ffffff', erde: '#8fabd3', erdeD: '#6f8cb8', krone: ['#3d8a72', '#5aa98a'], zier: [6, 6], winter: true },
  ];
  let reise = zufall(3);

  const B = 190, UNTEN = 640, HOCH = 100, SPRUNG = 105;
  const igel = wach => `<path d="M-62 0Q-74-34-56-50-52-72-32-70-18-88 0-76 20-86 30-68 48-62 48-40 58-18 46 0Z" fill="#7a5340"/><path d="M-50-34-60-46M-30-52-36-68M-8-58-8-76M14-52 20-68M-34-22-46-28M-12-34-16-48M8-30 12-44" stroke="#5a3a2e" stroke-width="6" stroke-linecap="round"/><path d="M14 0Q12-42 44-40 60-36 74-14 76-2 62 0Z" fill="#f3cfa4"/><circle cx="74" cy="-13" r="7" fill="#2b2440"/>${wach
    ? '<circle cx="44" cy="-22" r="5.500" fill="#2b2440"/><circle cx="42.500" cy="-24" r="1.800" fill="#fff"/><path d="M32-35 53-29M46-5Q53-12 61-6" fill="none" stroke="#2b2440" stroke-width="5" stroke-linecap="round"/>'
    : '<path d="M36-22Q43-15 50-22" fill="none" stroke="#2b2440" stroke-width="4" stroke-linecap="round"/>'}<circle cx="36" cy="-10" r="6" fill="#ff7d8f" opacity=".5"/><ellipse cx="-28" cy="-1" rx="13" ry="6" fill="#d9a878"/><ellipse cx="30" cy="-1" rx="13" ry="6" fill="#d9a878"/>${wach ? '' : '<g class="schaukelt"><path d="M66-62H84L66-42H84M92-96H116L92-68H116" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>'}`;
  // Grummelwolke über dem Igel
  const GRUMMEL = `<g class="plopp"><path d="M-8-104 0-84 12-106Z" fill="#fff"/><path d="M-62-122Q-84-150-54-164-48-196-14-186 14-208 36-184 72-186 68-156 88-134 58-120 40-98 8-108-28-98-62-122Z" fill="#fff"/><path d="M-42-146Q-32-168-22-146T-2-146 18-146 38-146 52-150" fill="none" stroke="#2b2440" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const STAMM = `<path d="M-52-62H40V0H-52Z" fill="#a9693c"/><path d="M-52-20H40V0H-52Z" fill="#8a5230"/><path d="M-36-48H10M-20-32H22M-40-12H-4" stroke="#7a4527" stroke-width="5" stroke-linecap="round"/><ellipse cx="42" cy="-31" rx="19" ry="31" fill="#f0cb95"/><ellipse cx="42" cy="-31" rx="11" ry="19" fill="none" stroke="#c98f55" stroke-width="4"/><circle cx="42" cy="-31" r="4" fill="#c98f55"/><path d="M-44-62Q-30-84-14-62Z" fill="#69bf52"/>`;
  const TRAMPOLIN = `<path d="M-20 0Q-14-20-20-38H20Q14-20 20 0Z" fill="#fff3dd"/><path d="M-72-34Q-66-62 0-62T72-34Q0-20-72-34Z" fill="#b06be0"/><path d="M72-34Q66-62 20-61 46-46 30-28 56-30 72-34Z" fill="#8f4cc4"/><g fill="#fff"><ellipse cx="-38" cy="-44" rx="10" ry="6"/><ellipse cx="-4" cy="-52" rx="9" ry="5"/><ellipse cx="34" cy="-43" rx="10" ry="6"/></g>`;
  const GESCHENK = `<rect x="-46" y="-42" width="92" height="84" rx="12" fill="#ffc933"/><path d="M20-42H34Q46-42 46-30V30Q46 42 34 42H20Z" fill="#eda417"/><path d="M-10-42H10V42H-10Z" fill="#ff5a4d"/><path d="M0-42Q-40-72-36-44-20-38 0-42 20-38 36-44 40-72 0-42Z" fill="#ff5a4d" stroke="#cf3a35" stroke-width="4" stroke-linejoin="round"/>`;
  const BURG = `<path d="M-92 0V-84H-70V-68H-50V-84H-28V0Z" fill="#f7cf85"/><path d="M28 0V-84H50V-68H70V-84H92V0Z" fill="#dda94f"/><path d="M-46 0V-128H-26V-112H-10V-128H10V-112H26V-128H46V0Z" fill="#ffe2a6"/><path d="M22 0V-114H26V-128H46V0Z" fill="#efc478"/><path d="M-20 0V-32Q-20-56 0-56T20-32V0Z" fill="#a9693c"/><circle cx="-60" cy="-40" r="8" fill="#ff9cc2"/><circle cx="60" cy="-40" r="8" fill="#ff9cc2"/><circle cx="0" cy="-88" r="9" fill="#4cc3e8"/>`;

  Insel.spiele.push({
    id: 'huepfpfad', titel: 'Hüpfpfad', zeichen: 'huepfen',
    ansage: () => 'Geh mit der Pfeiltaste nach rechts. Mit der Leertaste kannst du springen.',

    start(k) {
      const S = STUFEN[k.stufe], L = LAENDER[reise++ % LAENDER.length];
      const mag = Figuren.speise(Figuren.ARTEN[Insel.figur().art].mag);

      // --- Weg zusammenstecken ---
      let h = 0;
      const felder = [...('.*.' + mische(S.teile).join('') + '.Z')].map(z => {
        h += { '/': 1, U: 2, '\\': -1 }[z] || 0;
        return { z, h, sperre: 'ib_'.includes(z) };
      });
      const n = felder.length, mitteX = i => (i + .5) * B, oben = i => UNTEN - felder[i].h * HOCH;
      const breite = n * B;

      // --- Himmel und Hügel, die langsamer mitziehen ---
      neu(k.buehne, `<defs><linearGradient id="luft" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-60" y2="620"><stop stop-color="${L.himmel[0]}"/>${L.himmel[2] ? `<stop offset=".55" stop-color="${L.himmel[2]}"/>` : ''}<stop offset="1" stop-color="${L.himmel[1]}"/></linearGradient></defs>
        <rect x="-1600" y="-1600" width="4800" height="4200" fill="url(#luft)"/><circle cx="1330" cy="230" r="96" fill="#fff" opacity=".35"/><circle cx="1330" cy="230" r="66" fill="#ffe07a"/>`);
      const huegel = (y, b, hh, farbe) => {
        let d = `M-2400 2600V${y}`;
        for (let x = -2400; x < breite + 3200; x += b) d += `q${b / 2} ${-hh * (1 + (x / b & 1))} ${b} 0`;
        return `<path d="${d}V2600Z" fill="${farbe}"/>`;
      };
      const baum = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${L.winter
        ? `<path d="M-12 0V-40H12V0Z" fill="#8a5230"/><path d="M-80-30 0-130 80-30Z" fill="${L.krone[0]}"/><path d="M-64-88 0-180 64-88Z" fill="${L.krone[1]}"/><path d="M-46-146 0-230 46-146Q20-160 0-146-20-160-46-146Z" fill="#fff"/>`
        : `<path d="M-14 0Q-6-50-12-110H12Q8-50 18 0Z" fill="#8a5230"/><path d="M-92-120Q-110-180-54-190-34-250 18-228 82-240 88-180 116-130 66-104-10-84-92-120Z" fill="${L.krone[0]}"/><path d="M-92-120Q-110-180-54-190-34-250 18-228 40-190 0-172 6-130-40-120-60-108-92-120Z" fill="${L.krone[1]}"/>`}</g>`;
      const wolken = Array.from({ length: Math.ceil(breite / 1500) + 3 }, (_, i) => `<path transform="translate(${-500 + i * 560} ${150 + i % 3 * 55}) scale(${.8 + i % 2 * .35})" d="M-90 20Q-120-20-70-34-50-84 4-64 50-90 74-44 122-36 104 10 96 22 80 22H-74Z" fill="#fff" opacity=".9"/>`).join('');
      const fern = neu(k.buehne, wolken + huegel(520, 560, 110, L.fern));
      const nah = neu(k.buehne, huegel(610, 720, 80, L.nah) + Array.from({ length: Math.ceil(breite / 700) + 5 }, (_, i) => baum(-700 + i * 430 + zufall(120), 610, .8 + zufall(4) / 10)).join(''));

      // --- Boden: gleich hohe Felder hängen zusammen, nur freie Kanten sind rund ---
      const welt = neu(k.buehne, '');
      let boden = '';
      const hoehe = i => i < 0 ? 0 : i >= n ? 0 : felder[i].z === '_' ? -9 : felder[i].h;
      for (let i = 0; i < n; i++) if (felder[i].z === '_') boden += `<path d="M${i * B - 30} 712q20-14 42 0t42 0 42 0 42 0 42 0 42 0V2600H${i * B - 30}Z" fill="#2fb2c8"/><path d="M${i * B + 40} 750q14-10 28 0t28 0" stroke="#c4f3ee" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      for (let a = -12; a < n + 12;) {
        const hh = hoehe(a);
        let e = a + 1;
        while (e < n + 12 && hoehe(e) === hh) e++;
        if (hh > -9) {
          const x1 = a * B, x2 = e * B, y = UNTEN - hh * HOCH, l = hoehe(a - 1) < hh ? 30 : 0, r = hoehe(e) < hh ? 30 : 0;
          const form = (y2) => `M${x1} ${y2}V${y + l}Q${x1} ${y} ${x1 + l} ${y}H${x2 - r}Q${x2} ${y} ${x2} ${y + r}V${y2}Z`;
          let saum = `M${x1} ${y + 34}V${y + l}Q${x1} ${y} ${x1 + l} ${y}H${x2 - r}Q${x2} ${y} ${x2} ${y + r}V${y + 34}`;
          for (let x = x2; x > x1; x -= B / 4) saum += `q${-B / 8} 26 ${-B / 4} 0`;
          let steine = '';
          for (let x = x1 + 40; x < x2 - 30; x += 95) steine += `<ellipse cx="${x + zufall(40)}" cy="${y + 85 + zufall(60)}" rx="${9 + zufall(8)}" ry="8" fill="${L.erdeD}" opacity=".55"/>`;
          boden += `<path d="${form(2600)}" fill="${L.erde}"/>${r ? `<path d="M${x2 - 24} ${y + 32}H${x2}V2600H${x2 - 24}Z" fill="${L.erdeD}"/>` : ''}${steine}<path d="${saum}Z" fill="${L.gras}"/><path d="M${x1 + l + 6} ${y + 9}H${x2 - r - 6}" stroke="${L.grasH}" stroke-width="9" stroke-linecap="round"/>`;
        }
        a = e;
      }
      neu(welt, boden);

      // --- Dinge am Weg ---
      felder.forEach((f, i) => {
        const x = mitteX(i), y = oben(i);
        if ('.*'.includes(f.z) && zufall(2)) neu(welt, `<g transform="scale(.62)">${Figuren.schatz(L.zier[zufall(2)])}</g>`, { x: x + 62 - 124 * zufall(2), y: y - 26 });
        if (f.z === 'i') f.ding = neu(welt, `<g>${igel(false)}</g>`, { x: x - 6, y: y + 3 });
        if (f.z === 'b') f.ding = neu(welt, `<g>${STAMM}</g>`, { x, y: y + 4 });
        if (f.z === 'T') f.ding = neu(welt, `<g>${TRAMPOLIN}</g>`, { x, y: y + 2 });
        if (f.z === '?') f.kiste = neu(welt, `<g>${GESCHENK}</g>`, { x, y: y - 305 });
        if ('*^_'.includes(f.z)) f.essen = neu(welt, `<g class="schaukelt"><g transform="scale(.8)">${mag}</g></g>`, { x, y: y - (f.z === '*' ? 62 : 235) });
      });
      const zx = mitteX(n - 1);
      neu(welt, `<path d="M0-120V-330" stroke="#8a5230" stroke-width="10" stroke-linecap="round"/>`, { x: zx + 90, y: UNTEN });
      const fahne = neu(welt, '<g class="schaukelt"><path d="M4-30Q44-52 84-26 60-2 84 18 44 0 4 24Z" fill="#ff5a4d"/></g>', { x: zx + 90, y: UNTEN - 170 });
      fahne.style.transition = 'transform .9s ease-out';
      neu(welt, BURG, { x: zx + 90, y: UNTEN + 4 });

      // --- Figur, und die Küken, die ihr nachlaufen ---
      const kuekenEbene = neu(welt, '');
      const held = Insel.figurAuf(welt, Insel.figur(), mitteX(0), oben(0), .74);
      const schatten = held.g.firstElementChild;
      held.schau(1);
      let i = 0, blick = 1, beschaeftigt = false, danach = null, amZiel = false, noten = 0;
      const wo = { x: mitteX(0), y: oben(0) }, spur = [0], kueken = [];
      const fluege = new Set();
      // Bogenflug von hier nach dort; `hoch` ist die Höhe des Bogens
      const fliege = (ding, x, y, hoch, dauer, dann) => fluege.add({ ding, x0: ding.x, y0: ding.y, x, y, hoch, dauer, t: 0, dann });
      wo.setze = (x, y) => held.setze(x, y);

      const folgen = () => kueken.forEach((q, j) => {
        const ziel = spur[Math.max(0, spur.length - 2 - j)];
        if (q.feld === ziel) return;
        const weit = Math.abs(q.feld - ziel);
        q.feld = ziel;
        fliege(q, mitteX(ziel), oben(ziel) - 34, weit > 1 || oben(ziel) !== q.y + 34 ? 120 : 30, .34 + weit * .1);
      });
      const nimmEssen = j => {
        const f = felder[j];
        if (!f?.essen) return;
        f.essen.remove(); f.essen = null;
        ton.taste(noten++);
      };

      // --- Tasten im Bild: leuchten mit und lassen sich anklicken ---
      const tasten = {};
      const pfeil = r => `<path d="M0-30 25 4H10V28H-10V4H-25Z" transform="rotate(${r})" fill="#ff5a4d"/>`;
      for (const [taste, x, w, bild] of [['ArrowLeft', 440, 104, pfeil(270)], ['ArrowRight', 560, 104, pfeil(90)], [' ', 900, 480, '<path d="M-60 16Q0-58 60 16" fill="none" stroke="#ff5a4d" stroke-width="12" stroke-linecap="round" stroke-dasharray="1 21"/><path d="M42 4 62 24 74-2Z" fill="#ff5a4d" stroke="#ff5a4d" stroke-width="6" stroke-linejoin="round"/>']]) {
        const g = neu(k.buehne, `<g><rect x="${-w / 2}" y="-40" width="${w}" height="98" rx="24" fill="#17405a"/><rect class="kappe" x="${-w / 2}" y="-50" width="${w}" height="98" rx="24" fill="#fff"/>${bild}</g>`, { x, y: 822, klasse: 'tastbar' });
        tasten[taste] = g;
        k.hoere(g, 'pointerdown', () => druecke(taste));
      }
      const leuchte = taste => {
        const kappe = tasten[taste].querySelector('.kappe');
        kappe.setAttribute('fill', '#ffc933');
        k.nach(220, () => kappe.setAttribute('fill', '#fff'));
      };
      let hilfe;
      const stille = () => { k.halt(hilfe); Object.values(tasten).forEach(g => g.firstElementChild.removeAttribute('class')); };
      const springenNoetig = r => { const z = felder[i + r]; return !!z && (z.sperre || z.h > felder[i].h); };
      const winke = () => {
        const t = felder[i].kiste || springenNoetig(1) ? ' ' : 'ArrowRight';
        tasten[t].firstElementChild.setAttribute('class', 'pocht');
      };
      const warte = () => { stille(); hilfe = k.nach(S.hilfe, winke); };

      // --- Laufen und Springen ---
      const lande = () => {
        nimmEssen(i);
        if (i === n - 1) { ankommen(); return; }
        beschaeftigt = false;
        const t = danach; danach = null;
        if (t) druecke(t); else { held.tut('atmet'); warte(); }
      };
      const gehe = (ziel, hoch, dauer) => {
        i = ziel; spur.push(i);
        fliege(wo, mitteX(i), oben(i), hoch, dauer, lande);
        k.nach(120, folgen);
      };
      // Wer den Igel anstupst, weckt ihn: Er dreht sich um, grummelt und trippelt davon.
      const weckeIgel = (f, feld) => {
        if (f.wach) return;
        f.wach = true;
        const q = { x: mitteX(feld), y: oben(feld) + 3, setze: (x, y) => Insel.setze(f.ding, x, y) };
        const zeige = (richtung, klasse, wolke) => { f.ding.innerHTML = `${wolke}<g class="${klasse}"><g transform="scale(${richtung} 1)">${igel(true)}</g></g>`; };
        const zurFigur = () => Math.sign(wo.x - q.x) || -1;
        k.nach(180, () => { ton.grummel(); zeige(zurFigur(), 'nein', GRUMMEL); });
        k.nach(1300, () => {
          const weg = -zurFigur();
          zeige(weg, 'laeuft', '');
          // Der Weg ist frei, die Figur kann jetzt einfach weitergehen
          f.sperre = false; f.z = '.';
          if (!beschaeftigt && !amZiel) { stille(); winke(); }
          const hoeheBei = j => felder[j] ? oben(j) + 3 : UNTEN + 3;
          let j = feld;
          const trippel = () => {
            if (Math.abs(j - feld) > 10) { f.ding.remove(); f.ding = null; return; }
            const von = j;
            do j += weg; while (felder[j]?.sperre);
            const huepfer = Math.abs(j - von) > 1 || hoeheBei(j) < hoeheBei(von);
            fliege(q, mitteX(j), hoeheBei(j), huepfer ? 130 : 12, .26 * Math.abs(j - von) + (huepfer ? .1 : 0), trippel);
          };
          trippel();
        });
      };
      const stupse = ziel => {
        // Hier geht es nur springend weiter: anhalten, die Leertaste winkt
        ton.boing();
        const f = felder[ziel];
        if (f?.z === 'i') weckeIgel(f, ziel);
        else if (f?.ding) {
          f.ding.firstElementChild.setAttribute('class', 'nein');
          k.nach(520, () => f.ding.firstElementChild.removeAttribute('class'));
        }
        fliege(wo, wo.x + blick * 22, wo.y, 8, .12, () => fliege(wo, mitteX(i), oben(i), 0, .16, () => {
          beschaeftigt = false; danach = null; held.tut('atmet');
          stille(); if (felder[ziel]) winke();
        }));
      };
      function druecke(taste) {
        if (amZiel) return;
        if (beschaeftigt) { danach = taste; return; }
        beschaeftigt = true;
        stille(); leuchte(taste);
        if (taste !== ' ') {
          blick = taste === 'ArrowRight' ? 1 : -1;
          held.schau(blick);
          const ziel = i + blick;
          if (!felder[ziel] || springenNoetig(blick)) { stupse(ziel); return; }
          held.tut('laeuft'); ton.schritt();
          gehe(ziel, felder[ziel].h < felder[i].h ? 40 : 0, .32);
          return;
        }
        const f = felder[i];
        held.tut('');
        ton.huepf();
        if (f.z === 'T') { f.ding.firstElementChild.setAttribute('class', 'plopp'); k.nach(520, () => f.ding.firstElementChild.removeAttribute('class')); }
        if (springenNoetig(blick)) {
          const vor = felder[i + blick];
          if (vor.sperre) {
            const drueber = i + blick;
            k.nach(300, () => nimmEssen(drueber));
            gehe(i + 2 * blick, 165, .66);
          } else gehe(i + blick, vor.h - f.h > 1 ? 170 : SPRUNG, vor.h - f.h > 1 ? .75 : .5);
          return;
        }
        // Nichts im Weg: auf der Stelle hochspringen
        if (f.kiste) k.nach(240, () => oeffneKiste(f));
        else if (f.z === '^') k.nach(240, () => nimmEssen(i));
        fliege(wo, wo.x, wo.y, f.z === 'T' ? 190 : SPRUNG, .5, lande);
      }
      const oeffneKiste = f => {
        const x = mitteX(i), y = oben(i) - 305;
        f.kiste.remove(); f.kiste = null;
        ton.plopp(); k.nach(350, ton.pling);
        neu(welt, '<g class="ring"><circle r="110" fill="none" stroke="#fff" stroke-width="14" stroke-dasharray="26 30"/></g>', { x, y });
        const q = { x, y, feld: -1, g: neu(kuekenEbene, `<g class="atmet">${Figuren.kueken(kueken.length + 1)}</g>`) };
        q.setze = (x, y) => Insel.setze(q.g, x, y, .9);
        q.setze(x, y);
        kueken.push(q);
        folgen();
      };
      const ankommen = () => {
        amZiel = true; stille();
        Insel.setze(fahne, zx + 90, UNTEN - 300);
        held.tut('huepft');
        kueken.forEach(q => q.g.firstElementChild.setAttribute('class', 'huepft'));
        ton.pling();
        k.nach(1900, k.fertig);
      };

      let kamera = 0;
      k.jedesBild(dt => {
        for (const f of [...fluege]) {
          f.t = Math.min(1, f.t + dt / f.dauer);
          f.ding.x = f.x0 + (f.x - f.x0) * f.t;
          f.ding.y = f.y0 + (f.y - f.y0) * f.t - f.hoch * 4 * f.t * (1 - f.t);
          f.ding.setze(f.ding.x, f.ding.y);
          // Der Schatten verschwindet, solange die Figur in der Luft ist
          if (f.ding === wo) schatten.setAttribute('opacity', .2 * Math.max(0, 1 - f.hoch * 4 * f.t * (1 - f.t) / 50));
          if (f.t === 1) { fluege.delete(f); f.dann?.(); }
        }
        const soll = Math.max(0, Math.min(breite - 1370, wo.x - 600));
        kamera += (soll - kamera) * Math.min(1, dt * 4);
        Insel.setze(welt, -kamera, 0); Insel.setze(nah, -kamera * .5, 0); Insel.setze(fern, -kamera * .2, 0);
      });
      k.hoere(window, 'keydown', e => {
        const taste = e.key === 'ArrowUp' ? ' ' : e.key;
        if (!tasten[taste]) return;
        // Festhalten läuft weiter, springt und stupst aber nicht dauernd
        if (e.repeat && (beschaeftigt || taste === ' ' || springenNoetig(taste === 'ArrowRight' ? 1 : -1))) return;
        druecke(taste);
      });
      warte();
    },
  });
}
