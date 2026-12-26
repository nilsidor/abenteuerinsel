// Die Insel (Startbild) und das Aussuchen der Figur.
{
  const { $, stand, neu } = Insel;

  // Wo steht was? steh = der Eingang. Wer dort ankommt, kann mit der Leertaste hinein.
  const ORTE = {
    labyrinth:      { x: 335, y: 500, steh: [345, 610] },
    seifenblasen:   { x: 520, y: 775, steh: [425, 790] },
    picknick:       { x: 1120, y: 520, steh: [1000, 600] },
    buchstabenboot: { x: 1345, y: 765, steh: [1140, 735] },
    huepfpfad:      { x: 930, y: 772, steh: [745, 700] },
  };
  const HAUSTUER = [800, 485];
  // Welcher Pfeil führt von wo nach wo? Jeder zeigt in die Richtung, in die die Figur dann läuft:
  //   Labyrinth    – Hütte     – Picknick
  //   Seifenblasen – Hüpfpfad  – Buchstabenboot
  const WEGE = {
    start:          { ArrowLeft: 'labyrinth', ArrowRight: 'picknick', ArrowUp: 'huette', ArrowDown: 'huepfpfad' },
    huette:         { ArrowLeft: 'labyrinth', ArrowRight: 'picknick', ArrowDown: 'huepfpfad' },
    labyrinth:      { ArrowRight: 'huette', ArrowDown: 'seifenblasen' },
    picknick:       { ArrowLeft: 'huette', ArrowRight: 'buchstabenboot', ArrowDown: 'buchstabenboot' },
    seifenblasen:   { ArrowRight: 'huepfpfad', ArrowUp: 'labyrinth' },
    huepfpfad:      { ArrowLeft: 'seifenblasen', ArrowRight: 'buchstabenboot', ArrowUp: 'huette' },
    buchstabenboot: { ArrowLeft: 'huepfpfad', ArrowUp: 'picknick' },
  };
  // Zwischenpunkte, damit die Figur nicht durch Eimer oder Stufen läuft
  const KURVEN = {
    'huepfpfad seifenblasen': [[700, 690], [440, 712]],
    'buchstabenboot huepfpfad': [[1085, 672], [790, 668]],
  };
  const BILDER = {
    labyrinth: `<ellipse cy="26" rx="185" ry="48" fill="#5aa644"/><path d="M-160 20V-78Q-160-96-140-96H140Q160-96 160-78V20Z" fill="#2f8a4a"/><path d="M-160-30V-78Q-160-96-140-96H140Q160-96 160-78V-30Q130-14 106-32 80-12 54-32 26-12 0-32-26-12-54-32-80-12-106-32-130-14-160-30Z" fill="#48ab5b"/><path d="M-52 24V-54Q-52-108 0-108T52-54V24Z" fill="#2f8a4a"/><path d="M-36 26V-50Q-36-88 0-88T36-50V26Z" fill="#1d5f3a"/><path d="M-36 26 -14-26H14L36 26Z" fill="#f6d68f"/><g fill="#ff9cc2"><circle cx="-120" cy="-62" r="9"/><circle cx="-84" cy="-78" r="7"/><circle cx="96" cy="-66" r="9"/><circle cx="134" cy="-48" r="7"/><circle cx="-134" cy="-14" r="7"/><circle cx="78" cy="-6" r="8"/></g>`,
    seifenblasen: `<ellipse cy="30" rx="80" ry="18" fill="#d9a95a" opacity=".6"/><path d="M-46-24H46L36 32Q0 42-36 32Z" fill="#ff6b57"/><path d="M46-24 36 32Q18 38 8 37L20-24Z" fill="#d9463f"/><ellipse cy="-24" rx="46" ry="13" fill="#d8f6ff"/><path d="M10-28 42-88" stroke="#ffc933" stroke-width="9" stroke-linecap="round"/><circle cx="52" cy="-108" r="23" fill="#d8f6ff80" stroke="#ffc933" stroke-width="9"/><g fill="#ffffff55" stroke="#fff" stroke-width="4"><circle cx="-34" cy="-78" r="30"/><circle cx="6" cy="-134" r="20"/><circle cx="-76" cy="-128" r="15"/><circle cx="104" cy="-60" r="17"/></g><g fill="#fff"><circle cx="-44" cy="-89" r="7"/><circle cx="0" cy="-141" r="5"/><circle cx="-81" cy="-133" r="4"/></g>`,
    picknick: `<path d="M20 0Q42-70 24-150H66Q60-60 88 0Z" fill="#a9693c"/><path d="M50-150H66Q60-60 88 0H60Q42-60 50-150Z" fill="#8a5230"/><path d="M-64-150Q-96-216-30-238-10-300 54-284 124-304 142-240 204-214 170-154 128-118 66-136-14-108-64-150Z" fill="#3f9e46"/><path d="M-64-150Q-96-216-30-238-10-300 54-284 104-296 122-250 60-262 40-214-20-216-24-160-50-140-64-150Z" fill="#69bf52"/><g fill="#ff5a4d"><circle cx="0" cy="-176" r="11"/><circle cx="86" cy="-198" r="11"/><circle cx="130" cy="-166" r="11"/><circle cx="50" cy="-240" r="11"/></g><path d="M-150 0-104-44H34L4 0Z" fill="#fff"/><path d="M-150 0-104-44H-80L-122 0ZM-92 0-54-44H-28L-62 0ZM-32 0-4-44H18L-6 0ZM-137-13-122-28H24L13-13Z" fill="#ff5a4d" opacity=".75"/><path d="M-92-22-86-54H-34L-28-22Z" fill="#d9964a"/><path d="M-82-54Q-60-96-38-54" fill="none" stroke="#a9693c" stroke-width="8"/><path d="M-94-54H-26V-44H-94Z" fill="#f0b566"/>`,
    buchstabenboot: `<g class="schaukelt"><path d="M-6-20V-210" stroke="#8a5230" stroke-width="12" stroke-linecap="round"/><path d="M8-196Q128-150 104-44H8Z" fill="#fff"/><path d="M8-196Q128-150 104-44H66Q86-130 8-196Z" fill="#dcebf0"/><path d="M-20-176Q-90-110-94-50H-20Z" fill="#ffc933"/><path d="M-6-210-54-226-6-240Z" fill="#ff5a4d"/><path d="M34-72 53-128 72-72M41-90H65" fill="none" stroke="#ff5a4d" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M-128-34H128Q112 30 66 34H-74Q-116 24-128-34Z" fill="#d9574a"/><path d="M-128-34H128L122-14H-122Z" fill="#fff"/><circle cx="-54" cy="8" r="10" fill="#8fdcf5"/><circle cx="0" cy="8" r="10" fill="#8fdcf5"/><circle cx="54" cy="8" r="10" fill="#8fdcf5"/></g><path d="M-160 30Q-140 16-120 30T-80 30-40 30 0 30 40 30 80 30 120 30 160 30V52H-160Z" fill="#2fb2c8"/>`,
    huepfpfad: `<ellipse cy="26" rx="142" ry="20" fill="#d9a95a" opacity=".6"/><path d="M-130 28V-8Q-130-22-116-22H-46V28ZM-18 28V-46Q-18-60-4-60H48V28ZM48 28V-86Q48-100 62-100H116Q130-100 130-86V28Z" fill="#cf9159"/><path d="M116-90H130V28H116ZM-60-14H-46V28H-60Z" fill="#ab6f41"/><path d="M-130 0V-8Q-130-22-116-22H-60Q-46-22-46-8V0Q-60 12-74 0-88 12-102 0-116 12-130 0ZM-18-38V-46Q-18-60-4-60H48V-38Q36-26 26-38 14-26 4-38-8-26-18-38ZM48-78V-86Q48-100 62-100H116Q130-100 130-86V-78Q116-66 102-78 88-66 76-78 62-66 48-78Z" fill="#5fb63c"/><path d="M-100-40Q-66-124-8-76" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 19"/><path d="M76-100V-146" stroke="#8a5230" stroke-width="8" stroke-linecap="round"/><path d="M80-146Q102-156 124-142 110-130 124-118 102-126 80-114Z" fill="#ff5a4d"/>`,
  };
  // Hier tauchen nacheinander die Fundstücke auf.
  const PLAETZE = [
    [600, 540], [720, 745], [560, 415], [215, 655], [1105, 665], [1300, 480], [250, 745], [770, 800],
    [930, 415], [340, 690], [1100, 790], [1255, 400], [690, 560], [410, 740], [345, 800], [890, 560],
    [690, 680], [1245, 590], [660, 420], [700, 845],
  ];
  const wolke = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="zieht"><path d="M-90 20Q-120-20-70-34-50-84 4-64 50-90 74-44 122-36 104 10 96 22 80 22H-74Z" fill="#fff"/><path d="M-90 20Q-60 2-20 8T104 6Q96 22 80 22H-74Z" fill="#d6eef7"/></g></g>`;
  const LANDSCHAFT = `
    <defs>
      <linearGradient id="him" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-60" y2="330"><stop stop-color="#5cc4f0"/><stop offset="1" stop-color="#c9f1f7"/></linearGradient>
      <linearGradient id="mee" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="328" y2="1000"><stop stop-color="#5fd3dc"/><stop offset=".45" stop-color="#1fa3bf"/><stop offset="1" stop-color="#0c7a9d"/></linearGradient>
      <linearGradient id="wie" x2="0" y2="1"><stop stop-color="#a5dc6b"/><stop offset="1" stop-color="#6fbf4f"/></linearGradient>
    </defs>
    <rect x="-1600" y="-1600" width="4800" height="1930" fill="url(#him)"/>
    <circle cx="190" cy="185" r="105" fill="#ffe58a" opacity=".6"/><circle cx="190" cy="185" r="72" fill="#ffd23f"/>
    ${wolke(480, 130, .9)}${wolke(1250, 110, 1.1)}${wolke(-260, 210, 1)}${wolke(1850, 200, .9)}
    <path d="M1340 332Q1420 270 1500 292 1560 240 1640 332Z" fill="#86c9d3"/><path d="M-200 332Q-80 262 60 332Z" fill="#86c9d3"/>
    <rect x="-1600" y="328" width="4800" height="2200" fill="url(#mee)"/>
    <g stroke="#d5f7f7" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"><path d="M30 400q18-14 36 0t36 0M1450 420q18-14 36 0t36 0M-240 560q18-14 36 0t36 0M1700 600q18-14 36 0t36 0M20 800q18-14 36 0t36 0M1500 560q18-14 36 0t36 0"/></g>
    <path d="M90 640Q50 470 260 410 420 330 690 340 900 270 1160 340 1420 370 1420 540 1440 680 1180 740 1060 890 760 912 520 950 340 850 130 800 90 640Z" fill="#c4f3ee"/>
    <path d="M112 632Q80 480 280 424 430 348 690 356 900 290 1150 356 1396 384 1396 536 1410 664 1160 722 1040 870 755 890 520 926 352 830 150 780 112 632Z" fill="#e9b764"/>
    <path d="M112 618Q80 470 280 414 430 338 690 346 900 280 1150 346 1396 374 1396 520 1410 646 1160 702 1040 850 755 870 520 906 352 810 150 760 112 618Z" fill="#ffe2a6"/>
    <path d="M170 590Q140 470 310 420 450 352 690 362 900 298 1140 362 1340 390 1336 510 1330 610 1130 640 900 660 760 700 560 690 420 680 210 690 170 590Z" fill="url(#wie)"/>
    <path d="M560 440Q640 268 790 268T1010 440Q900 480 780 470T560 440Z" fill="#86cb5a"/><path d="M560 440Q640 268 790 268 700 330 690 462 620 456 560 440Z" fill="#a9df72"/>
    <g fill="none" stroke="#ffe2a6" stroke-width="42" stroke-linecap="round"><path d="M800 560Q600 660 370 590M800 560Q780 720 660 770M800 560Q900 640 1010 590M800 560Q960 720 1150 725M800 560V470"/></g>
    <path d="M1150 710 1262 760 1240 792 1126 738Z" fill="#b97b4c"/><path d="M1126 738 1240 792V812L1126 758Z" fill="#8a5230"/><path d="M1180 723 1156 752M1210 737 1186 767M1240 750 1214 780" stroke="#8a5230" stroke-width="4"/>`;
  const HUETTE = `<g transform="translate(800 440)"><ellipse cy="6" rx="110" ry="18" fill="#5aa644"/><path d="M-72 4V-74H72V4Z" fill="#ffe9c4"/><path d="M34 4V-74H72V4Z" fill="#eac58c"/><path d="M-104-64Q-62-96-40-150 0-176 40-150 62-96 104-64 0-44-104-64Z" fill="#e9b04c"/><path d="M104-64Q62-96 40-150 20-164 6-163 22-100 52-58 80-59 104-64Z" fill="#c98a30"/><path d="M-24 4V-34Q-24-56 0-56T24-34V4Z" fill="#a9693c"/><circle cx="12" cy="-22" r="4" fill="#ffd257"/><circle cx="-48" cy="-34" r="13" fill="#6fcbe8" stroke="#fff" stroke-width="5"/></g>`;

  // Die Fahne auf dem Hügel, mit dem Namen des Kindes
  const wessen = () => {
    const n = stand.name.trim();
    if (!n) return '';
    const gross = n[0].toUpperCase() + n.slice(1);
    return gross + (/(s|ß|x|z|ce)$/i.test(gross) ? '’' : 's'); // Miras, aber Felix’
  };
  const FAHNE = `<path d="M0 190V-120" stroke="#8a5230" stroke-width="13" stroke-linecap="round"/><circle cy="-126" r="13" fill="#ffc933"/>
    <g class="schaukelt"><path d="M6-108Q90-140 180-114T372-120L336-46 372 28Q270 58 180 34T6 40Z" fill="#ff5a4d"/><path d="M6 18Q90-14 180 12T362 8L372 28Q270 58 180 34T6 40Z" fill="#dc413c"/><text style="fill:#fff"></text><text style="fill:#fff">Abenteuerinsel</text></g>`;
  const beschrifte = () => {
    const texte = $('buehne').querySelectorAll('.fahnenmast text');
    if (!texte.length) return;
    const name = wessen(), [oben, unten] = texte;
    const setze = (t, y, px) => { t.setAttribute('x', 172); t.setAttribute('y', y); t.setAttribute('font-size', px); };
    oben.textContent = name;
    setze(oben, -44, Math.min(68, 520 / Math.max(1, name.length)));
    setze(unten, name ? 2 : -20, name ? 38 : 43);
  };

  const schild = (text, y, zeichen) => {
    const w = text.length * 14 + (zeichen ? 92 : 46);
    return `<g class="schild" transform="translate(0 ${y})"><rect x="${-w / 2}" y="-26" width="${w}" height="52" rx="26" fill="#fff"/>${zeichen ? `<g transform="translate(${-w / 2 + 12} -20) scale(.85)">${Figuren.zeichen[zeichen]}</g>` : ''}<text x="${zeichen ? 22 : 0}" y="9" font-size="27">${text}</text></g>`;
  };
  const knopf = (k, g, name, tu) => {
    g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', name);
    k.hoere(g, 'click', tu);
    k.hoere(g, 'keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); tu(); } });
  };

  let gesehen = stand.schaetze;
  let platz = [800, 570]; // hier steht die Figur, auch nach der Rückkehr aus einem Spiel
  Insel.karte = k => {
    neu(k.buehne, LANDSCHAFT);
    neu(k.buehne, FAHNE, { x: 690, y: 175, klasse: 'fahnenmast' });
    beschrifte();
    const huette = neu(k.buehne, `<g class="bild" style="transform-origin:800px 440px">${HUETTE}</g>`, { klasse: 'ort' });

    const anzahl = Math.min(stand.schaetze, PLAETZE.length);
    for (let i = 0; i < anzahl; i++) {
      // Ist die Insel voll, ersetzen neue Fundstücke die ältesten.
      const nr = i + PLAETZE.length * Math.floor((stand.schaetze - 1 - i) / PLAETZE.length);
      const g = neu(k.buehne, `<g>${Figuren.schatz(nr)}</g>`);
      Insel.setze(g, ...PLAETZE[i], .8);
      if (nr >= gesehen) { g.firstElementChild.setAttribute('class', 'plopp'); g.firstElementChild.style.animationDelay = '.4s'; k.nach(450, Insel.ton.pling); }
    }
    gesehen = stand.schaetze;

    let lauf = null, held; // lauf = { punkte, tempo, rein }: unterwegs, mit rein geht es am Ende gleich hinein
    const verkleiden = () => { if (!lauf) { Insel.ton.klick(); waehlen(); } };
    const tueren = [{ id: 'huette', steh: HAUSTUER, g: huette, name: 'Figur aussuchen', rein: verkleiden }];
    for (const spiel of Insel.spiele) {
      const o = ORTE[spiel.id];
      if (!o) continue;
      const g = neu(k.buehne, `<g class="bild">${BILDER[spiel.id]}</g>${schild(spiel.titel, 70, spiel.zeichen)}`, { x: o.x, y: o.y, klasse: 'ort' });
      // Unsichtbare Fläche dahinter, damit kein Klick durch eine Lücke im Bild fällt
      const r = g.getBBox(), flaeche = document.createElementNS(g.namespaceURI, 'rect');
      for (const [n, w] of Object.entries({ x: r.x, y: r.y, width: r.width, height: r.height, fill: 'transparent' })) flaeche.setAttribute(n, w);
      g.prepend(flaeche);
      const rein = () => { if (!lauf) { Insel.ton.pling(); platz = [x, y]; Insel.oeffne(spiel); } };
      tueren.push({ id: spiel.id, steh: o.steh, g, name: spiel.titel, rein });
      // Mit der Maus: anklicken, die Figur läuft von selbst hin
      knopf(k, g, spiel.titel, () => {
        if (lauf?.rein) return;
        Insel.ton.pling();
        const weg = Math.hypot(o.steh[0] - x, o.steh[1] - y);
        lauf = { punkte: [o.steh], tempo: Math.max(300, weg / .9), rein };
        danach = null;
      });
    }
    let [x, y] = platz, danach = null;
    held = Insel.figurAuf(k.buehne, Insel.figur(), x, y, .72);
    held.g.classList.add('ort');
    knopf(k, held.g, 'Figur aussuchen', verkleiden);
    k.hoere(huette, 'click', verkleiden);

    // --- Pfeiltasten: Einmal drücken, und die Figur läuft bis zum nächsten Ort in dieser Richtung ---
    const TEMPO = 430;
    const PFEILE = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 0, ArrowUp: 0 };
    const gehe = taste => {
      const von = nah?.id ?? 'start', nach = tueren.find(t => t.id === WEGE[von][taste]);
      held.schau(PFEILE[taste]);
      if (!nach) { // Hier geht es nicht weiter: nur kurz wackeln
        Insel.ton.boing();
        held.tut('nein');
        k.nach(500, () => { if (!lauf) held.tut('atmet'); });
        return;
      }
      const kurve = KURVEN[`${von} ${nach.id}`] || [...KURVEN[`${nach.id} ${von}`] || []].reverse();
      lauf = { punkte: [...kurve, nach.steh], tempo: TEMPO, taste };
    };
    const blase = neu(k.buehne, '<g class="pocht"><path d="M-14 24H14L0 42Z" fill="#fff"/><rect x="-92" y="-32" width="184" height="60" rx="22" fill="#fff"/><rect x="-74" y="-16" width="148" height="30" rx="9" fill="#ffc933" stroke="#17405a" stroke-width="5"/></g>');
    blase.style.pointerEvents = 'none';
    let nah = null, erstes = true, geht = false, taktUhr = 0;
    const schauNach = () => {
      const t = lauf ? null : tueren.find(t => Math.hypot(t.steh[0] - x, t.steh[1] - y) < 5) || null;
      if (t !== nah) {
        nah?.g.classList.remove('nah');
        t?.g.classList.add('nah');
        nah = t;
        if (t && !erstes) { Insel.ton.klick(); Insel.sag(t.name); }
      }
      erstes = false;
      blase.style.display = nah ? '' : 'none';
      if (nah) Insel.setze(blase, x, y - (Insel.figur().art === 'hase' ? 262 : 232));
    };
    const gesperrt = () => !$('wahl').hidden || $('eltern').open;
    k.hoere(window, 'keydown', e => {
      if (gesperrt() || e.ctrlKey || e.metaKey || e.altKey) return;
      const leer = e.key === ' ' || e.key === 'Enter';
      if (e.repeat || !(leer || e.key in PFEILE)) return; // Festhalten zählt nur einmal, so läuft niemand vorbei
      if (leer && e.target.closest?.('button,[role=button]')) return;
      if (!leer) document.activeElement?.blur?.();
      // Wer unterwegs schon weiterdrückt, bekommt den Wunsch nach der Ankunft erfüllt.
      // Noch einmal derselbe Pfeil ist meist Ungeduld und zählt nicht.
      if (lauf) { if (!lauf.rein && e.key !== lauf.taste) danach = leer ? ' ' : e.key; }
      else if (!leer) gehe(e.key);
      else nah?.rein();
    });

    k.jedesBild(dt => {
      if (gesperrt()) danach = null;
      const vx = x;
      if (lauf) {
        let rest = lauf.tempo * dt;
        while (rest > 0 && lauf.punkte.length) {
          const [zx, zy] = lauf.punkte[0], l = Math.hypot(zx - x, zy - y);
          if (l <= rest) { [x, y] = [zx, zy]; lauf.punkte.shift(); } else { x += (zx - x) / l * rest; y += (zy - y) / l * rest; }
          rest -= l;
        }
        held.schau(Math.abs(x - vx) > .5 ? x - vx : 0);
        held.setze(x, y);
        if ((taktUhr -= dt) <= 0) { Insel.ton.schritt(); taktUhr = .3; }
      }
      if (!!lauf !== geht) { geht = !!lauf; held.tut(geht ? 'laeuft' : 'atmet'); taktUhr = 0; }
      if (lauf && !lauf.punkte.length) {
        const { rein } = lauf;
        lauf = null; geht = false; held.tut('atmet');
        platz = [x, y];
        if (rein) { rein(); return; }
        schauNach();
        const wunsch = danach;
        danach = null;
        if (wunsch === ' ') nah?.rein(); else if (wunsch) gehe(wunsch);
        return;
      }
      schauNach();
    });
  };

  // ---------- Figur aussuchen ----------
  let entwurf;
  const dekobild = { nichts: '<path d="M-24-24 24 24M24-24-24 24" stroke="#a9c3cf" stroke-width="10" stroke-linecap="round"/>' };
  const malen = (huepfen) => {
    $('spiegelbild').innerHTML = Figuren.svg(`<ellipse cx="0" cy="0" rx="90" ry="16" fill="#e0ac5c"/><g class="${huepfen ? 'plopp' : ''}"><g class="atmet">${Figuren.tier(entwurf)}</g></g>`, '-150 -305 300 330');
    const auswahl = [['arten', 'art'], ['farben', 'farbe'], ['dekos', 'deko']];
    for (const [id, feld] of auswahl) for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.wert === entwurf[feld]);
    $('farben').firstElementChild.firstElementChild.style.background = Figuren.ARTEN[entwurf.art].f;
  };
  const nimm = (feld, wert, name) => { entwurf[feld] = wert; Insel.ton.plopp(); Insel.sag(name); malen(true); };
  const reihe = (id, feld, eintraege) => {
    $(id).innerHTML = eintraege.map(([wert, name, bild]) => `<button data-wert="${wert}" aria-label="${name}">${bild}</button>`).join('');
    [...$(id).children].forEach((b, i) => b.onclick = () => nimm(feld, eintraege[i][0], eintraege[i][1]));
  };
  reihe('arten', 'art', Object.entries(Figuren.ARTEN).map(([id, a]) => [id, a.name, Figuren.svg(Figuren.tier({ art: id }), `-110 ${{ hase: -292, einhorn: -268 }[id] ?? -240} 220 ${({ hase: 292, einhorn: 268 }[id] ?? 240) + 6}`)]));
  reihe('farben', 'farbe', Object.entries(Figuren.FARBEN).map(([id, f]) => [id, Figuren.FARBNAMEN[id], `<span style="background:${f}"></span>`]));
  reihe('dekos', 'deko', Object.entries(Figuren.DEKOS).map(([id, name]) => [id, name,
    dekobild[id] ? Figuren.svg(dekobild[id], '-50 -50 100 100') : Figuren.svg(Figuren.dekoAllein(id), Figuren.dekoRahmen(id))]));

  function waehlen() {
    entwurf = { ...Insel.figur() };
    malen(false);
    $('leiste').hidden = true;
    $('wahl').hidden = false;
    Insel.sag('Wer möchtest du sein?');
  }
  $('los').insertAdjacentHTML('beforeend', Figuren.zeichen.los);
  $('los').onclick = () => {
    stand.figur = entwurf;
    Insel.merken();
    Insel.ton.pling();
    $('wahl').hidden = true;
    $('leiste').hidden = false;
    Insel.heim();
    Insel.sag('Willkommen auf der Abenteuerinsel!', 'Wohin möchtest du? Lauf mit den Pfeiltasten.');
  };
  // Pfeiltasten wandern auch hier durch die Auswahl.
  $('wahl').addEventListener('keydown', e => {
    const r = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!r) return;
    const alle = [...$('wahl').querySelectorAll('button')], i = alle.indexOf(document.activeElement);
    alle[(i + r + alle.length) % alle.length].focus();
  });

  // ---------- Für Eltern ----------
  let sicher = false;
  $('einstellen').onclick = () => {
    $('kindname').value = stand.name; $('mitton').checked = stand.ton; $('mitstimme').checked = stand.stimme;
    $('stimmhinweis').hidden = Insel.hatStimme();
    sicher = false; $('leeren').textContent = 'Insel leer räumen';
    $('eltern').showModal();
  };
  $('kindname').oninput = e => { stand.name = e.target.value.trim(); Insel.merken(); beschrifte(); };
  $('mitton').onchange = e => { stand.ton = e.target.checked; Insel.merken(); };
  $('mitstimme').onchange = e => { stand.stimme = e.target.checked; Insel.merken(); };
  $('leeren').onclick = () => {
    if (!sicher) { sicher = true; $('leeren').textContent = 'Wirklich alles wegräumen?'; return; }
    stand.schaetze = gesehen = 0; stand.stufen = {}; Insel.merken();
    $('leeren').textContent = 'Erledigt'; Insel.heim();
  };
  $('elternzu').onclick = () => $('eltern').close();
  $('eltern').addEventListener('close', () => document.activeElement?.blur?.()); // sonst öffnet die Leertaste sie erneut

  Insel.heim();
  if (!stand.figur) waehlen();
}
