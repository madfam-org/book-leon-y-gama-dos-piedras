// The ring of fifty-two years: four signs and thirteen numbers name each year only once.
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
