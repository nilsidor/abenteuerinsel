// Alle Figuren und Dinge der Insel, gezeichnet als SVG.
// Tiere stehen mit den Füßen auf dem Punkt (0,0) und sind etwa 230 hoch.
// Speisen, Schätze und Küken haben ihre Mitte auf (0,0).

const Figuren = {};
{
  let nr = 0;
  const DUNKEL = '#2b2440';

  const misch = (a, b, t) => {
    const z = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const [x, y] = [z(a), z(b)];
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };
  const spiegel = s => s + `<g transform="scale(-1,1)">${s}</g>`;

  // ---------- Wen gibt es? ----------
  Figuren.ARTEN = {
    fuchs:   { name: 'Fuchs',    wen: 'den Fuchs',    f: '#f58a3c', mag: 'erdbeere' },
    hase:    { name: 'Hase',     wen: 'den Hasen',    f: '#e6cdb8', mag: 'karotte' },
    katze:   { name: 'Katze',    wen: 'die Katze',    f: '#93a3bd', mag: 'fisch' },
    baer:    { name: 'Bär',      wen: 'den Bären',    f: '#b97b4c', mag: 'honig' },
    frosch:  { name: 'Frosch',   wen: 'den Frosch',   f: '#7ccb54', mag: 'melone' },
    pinguin: { name: 'Pinguin',  wen: 'den Pinguin',  f: '#41608c', mag: 'eis' },
    dino:    { name: 'Dino',     wen: 'den Dino',     f: '#45c2a2', mag: 'blatt' },
    einhorn: { name: 'Einhorn',  wen: 'das Einhorn',  f: '#fff4fb', mag: 'torte' },
  };
  Figuren.FARBEN = {
    echt: null, rosa: '#ff9cc2', blau: '#6db8f2', gruen: '#8ed160', gelb: '#ffd14d', lila: '#b594ec',
  };
  Figuren.FARBNAMEN = { echt: 'wie in echt', rosa: 'rosa', blau: 'blau', gruen: 'grün', gelb: 'gelb', lila: 'lila' };
  Figuren.DEKOS = {
    nichts: 'nichts', krone: 'Krone', schleife: 'Schleife', strohhut: 'Strohhut',
    pirat: 'Piratentuch', brille: 'Brille', schal: 'Schal',
  };

  // ---------- Tier-Teile ----------
  const ohren = {
    fuchs: (f, d) => spiegel(`<path d="M-72-150-64-224Q-60-236-49-228L-12-188Z" fill="${f}"/><path d="M-65-196-64-224Q-60-236-49-228L-36-214Z" fill="${DUNKEL}"/><path d="M-60-166-57-196-32-184Z" fill="${misch(f, '#ffffff', .55)}"/>`),
    hase: (f) => spiegel(`<g transform="rotate(-9 -28 -180)"><ellipse cx="-30" cy="-228" rx="21" ry="58" fill="${f}"/><ellipse cx="-29" cy="-222" rx="11" ry="42" fill="#ffb3c1"/></g>`),
    katze: (f) => spiegel(`<path d="M-73-146-69-210Q-65-221-54-214L-14-186Z" fill="${f}"/><path d="M-62-168-61-198-34-182Z" fill="#ffb3c1"/>`),
    baer: (f, d) => spiegel(`<circle cx="-55" cy="-182" r="25" fill="${f}"/><circle cx="-54" cy="-180" r="14" fill="${misch(f, '#ffffff', .5)}"/>`),
    frosch: () => '',
    pinguin: (f) => `<path d="M-4-188Q-20-214-6-222-2-210 2-206 4-222 20-222 8-208 8-188Z" fill="${f}"/>`,
    dino: (f) => `<g fill="${misch(f, '#ff8a3c', .85)}"><path d="M-22-182Q-4-236 6-226L24-182Z"/><path d="M-62-162Q-62-212-48-208L-20-180Z"/><path d="M62-162Q62-212 48-208L20-180Z"/></g>`,
    einhorn: (f, d) => `<path d="M34-186Q104-184 98-110 96-60 72-44 84-96 58-130Z" fill="#7fc8f5"/><path d="M26-188Q88-176 84-112 82-76 64-58 70-104 48-134Z" fill="#c79bf2"/>` + spiegel(`<path d="M-62-162-66-206Q-60-214-52-208L-30-182Z" fill="${f}"/><path d="M-57-172-58-196-40-182Z" fill="#ffb3c1"/>`),
  };
  const schwanz = {
    fuchs: (f, d) => `<path d="M26-26Q86-10 104-62 112-98 84-116 88-76 56-66 34-58 26-26Z" fill="${d}"/><path d="M84-116Q112-98 104-62 96-74 84-78 90-96 84-116Z" fill="#fff6ea"/>`,
    hase: () => `<circle cx="46" cy="-24" r="17" fill="#fff"/>`,
    katze: (f, d) => `<path d="M34-22Q92-18 82-72 78-94 92-100" fill="none" stroke="${d}" stroke-width="17" stroke-linecap="round"/>`,
    baer: (f, d) => `<circle cx="46" cy="-24" r="12" fill="${d}"/>`,
    frosch: () => '', pinguin: () => '',
    dino: (f, d) => `<path d="M24-60Q60-20 112-34 88 4 20-4Z" fill="${d}"/>`,
    einhorn: () => `<path d="M34-34Q80-60 92-14 70-16 34-14Z" fill="#7fc8f5"/><path d="M34-28Q74-40 80-2 58-6 34-10Z" fill="#ff9cc2"/>`,
  };
  const maske = {
    fuchs: () => `<path d="M-80-128Q-34-142 0-104 34-142 80-128V-56H-80Z" fill="#fff6ea"/>`,
    hase: () => `<ellipse cx="0" cy="-98" rx="30" ry="21" fill="#fffaf5"/>`,
    katze: (f, d) => `<g stroke="${d}" stroke-width="8" stroke-linecap="round"><path d="M0-190V-168M-20-188-17-172M20-188 17-172"/></g><ellipse cx="0" cy="-97" rx="28" ry="20" fill="#fffaf5"/>`,
    baer: (f) => `<ellipse cx="0" cy="-99" rx="33" ry="25" fill="${misch(f, '#fff3dd', .75)}"/>`,
    frosch: (f) => `<ellipse cx="0" cy="-84" rx="58" ry="28" fill="${misch(f, '#ffffff', .4)}"/>`,
    pinguin: () => `<circle cx="-28" cy="-130" r="37" fill="#fff"/><circle cx="28" cy="-130" r="37" fill="#fff"/><ellipse cx="0" cy="-102" rx="52" ry="34" fill="#fff"/>`,
    dino: (f, d) => `<ellipse cx="0" cy="-88" rx="50" ry="27" fill="${misch(f, '#ffffff', .4)}"/><g fill="${d}"><circle cx="-56" cy="-154" r="7"/><circle cx="-44" cy="-168" r="5"/><circle cx="54" cy="-160" r="7"/></g>`,
    einhorn: () => `<ellipse cx="0" cy="-92" rx="42" ry="28" fill="#ffd5e4"/><path d="M4-198Q-52-190-60-146-30-150-16-172-10-156 6-150 28-170 20-198Z" fill="#ff9cc2"/><path d="M8-198Q-30-188-38-160-18-166-10-184-2-170 12-168 26-184 18-198Z" fill="#ffd76b"/>`,
  };
  const herzmund = `<path d="M-13-95Q-7-85 0-94 7-85 13-95" fill="none" stroke="${DUNKEL}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const nase = c => `<path d="M-10-109Q0-115 10-109 8-98 0-96-8-98-10-109Z" fill="${c}"/>`;
  const gesicht = {
    fuchs: () => nase(DUNKEL) + herzmund,
    hase: () => `<path d="M-6-92H6V-80Q0-76-6-80Z" fill="#fff" stroke="${DUNKEL}" stroke-width="2"/>` + nase('#ff7d95') + herzmund,
    katze: () => nase('#ff7d95') + herzmund + spiegel(`<path d="M-44-104-82-110M-44-97-80-94" stroke="${DUNKEL}" stroke-width="3" stroke-linecap="round"/>`),
    baer: () => nase(DUNKEL) + herzmund,
    frosch: () => `<path d="M-38-112Q0-74 38-112" fill="none" stroke="${DUNKEL}" stroke-width="5" stroke-linecap="round"/><circle cx="-7" cy="-124" r="2.6" fill="${DUNKEL}"/><circle cx="7" cy="-124" r="2.6" fill="${DUNKEL}"/>`,
    pinguin: () => `<path d="M-17-112Q0-124 17-112 8-94 0-92-8-94-17-112Z" fill="#ffa62e"/><path d="M-17-112Q0-104 17-112" fill="none" stroke="#d97a10" stroke-width="3"/>`,
    dino: () => `<circle cx="-11" cy="-106" r="3.4" fill="${DUNKEL}"/><circle cx="11" cy="-106" r="3.4" fill="${DUNKEL}"/><path d="M-26-92Q0-72 26-92" fill="none" stroke="${DUNKEL}" stroke-width="4.5" stroke-linecap="round"/><path d="M-15-86-10-76-5-82ZM15-86 10-76 5-82Z" fill="#fff"/>`,
    einhorn: () => `<circle cx="-12" cy="-101" r="3.2" fill="#c9708f"/><circle cx="12" cy="-101" r="3.2" fill="#c9708f"/><path d="M-13-90Q0-79 13-90" fill="none" stroke="${DUNKEL}" stroke-width="4" stroke-linecap="round"/>`,
  };
  const deko = {
    nichts: () => '',
    krone: y => `<path d="M-36 ${y}-42 ${y - 42}-19 ${y - 22} 0 ${y - 52} 19 ${y - 22} 42 ${y - 42} 36 ${y}Q0 ${y + 11}-36 ${y}Z" fill="#ffc933"/><path d="M12 ${y + 4} 19 ${y - 22} 42 ${y - 42} 36 ${y}Q24 ${y + 4} 12 ${y + 4}Z" fill="#eda417"/><circle cx="0" cy="${y - 13}" r="7" fill="#ff5a6e"/><circle cx="-22" cy="${y - 9}" r="5" fill="#4cc3e8"/><circle cx="22" cy="${y - 9}" r="5" fill="#4cc3e8"/>`,
    schleife: y => `<g transform="translate(40 ${y + 8}) rotate(18)"><path d="M0 0Q-38-34-42-8-40 24 0 0Z" fill="#ff5a78"/><path d="M0 0Q38-34 42-8 40 24 0 0Z" fill="#e63e62"/><circle r="11" fill="#ff8aa0"/></g>`,
    strohhut: y => `<ellipse cy="${y + 4}" rx="78" ry="16" fill="#e0ac4c"/><ellipse cx="-4" cy="${y}" rx="74" ry="14" fill="#f7d17c"/><path d="M-42 ${y}Q-44 ${y - 48} 0 ${y - 48} 44 ${y - 48} 42 ${y}Q0 ${y + 12}-42 ${y}Z" fill="#f9dc94"/><path d="M-43 ${y - 14}Q0 ${y - 1} 43 ${y - 14}L42 ${y}Q0 ${y + 12}-42 ${y}Z" fill="#ff6b57"/>`,
    pirat: y => `<path d="M-70 ${y + 40}Q-58 ${y - 12} 0 ${y - 12} 58 ${y - 12} 70 ${y + 40} 0 ${y + 8}-70 ${y + 40}Z" fill="#e8404a"/><g fill="#fff"><circle cx="-34" cy="${y + 11}" r="5"/><circle cx="-8" cy="${y + 1}" r="5"/><circle cx="20" cy="${y + 4}" r="5"/><circle cx="44" cy="${y + 18}" r="5"/></g><path d="M66 ${y + 30}Q102 ${y + 22} 98 ${y + 50} 84 ${y + 44} 68 ${y + 42}Z" fill="#c22b3a"/><path d="M66 ${y + 36}Q90 ${y + 56} 78 ${y + 74} 72 ${y + 56} 62 ${y + 46}Z" fill="#e8404a"/>`,
    brille: (y, a) => `<g fill="#ffffff55" stroke="#ff4f8b" stroke-width="7"><circle cx="${-a.x}" cy="${a.y}" r="22"/><circle cx="${a.x}" cy="${a.y}" r="22"/><path d="M${-a.x + 22} ${a.y}Q0 ${a.y - 8} ${a.x - 22} ${a.y}" fill="none"/></g>`,
    schal: () => `<path d="M-46-78Q0-54 46-78L48-58Q0-34-48-58Z" fill="#ff5a5f"/><path d="M14-56 40-60 46-14 22-10Z" fill="#dc3b48"/><path d="M-30-70-28-49M-6-64-5-44M20-66 22-46" stroke="#ffd76b" stroke-width="7"/>`,
  };

  // ---------- Ein ganzes Tier ----------
  Figuren.tier = ({ art = 'fuchs', farbe = 'echt', deko: d0 = 'nichts' } = {}) => {
    const A = Figuren.ARTEN[art] || Figuren.ARTEN.fuchs;
    if (!Figuren.ARTEN[art]) art = 'fuchs';
    const f = Figuren.FARBEN[farbe] || A.f;
    const d = misch(f, art === 'einhorn' && farbe === 'echt' ? '#b07fd0' : '#4a2560', .24);
    const bauch = art === 'pinguin' ? '#ffffff' : misch(f, '#fff8ea', .68);
    const fuss = art === 'pinguin' ? '#ffa62e' : art === 'fuchs' ? '#5a3550' : d;
    const auge = art === 'frosch' ? { x: 38, y: -184 } : { x: 31, y: -128 };
    const k = 'k' + ++nr, b = 'b' + nr;
    const augen = [-1, 1].map(s => `<g transform="translate(${s * auge.x} ${auge.y})">${art === 'frosch' ? '<circle r="20" fill="#fff"/>' : ''}<g class="lid"><ellipse rx="10.5" ry="13" fill="${DUNKEL}"/><circle cx="-3.5" cy="-5" r="4.4" fill="#fff"/><circle cx="4" cy="5" r="2.2" fill="#ffffffaa"/></g></g>`).join('');
    const beulen = art === 'frosch' ? `<circle cx="-38" cy="-182" r="31" fill="${f}"/><circle cx="38" cy="-182" r="31" fill="${d}"/><circle cx="35" cy="-184" r="29" fill="${f}"/>` : '';
    const oben = art === 'frosch' ? -190 : -184;
    const schmuck = (deko[d0] || deko.nichts)(oben, auge);
    const horn = art === 'einhorn' ? `<path d="M-13-184 2-262 17-184Q2-176-13-184Z" fill="#ffd257"/><path d="M8-180 2-262 17-184Z" fill="#f2ac2d"/><path d="M-9-202 13-210M-5-222 9-228" stroke="#fff3c4" stroke-width="5"/>` : '';
    return `<g class="tier">
      <clipPath id="${k}"><ellipse cy="-130" rx="78" ry="64"/></clipPath>
      <clipPath id="${b}"><path d="M-38-80C-60-40-54-2 0-2S60-40 38-80Z"/></clipPath>
      ${schwanz[art](f, d)}
      <ellipse cx="-24" cy="-4" rx="21" ry="11" fill="${fuss}"/><ellipse cx="24" cy="-4" rx="21" ry="11" fill="${fuss}"/>
      <g clip-path="url(#${b})"><rect x="-70" y="-90" width="140" height="95" fill="${d}"/><ellipse cx="-9" cy="-44" rx="54" ry="54" fill="${f}"/><ellipse cx="-2" cy="-28" rx="31" ry="34" fill="${bauch}"/></g>
      <g fill="${f}"><ellipse cx="-47" cy="-52" rx="12" ry="22" transform="rotate(24 -47 -52)"/><ellipse cx="47" cy="-52" rx="12" ry="22" transform="rotate(-24 47 -52)" fill="${d}"/></g>
      ${d0 === 'schal' ? schmuck : ''}
      ${ohren[art](f, d)}
      <g clip-path="url(#${k})"><rect x="-90" y="-200" width="180" height="140" fill="${d}"/><ellipse cx="-9" cy="-137" rx="80" ry="65" fill="${f}"/>${maske[art](f, d)}</g>
      ${beulen}
      <ellipse cx="-52" cy="-106" rx="12" ry="8" fill="#ff7d8f" opacity=".5"/><ellipse cx="52" cy="-106" rx="12" ry="8" fill="#ff7d8f" opacity=".5"/>
      ${gesicht[art]()}${augen}
      ${d0 !== 'schal' ? schmuck : ''}${horn}
    </g>`;
  };

  // Schmuck ohne Tier, für die Auswahlknöpfe
  Figuren.dekoAllein = id => deko[id](0, { x: 31, y: 0 });
  Figuren.dekoRahmen = id => ({ krone: '-50 -60 100 76', schleife: '-10 -32 100 84', strohhut: '-84 -56 168 84', pirat: '-80 -22 190 104', brille: '-64 -34 128 68', schal: '-58 -88 116 88' })[id];

  // ---------- Speisen ----------
  Figuren.SPEISEN = {
    erdbeere: { name: 'Erdbeere', wohin: 'zur Erdbeere', bild: `<path d="M0 44C-30 34-46-2-34-20-20-34 20-34 34-20 46-2 30 34 0 44Z" fill="#f2384a"/><path d="M0 44C30 34 46-2 34-20 30-24 24-27 18-28 26 0 16 30 0 44Z" fill="#cc2440"/><g fill="#ffe08a"><circle cx="-18" cy="-6" r="3"/><circle cx="2" cy="-10" r="3"/><circle cx="20" cy="-4" r="3"/><circle cx="-10" cy="12" r="3"/><circle cx="10" cy="12" r="3"/><circle cx="0" cy="28" r="3"/></g><path d="M0-22Q-14-14-32-22-18-36-6-34L-2-46H5L6-34Q20-36 32-22 14-14 0-22Z" fill="#5fb63c"/>` },
    karotte: { name: 'Karotte', wohin: 'zur Karotte', bild: `<g transform="rotate(28)"><path d="M-6-22Q-28-44-20-56-6-50 0-32 0-58 12-60 18-46 8-30 22-46 32-38 24-26 14-20 8-20Z" fill="#5fb63c"/><path d="M-19-20Q0-32 19-20 20 12 0 54-20 12-19-20Z" fill="#ff8a2b"/><path d="M8-25Q16-24 19-20 20 12 0 54 14 10 8-25Z" fill="#e06a14"/><path d="M-17-6H-5M-13 12H-3M4 2H16" stroke="#e06a14" stroke-width="4" stroke-linecap="round"/></g>` },
    fisch: { name: 'Fisch', wohin: 'zum Fisch', bild: `<path d="M22 0 50-24Q44 0 50 24Z" fill="#2c8fd1"/><path d="M-46 2Q-20-34 14-20 28-12 34 0 28 14 14 22-20 36-46 2Z" fill="#53b7f0"/><path d="M-46 2Q-20 36 14 22 28 14 34 0 0 22-46 2Z" fill="#2c8fd1"/><path d="M-10-26Q4-46 16-20Z" fill="#2c8fd1"/><circle cx="-24" cy="-4" r="7" fill="#fff"/><circle cx="-25" cy="-4" r="4" fill="${DUNKEL}"/><path d="M-4-10Q4 0-4 10M10-10Q18 0 10 10" fill="none" stroke="#bfe6fb" stroke-width="4" stroke-linecap="round"/>` },
    honig: { name: 'Honig', wohin: 'zum Honig', bild: `<path d="M-34-22Q-46 0-34 34-30 44 0 44 30 44 34 34 46 0 34-22Z" fill="#ffb92e"/><path d="M34-22Q46 0 34 34 30 44 8 44 28 16 18-22Z" fill="#e8951a"/><rect x="-37" y="-40" width="74" height="19" rx="8" fill="#f36f5b"/><path d="M-37-24V-14Q-30-4-23-14-17 6-10-14-4-6 0-14V-24Z" fill="#ffd76b"/><rect x="-24" y="2" width="44" height="26" rx="7" fill="#fff6dc"/><path d="M-2 24C-14 16-10 6-2 11 6 6 10 16-2 24Z" fill="#f36f5b"/>` },
    melone: { name: 'Melone', wohin: 'zur Melone', bild: `<path d="M-52-14H52Q48 40 0 40T-52-14Z" fill="#3f9e46"/><path d="M-46-14H46Q42 32 0 32T-46-14Z" fill="#e6f7c9"/><path d="M-40-14H40Q36 25 0 25T-40-14Z" fill="#ff5568"/><g fill="${DUNKEL}"><ellipse cx="-20" cy="-2" rx="3" ry="5"/><ellipse cx="0" cy="-2" rx="3" ry="5"/><ellipse cx="20" cy="-2" rx="3" ry="5"/><ellipse cx="-10" cy="11" rx="3" ry="5"/><ellipse cx="10" cy="11" rx="3" ry="5"/></g>` },
    eis: { name: 'Eis', wohin: 'zum Eis', bild: `<path d="M-23 0H23L2 50Q0 54-2 50Z" fill="#e9a94f"/><path d="M-15 0 9 32M5 0 15 16M15 0-9 32M-5 0-15 16" stroke="#c9832c" stroke-width="3"/><circle cx="-14" cy="-10" r="19" fill="#ff9cc2"/><circle cx="14" cy="-10" r="19" fill="#9fdcc0"/><circle cy="-30" r="20" fill="#fff0c2"/><circle cx="4" cy="-50" r="7" fill="#f2384a"/><circle cx="-7" cy="-36" r="4" fill="#fff"/>` },
    blatt: { name: 'Blatt', wohin: 'zum Blatt', bild: `<path d="M-40 42Q-52-20 4-40 30-48 46-44 50 0 28 22 4 46-28 28Z" fill="#6cc24a"/><path d="M-28 28Q4 46 28 22 50 0 46-44Z" fill="#46a03a"/><path d="M-44 48Q-14 8 34-32M-16 14-20-8M2-4 2-24M-10 8 14 12M8-10 30-8" fill="none" stroke="#d9f2b4" stroke-width="4" stroke-linecap="round"/>` },
    torte: { name: 'Törtchen', wohin: 'zum Törtchen', bild: `<path d="M-32 4H32L24 44H-24Z" fill="#6db8f2"/><path d="M-20 4-16 44M0 4V44M20 4 16 44" stroke="#3f93d6" stroke-width="5"/><path d="M-40 6Q-46-14-26-16-24-34-6-34 0-48 10-44 6-36 14-32 30-28 28-15 46-12 40 6 0 14-40 6Z" fill="#ff9cc2"/><path d="M40 6Q46-12 28-15 30-28 14-32 24-8 6 11 24 10 40 6Z" fill="#ee75a8"/><g fill="#fff"><circle cx="-22" cy="-4" r="4"/><circle cx="-6" cy="-20" r="4"/><circle cx="8" cy="-4" r="4"/></g><circle cx="2" cy="-46" r="8" fill="#f2384a"/>` },
  };
  Figuren.speise = id => Figuren.SPEISEN[id].bild;

  // ---------- Küken ----------
  const kuekenfarben = ['#ffd84d', '#ff9cc2', '#8fd8f7', '#b8e07a', '#ffb066', '#cfa8f5'];
  Figuren.kueken = i => {
    const f = kuekenfarben[i % kuekenfarben.length], d = misch(f, '#7a3a50', .22);
    return `<path d="M-10 28V38M10 28V38" stroke="#f28a1c" stroke-width="5" stroke-linecap="round"/><path d="M-3-28Q-10-42-1-44 0-36 3-34 6-42 12-40 8-34 6-28Z" fill="${f}"/><circle r="31" fill="${d}"/><circle cx="-3" cy="-3" r="28" fill="${f}"/><g class="fluegel"><ellipse cx="-29" cy="4" rx="9" ry="15" transform="rotate(20 -29 4)" fill="${d}"/><ellipse cx="29" cy="4" rx="9" ry="15" transform="rotate(-20 29 4)" fill="${d}"/></g><circle cx="-11" cy="-6" r="4.6" fill="${DUNKEL}"/><circle cx="11" cy="-6" r="4.6" fill="${DUNKEL}"/><circle cx="-12.500" cy="-8" r="1.700" fill="#fff"/><circle cx="9.500" cy="-8" r="1.700" fill="#fff"/><path d="M-8 1Q0-4 8 1 4 9 0 10-4 9-8 1Z" fill="#f28a1c"/>`;
  };

  // ---------- Schätze, die auf der Insel erscheinen ----------
  const bluete = (a, b) => `<path d="M0 44Q-4 20 0 0" stroke="#3f9e46" stroke-width="6" fill="none"/><path d="M0 34Q-22 32-24 14-4 14 0 34Z" fill="#5fb63c"/>${[0, 72, 144, 216, 288].map(w => `<ellipse cx="0" cy="-27" rx="12" ry="16" fill="${a}" transform="rotate(${w} 0 -10)"/>`).join('')}<circle cy="-10" r="10" fill="${b}"/>`;
  const SCHAETZE = [
    ['eine rote Blume', bluete('#ff5a6e', '#ffd84d')],
    ['einen Seestern', `<path d="M0-40Q8-14 12-13 38-14 38-8 18 8 18 12 28 36 22 38 4 26 0 26-4 26-22 38-28 36-18 12-18 8-38-8-38-14-12-13-8-14 0-40Z" fill="#ff8a4c" stroke="#ff8a4c" stroke-width="8" stroke-linejoin="round"/><circle cx="-7" cy="0" r="4" fill="${DUNKEL}"/><circle cx="7" cy="0" r="4" fill="${DUNKEL}"/><path d="M-6 9Q0 15 6 9" fill="none" stroke="${DUNKEL}" stroke-width="3" stroke-linecap="round"/>`],
    ['einen Schmetterling', `<g class="flatter"><path d="M0 0Q-44-44-46-12-44 10 0 0Z" fill="#c79bf2"/><path d="M0 0Q-38 14-28 34-8 40 0 0Z" fill="#ff9cc2"/><path d="M0 0Q44-44 46-12 44 10 0 0Z" fill="#a777dd"/><path d="M0 0Q38 14 28 34 8 40 0 0Z" fill="#ee75a8"/></g><ellipse cy="4" rx="5" ry="20" fill="${DUNKEL}"/><path d="M-1-14Q-8-30-14-30M1-14Q8-30 14-30" fill="none" stroke="${DUNKEL}" stroke-width="3" stroke-linecap="round"/>`],
    ['einen Pilz', `<path d="M-14 40Q-10 16-14 0H14Q10 16 14 40Q0 46-14 40Z" fill="#fff3dd"/><path d="M-42 4Q-38-38 0-38T42 4Q0 16-42 4Z" fill="#ee4050"/><path d="M42 4Q38-34 8-37 30-14 12 9 28 9 42 4Z" fill="#c42a42"/><g fill="#fff"><circle cx="-20" cy="-8" r="7"/><circle cx="2" cy="-22" r="6"/><circle cx="18" cy="-4" r="6"/></g>`],
    ['einen Krebs', `<g stroke="#e0483a" stroke-width="6" stroke-linecap="round" fill="none"><path d="M-26 14-42 26M-22 22-32 36M26 14 42 26M22 22 32 36M-28 0-42-16M28 0 42-16"/></g><path d="M-50-30Q-54-12-40-12-28-16-32-30L-41-22ZM50-30Q54-12 40-12 28-16 32-30L41-22Z" fill="#ff6b57"/><ellipse cy="10" rx="33" ry="23" fill="#e0483a"/><ellipse cx="-3" cy="7" rx="29" ry="19" fill="#ff6b57"/><g fill="#fff"><circle cx="-11" cy="-14" r="9"/><circle cx="11" cy="-14" r="9"/></g><circle cx="-10" cy="-13" r="4.500" fill="${DUNKEL}"/><circle cx="12" cy="-13" r="4.500" fill="${DUNKEL}"/><path d="M-9 12Q0 20 9 12" fill="none" stroke="${DUNKEL}" stroke-width="3" stroke-linecap="round"/>`],
    ['eine blaue Blume', bluete('#5aa9f0', '#fff0a8')],
    ['ein Windrad', `<path d="M0 46V-8" stroke="#b97b4c" stroke-width="7" stroke-linecap="round"/><g transform="translate(0 -10)"><g class="dreh">${['#ff6b57', '#ffc933', '#4cc3e8', '#8ed160'].map((c, i) => `<path d="M0 0V-36Q24-30 18-12Z" fill="${c}" transform="rotate(${i * 90})"/>`).join('')}</g><circle r="6" fill="#fff"/></g>`],
    ['eine Muschel', `<path d="M0 34Q-54 10-34-20-22-38 0-36 22-38 34-20 54 10 0 34Z" fill="#ffc2cf"/><path d="M0 34Q54 10 34-20 28-30 18-34 30 2 0 34Z" fill="#f598ae"/><path d="M0 30V-32M0 30-20-28M0 30-36-8M0 30 20-28M0 30 36-8" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M-14 30H14L10 42H-10Z" fill="#f598ae"/>`],
  ];
  Figuren.SCHATZARTEN = SCHAETZE.length;
  Figuren.schatz = i => SCHAETZE[i % SCHAETZE.length][1];
  Figuren.schatzname = i => SCHAETZE[i % SCHAETZE.length][0];

  // ---------- Kleine Zeichen für Knöpfe ----------
  const svg = (inhalt, vb = '0 0 48 48') => `<svg viewBox="${vb}" aria-hidden="true">${inhalt}</svg>`;
  const taste = (x, y, r) => `<rect x="${x}" y="${y}" width="14" height="13" rx="4" fill="#fff" stroke="#17405a" stroke-width="2"/><path d="M${x + 7} ${y + 3.500} ${x + 10.500} ${y + 8.500}H${x + 3.500}Z" fill="#ff5a4d" transform="rotate(${r} ${x + 7} ${y + 6.500})"/>`;
  const maus = (links) => `<rect x="14" y="8" width="21" height="33" rx="10.500" fill="#fff" stroke="#17405a" stroke-width="2.500"/><path d="M24.500 8V20H14V18.500A10.500 10.500 0 0 1 24.500 8Z" fill="${links}" stroke="#17405a" stroke-width="2.500"/>`;
  Figuren.zeichen = {
    haus: svg('<path d="M5 25 24 7 43 25" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 25V41H20V31H28V41H37V25L24 13Z" fill="currentColor"/>'),
    nochmal: svg('<path d="M38 17A16 16 0 1 0 40 27" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M42 6V21H27Z" fill="currentColor"/>'),
    ohr: svg('<path d="M6 18H14L25 8V40L14 30H6Z" fill="currentColor"/><path d="M31 17Q36 24 31 31M37 11Q46 24 37 37" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round"/>'),
    gross: svg('<path d="M7 18V7H18M30 7H41V18M41 30V41H30M18 41H7V30" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'),
    rad: svg('<path d="M24 5 28 5 30 11 35 13 40 10 43 14 40 19 42 24 47 26 46 31 40 32 38 36 40 42 36 44 31 40 26 42 24 47 19 46 18 40 13 38 8 40 5 36 9 31 7 26 2 24 3 19 9 18 11 13 9 8 13 5 18 9Z" fill="currentColor"/><circle cx="24" cy="25" r="7" fill="#fff"/>'),
    los: svg('<path d="M8 24H36M25 11 38 24 25 37" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'),
    pfeile: taste(17, 9, 0) + taste(2, 24, 270) + taste(17, 24, 180) + taste(32, 24, 90),
    huepfen: '<path d="M10 20Q24-4 38 18" fill="none" stroke="#ff5a4d" stroke-width="4.500" stroke-linecap="round"/><path d="M31 15 39 22 43 11Z" fill="#ff5a4d"/><rect x="3" y="27" width="42" height="14" rx="5" fill="#fff" stroke="#17405a" stroke-width="2.500"/>',
    maus: maus('#ff5a4d'),
    ziehen: `<g transform="translate(-9 0)">${maus('#ff5a4d')}</g><path d="M31 25H43M38 19 44 25 38 31" fill="none" stroke="#ff5a4d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    abc: '<rect x="7" y="8" width="34" height="33" rx="8" fill="#fff" stroke="#17405a" stroke-width="2.500"/><path d="M16 32 24 14 32 32M19 26H29" fill="none" stroke="#ff5a4d" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>',
  };
  Figuren.svg = svg;
}
