{
  const $ = id => document.getElementById(id);
  const base = document.currentScript.src.replace(/app\.js.*$/, '');
  const say = text => (window.LUMEN_TEXT || {})[text] || text; /* es/strings.js and pt/strings.js */

  /* ---- Language menu: keep the reader's place, close on an outside click ---- */
  document.addEventListener('click', e => {
    const menu = document.querySelector('.lang'), link = e.target.closest('[data-lang]');
    if (link) link.hash = location.hash;
    if (!menu.contains(e.target)) menu.open = false;
  });

  /* ---- Pedal tour ---- */
  const screens = {
    home: ['01-stage-clean', 'Home', 'See the whole rig at a glance: the active scene, the signal chain, preset volume, amp master and the load on both processor cores.'],
    chain: ['02-slot-edit', 'Signal chain', 'All twelve slots on one screen. Turn PARA to pick a block, click it to switch the block on or off, or hold it to move the block. The three knobs change its settings.'],
    drive: ['08-drive', 'Drive', 'Open the drive block and set gain, bass and mids from the three knobs. The number at top right shows there is a second page.'],
    amp: ['03-amp', 'Amp', 'Gain, bass and mids for a neural amp model. Treble, presence and master are on the next page.'],
    cab: ['04-cab-mic', 'Cab', 'Move the microphone. Position, distance, pan, phase and room level are all adjustable on the pedal.'],
    drums: ['06-drum-machine', 'Drums', 'A 16-step sequencer with six voices. The footswitches start it, trigger a fill or tap in the tempo.'],
    loop: ['05-looper', 'Looper', 'Twelve loop slots, one for each front-panel button. Set playback level, feedback and speed.'],
    usb: ['09-usb-settings', 'USB audio', 'Record your dry guitar and the processed sound together, and set how loud your computer plays back.'],
  };
  const show = key => {
    const [file, name, text] = screens[key].map(say);
    const src = `${base}assets/screens/${file}.png`;
    $('pedal-lcd').src = src;
    $('big-lcd').src = src;
    $('big-lcd').alt = say('Lumen OS {name} screen on the Tank Pro display').replace('{name}', name);
    $('screen-name').textContent = name;
    $('screen-text').textContent = text;
    for (const b of document.querySelectorAll('[data-screen]')) b.setAttribute('aria-pressed', b.dataset.screen === key);
  };
  const keys = Object.keys(screens);
  $('screen-tabs').innerHTML = keys.map(k => `<button type="button" data-screen="${k}">${say(screens[k][1])}</button>`).join('');
  for (const k of keys) new Image().src = `${base}assets/screens/${screens[k][0]}.png`;
  show('home');

  /* Scroll zooms from the pedal into its screen, then steps through the screens.
     Without motion the two views simply follow each other down the page. */
  const stage = $('stage'), still = matchMedia('(prefers-reduced-motion: reduce)');
  const ZOOM = 1.1, STEP = .4; /* in screen heights */
  const clamp = v => Math.min(1, Math.max(0, v));
  const part = (p, from, to) => clamp((p - from) / (to - from));
  let rest, step = -1, queued = false;
  const measure = () => {
    document.documentElement.classList.toggle('motion', !still.matches);
    for (const id of ['pedal', 'pedal-body', 'pitch', 'hint', 'inside', 'big-lcd']) $(id).removeAttribute('style');
    stage.style.height = '';
    if (still.matches) { rest = null; stage.firstElementChild.removeAttribute('style'); return; }
    const vh = stage.firstElementChild.offsetHeight;
    stage.style.height = vh * (1 + ZOOM + STEP * keys.length) + 'px';
    const box = $('pedal').getBoundingClientRect(), from = $('pedal-lcd').getBoundingClientRect(), to = $('big-lcd').getBoundingClientRect();
    rest = {
      vh, scale: to.width / from.width,
      x: from.left - box.left + from.width / 2, y: from.top - box.top + from.height / 2,
      dx: to.left + to.width / 2 - from.left - from.width / 2,
      dy: to.top + to.height / 2 - from.top - from.height / 2,
    };
    frame();
  };
  const frame = () => {
    queued = false;
    if (!rest) return;
    const y = (scrollY - stage.offsetTop) / rest.vh;
    const p = clamp(y / ZOOM), e = p * p * (3 - 2 * p), s = rest.scale ** e;
    /* keep the pedal's screen travelling in a straight line to the centre */
    $('pedal').style.transform = `translate(${rest.dx * e + rest.x * (1 - s)}px, ${rest.dy * e + rest.y * (1 - s)}px) scale(${s})`;
    $('pedal').style.visibility = p < 1 ? '' : 'hidden';
    $('pedal-body').style.opacity = 1 - part(p, .5, .85);
    $('pedal').classList.toggle('zooming', p > .12);
    $('pitch').style.opacity = $('hint').style.opacity = 1 - part(p, .04, .3);
    $('pitch').style.visibility = $('hint').style.visibility = p < .3 ? '' : 'hidden';
    $('inside').style.opacity = part(p, .85, 1);
    $('inside').style.visibility = p > .85 ? 'visible' : 'hidden';
    $('big-lcd').style.opacity = p < 1 ? 0 : 1;
    const now = p < .05 ? -1 : p < 1 ? 0 : Math.min(keys.length - 1, Math.floor((y - ZOOM) / STEP));
    if (now !== step) { step = now; if (now >= 0) show(keys[now]); }
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  still.addEventListener('change', measure);
  document.fonts?.ready.then(measure);
  measure();
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-screen]');
    if (!b) return;
    if (rest && b.closest('#screen-tabs')) scrollTo({ top: stage.offsetTop + rest.vh * (ZOOM + STEP * (keys.indexOf(b.dataset.screen) + .5)), behavior: 'instant' });
    show(b.dataset.screen);
  });

  /* ---- Sound pictures: a decaying impulse and three synth voices ---- */
  $('impulse').innerHTML = Array.from({ length: 70 }, (_, i) => {
    const h = 4 + 180 * Math.exp(-i / 13) * Math.abs(Math.sin(i * 2.4 + 1.3) * .6 + Math.cos(i * 1.1) * .4);
    return `<rect x="${i * 8}" y="${100 - h / 2}" width="4" height="${h}" rx="2"/>`;
  }).join('');

  /* ---- The Lumen startup wave: same curves and colours as the pedal's boot screen (tank_boot.c) ---- */
  const spectrum = '52e2ff52daff52ceff52c6ff52beff52b6ff52aaff52a1ff5299ff5a91ff628dff6a85ff7381ff7b7dff8375ff8b71ff9469ffa469f6ac69eebd65e6c565ded565d5de61cdee61c5f661bdf661b4ff65a4ff699cff6d94ff7183ff757bff7573ff7962ff8562ff8d62ff9962ffa162ffae62ffba62ffc262ffce5aeed26ad5d673c5d67bacda839cde8b83e29473e69c5aeaa45aeaac52e6b44ae2bd4ae2c541decd41decd39dad531d6de39dae639dae641dae641deee4adeee4adef652e2f6'.match(/.{6}/g).map(h => [0, 2, 4].map(n => parseInt(h.substr(n, 2), 16)));
  const hue = v => {
    const n = Math.floor(v), f = v - n, a = spectrum[n & 63], b = spectrum[(n + 1) & 63];
    return a.map((c, k) => Math.round(c + (b[k] - c) * f)).join();
  };
  const sine = v => 127 * Math.sin(v * Math.PI / 128);
  const drawWave = (el, time) => {
    const ratio = Math.min(2, devicePixelRatio || 1), w = el.clientWidth, h = el.clientHeight;
    if (!w) return;
    if (el.width !== Math.round(w * ratio)) { el.width = Math.round(w * ratio); el.height = Math.round(h * ratio); }
    const g = el.getContext('2d'), k = w / 273, n = Math.min(273, Math.ceil(w / 2));
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.clearRect(0, 0, w, h);
    g.lineWidth = Math.max(1.6, k * 1.1);
    g.lineCap = 'round';
    const top = [], low = [];
    for (let s = 0; s <= n; s++) {
      const i = s / n * 272, edge = 127 + sine(i * 256 / 272 + 192);
      const a = sine(i * 3 + time / 6), b = sine(i * 5.5 - time / 4), c = sine(i * 1.5 + time / 9);
      top.push([i * k, h / 2 + (a * 3 + b * 2 + c * 2) * edge / 4096 * k]);
      low.push([i * k, h / 2 + (b * 3 - a * 2 + c) * edge / 4096 * k]);
    }
    const colour = g.createLinearGradient(0, 0, w, 0);
    for (let s = 0; s <= 24; s++) colour.addColorStop(s / 24, `rgb(${hue(s / 24 * 272 / 6 + time / 80)})`);
    const trace = points => points.forEach(p => g.lineTo(p[0], p[1]));
    g.fillStyle = g.strokeStyle = colour;
    g.globalAlpha = .29;
    g.beginPath(); trace(top); trace([...low].reverse()); g.fill();
    g.globalAlpha = .7;
    g.beginPath(); trace(low); g.stroke();
    g.globalAlpha = 1;
    g.beginPath(); trace(top); g.stroke();
  };
  const live = document.querySelector('[data-wave=live]'), quiet = document.querySelector('[data-wave=still]');
  let waveTime = 3000, before = 0, seen = true, looping = false;
  const roll = t => {
    if (!seen || still.matches || document.hidden) { looping = false; return; }
    if (t - before > 30) {
      waveTime += Math.min(60, t - before) * .3; /* slower than the pedal, so it stays restful */
      before = t;
      drawWave(live, waveTime);
    }
    requestAnimationFrame(roll);
  };
  const wake = () => {
    drawWave(live, waveTime); drawWave(quiet, 3900);
    if (!looping) { looping = true; requestAnimationFrame(roll); }
  };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }).observe(live);
  document.addEventListener('visibilitychange', wake);
  still.addEventListener('change', wake);
  addEventListener('resize', wake);
  wake();

  /* ---- Routing: [name, blocks before the split, path A, path B, blocks after, stereo out, note] ---- */
  const routes = [
    ['Serial', 12, 0, 0, 0, 0, 'All twelve blocks in one line.'],
    ['2-4-2', 2, 4, 4, 2, 0, 'Share two blocks, split into two paths of four, then rejoin for the last two.'],
    ['3-4-1', 3, 4, 4, 1, 0, 'Three shared blocks up front, two paths of four, one block to finish.'],
    ['1-4-3', 1, 4, 4, 3, 0, 'Split early, then send the blend through three shared blocks.'],
    ['5-5-2', 0, 5, 5, 2, 0, 'Two five-block rigs from the first note, blended into two shared blocks.'],
    ['6 | 6', 0, 6, 6, 0, 1, 'Two separate six-block rigs, one to each output.'],
    ['2-5 | 5', 2, 5, 5, 0, 1, 'Two shared blocks feed two five-block rigs, one to each output.'],
    ['4-4 | 4', 4, 4, 4, 0, 1, 'Four shared blocks feed two four-block rigs, one to each output.'],
  ];
  const drawRoute = i => {
    const [name, pre, a, b, post, stereo, note] = routes[i].map(v => say(v));
    const W = 760, mid = 100, ya = a ? 48 : mid, yb = 152, size = 44;
    const cols = pre + Math.max(a, b) + post, split = a > 0;
    const step = Math.min(62, 640 / cols), pad = split ? 34 : 0;
    const start = (W - cols * step - pad * 2) / 2;
    const s = Math.min(size, step - 9);
    const box = (x, y, c) => `<rect class="${c}" x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="7"/>`;
    let boxes = '', x = start + step / 2;
    for (let n = 0; n < pre; n++, x += step) boxes += box(x, mid, 'shared');
    const x0 = start + pre * step + pad / 2;
    x += pad;
    for (let n = 0; n < Math.max(a, b); n++, x += step) boxes += box(x, ya, 'a') + box(x, yb, 'b');
    const x1 = start + (pre + a) * step + pad * 1.5;
    x += pad;
    if (split) for (let n = 0; n < post; n++, x += step) boxes += box(x, mid, 'shared');
    const end = stereo ? W - 40 : x1;
    const lines = split
      ? `<path class="wire" d="M0 ${mid}H${x0}"/>
         <path class="wire wa" d="M${x0} ${mid}V${ya}H${end}${stereo ? '' : `V${mid}`}"/>
         <path class="wire wb" d="M${x0} ${mid}V${yb}H${end}${stereo ? '' : `V${mid}`}"/>
         ${stereo ? `<text x="${W - 28}" y="${ya + 8}">L</text><text x="${W - 28}" y="${yb + 8}">R</text>` : `<path class="wire" d="M${x1} ${mid}H${W}"/>`}`
      : `<path class="wire" d="M0 ${mid}H${W}"/>`;
    $('route-map').innerHTML = lines + boxes;
    $('route-map').setAttribute('aria-label', `${name}: ${note}`);
    $('route-note').textContent = note;
    [...$('route-tabs').children].forEach((el, n) => el.setAttribute('aria-pressed', n === i));
  };
  $('route-tabs').innerHTML = routes.map((r, i) => `<button type="button" data-route="${i}">${say(r[0])}</button>`).join('');
  $('route-tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-route]');
    if (b) drawRoute(+b.dataset.route);
  });
  drawRoute(1);

  /* ---- Drum machine: factory grooves and voices follow Lumen's own drum model ---- */
  const K = 1, S = 2, H = 4, O = 8, T = 16, C = 32;
  const voices = [['Crash', C], ['Open hat', O], ['Closed hat', H], ['Tom', T], ['Snare', S], ['Kick', K]];
  const grooves = {
    'Rock 4/4': [K|H, H, H, H, S|H, H, H, H, K|H, H, K|H, H, S|H, H, O, H],
    'Funk 16th': [K|H, H, H, K, S|H, H, K, H, H, K, K|H, H, S|H, H, O, S],
    'Shuffle': [K|H, 0, H, K, S|H, 0, H, 0, K|H, 0, H, K, S|H, 0, O, 0],
    'Metronome': [K|H, 0, 0, 0, H, 0, 0, 0, H, 0, 0, 0, H, 0, 0, 0],
    'Metal double': [K|C, K, K|H, K, S|H, K, K|H, K, K|H, K, K|H, K, S|H, K, K|O, K],
    'Blues 12/8': [K|H, 0, H, 0, S|H, 0, H, K, K|H, 0, H, 0, S|H, 0, H, S],
    'Pop groove': [K|H, 0, H, 0, S|H, 0, H, K, 0, H, K|H, 0, S|H, 0, O, 0],
    'Punk fast': [K|H, 0, H, 0, S|H, 0, K|H, 0, K|H, 0, K|H, 0, S|H, 0, O, 0],
    'Reggae one': [H, 0, H, 0, K|S|H, 0, H, 0, H, 0, H, 0, K|S|H, 0, O, 0],
    'Jazz swing': [K|H, 0, 0, H, H, 0, H, S, H, 0, 0, H, S|H, 0, O, 0],
    'Ballad': [K|H, 0, H, 0, 0, 0, H, 0, S|H, 0, H, K, 0, 0, H, 0],
  };
  const fill = [S|T, T, S|K, T|S];
  let steps = [...grooves['Funk 16th']];
  let ctx, noise, timer, at = 0, next = 0, armed = false, crash = false, openHat;

  $('groove').innerHTML = Object.keys(grooves).map(g => `<option${g === 'Funk 16th' ? ' selected' : ''}>${g}</option>`).join('');
  $('grid').innerHTML = voices.map(([name, bit]) =>
    `<span class="voice">${say(name)}</span>` + steps.map((_, i) =>
      `<button type="button" class="cell" data-step="${i}" data-bit="${bit}" aria-label="${say(name)}, ${say('step')} ${i + 1}"></button>`).join('')).join('');
  const cells = [...$('grid').querySelectorAll('.cell')];
  const paint = () => cells.forEach(c => c.setAttribute('aria-pressed', !!(steps[c.dataset.step] & c.dataset.bit)));
  const playhead = n => cells.forEach(c => c.classList.toggle('now', +c.dataset.step === n));
  paint();

  const env = (t, level, length, to) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(level, t);
    g.gain.exponentialRampToValueAtTime(.001, t + length);
    g.connect(to);
    return g;
  };
  const tone = (t, type, from, to, glide, level, length, out) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + glide);
    o.connect(env(t, level, length, out));
    o.start(t); o.stop(t + length + .01);
  };
  const hiss = (t, cut, level, length, out) => {
    const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = env(t, level, length, out);
    n.buffer = noise; f.type = 'highpass'; f.frequency.value = cut;
    n.connect(f).connect(g);
    n.start(t); n.stop(t + length + .02);
    return g;
  };
  const hit = (mask, t) => {
    const out = ctx.createGain();
    out.gain.value = .45;
    out.connect(ctx.destination);
    if (mask & K) { tone(t, 'sine', 166, 46, .09, 1, .24, out); tone(t, 'triangle', 1800, 0, 0, .32, .012, out); }
    if (mask & S) { tone(t, 'sine', 195, 0, 0, .45, .14, out); hiss(t, 1400, .65, .17, out); }
    if (mask & H) {
      if (openHat) { openHat.gain.cancelScheduledValues(t); openHat.gain.setTargetAtTime(.0001, t, .004); openHat = null; }
      hiss(t, 7500, .38, .055, out);
    }
    if (mask & O) openHat = hiss(t, 6800, .42, .3, out);
    if (mask & T) tone(t, 'sine', 136, 76, .14, .7, .21, out);
    if (mask & C) hiss(t, 4800, .46, .65, out);
  };
  const audio = () => {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    ctx.resume();
  };
  const tick = () => {
    if (next < ctx.currentTime) next = ctx.currentTime + .02; /* the tab was asleep */
    while (next < ctx.currentTime + .12) {
      const n = at;
      let mask = steps[n];
      if (armed && n >= 12) {
        mask = fill[n - 12];
        if (n === 15) { armed = false; crash = true; }
      } else if (n === 0 && crash) { mask |= C; crash = false; }
      if (mask) hit(mask, next);
      setTimeout(() => timer && playhead(n), Math.max(0, (next - ctx.currentTime) * 1000));
      const swing = $('swing').value / 150;
      next += 15 / $('bpm').value * (n % 2 ? 1 - swing : 1 + swing);
      at = (n + 1) % 16;
    }
  };
  const stop = () => {
    clearInterval(timer); timer = null; armed = crash = false;
    playhead(-1);
    $('play').textContent = say('Play');
  };
  const play = () => {
    audio();
    at = 0; next = ctx.currentTime + .05;
    timer = setInterval(tick, 25);
    $('play').textContent = say('Stop');
  };
  $('play').addEventListener('click', () => timer ? stop() : play());
  $('fill').addEventListener('click', () => { if (!timer) play(); armed = true; });
  $('clear').addEventListener('click', () => { steps.fill(0); paint(); });
  $('groove').addEventListener('change', e => { steps = [...grooves[e.target.value]]; paint(); });
  $('grid').addEventListener('click', e => {
    const c = e.target.closest('.cell');
    if (!c) return;
    steps[c.dataset.step] ^= c.dataset.bit;
    paint();
    if (!timer && steps[c.dataset.step] & c.dataset.bit) { audio(); hit(+c.dataset.bit, ctx.currentTime + .01); }
  });
  for (const id of ['bpm', 'swing']) $(id).addEventListener('input', e => {
    $(id + '-out').textContent = e.target.value + (id === 'swing' ? '%' : '');
  });
}
