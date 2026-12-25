// Buchstabenboot: Das Wort auf der Tastatur tippen, dann segelt das Boot weiter.
{
  const { neu, setze, mische, ton, stand } = Insel;

  // Wörter und ihre Bilder. Neue Wörter hier eintragen.
  const essen = s => `<g transform="scale(1.900)">${Figuren.speise(s)}</g>`;
  const tier = a => `<g transform="translate(0 95) scale(.78)">${Figuren.tier({ art: a })}</g>`;
  const WOERTER = {
    1: [['EIS', () => essen('eis')], ['DINO', () => tier('dino')], ['HASE', () => tier('hase')], ['FISCH', () => essen('fisch')]],
    2: [['KATZE', () => tier('katze')], ['FUCHS', () => tier('fuchs')], ['HONIG', () => essen('honig')], ['BLATT', () => essen('blatt')], ['FISCH', () => essen('fisch')], ['HASE', () => tier('hase')]],
    3: [['FROSCH', () => tier('frosch')], ['PINGUIN', () => tier('pinguin')], ['EINHORN', () => tier('einhorn')], ['MELONE', () => essen('melone')], ['KAROTTE', () => essen('karotte')]],
  };
  const PRO_RUNDE = 3;
  // Nach so vielen Millisekunden leuchtet die gesuchte Taste
  const HILFE = { 1: 0, 2: 4000, 3: 9000 };
  const REIHEN = ['QWERTZUIOPÜ', 'ASDFGHJKLÖÄ', 'YXCVBNM'];
  const FARBEN = ['#ff6b57', '#ffc933', '#4cc3e8', '#8ed160', '#ff9cc2', '#c79bf2'];

  const nurBuchstaben = name => [...name.toUpperCase()].map(z => REIHEN.join('').includes(z) ? z : z.normalize('NFD')[0]).filter(z => REIHEN.join('').includes(z)).join('');

  Insel.spiele.push({
    id: 'buchstabenboot', titel: 'Buchstabenboot', zeichen: 'abc',
    ansage: stufe => stufe === 1 ? 'Drück auf der Tastatur den Buchstaben, der leuchtet.' : 'Such die Buchstaben auf der Tastatur.',

    start(k) {
      const name = nurBuchstaben(stand.name || '');
      const woerter = mische(WOERTER[k.stufe]).slice(0, PRO_RUNDE);
      if (name && k.stufe < 3) woerter[0] = [name, () => `<g transform="translate(0 95) scale(.78)">${Figuren.tier(Insel.figur())}</g>`];

      neu(k.buehne, `<defs>
          <linearGradient id="rosig" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-60" y2="460"><stop stop-color="#5cc4f0"/><stop offset=".6" stop-color="#c9ecf5"/><stop offset="1" stop-color="#ffe9d6"/></linearGradient>
          <linearGradient id="see" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="455" y2="900"><stop stop-color="#3fbfd0"/><stop offset="1" stop-color="#0c7a9d"/></linearGradient></defs>
        <rect x="-1600" y="-1600" width="4800" height="2060" fill="url(#rosig)"/>
        <g fill="#fff" opacity=".85"><path d="M1160 210Q1130 170 1180 156 1200 106 1254 126 1300 100 1324 146 1372 154 1354 200 1346 212 1330 212H1176Z"/><path d="M660 170Q640 144 674 134 690 100 726 114 760 98 776 128 808 134 796 164 790 172 780 172H672Z"/></g>
        <path d="M1240 460Q1330 390 1440 420 1540 360 1700 460Z" fill="#8fc9c8"/>
        <rect x="-1600" y="455" width="4800" height="2200" fill="url(#see)"/>`);

      const boot = neu(k.buehne, '');
      neu(k.buehne, `<path d="M-1600 545${'q40-26 80 0t80 0'.repeat(30)}V2600H-1600Z" fill="#1c9fbb"/><path d="M-1600 562${'q40-26 80 0t80 0'.repeat(30)}V2600H-1600Z" fill="#148fae"/>`);
      const tafel = neu(k.buehne, '');

      // --- Tastatur ---
      const tasten = {};
      REIHEN.forEach((reihe, r) => [...reihe].forEach((z, i) => {
        const g = neu(k.buehne, `<g><rect x="-45" y="-34" width="90" height="84" rx="18" fill="#0a4f69"/><rect class="kappe" x="-45" y="-42" width="90" height="84" rx="18" fill="#fff"/><text y="18" font-size="50">${z}</text></g>`,
          { x: 300 + r * 28 + i * 100, y: 640 + r * 100, klasse: 'tastbar' });
        tasten[z] = g;
        k.hoere(g, 'pointerdown', () => tippe(z));
      }));
      const faerbe = (z, farbe) => tasten[z].querySelector('.kappe').setAttribute('fill', farbe);

      let nr = -1, wort = '', stelle = 0, felder = [], hilfe, bereit = false;

      const zeigeStelle = () => {
        felder.forEach((f, i) => f.firstElementChild.setAttribute('class', i === stelle ? 'pocht' : ''));
        k.halt(hilfe);
        hilfe = k.nach(HILFE[k.stufe], () => { faerbe(wort[stelle], '#ffc933'); tasten[wort[stelle]].firstElementChild.setAttribute('class', 'pocht'); });
      };
      const ruhe = z => { faerbe(z, '#fff'); tasten[z].firstElementChild.removeAttribute('class'); };

      const naechstesWort = () => {
        const [w, bild] = woerter[++nr];
        wort = w; stelle = 0; bereit = true;
        // Das Boot kommt mit dem neuen Bild von links
        boot.style.transition = 'none';
        setze(boot, -420, 560);
        boot.innerHTML = `<g class="schaukelt"><path d="M-10-60V-430" stroke="#8a5230" stroke-width="18" stroke-linecap="round"/><path d="M-10-436-74-458-10-480Z" fill="#ff5a4d"/>
          <path d="M8-420Q270-390 250-110 130-130 8-110Z" fill="#fff"/><path d="M8-420Q270-390 250-110L214-114Q230-350 8-420Z" fill="#dcebf0"/>
          <g transform="translate(108 -240)">${bild()}</g>
          <g transform="translate(-130 -62) scale(.8)">${Figuren.tier(Insel.figur())}</g>
          <path d="M-270-90H290Q264 36 180 50H-170Q-248 30-270-90Z" fill="#d9574a"/><path d="M290-90Q264 36 180 50H90Q210 10 230-90Z" fill="#b8413c"/><path d="M-270-90H290L280-54H-262Z" fill="#fff"/></g>`;
        k.nach(40, () => { boot.style.transition = 'transform 1.2s ease-out'; setze(boot, 330, 560); });

        tafel.replaceChildren();
        const platz = Math.min(132, 850 / w.length), s = platz / 132;
        const mitte = 1090;
        neu(tafel, `<path d="M${mitte - platz * w.length / 2 - 20} 252Q${mitte} 282 ${mitte + platz * w.length / 2 + 20} 252" fill="none" stroke="#8a5230" stroke-width="8" stroke-linecap="round"/>`);
        felder = [...w].map((z, i) => {
          const t = (i - (w.length - 1) / 2) / (w.length / 2);
          const g = neu(tafel, `<g><path class="fahne" d="M-58 0H58V116L0 150-58 116Z" fill="#fff"/><text y="92" font-size="92" style="opacity:.45">${z}</text></g>`);
          setze(g, mitte + (i - (w.length - 1) / 2) * platz, 268 - Math.abs(t) * 10, s);
          return g;
        });
        zeigeStelle();
      };

      function tippe(z) {
        if (!bereit || !tasten[z]) return;
        const richtig = wort[stelle];
        if (z !== richtig) {
          ton.boing(); Insel.sag(z);
          tasten[z].firstElementChild.setAttribute('class', 'nein');
          k.nach(520, () => { if (z !== wort[stelle] || !bereit) tasten[z].firstElementChild.removeAttribute('class'); });
          return;
        }
        k.halt(hilfe);
        ton.taste(stelle); Insel.sag(z);
        ruhe(z);
        faerbe(z, '#8ed160');
        k.nach(260, () => { if (wort[stelle] !== z || !bereit || HILFE[k.stufe]) faerbe(z, '#fff'); });
        const feld = felder[stelle];
        feld.querySelector('.fahne').setAttribute('fill', FARBEN[stelle % FARBEN.length]);
        feld.querySelector('text').style.opacity = 1;
        stelle++;
        if (stelle < wort.length) { zeigeStelle(); return; }
        // Wort fertig: vorlesen, dann weitersegeln
        bereit = false;
        felder.forEach(f => f.firstElementChild.setAttribute('class', 'huepft'));
        // Den eigenen Namen kann keine Aufnahme kennen, dafür gibt es ein Lob
        const ganz = nr === 0 && name && k.stufe < 3 ? 'Super gemacht!' : wort[0] + wort.slice(1).toLowerCase();
        k.nach(700, () => { ton.pling(); Insel.sag(ganz); });
        k.nach(2100, () => { boot.style.transition = 'transform 1.4s ease-in'; setze(boot, 2300, 560); });
        k.nach(3500, () => nr + 1 < woerter.length ? naechstesWort() : k.fertig());
      }
      k.hoere(window, 'keydown', e => {
        if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        const z = e.key.toUpperCase();
        if (z.length === 1) tippe(z);
      });
      naechstesWort();
    },
  });
}
