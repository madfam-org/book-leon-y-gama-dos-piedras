// ---- The figure: how far a year of 365 days runs before the sun, and what each way of mending it leaves. ----

// The author's measure of the solar year: 365 days, 5 hours, 48 minutes and 50 seconds. Everything is counted in seconds.
const EXCESS = 5 * 3600 + 48 * 60 + 50;
const DAY = 86400;
/** How early the new year comes after `y` years, once what was due has been added. */
function early(y, way) {
  if (way === 'leap') return y * EXCESS - Math.floor(y / 4) * DAY;
  if (way === 'cycle') return y * EXCESS - Math.floor(y / 52) * 12.5 * DAY;
  return y * EXCESS;
}
function span(s) {
  const v = Math.abs(Math.round(s));
  const [d, h, m, r] = [Math.floor(v / DAY), Math.floor((v % DAY) / 3600), Math.floor((v % 3600) / 60), v % 60];
  if (d) return `${d} d ${h} h`;
  return [h && `${h} h`, m && `${m} min`, r && `${r} s`].filter(Boolean).join(' ') || '0';
}
const PX = (y) => 30 + (y / 104) * 322;
const PY = (s) => 208 - (s / DAY) * 7;

const FIGURE = {
  about: 'The drift of a year of 365 days against the sun over 104 years, left alone or mended in two ways.',
  size: [360, 240],
  minHeightPx: 470,
  says: true,
  glide: ['years'],
  plateLang: 'es-MX',
  defaults: { years: 104, way: 'cycle' },
  parameters: { years: { type: 'number', min: 0, max: 104, default: 104, step: 1 }, way: { type: 'enum', values: ['none', 'leap', 'cycle'], default: 'cycle' } },
  text: {
    en: {
      title: 'The mending of the cycle', years: (s) => `${s.years} years go by`, way: 'What is added', ways: { none: 'nothing', leap: 'a day every four years', cycle: 'twelve and a half days every 52 years' },
      zero: 'The two years begin together.', before: (y, v) => `After ${y} years, the new year comes ${v} before that of the sun.`, after: (y, v) => `After ${y} years, the new year comes ${v} after that of the sun.`,
      row: ['What is added', 'Difference from the sun'], early: 'before', late: 'after', unitX: 'years', unitY: 'days',
    },
    'es-MX': {
      title: 'La corrección del ciclo', years: (s) => `Pasan ${s.years} años`, way: 'Se añade', ways: { none: 'nada', leap: 'un día cada cuatro años', cycle: 'doce días y medio cada 52 años' },
      zero: 'Los dos años empiezan juntos.', before: (y, v) => `Pasados ${y} años, el año nuevo llega ${v} antes que el del Sol.`, after: (y, v) => `Pasados ${y} años, el año nuevo llega ${v} después que el del Sol.`,
      row: ['Lo que se añade', 'Diferencia con el Sol'], early: 'antes', late: 'después', unitX: 'años', unitY: 'días',
    },
  },
  draw(s, t) {
    const out = [text(4, 14, esc(t.unitY), { 'font-size': 12, fill: QUIET })];
    for (const d of [0, 5, 10, 15, 20, 25]) {
      out.push(line(30, PY(d * DAY), 352, PY(d * DAY), { 'stroke-width': d ? 0.5 : 1.2, 'stroke-opacity': d ? 0.35 : 1 }));
      out.push(text(22, PY(d * DAY) + 4.4, String(d), { 'text-anchor': 'end', 'font-size': 12, fill: QUIET }));
    }
    for (const y of [0, 26, 52, 78, 104]) {
      out.push(line(PX(y), PY(0), PX(y), PY(0) + (y % 52 ? 4 : 8), { 'stroke-width': 1 }));
      if (y % 52 === 0) out.push(text(PX(y), 236, y === 104 ? `104 ${t.unitX}` : String(y), { 'text-anchor': y === 104 ? 'end' : 'middle', 'font-size': 12, fill: QUIET }));
    }
    if (s.way !== 'none') out.push(line(PX(0), PY(0), PX(104), PY(early(104, 'none')), { 'stroke-width': 1, 'stroke-dasharray': '3 4' }));
    // What each year gathers, and the drop when it is mended.
    const step = s.way === 'leap' ? 4 : 52;
    const points = [[0, 0]];
    if (s.way === 'none') points.push([s.years, early(s.years, 'none')]);
    else {
      for (let y = step; y <= s.years + 1e-9; y += step) points.push([y, early(y - 1e-6, s.way)], [y, early(y, s.way)]);
      if (s.years % step) points.push([s.years, early(s.years, s.way)]);
    }
    out.push(path(`M ${points.map(([y, v]) => `${at(PX(y))} ${at(PY(v))}`).join(' L ')}`, { 'stroke-width': s.way === 'leap' ? 1.5 : 2.4, 'stroke-linejoin': 'round' }));
    out.push(circle(PX(s.years), PY(early(s.years, s.way)), 5, { fill: 'currentColor' }));
    return out.join('');
  },
  say(s, t) {
    if (s.years === 0) return t.zero;
    const v = early(s.years, s.way);
    return (v >= 0 ? t.before : t.after)(s.years, span(v));
  },
  rows(s, t) { return ['none', 'leap', 'cycle'].map((w) => { const v = early(s.years, w); return { [t.row[0]]: t.ways[w], [t.row[1]]: v === 0 ? '0' : `${span(v)} ${v > 0 ? t.early : t.late}` }; }); },
  controls: [
    { type: 'range', key: 'years', min: 0, max: 104, label: (t, s) => t.years(s), value: (t, s) => t.years(s) },
    { type: 'select', key: 'way', label: (t) => t.way, options: (t) => ['none', 'leap', 'cycle'].map((w) => [w, t.ways[w]]) },
  ],
  summary: {
    en: 'From left to right 104 years go by; upwards are the days by which the new year comes before that of the sun. With nothing added the line climbs to 25 days. With twelve and a half days added every 52 years it climbs and falls twice, and at the end 4 hours, 38 minutes and 40 seconds are left. With a day every four years the line stays close to zero, and at the end the new year comes 19 hours late.',
    'es-MX': 'De izquierda a derecha pasan 104 años; hacia arriba se cuentan los días que el año nuevo se adelanta al del Sol. Sin corrección la línea sube hasta 25 días. Con doce días y medio añadidos cada 52 años sube y cae dos veces, y al final quedan 4 horas, 38 minutos y 40 segundos. Con un día cada cuatro años la línea se queda junto al cero, y al final el año nuevo llega 19 horas tarde.',
  },
  plates: [
    { id: 'dos-ciclos', params: {}, label: { en: 'The mending that the author proposes: twelve and a half days at the end of each cycle of 52 years. The dotted line is the year left alone.', 'es-MX': 'La corrección que propone el autor: doce días y medio al fin de cada ciclo de 52 años. La línea punteada es el año sin corregir.' } },
    { id: 'sin-corregir', params: { way: 'none' }, label: { en: 'With nothing added, in 104 years the new year comes 25 days early.', 'es-MX': 'Sin corrección, en 104 años el año nuevo se adelanta 25 días.' } },
    { id: 'cada-cuatro', params: { way: 'leap' }, label: { en: 'With a day every four years, as in a leap year, the new year comes late in the end.', 'es-MX': 'Con un día cada cuatro años, el modo del bisiesto, el año nuevo acaba por llegar tarde.' } },
  ],
};
