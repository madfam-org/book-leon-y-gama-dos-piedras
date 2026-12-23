// ---- The figure: the twenty trecenas as columns, and the day that is being counted. ----

const SIGNS = ['Cipactli', 'Ehecatl', 'Calli', 'Cuetzpalin', 'Cohuatl', 'Miquiztli', 'Mazatl', 'Tochtli', 'Atl', 'Itzcuintli', 'Ozomatli', 'Malinalli', 'Acatl', 'Ocelotl', 'Quauhtli', 'Cozcaquauhtli', 'Ollin', 'Tecpatl', 'Quiahuitl', 'Xochitl'];
const COMPANY = ['Xiuhteuctli Tletl', 'Tecpatl', 'Xochitl', 'Cinteotl', 'Miquiztli', 'Atl', 'Tlazolteotl', 'Tepeyolotli', 'Quiahuitl'];
/** The day `d` of the year, from 1 to 365. After 260 the count of names begins again; the nine companions go on. */
function day(d) {
  const i = (d - 1) % 260;
  return { d, i, number: (i % 13) + 1, week: Math.floor(i / 13) + 1, sign: i % 20, name: `${(i % 13) + 1} ${SIGNS[i % 20]}`, company: COMPANY[(d - 1) % 9], ninth: (d - 1) % 9 };
}
const X = (i) => 34 + Math.floor(i / 13) * 16.8;
const Y = (i) => 60 + (i % 13) * 13.4;

