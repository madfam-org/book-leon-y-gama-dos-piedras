// The drift of a year of 365 days against the sun over 104 years, left alone or mended in two ways.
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
