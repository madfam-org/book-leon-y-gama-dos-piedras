// The count of 260 days: thirteen numbers against twenty signs, and the nine companions that tell the repeated days apart.
// No dependency: the figure's folder is all it needs. Made from its source by the edition's figure kit.
(() => {
  'use strict';

  // ---- Drawing: each function returns a piece of SVG, as text. The live figure and its still plates use the same ones. ----

  const SANS = "Seravek, 'Gill Sans Nova', Ubuntu, Calibri, 'DejaVu Sans', sans-serif";
  const SERIF = "Charter, 'Bitstream Charter', 'Sitka Text', Cambria, 'Iowan Old Style', Georgia, serif";
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const at = (v) => String(Math.round(v * 100) / 100);
  const attrs = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== false).map(([k, v]) => ` ${k}="${esc(typeof v === 'number' ? at(v) : v)}"`).join('');
  const tag = (name, o, inside) => `<${name}${attrs(o)}${inside === undefined ? ' /' : ''}>${inside === undefined ? '' : `${inside}</${name}>`}`;
  const line = (x1, y1, x2, y2, o = {}) => tag('line', { x1, y1, x2, y2, stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const circle = (cx, cy, r, o = {}) => tag('circle', { cx, cy, r, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const path = (d, o = {}) => tag('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const poly = (points, o = {}) => path(`M ${points.map(([x, y]) => `${at(x)} ${at(y)}`).join(' L ')} Z`, o);
  /** `s` is marked-up text already: plain words go through `esc` first. */
  const text = (x, y, s, o = {}) => tag('text', { x, y, 'font-family': SANS, 'font-size': 14, fill: 'currentColor', ...o }, s);
  const QUIET = '#5d6470';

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

  // ---- The channel. The same shape as `acceptFigureChannel` in the figure kit, in plain JavaScript. ----

  function acceptFigureChannel(scope, handlers) {
    const listener = (event) => {
      const { data, source, ports } = event;
      if (source !== scope.parent || ports.length !== 1) return;
      if (data?.type !== 'nauta-press:figure-channel' || data.protocol !== 1) return;
      scope.removeEventListener('message', listener);
      const port = ports[0];
      const send = (method, params) => port.postMessage({ jsonrpc: '2.0', method, params });
      const channel = {
        resize: (params) => send('host:resize', params),
        stateChanged: (params) => send('figure:stateChanged', params),
        captureReady: (params) => send('figure:captureReady', params),
        navigateRef: (params) => send('host:navigateRef', params),
      };
      port.onmessage = ({ data: message }) => {
        if (message?.jsonrpc !== '2.0') return;
        if (message.method === 'figure:init') handlers.onInit(message.params, channel);
        else if (message.method === 'figure:setState') handlers.onSetState(message.params, channel);
      };
    };
    scope.addEventListener('message', listener);
  }

  // ---- What every figure of these editions shares: controls, steps, motion and the report to the page. ----

  const root = document.documentElement;
  const drawing = document.getElementById('drawing');
  const controls = document.getElementById('controls');
  // What the figure says of its state, in the reader's language. A plate serves every language, so it carries letters and no words.
  const said = document.createElement('p');
  said.id = 'said';
  if (FIGURE.says) drawing.after(said);
  const state = { ...FIGURE.defaults };
  let lang = root.lang in FIGURE.text ? root.lang : Object.keys(FIGURE.text)[0];
  let t = FIGURE.text[lang];
  let still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let capturing = false;
  let channel = null;
  let playing = 0;
  let frame = 0;
  const widgets = [];

  const top = (key) => (FIGURE.max?.[key] ? FIGURE.max[key](state) : Infinity);
  function settle() {
    for (const key of Object.keys(FIGURE.max ?? {})) state[key] = Math.min(state[key], top(key));
  }

  function draw(seen = state, phase = 1) {
    drawing.innerHTML = FIGURE.draw(seen, t, phase, FIGURE.from);
    drawing.setAttribute('aria-label', FIGURE.say(state, t));
    if (FIGURE.says) said.textContent = FIGURE.say(state, t);
  }

  function show() {
    draw();
    for (const w of widgets) w();
  }

  function report(announce) {
    channel?.stateChanged({
      params: { ...state },
      tableRows: FIGURE.rows(state, t),
      ...(announce ? { liveAnnouncement: FIGURE.say(state, t) } : {}),
    });
  }

  /** Moves to a new state: at once, or drawing what lies between when the reader has not asked for stillness. */
  function go(changes, announce = true) {
    const before = { ...state };
    Object.assign(state, changes);
    settle();
    cancelAnimationFrame(frame);
    const glide = (FIGURE.glide ?? []).filter((k) => typeof state[k] === 'number' && before[k] !== state[k]);
    if (still || capturing || glide.length === 0) show();
    else {
      for (const w of widgets) w();
      const start = performance.now();
      const long = FIGURE.glideMs ?? 700;
      const tick = (now) => {
        // The first frame can carry a time from just before the start: a motion never goes back beyond where it began.
        const p = Math.min(1, Math.max(0, now - start) / long);
        const e = 1 - (1 - p) ** 3;
        const seen = { ...state };
        for (const k of glide) seen[k] = before[k] + (state[k] - before[k]) * e;
        draw(p < 1 ? seen : state, p);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }
    report(announce);
  }

  function stop() {
    clearInterval(playing);
    playing = 0;
  }

  const el = (name, props = {}, ...inside) => {
    const e = Object.assign(document.createElement(name), props);
    e.append(...inside);
    return e;
  };

  const MAKE = {
    range(c) {
      const words = el('span');
      const input = el('input', { type: 'range', min: String(c.min), step: String(c.step ?? 1) });
      input.oninput = () => { stop(); cancelAnimationFrame(frame); state[c.key] = Number(input.value); settle(); show(); report(false); };
      input.onchange = () => report(true);
      widgets.push(() => {
        input.max = String(Math.min(c.max ?? Infinity, top(c.key)));
        input.value = String(state[c.key]);
        words.textContent = c.label(t, state);
        input.setAttribute('aria-valuetext', c.value ? c.value(t, state) : String(state[c.key]));
      });
      return el('label', { className: 'range' }, words, input);
    },
    select(c) {
      const words = el('span');
      const input = el('select');
      input.onchange = () => { stop(); go({ [c.key]: input.value, ...(c.also ?? {}) }); };
      widgets.push(() => {
        const list = c.options(t);
        if (input.options.length !== list.length || input.options[0].textContent !== list[0][1]) input.replaceChildren(...list.map(([value, label]) => el('option', { value }, label)));
        input.value = String(state[c.key]);
        words.textContent = c.label(t);
      });
      return el('label', {}, words, input);
    },
    check(c) {
      const words = el('span');
      const input = el('input', { type: 'checkbox' });
      input.onchange = () => { stop(); go({ [c.key]: input.checked }); };
      widgets.push(() => { input.checked = state[c.key]; words.textContent = c.label(t); });
      return el('label', {}, input, words);
    },
    steps(c) {
      const back = el('button', { type: 'button' });
      const next = el('button', { type: 'button' });
      const run = el('button', { type: 'button' });
      const count = el('span', { className: 'count' });
      const last = () => Math.min(c.max ?? Infinity, top(c.key));
      back.onclick = () => { stop(); if (state[c.key] > 0) go({ [c.key]: Math.ceil(state[c.key]) - 1 }); };
      next.onclick = () => { stop(); go({ [c.key]: state[c.key] >= last() ? 0 : Math.floor(state[c.key]) + 1 }); };
      run.onclick = () => {
        if (playing) { stop(); show(); report(true); return; }
        const forward = () => {
          if (state[c.key] >= last()) { stop(); show(); report(true); return; }
          go({ [c.key]: Math.floor(state[c.key]) + 1 }, false);
        };
        if (state[c.key] >= last()) go({ [c.key]: 0 }, false);
        playing = setInterval(forward, c.everyMs ?? 1100);
        forward();
      };
      widgets.push(() => {
        back.textContent = c.words(t).back;
        next.textContent = state[c.key] >= last() ? c.words(t).again : c.words(t).next;
        run.textContent = playing ? c.words(t).stop : c.words(t).run;
        back.setAttribute('aria-disabled', String(state[c.key] <= 0));
        run.hidden = still;
        count.textContent = c.words(t).count(state[c.key], last());
      });
      return el('div', { className: 'steps' }, back, next, run, count);
    },
    goto(c) {
      const b = el('button', { type: 'button' });
      b.onclick = () => { const to = c.to(state); if (to) channel?.navigateRef({ targetNodeId: to }); };
      widgets.push(() => { b.hidden = !channel || !c.to(state); b.textContent = c.label(t, state); });
      return b;
    },
  };

  function write() {
    document.title = t.title;
    root.lang = lang;
  }

  controls.append(...FIGURE.controls.map((c) => MAKE[c.type](c)));
  FIGURE.wire?.({ drawing, state, go, stop, show, report: () => report(true), still: () => still });
  write();
  show();

  acceptFigureChannel(window, {
    onInit(params, opened) {
      channel = opened;
      lang = params.locale;
      t = FIGURE.text[lang];
      capturing = params.mode === 'capture';
      still = still || params.reducedMotion === true;
      root.dataset.theme = params.theme;
      Object.assign(state, params.initialParams);
      settle();
      write();
      show();
      channel.resize({ heightPx: document.querySelector('main').scrollHeight });
      report(false);
    },
    onSetState(params) {
      stop();
      go(params.params, !capturing);
      if (capturing && params.stepId) channel.captureReady({ plateId: params.stepId, svgMarkup: new XMLSerializer().serializeToString(drawing) });
    },
  });

})();
