// ---- The figure: the fifty-two years in a ring, read from right to left. ----

const YEARS = ['tochtli', 'acatl', 'tecpatl', 'calli'];
const NAME = { tochtli: 'Tochtli', acatl: 'Acatl', tecpatl: 'Tecpatl', calli: 'Calli' };
const MID = [180, 166];
/** The place, from 0 to 51, of the year called `number` `sign` in a ring that begins with 1 `start`. */
function placeOf(sign, number, start) {
  for (let k = 0; k < 52; k += 1) if ((k % 13) + 1 === number && YEARS[(YEARS.indexOf(start) + k) % 4] === sign) return k;
  return 0;
}
/** One slot is left empty between one trecena and the next. */
const turnOf = (k) => ((k + Math.floor(k / 13) + 1) / 56) * 2 * Math.PI;
const on = (k, r) => [MID[0] - Math.sin(turnOf(k)) * r, MID[1] - Math.cos(turnOf(k)) * r];
/** The four signs as plain marks: a ring for the rabbit, a stem for the reed, a lozenge for the flint, a square for the house. */
function mark(sign, x, y, r, full, turn = 0) {
  const o = { 'stroke-width': full ? 1.6 : 1, fill: full ? 'currentColor' : 'none' };
  const spin = { transform: `rotate(${at((-turn * 180) / Math.PI)} ${at(x)} ${at(y)})` };
  if (sign === 'tochtli') return circle(x, y, r, o);
  if (sign === 'acatl') return line(x, y - r * 1.25, x, y + r * 1.25, { 'stroke-width': full ? 4 : 1.8, ...spin });
  if (sign === 'tecpatl') return poly([[x, y - r * 1.35], [x + r * 0.85, y], [x, y + r * 1.35], [x - r * 0.85, y]], { ...o, ...spin });
  return poly([[x - r * 0.9, y - r * 0.9], [x + r * 0.9, y - r * 0.9], [x + r * 0.9, y + r * 0.9], [x - r * 0.9, y + r * 0.9]], { ...o, ...spin });
}

