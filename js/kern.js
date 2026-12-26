// Der Kern: merkt sich Figur und Fundstücke, macht Töne, spricht,
// startet und beendet Spiele und feiert, wenn eines geschafft ist.

const Insel = { spiele: [] };
{
  const $ = id => document.getElementById(id);
  const NS = 'http://www.w3.org/2000/svg';
  Insel.$ = $;

  // ---------- Merken ----------
  const SCHLUESSEL = 'abenteuerinsel';
  const stand = Insel.stand = { figur: null, name: '', ton: true, stimme: true, stufen: {}, schaetze: 0 };
  try { Object.assign(stand, JSON.parse(localStorage.getItem(SCHLUESSEL)) || {}); } catch { /* ohne Speicher spielen */ }
  Insel.merken = () => { try { localStorage.setItem(SCHLUESSEL, JSON.stringify(stand)); } catch { /* dann eben nicht */ } };
  Insel.figur = () => stand.figur || { art: 'fuchs', farbe: 'echt', deko: 'nichts' };

  // ---------- Zeichnen ----------
  const buehne = $('buehne');
  Insel.neu = (eltern, bild, { x, y, klasse } = {}) => {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = bild;
    if (klasse) g.setAttribute('class', klasse);
    if (x !== undefined) Insel.setze(g, x, y);
    eltern.append(g);
    return g;
  };
  Insel.setze = (g, x, y, s = 1) => { g.style.transform = `translate(${x}px,${y}px) scale(${s})`; };
  // Eine Figur: außen steht der Ort, innen läuft die Bewegung.
  Insel.figurAuf = (eltern, aussehen, x, y, s = 1) => {
    const g = Insel.neu(eltern, `<ellipse cy="-1" rx="62" ry="13" fill="#17405a" opacity=".2"/><g class="atmet">${Figuren.tier(aussehen)}</g>`);
    Insel.setze(g, x, y, s);
    const innen = g.lastElementChild, tier = innen.querySelector('.tier');
    // Gezeichnet zeigt der Schwanz nach rechts. Wer nach rechts läuft, wird gespiegelt: Schwanz hinten.
    const schau = dx => { if (dx) tier.style.transform = dx > 0 ? 'scaleX(-1)' : ''; };
    return { g, innen, schau, tut: k => innen.setAttribute('class', k), setze: (x, y, s2 = s) => Insel.setze(g, x, y, s2) };
  };
  Insel.punkt = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(buehne.getScreenCTM().inverse());
  Insel.zufall = n => Math.floor(Math.random() * n);
  Insel.mische = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Insel.zufall(i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Töne ----------
  let ac;
  const klang = (hz, nach = 0, dauer = .16, form = 'sine', laut = .16, bis = hz) => {
    if (!stand.ton) return;
    try {
      ac ??= new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + nach, o = ac.createOscillator(), g = ac.createGain();
      o.type = form;
      o.frequency.setValueAtTime(hz, t);
      o.frequency.exponentialRampToValueAtTime(bis, t + dauer);
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(laut, t + .012);
      g.gain.exponentialRampToValueAtTime(.0001, t + dauer);
      o.connect(g).connect(ac.destination);
      o.start(t); o.stop(t + dauer + .02);
    } catch { /* kein Ton möglich */ }
  };
  Insel.ton = {
    schritt: () => klang(330, 0, .07, 'triangle', .1, 260),
    boing: () => klang(170, 0, .2, 'sine', .2, 90),
    huepf: () => klang(260, 0, .22, 'triangle', .16, 620),
    grummel: () => [150, 125, 160, 118, 135, 95].forEach((h, i) => klang(h, i * .13, .15, 'sawtooth', .11, h * .78)),
    plopp: () => klang(420, 0, .1, 'sine', .22, 980),
    pling: () => { klang(880, 0, .16); klang(1320, .08, .24); },
    mampf: () => [0, .13, .26].forEach(t => klang(240, t, .08, 'square', .05, 150)),
    klick: () => klang(600, 0, .05, 'triangle', .1),
    taste: i => klang(392 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26][i % 12] / 12), 0, .25, 'triangle', .18),
    fanfare: () => [523, 659, 784, 1047, 784, 1047].forEach((h, i) => klang(h, i * .13, i > 4 ? .6 : .2, 'triangle', .16)),
  };

  // ---------- Stimme ----------
  const sprecher = window.speechSynthesis;
  const deutsche = () => {
    const v = (sprecher?.getVoices() || []).filter(v => /^de/i.test(v.lang));
    return v.find(v => v.localService) || v[0];
  };
  sprecher?.getVoices();
  Insel.hatStimme = () => Object.keys(aufnahmen).length > 0 || !!deutsche();
  // Aufgenommene Ansagen (js/stimme.js) klingen überall gleich gut.
  // Nur was dort fehlt, etwa ein neu eingetragenes Wort, spricht der Browser.
  const aufnahmen = typeof Stimme === 'object' ? Stimme : {};
  const abspieler = new Audio();
  Insel.hatAufnahme = text => text in aufnahmen;
  Insel.sag = (...teile) => {
    sprecher?.cancel();
    abspieler.pause();
    if (!stand.stimme) return;
    if (teile.every(Insel.hatAufnahme)) {
      const naechster = () => {
        const t = teile.shift();
        if (!t) return;
        abspieler.src = 'stimme/' + aufnahmen[t];
        abspieler.play().catch(() => { /* erst nach dem ersten Klick erlaubt */ });
      };
      abspieler.onended = naechster;
      naechster();
      return;
    }
    const v = deutsche();
    if (!v) return;
    const u = new SpeechSynthesisUtterance(teile.join(' '));
    u.voice = v; u.lang = v.lang; u.rate = .92; u.pitch = 1.12;
    sprecher.speak(u);
  };

  // ---------- Szenen: Insel oder Spiel ----------
  let schluss = null, jetzt = null, runden = 0;
  Insel.szene = (start) => {
    schluss?.();
    buehne.replaceChildren();
    const abbruch = new AbortController(), uhren = new Set();
    let bild = 0;
    schluss = () => { abbruch.abort(); uhren.forEach(clearTimeout); cancelAnimationFrame(bild); };
    const k = {
      buehne,
      nach: (ms, tu) => { const u = setTimeout(() => { uhren.delete(u); tu(); }, ms); uhren.add(u); return u; },
      halt: u => { clearTimeout(u); uhren.delete(u); },
      hoere: (ziel, was, tu) => ziel.addEventListener(was, tu, { signal: abbruch.signal }),
      jedesBild: tu => {
        let alt = performance.now();
        const r = t => { const dt = Math.min(50, Math.max(0, t - alt)) / 1000; alt = t; bild = requestAnimationFrame(r); tu(dt, t / 1000); };
        bild = requestAnimationFrame(r);
      },
      fertig: () => feiern(),
    };
    start(k);
  };
  const leisteFuerSpiel = an => {
    $('heim').hidden = $('stufen').hidden = $('hoeren').hidden = !an;
    $('einstellen').hidden = an;
  };
  Insel.sageAn = text => { $('ansage').textContent = text; Insel.sag(text); };

  Insel.oeffne = spiel => {
    if (jetzt !== spiel) runden = 0;
    jetzt = spiel;
    const stufe = stand.stufen[spiel.id] || 1;
    $('fest').hidden = true;
    leisteFuerSpiel(true);
    $('stufen').innerHTML = [1, 2, 3].map(n => `<button aria-label="${['leicht', 'mittel', 'schwer'][n - 1]}" aria-pressed="${n === stufe}" class="${n === stufe + 1 && runden >= 3 ? 'winkt' : ''}">${'<i></i>'.repeat(n)}</button>`).join('');
    [...$('stufen').children].forEach((b, i) => b.onclick = () => {
      stand.stufen[spiel.id] = i + 1; runden = 0; Insel.merken(); Insel.ton.klick(); Insel.oeffne(spiel);
      b.blur();
    });
    document.activeElement?.blur?.();
    Insel.sageAn(spiel.ansage(stufe));
    Insel.szene(k => spiel.start(Object.assign(k, { stufe })));
  };
  Insel.heim = () => {
    jetzt = null;
    $('fest').hidden = true;
    leisteFuerSpiel(false);
    $('ansage').textContent = '';
    Insel.szene(Insel.karte);
  };

  // ---------- Feiern ----------
  const LOB = ['Geschafft!', 'Super gemacht!', 'Das hast du toll gemacht!', 'Toll!', 'Prima!'];
  function feiern() {
    runden++;
    const i = stand.schaetze++;
    Insel.merken();
    Insel.ton.fanfare();
    const lob = LOB[Insel.zufall(LOB.length)], fund = Figuren.schatzname(i);
    $('festbild').innerHTML = Figuren.svg(`<ellipse cx="300" cy="340" rx="280" ry="26" fill="#0d2c40" opacity=".5"/><g transform="translate(215 335) scale(1.150)"><g class="huepft">${Figuren.tier(Insel.figur())}</g></g><g transform="translate(440 205)"><circle r="92" fill="#fff"/><g class="plopp"><g transform="scale(1.500)">${Figuren.schatz(i)}</g></g></g>`, '0 0 600 370');
    $('festtext').textContent = `${lob} Für deine Insel gibt es ${fund}.`;
    $('konfetti').innerHTML = Array.from({ length: 36 }, () => `<i style="left:${Insel.zufall(100)}%;background:${['#ff5a4d', '#ffc933', '#4cc3e8', '#8ed160', '#ff9cc2'][Insel.zufall(5)]};animation-delay:-${(Math.random() * 3.2).toFixed(2)}s"></i>`).join('');
    $('fest').hidden = false;
    Insel.sag(lob, `Für deine Insel gibt es ${fund}.`);
    // Kurz warten, damit eine noch gedrückte Taste nichts auslöst.
    setTimeout(() => { if (!$('fest').hidden) $('nochmal').focus(); }, 900);
  }

  // ---------- Knöpfe der Leiste ----------
  const Z = Figuren.zeichen;
  $('heim').innerHTML = Z.haus; $('hoeren').innerHTML = Z.ohr; $('vollbild').innerHTML = Z.gross; $('einstellen').innerHTML = Z.rad;
  $('nochmal').insertAdjacentHTML('afterbegin', Z.nochmal);
  $('zurinsel').insertAdjacentHTML('afterbegin', Z.haus);
  $('heim').onclick = $('zurinsel').onclick = () => { Insel.ton.klick(); Insel.heim(); };
  $('nochmal').onclick = () => { Insel.ton.klick(); Insel.oeffne(jetzt); };
  $('hoeren').onclick = e => { Insel.sag($('ansage').textContent); e.currentTarget.blur(); };
  $('vollbild').hidden = !document.documentElement.requestFullscreen;
  $('vollbild').onclick = e => {
    e.currentTarget.blur();
    (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => { $('vollbild').hidden = true; });
  };

  // ---------- Kleine Hände: nichts darf aus Versehen stören ----------
  addEventListener('contextmenu', e => { if (!e.target.closest('dialog')) e.preventDefault(); });
  addEventListener('dragstart', e => e.preventDefault());
  addEventListener('keydown', e => {
    if ($('eltern').open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^Arrow|^ $|^PageUp|^PageDown|^Home$|^End$|^'$|^\/$|^Backspace$/.test(e.key) && !(e.key === ' ' && e.target.closest?.('button,[role=button]'))) e.preventDefault();
    if (e.key === 'Escape' && jetzt) Insel.heim();
    if (!$('fest').hidden && /^Arrow/.test(e.key)) (document.activeElement === $('nochmal') ? $('zurinsel') : $('nochmal')).focus();
  });
}
