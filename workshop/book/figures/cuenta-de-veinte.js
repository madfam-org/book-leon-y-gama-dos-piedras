// ---- The figure: a number written with dots, flags, feathers and bags, as the author's note tells it. ----

const place = (i) => 58 + i * 15 + Math.floor(i / 5) * 6;
const dot = (x, y) => circle(x, y, 4.6, { fill: 'currentColor', stroke: 'none' });
/** A flag for twenty, in four quarters; with fewer quarters coloured it is worth fifteen or ten. */
function flag(x, y, quarters = 4) {
  const [w, h] = [11, 13];
  const out = [line(x - 5, y - 12, x - 5, y + 12, { 'stroke-width': 1.4 })];
  for (let q = 0; q < 4; q += 1) if (q < quarters) out.push(tag('rect', { x: x - 5 + (q % 2) * (w / 2) + 0.55, y: y - 11.5 + Math.floor(q / 2) * (h / 2) + 0.55, width: w / 2 - 1.1, height: h / 2 - 1.1, fill: 'currentColor' }));
  out.push(tag('rect', { x: x - 5, y: y - 11.5, width: w, height: h, fill: 'none', stroke: 'currentColor', 'stroke-width': 0.9 }));
  return out.join('');
}
const feather = (x, y) => path(`M ${at(x)} ${at(y + 12)} L ${at(x)} ${at(y - 8)} M ${at(x)} ${at(y - 12)} C ${at(x + 7)} ${at(y - 6)} ${at(x + 5.5)} ${at(y + 3)} ${at(x)} ${at(y + 6)} C ${at(x - 5.5)} ${at(y + 3)} ${at(x - 7)} ${at(y - 6)} ${at(x)} ${at(y - 12)} Z`, { 'stroke-width': 1.3 });
const bag = (x, y) => path(`M ${at(x - 5)} ${at(y - 12)} L ${at(x - 3)} ${at(y - 6)} C ${at(x - 14)} ${at(y + 2)} ${at(x - 10)} ${at(y + 12)} ${at(x)} ${at(y + 12)} C ${at(x + 10)} ${at(y + 12)} ${at(x + 14)} ${at(y + 2)} ${at(x + 3)} ${at(y - 6)} L ${at(x + 5)} ${at(y - 12)} M ${at(x - 4)} ${at(y - 6)} L ${at(x + 4)} ${at(y - 6)}`, { 'stroke-width': 1.5, 'stroke-linejoin': 'round' });
const total = (s) => s.bags * 8000 + s.feathers * 400 + s.flags * 20 + s.dots;
const written = (n) => (n < 10000 ? String(n) : `${Math.floor(n / 1000)}\u202f${String(n % 1000).padStart(3, '0')}`);