const FIGURE = {
  about: 'The count of 260 days: thirteen numbers against twenty signs, and the nine companions that tell the repeated days apart.',
  size: [360, 246],
  minHeightPx: 470,
  says: true,
  plateLang: 'es-MX',
  defaults: { passed: 0 },
  parameters: { passed: { type: 'number', min: 0, max: 364, default: 0, step: 1 } },
  max: { passed: () => 364 },
  text: {
    en: {
      title: 'The count of the days', label: (s) => `Day ${s.passed + 1} of the year`,
      say: (a, twin) => `Day ${a.d}: ${a.name}, in trecena ${a.week}. Its companion is ${a.company}.${twin ? ` Day ${twin.d} had the same name, but its companion was ${twin.company}.` : ''}`,
      row: ['Day of the year', 'Number and sign', 'Trecena', 'Companion'],
      steps: { back: 'Back', next: 'One day more', run: 'Run', stop: 'Stop', again: 'From the start', count: (a, b) => `${a + 1} of ${b + 1}` },
    },
    'es-MX': {
      title: 'La cuenta de los días', label: (s) => `Día ${s.passed + 1} del año`,
      say: (a, twin) => `Día ${a.d}: ${a.name}, en la trecena ${a.week}. Lo acompaña ${a.company}.${twin ? ` El día ${twin.d} se llamó igual, pero lo acompañó ${twin.company}.` : ''}`,
      row: ['Día del año', 'Número y símbolo', 'Trecena', 'Acompañado'],
      steps: { back: 'Atrás', next: 'Un día más', run: 'Correr', stop: 'Detener', again: 'Desde el principio', count: (a, b) => `${a + 1} de ${b + 1}` },
    },
  },
  draw(s) {
    const now = day(s.passed + 1);
    const out = [];
    out.push(text(0, 20, `<tspan font-weight="700">${now.number}</tspan> <tspan font-family="${esc(SERIF)}" font-style="italic">${now.name.split(' ')[1]}</tspan>`, { 'font-size': 21 }));
    // The nine companions, one after another without a stop.
    out.push(text(360, 18, esc(now.company), { 'text-anchor': 'end', 'font-family': SERIF, 'font-style': 'italic', 'font-size': 16 }));
    for (let k = 0; k < 9; k += 1) out.push(circle(356 - (8 - k) * 13, 32, k === now.ninth ? 4 : 2.2, { fill: k === now.ninth ? 'currentColor' : 'none', 'stroke-width': 1 }));
    for (let r = 0; r < 13; r += 1) out.push(text(18, Y(r) + 4.2, String(r + 1), { 'text-anchor': 'end', 'font-size': 12, fill: r + 1 === now.number ? 'currentColor' : QUIET, 'font-weight': r + 1 === now.number ? 700 : 400 }));
    for (let c = 0; c < 20; c += 1) {
      if (c + 1 !== now.week && ![0, 4, 9, 14, 19].includes(c)) continue;
      if (c + 1 !== now.week && Math.abs(c + 1 - now.week) < 2) continue;
      out.push(text(X(c * 13), 242, String(c + 1), { 'text-anchor': 'middle', 'font-size': 12, fill: c + 1 === now.week ? 'currentColor' : QUIET, 'font-weight': c + 1 === now.week ? 700 : 400 }));
    }
    for (let i = 0; i < 260; i += 1) {
      if (i === now.i) continue;
      const counted = i < s.passed + 1;
      if (i % 20 === now.sign) out.push(circle(X(i), Y(i), 3.9, { 'stroke-width': 1.3, fill: counted ? 'currentColor' : 'none' }));
      else out.push(circle(X(i), Y(i), counted ? 2 : 1.5, { stroke: 'none', fill: 'currentColor', 'fill-opacity': counted ? 1 : 0.38 }));
    }
    // The days that are counted a second time.
    for (let c = 0; c * 13 < s.passed + 1 - 260; c += 1) {
      const last = Math.min(c * 13 + 12, s.passed - 260);
      out.push(line(X(c * 13) + 7, Y(c * 13) - 5, X(c * 13) + 7, Y(last) + 5, { 'stroke-width': 1.6 }));
    }
    out.push(circle(X(now.i), Y(now.i), 6.4, { fill: 'currentColor' }));
    return out.join('');
  },
  say(s, t) { return t.say(day(s.passed + 1), s.passed >= 260 ? day(s.passed + 1 - 260) : null); },
  rows(s, t) {
    const list = [day(s.passed + 1)];
    if (s.passed >= 260) list.unshift(day(s.passed + 1 - 260));
    else if (s.passed < 105) list.push(day(s.passed + 261));
    return list.map((a) => ({ [t.row[0]]: a.d, [t.row[1]]: a.name, [t.row[2]]: a.week, [t.row[3]]: a.company }));
  },
  controls: [
    { type: 'range', key: 'passed', min: 0, max: 364, label: (t, s) => t.label(s), value: (t, s) => t.label(s) },
    { type: 'steps', key: 'passed', everyMs: 160, words: (t) => t.steps },
  ],
  summary: {
    en: 'Twenty columns of thirteen dots: each column is a trecena and each dot a day. A day moves on both the number, from 1 to 13, and the sign, from 1 to 20, so no name comes twice in 260 days. The thirteen large dots are the days that carry the same sign. After day 260 the count goes back to the first column, and a line beside the dots marks those counted a second time. The nine rings above are the Companions, which keep a turn of their own.',
    'es-MX': 'Veinte columnas de trece puntos: cada columna es una trecena y cada punto un día. Al avanzar un día avanzan a la vez el número, de 1 a 13, y el símbolo, de 1 a 20; por eso ningún nombre se repite en 260 días. Los trece puntos grandes son los días que llevan el mismo símbolo. Después del día 260 la cuenta vuelve a la primera columna, y una raya junto a los puntos señala los que se cuentan por segunda vez. Los nueve círculos de arriba son los Acompañados, que siguen su propio turno.',
  },
  plates: [
    { id: 'el-primer-dia', params: { passed: 0 }, label: { en: 'The first day of the year: 1 Cipactli, with Xiuhteuctli Tletl for companion.', 'es-MX': 'El primer día del año: 1 Cipactli, acompañado de Xiuhteuctli Tletl.' } },
    { id: 'la-segunda-trecena', params: { passed: 13 }, label: { en: 'On day 14 the second trecena begins: the number goes back to 1 and the sign goes on, 1 Ocelotl.', 'es-MX': 'El día 14 empieza la segunda trecena: el número vuelve a 1 y el símbolo sigue, 1 Ocelotl.' } },
    { id: 'el-dia-260', params: { passed: 259 }, label: { en: 'On day 260 the names run out: 13 Xochitl, the last of the twentieth trecena.', 'es-MX': 'El día 260 se acaban los nombres: 13 Xochitl, el último de la trecena veinte.' } },
    { id: 'otra-vez-cipactli', params: { passed: 260 }, label: { en: 'Day 261 is 1 Cipactli again, but now its companion is Quiahuitl.', 'es-MX': 'El día 261 vuelve a ser 1 Cipactli, pero ahora lo acompaña Quiahuitl.' } },
    { id: 'el-ultimo-dia', params: { passed: 364 }, label: { en: 'Day 365 is 1 Cohuatl, the first of the ninth trecena. The 105 days marked with a line repeat a name.', 'es-MX': 'El día 365 es 1 Cohuatl, el primero de la trecena nueve. Los 105 días señalados con raya repiten nombre.' } },
  ],
};
