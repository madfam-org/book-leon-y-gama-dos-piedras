// The count by twenties: a dot is one, a flag twenty, a feather four hundred and a bag eight thousand.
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