const FIGURE = {
  about: 'The ring of fifty-two years: four signs and thirteen numbers name each year only once.',
  size: [360, 334],
  minHeightPx: 610,
  says: true,
  plateLang: 'es-MX',
  defaults: { sign: 'tochtli', number: 1, start: 'tochtli' },
  parameters: {
    sign: { type: 'enum', values: YEARS, default: 'tochtli' },
    number: { type: 'number', min: 1, max: 13, default: 1, step: 1 },
    start: { type: 'enum', values: YEARS, default: 'tochtli' },
  },
  text: {
    en: {
      title: 'The ring of 52 years', of: (k) => `${k} of 52`, sign: 'Sign', number: (s) => `Number ${s.number}`, start: 'The count begins with',
      starts: { tochtli: 'Tochtli, in Mexico', acatl: 'Acatl, in Tezcoco', tecpatl: 'Tecpatl, the Toltecs', calli: 'Calli, in Teotihuacan' },
      weeks: ['first', 'second', 'third', 'fourth'],
      say: (n, s, k, w, y) => `${n} ${s} is year ${k} of the cycle, in its ${w} trecena. In the cycle that began in 1506 it was the year ${y}.`,
      sayElse: (n, s, k, w) => `Counted so, ${n} ${s} is year ${k} of the cycle, in its ${w} trecena.`,
      row: ['Year', 'Place in the cycle', 'Trecena'],
    },
    'es-MX': {
      title: 'La rueda de los 52 años', of: (k) => `${k} de 52`, sign: 'Símbolo', number: (s) => `Número ${s.number}`, start: 'La cuenta empieza por',
      starts: { tochtli: 'Tochtli, los mexicanos', acatl: 'Acatl, los tezcocanos', tecpatl: 'Tecpatl, los tultecos', calli: 'Calli, los de Teotihuacan' },
      weeks: ['primera', 'segunda', 'tercera', 'cuarta'],
      say: (n, s, k, w, y) => `${n} ${s} es el año ${k} del ciclo y está en la ${w} trecena. En el que empezó en 1506 fue el de ${y}.`,
      sayElse: (n, s, k, w) => `Contado así, ${n} ${s} es el año ${k} del ciclo y está en la ${w} trecena.`,
      row: ['Año', 'Lugar en el ciclo', 'Trecena'],
    },
  },
  draw(s) {
    const out = [];
    const here = placeOf(s.sign, s.number, s.start);
    for (let w = 0; w < 4; w += 1) {
      const from = ((w * 13 + w + 0.6) / 56) * 2 * Math.PI;
      const to = ((w * 13 + w + 13.4) / 56) * 2 * Math.PI;
      const p = (a) => `${at(MID[0] - Math.sin(a) * 112)} ${at(MID[1] - Math.cos(a) * 112)}`;
      out.push(path(`M ${p(from)} A 112 112 0 0 0 ${p(to)}`, { 'stroke-width': w === Math.floor(here / 13) ? 3 : 0.8 }));
    }
    for (let k = 0; k < 52; k += 1) {
      const sign = YEARS[(YEARS.indexOf(s.start) + k) % 4];
      const [x, y] = on(k, 128);
      const [nx, ny] = on(k, 148);
      out.push(mark(sign, x, y, k === here ? 6.4 : 4.4, sign === s.sign, turnOf(k)));
      out.push(text(nx, ny + 4, String((k % 13) + 1), { 'text-anchor': 'middle', 'font-size': k === here ? 17 : 11.5, 'font-weight': k === here ? 700 : 400, fill: sign === s.sign ? 'currentColor' : QUIET }));
    }
    out.push(text(MID[0], 142, `<tspan font-weight="700">${s.number}</tspan> <tspan font-family="${esc(SERIF)}" font-style="italic">${NAME[s.sign]}</tspan>`, { 'text-anchor': 'middle', 'font-size': 29 }));
    out.push(text(MID[0], 166, `${here + 1} / 52`, { 'text-anchor': 'middle', 'font-size': 15, fill: QUIET }));
    YEARS.forEach((sign, i) => {
      const x = i % 2 ? 190 : 112;
      const y = i < 2 ? 196 : 220;
      out.push(mark(sign, x, y, 4.6, sign === s.sign));
      out.push(text(x + 12, y + 4.6, NAME[sign], { 'font-family': SERIF, 'font-style': 'italic', 'font-size': 14.5, 'font-weight': sign === s.sign ? 700 : 400 }));
    });
    return out.join('');
  },
  say(s, t) {
    const k = placeOf(s.sign, s.number, s.start);
    const w = t.weeks[Math.floor(k / 13)];
    return s.start === 'tochtli' ? t.say(s.number, NAME[s.sign], k + 1, w, 1506 + k) : t.sayElse(s.number, NAME[s.sign], k + 1, w);
  },
  rows(s, t) {
    return Array.from({ length: 13 }, (_, i) => placeOf(s.sign, i + 1, s.start)).sort((a, b) => a - b).map((k) => ({ [t.row[0]]: `${(k % 13) + 1} ${NAME[s.sign]}`, [t.row[1]]: k + 1, [t.row[2]]: Math.floor(k / 13) + 1 }));
  },
  controls: [
    { type: 'range', key: 'number', min: 1, max: 13, label: (t, s) => t.number(s) },
    { type: 'select', key: 'sign', label: (t) => t.sign, options: () => YEARS.map((k) => [k, NAME[k]]) },
    { type: 'select', key: 'start', label: (t) => t.start, options: (t) => ['tochtli', 'tecpatl', 'calli', 'acatl'].map((k) => [k, t.starts[k]]) },
  ],
  summary: {
    en: 'A ring of 52 years that begins at the top and runs to the left, as the author says it was painted. Each year carries a number, from 1 to 13, and one of four marks: a circle for Tochtli, a bar for Acatl, a lozenge for Tecpatl and a square for Calli. A gap parts the four trecenas. A number and a sign point to one year only; the other twelve of the same sign are shown filled.',
    'es-MX': 'Un anillo de 52 años que empieza arriba y corre hacia la izquierda, como el autor dice que se pintaba. Cada año lleva un número, de 1 a 13, y una de cuatro marcas: un círculo para Tochtli, una barra para Acatl, un rombo para Tecpatl y un cuadro para Calli. Un hueco separa las cuatro trecenas. Con un número y un símbolo queda señalado un solo año; los otros doce del mismo símbolo se ven llenos.',
  },
  plates: [
    { id: 'uno-tochtli', params: {}, label: { en: 'The cycle of the Mexicans begins with 1 Tochtli. The thirteen years of that sign are filled: four in the first trecena and three in each of the others.', 'es-MX': 'El ciclo de los mexicanos empieza en 1 Tochtli. Los trece años de ese símbolo están llenos: cuatro en la primera trecena y tres en cada una de las otras.' } },
    { id: 'uno-acatl', params: { sign: 'acatl' }, label: { en: '1 Acatl, the year when the Spaniards came: the fourteenth of the cycle, first of the second trecena.', 'es-MX': '1 Acatl, el año en que entraron los españoles: el catorce del ciclo, primero de la segunda trecena.' } },
    { id: 'dos-acatl', params: { sign: 'acatl', number: 2 }, label: { en: '2 Acatl, the year when the Mexicans tied their cycle: the second.', 'es-MX': '2 Acatl, el año en que los mexicanos ataban su ciclo: el segundo.' } },
    { id: 'desde-tecpatl', params: { sign: 'tecpatl', start: 'tecpatl' }, label: { en: 'The same ring counted from 1 Tecpatl, as the Toltecs did.', 'es-MX': 'La misma rueda contada desde 1 Tecpatl, como los tultecos.' } },
  ],
};