const FIGURE = {
  about: 'The count by twenties: a dot is one, a flag twenty, a feather four hundred and a bag eight thousand.',
  size: [360, 208],
  minHeightPx: 530,
  plateLang: 'es-MX',
  defaults: { bags: 0, feathers: 4, flags: 9, dots: 12, quarters: false },
  parameters: {
    bags: { type: 'number', min: 0, max: 3, default: 0, step: 1 }, feathers: { type: 'number', min: 0, max: 19, default: 4, step: 1 },
    flags: { type: 'number', min: 0, max: 19, default: 9, step: 1 }, dots: { type: 'number', min: 0, max: 19, default: 12, step: 1 }, quarters: { type: 'boolean', default: false },
  },
  text: {
    en: {
      title: 'The count by twenties', bags: (s) => `Bags: ${s.bags}`, feathers: (s) => `Feathers: ${s.feathers}`, flags: (s) => `Flags: ${s.flags}`, dots: (s) => `Dots: ${s.dots}`, quarters: '15 and 10 as a flag partly coloured',
      say: (n, s) => `${n}: ${[[s.bags, 'bag', 'bags'], [s.feathers, 'feather', 'feathers'], [s.flags, 'flag', 'flags'], [s.dots, 'unit', 'units']].filter(([k]) => k).map(([k, one, many]) => `${k} ${k === 1 ? one : many}`).join(', ') || 'nothing'}.`,
      row: ['Sign', 'Worth', 'Times', 'Sum'], names: { bags: 'Bag', feathers: 'Feather', flags: 'Flag', dots: 'Dot' },
    },
    'es-MX': {
      title: 'La cuenta de veinte', bags: (s) => `Bolsas: ${s.bags}`, feathers: (s) => `Plumas: ${s.feathers}`, flags: (s) => `Banderas: ${s.flags}`, dots: (s) => `Puntos: ${s.dots}`, quarters: 'El 15 y el 10, con una bandera a medio pintar',
      say: (n, s) => `${n}: ${[[s.bags, 'bolsa', 'bolsas'], [s.feathers, 'pluma', 'plumas'], [s.flags, 'bandera', 'banderas'], [s.dots, 'unidad', 'unidades']].filter(([k]) => k).map(([k, one, many]) => `${k} ${k === 1 ? one : many}`).join(', ') || 'nada'}.`,
      row: ['Signo', 'Vale', 'Veces', 'Suma'], names: { bags: 'Bolsa', feathers: 'Pluma', flags: 'Bandera', dots: 'Punto' },
    },
  },
  draw(s) {
    const out = [text(0, 28, written(total(s)), { 'font-size': 30, 'font-weight': 700 })];
    const rows = [['bags', 8000, bag], ['feathers', 400, feather], ['flags', 20, flag], ['dots', 1, dot]];
    rows.forEach(([key, worth, sign], r) => {
      const y = 62 + r * 40;
      const wide = key === 'bags' ? 1.8 : 1;
      out.push(text(0, y + 5, String(worth), { 'font-size': 14, fill: s[key] ? 'currentColor' : QUIET }));
      out.push(line(46, y + 18, 360, y + 18, { 'stroke-width': 0.5, 'stroke-opacity': 0.35 }));
      let left = s[key];
      let i = 0;
      if (key === 'dots' && s.quarters && left >= 10) {
        const q = left >= 15 ? 3 : 2;
        out.push(flag(place(0), y, q));
        left -= q * 5;
        i = 2;
      }
      for (let k = 0; k < left; k += 1) out.push(sign(key === 'bags' ? 64 + k * 15 * wide * 1.2 : place(i + k), y));
    });
    return out.join('');
  },
  say(s, t) { return t.say(written(total(s)), s); },
  rows(s, t) { return [['bags', 8000], ['feathers', 400], ['flags', 20], ['dots', 1]].map(([k, v]) => ({ [t.row[0]]: t.names[k], [t.row[1]]: v, [t.row[2]]: s[k], [t.row[3]]: s[k] * v })); },
  controls: [
    { type: 'range', key: 'bags', min: 0, max: 3, label: (t, s) => t.bags(s) },
    { type: 'range', key: 'feathers', min: 0, max: 19, label: (t, s) => t.feathers(s) },
    { type: 'range', key: 'flags', min: 0, max: 19, label: (t, s) => t.flags(s) },
    { type: 'range', key: 'dots', min: 0, max: 19, label: (t, s) => t.dots(s) },
    { type: 'check', key: 'quarters', label: (t) => t.quarters },
  ],
  summary: {
    en: 'A number written in four rows: bags of 8000, feathers of 400, flags of 20 and dots of one, gathered by fives. The flags are parted in four quarters; a flag with three quarters coloured is worth 15, and with two it is worth 10. They are plain signs drawn from the words of the author, not copied from a painting.',
    'es-MX': 'Un número escrito en cuatro renglones: bolsas de 8000, plumas de 400, banderas de 20 y puntos de uno, agrupados de cinco en cinco. Las banderas se dividen en cuatro cuartos; una bandera con tres cuartos pintados vale 15 y con dos vale 10. Son signos sencillos dibujados a partir de las palabras del autor, no copiados de una pintura.',
  },
  plates: [
    { id: 'mil-setecientos-noventa-y-dos', params: {}, label: { en: '1792, the year when this book was printed: four feathers, nine flags and twelve dots.', 'es-MX': '1792, el año en que se imprimió este libro: cuatro plumas, nueve banderas y doce puntos.' } },
    { id: 'ocho-mil', params: { bags: 1, feathers: 0, flags: 0, dots: 0 }, label: { en: '8000: one bag, the number of cacao beans that some towns paid.', 'es-MX': '8000: una bolsa, el número de cacaos que pagaban algunos pueblos.' } },
    { id: 'quince', params: { feathers: 0, flags: 1, dots: 15, quarters: true }, label: { en: '35: a whole flag, and another with three quarters coloured.', 'es-MX': '35: una bandera entera y otra con tres cuartos pintados.' } },
  ],
};
