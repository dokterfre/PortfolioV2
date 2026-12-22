(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const projects = window.PROJECTS, tracks = window.TRACKS;
  const PREVIEW = window.PREVIEW || null;          // only used for the preview version
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- files ----------
     On Netlify, images go through its image service: an 8 MB .png arrives
     as a ~300 KB .webp. Anywhere else the original file is used. */
  const real = src => PREVIEW ? PREVIEW[src] : src;
  const isVideo = src => /\.mp4$/i.test(src);
  const onNetlify = !PREVIEW && location.protocol === 'https:';
  const imgUrl = (src, w) => onNetlify
    ? `/.netlify/images?url=${encodeURIComponent('/' + encodeURI(src))}&w=${w}&q=80&fm=webp`
    : encodeURI(src);

  function setImg(img, src, w) {
    const file = real(src);
    if (!file) return;
    img.onerror = () => { img.onerror = null; img.src = encodeURI(file); };
    img.src = imgUrl(file, w);
  }

  function media(src, w, alt = '') {
    const file = real(src);
    if (!file) return null;
    if (isVideo(file)) {
      const v = document.createElement('video');
      v.muted = v.loop = v.playsInline = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      v.preload = 'none';
      v.dataset.src = encodeURI(file);
      if (alt) v.setAttribute('aria-label', alt);
      onScreen.observe(v);
      return v;
    }
    const i = new Image();
    i.loading = 'lazy'; i.decoding = 'async'; i.alt = alt;
    setImg(i, src, w);
    return i;
  }

  // videos load and play only while they are on screen
  const onScreen = new IntersectionObserver(entries => entries.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) {
      if (!v.src) v.src = v.dataset.src;
      if (calm) v.controls = true; else v.play().catch(() => {});
    } else v.pause();
  }), { rootMargin: '150px' });

  $$('img[data-src]').forEach(i => setImg(i, i.dataset.src, i.classList.contains('portrait') ? 2000 : 400));

  /* ---------- project tiles ---------- */
  function tile(p) {
    const a = document.createElement('a');
    a.className = 'tile';
    a.href = '#work-' + p.slug;
    a.innerHTML = `<div class="tile-text"><b>${esc(p.title)}</b><span>${esc(p.service)}</span></div><div class="cover${p.cover.length > 1 ? ' two' : ''}"></div>`;
    p.cover.forEach(c => { const m = media(c, 1400); if (m) a.lastChild.append(m); });
    a.peek = p.cover.find(c => real(c) && !isVideo(real(c)));
    return a;
  }
  $('#home-grid').append(...projects.filter(p => p.home).map(tile));

  const all = $('#all-grid');
  const allTiles = projects.map(p => ({ p, el: tile(p) }));
  all.append(...allTiles.map(t => t.el));

  const tags = ['All', ...new Set(projects.flatMap(p => p.tags))];
  $('#filters').innerHTML = tags.map((t, i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join('');
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', e.currentTarget).forEach(x => x.setAttribute('aria-pressed', x === b));
    allTiles.forEach(({ p, el }) => { el.hidden = b.textContent !== 'All' && !p.tags.includes(b.textContent); });
  });

  // project list: the image floats after the cursor and tilts with its speed
  const peek = $('.peek');
  let px = 0, py = 0, tx = 0, ty = 0, vx = 0, shown = false, hideTimer = 0;
  all.addEventListener('pointermove', e => {
    const t = e.target.closest('.tile');
    if (e.pointerType === 'touch' || !t || !t.peek) { hidePeek(); return; }
    if (peek.dataset.for !== t.peek) { peek.dataset.for = t.peek; setImg(peek, t.peek, 900); }
    tx = e.clientX; ty = e.clientY;
    if (shown) return;
    clearTimeout(hideTimer);
    if (peek.hidden) { px = tx; py = ty; vx = 0; }
    shown = true; peek.hidden = false;
    requestAnimationFrame(() => peek.classList.add('on'));
    requestAnimationFrame(follow);
  });
  all.addEventListener('pointerleave', hidePeek);
  function follow() {
    if (!shown) return;
    const k = calm ? 1 : .16, dx = (tx - px) * k;
    px += dx; py += (ty - py) * k;
    vx += (dx - vx) * .2;
    const w = peek.offsetWidth, h = peek.offsetHeight;
    const x = clamp(px + 28, 10, innerWidth - w - 10), y = clamp(py - h / 2, 10, innerHeight - h - 10);
    peek.style.transform = `translate(${x}px, ${y}px) rotate(${calm ? 0 : clamp(vx * .4, -8, 8)}deg)`;
    requestAnimationFrame(follow);
  }
  function hidePeek() {
    if (!shown) return;
    shown = false; peek.classList.remove('on');
    hideTimer = setTimeout(() => { if (!shown) peek.hidden = true; }, 300);
  }

  /* ---------- one project ---------- */
  function row(items, title) {
    const r = document.createElement('div');
    r.className = 'row';
    items.forEach(([src, w, h]) => {
      const m = media(src, items.length === 1 ? 2400 : 1400, title);
      if (!m) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.style.setProperty('--r', (w / h).toFixed(4));
      b.setAttribute('aria-label', 'Enlarge: ' + title);
      b.append(m);
      b.addEventListener('click', () => enlarge(src, title, h / w > 2));
      r.append(b);
    });
    return r;
  }

  function showWork(slug) {
    const i = projects.findIndex(p => p.slug === slug);
    if (i < 0) return false;
    const p = projects[i], n = projects[(i + 1) % projects.length], prev = projects[(i - 1 + projects.length) % projects.length];
    const wrap = document.createElement('article');
    wrap.className = 'work';
    const text = document.createElement('div');
    text.className = 'work-text';
    text.innerHTML = `<h1>${esc(p.title)}</h1><span>${esc(p.service)}</span><p>${esc(p.text)}</p>`;
    const pager = document.createElement('nav');
    pager.className = 'pager';
    pager.setAttribute('aria-label', 'More projects');
    pager.innerHTML = `<a class="prev" href="#work-${prev.slug}">Previous project</a><a class="next" href="#work-${n.slug}"><span>Next project</span><b>${esc(n.title)}</b></a>`;
    wrap.append(row(p.rows[0], p.title), text, ...p.rows.slice(1).map(r => row(r, p.title)), pager);
    $('#view-work').replaceChildren(wrap);
    return p.title;
  }

  const box = $('.box'), boxIn = $('.box-in');
  function enlarge(src, title, long) {
    const m = media(src, 2400, title);
    if (m.tagName === 'VIDEO') m.controls = true;
    if (long) m.className = 'long';
    boxIn.replaceChildren(m);
    box.showModal();
  }
  $('.box-close').addEventListener('click', () => box.close());
  boxIn.addEventListener('click', e => { if (e.target.tagName !== 'VIDEO') box.close(); });
  box.addEventListener('close', () => boxIn.replaceChildren());

  /* ---------- pages ---------- */
  const views = ['home', 'projects', 'work', 'sound', 'about', 'contact'];
  const nav = $('.nav'), scrolls = {};
  let view = 'home', head = null, key = '', clicked = false, headEnd = 0;
  history.scrollRestoration = 'manual';
  addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) clicked = true; }, true);

  function route(first) {
    const hash = location.hash.slice(1);
    if (hash === 'main-content') { clicked = false; return; }
    let name = views.includes(hash) && hash !== 'work' ? hash : 'home', title = '';
    if (hash.startsWith('work-') && (title = showWork(hash.slice(5)))) name = 'work';
    if (box.open) box.close();
    views.forEach(v => { $('#view-' + v).hidden = v !== name; });
    document.body.dataset.view = view = name;
    head = $('.hero, .head', $('#view-' + name));
    $$('.nav nav a').forEach(a => a.hash === '#' + name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    document.title = (title || { home: '', projects: 'Projects', sound: 'Sound', about: 'About', contact: 'Contact' }[name]) ;
    document.title = document.title ? document.title + ' – Frederic Steegmans' : 'Frederic Steegmans';
    hidePeek();
    key = hash || 'home';
    measure();
    scrollTo(0, clicked || first === true ? 0 : scrolls[key] || 0);
    if (first !== true) $('main').focus({ preventScroll: true });
    clicked = false;
    onScroll();
    setPalette(name);
    fitMarks();
  }
  const measure = () => { headEnd = head ? head.offsetHeight : 0; };
  function onScroll() {
    scrolls[key] = scrollY;
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('hashchange', route);

  /* ---------- footer: the same on every page, edit it here ---------- */
  const MAIL = 'fredericsteegmans@gmail.com';
  $$('.foot').forEach(f => {
    f.innerHTML = `
      <div class="foot-top">
        <p class="foot-say">Thank you for visiting my portfolio!</p>
        <a class="btn" href="#contact">Get in touch</a>
      </div>
      <div class="foot-cols">
        <nav aria-label="Footer">
          <h2>Pages</h2>
          <a href="#home">Home</a><a href="#projects">Projects</a><a href="#sound">Sound</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <div>
          <h2>Elsewhere</h2>
          <a href="https://www.linkedin.com/in/frederic-steegmans-0844b529b/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://www.instagram.com/dr.fre__/" target="_blank" rel="noopener">Instagram</a>
          <a href="assets/pdf/CV - A4.pdf" target="_blank" rel="noopener">Résumé</a>
        </div>
        <div>
          <h2>Contact</h2>
          <a href="mailto:${MAIL}">${MAIL.replace('@', '<wbr>@')}</a>
        </div>
        <button type="button" class="to-top">Back to top</button>
      </div>
      <div class="foot-line"><span>© ${new Date().getFullYear()} Frederic Steegmans</span><span>Sound, design and code</span></div>`;
  });
  $$('.to-top').forEach(b => b.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    $('main').focus({ preventScroll: true });
  }));

  // the big name in the footer always fills the full width
  function fitMarks() {
    $$('.foot-mark').forEach(m => {
      if (!m.offsetParent) return;
      m.style.fontSize = '100px';
      const w = m.firstChild.getBoundingClientRect().width;
      if (w) m.style.fontSize = (m.clientWidth / w * 100 * .99) + 'px';
    });
  }

  const copy = $('#copy');
  copy.addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(MAIL); } catch { ok = false; }
    copy.textContent = ok ? 'Email address copied' : 'Select the address above to copy it';
    setTimeout(() => { copy.textContent = 'Copy email address'; }, 2500);
  });

  /* ---------- music ---------- */
  const audio = new Audio(); audio.preload = 'none';
  const player = $('.player'), seek = $('#p-seek');
  let current = -1, playing = false, fakeTime = 0;
  let ctx, analyser, bins;

  $$('.tracks').forEach(list => {
    list.innerHTML = tracks.map((t, i) => `<li><button type="button" class="track" data-i="${i}"><img alt="" loading="lazy" width="84" height="84"><span><b>${esc(t.title)}</b><em>${esc(t.role)}</em></span><small>${esc(t.text)}</small><span class="t">${t.time}</span></button></li>`).join('');
    $$('.track', list).forEach((b, i) => {
      setImg($('img', b), tracks[i].cover, 300);
      b.addEventListener('click', () => current === i ? toggle() : start(i));
    });
  });

  const secs = t => t.split(':').reduce((m, s) => m * 60 + +s, 0);
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  function connect() {            // lets the letters in the hero move with the music
    if (ctx || PREVIEW || location.protocol === 'file:') return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      analyser = ctx.createAnalyser(); analyser.fftSize = 2048; analyser.smoothingTimeConstant = .72;
      bins = new Uint8Array(analyser.frequencyBinCount);
      ctx.createMediaElementSource(audio).connect(analyser).connect(ctx.destination);
    } catch { analyser = null; }
  }
  function start(i) {
    current = (i + tracks.length) % tracks.length;
    player.hidden = false; document.body.classList.add('playing-bar');
    fakeTime = 0;
    $('#p-title').textContent = tracks[current].title + (PREVIEW ? ' (no sound in this preview)' : '');
    if (!PREVIEW) audio.src = encodeURI(tracks[current].src);
    resume();
  }
  function resume() {
    connect(); if (ctx) ctx.resume();
    if (PREVIEW) return state(true);
    audio.play().catch(err => {
      if (err.name === 'AbortError') return;
      state(false); $('#p-title').textContent = 'This track can’t be loaded right now';
    });
  }
  function toggle() {
    if (current < 0) return start(0);
    if (!playing) return resume();
    PREVIEW ? state(false) : audio.pause();
  }
  function state(on) {
    playing = on;
    $('#p-toggle').textContent = on ? 'Pause' : 'Play';
    $('.hero-play').textContent = on ? 'Pause the music' : `Play ‘${tracks[Math.max(0, current)].title}’`;
    $$('.track').forEach(b => b.classList.toggle('on', +b.dataset.i === current));
  }
  audio.addEventListener('play', () => state(true));
  audio.addEventListener('pause', () => state(false));
  audio.addEventListener('ended', () => start(current + 1));
  const length = () => audio.duration && isFinite(audio.duration) ? audio.duration : current < 0 ? 0 : secs(tracks[current].time);
  function tick() {
    const t = PREVIEW ? fakeTime : audio.currentTime;
    if (!seek.matches(':active')) seek.value = length() ? t / length() * 1000 : 0;
    $('#p-time').textContent = fmt(Math.max(0, length() - t));
  }
  audio.addEventListener('timeupdate', tick);
  seek.addEventListener('input', () => {
    const t = seek.value / 1000 * length();
    if (PREVIEW) fakeTime = t; else audio.currentTime = t;
    tick();
  });
  $('#p-toggle').addEventListener('click', toggle);
  $('#p-next').addEventListener('click', () => start(current + 1));
  $('#p-close').addEventListener('click', () => {
    audio.pause(); current = -1; state(false);
    player.hidden = true; document.body.classList.remove('playing-bar');
  });
  $('.hero-play').addEventListener('click', toggle);

  /* ---------- the letters: an eight-band equalizer ---------- */
  const letters = $$('.letters i'), level = letters.map(() => 0);
  let mx = -1e4, my = -1e4, low = 0;
  addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { mx = e.clientX; my = e.clientY; } });
  document.documentElement.addEventListener('pointerleave', () => { mx = my = -1e4; });

  function bands(now) {
    if (!playing) return null;
    if (analyser) {
      analyser.getByteFrequencyData(bins);
      const hz = ctx.sampleRate / analyser.fftSize, edges = [30, 90, 180, 360, 720, 1500, 3200, 7000, 14000];
      return letters.map((_, i) => {
        const a = Math.floor(edges[i] / hz), b = Math.max(a + 1, Math.floor(edges[i + 1] / hz));
        let s = 0; for (let k = a; k < b; k++) s += bins[k];
        return clamp((s / (b - a) / 255 - .3) * 1.55, 0, 1);
      });
    }
    const beat = now / 1000 * 1.9;   // no access to the signal: a plain pulse
    return letters.map((_, i) => {
      const kick = Math.pow(1 - (beat % 1), 3), off = Math.pow(1 - ((beat + .5) % 1), 4);
      return clamp((i < 3 ? kick * (1 - i * .2) : off * (.4 + .12 * i)) + .22 * Math.abs(Math.sin(beat * (1.3 + i * .37) + i)), 0, 1);
    });
  }

  let born = performance.now();
  function moveLetters(now) {
    const b = bands(now), intro = (now - born) / 1000;
    letters.forEach((el, i) => {
      let target = b ? b[i] * .62 : 0;
      const wave = intro - .15 - i * .075;                 // one wave on arrival
      if (wave > 0 && wave < .8) target = Math.max(target, Math.sin(wave / .8 * Math.PI) * .5);
      if (!b && scrollY < innerHeight && my > 0) {          // reacts to the cursor
        const r = el.getBoundingClientRect();
        const d = Math.hypot(mx - r.left - r.width / 2, (my - r.bottom + r.height * .4) * .7);
        target = Math.max(target, .4 * Math.exp(-d * d / (2 * Math.pow(innerWidth * .085, 2))));
      }
      level[i] += (target - level[i]) * (target > level[i] ? .34 : .13);
      el.style.transform = level[i] > .002 ? `scaleY(${(1 + level[i]).toFixed(3)})` : '';
    });
    low += ((b ? (b[0] + b[1]) / 2 : 0) - low) * .18;
  }

  /* ---------- grainy colour field ---------- */
  const canvas = $('#bg');
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const PALETTES = {            // ground, middle, glow
    home: ['#240920', '#f85074', '#ff6fa6'],
    sound: ['#dd5567', '#fd8bba', '#fda9cc'],
    about: ['#f556a6', '#fa97c5', '#dd94cc'],
    contact: ['#0a0a0a', '#2b2440', '#f85074']
  };
  let target = PALETTES.home.map(rgb), pal = PALETTES.home.map(rgb), U, time = 12;
  function setPalette(name) {
    if (!PALETTES[name]) return;
    target = PALETTES[name].map(rgb);
    if (calm || time === 12) { pal = target.map(c => [...c]); requestAnimationFrame(() => draw(0)); }
  }
  // grain: lower number = smoother. First number = phone, second = computer.
  const GRAIN = innerWidth < 700 ? .07 : .12;
  if (gl) {
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `
      precision highp float;
      uniform vec2 res, mouse; uniform float t, low, dim; uniform vec3 a, b, c;
      float hash(vec2 p){ vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec2 uv = gl_FragCoord.xy / res;
        vec2 p = (uv - .5) * vec2(min(res.x / res.y, 1.9), 1.) * 1.5;
        p += (mouse - .5) * .16;
        for (float i = 1.; i < 4.; i++) {
          p.x += (.42 + low * .25) / i * sin(i * 1.7 * p.y + t * .22 + i * 1.3);
          p.y += .36 / i * cos(i * 1.5 * p.x - t * .17 + i * .7);
        }
        float n = .5 + .5 * sin(p.x * 1.5 + p.y * 1.1);
        float m = .5 + .5 * sin(p.y * 1.9 - p.x * .6 + 1.2);
        float up = smoothstep(.12, 1., uv.y);                 // keeps the area behind the text calm
        vec3 col = mix(a, b, smoothstep(.15, .85, n) * (.35 + .65 * up));
        col = mix(col, c, smoothstep(.42, .98, m) * (up + low * .5) * (1. - .6 * dim * smoothstep(.8, 1., uv.y)));
        col += (hash(gl_FragCoord.xy + fract(t) * 61.) - .5) * ${GRAIN.toFixed(3)};
        gl_FragColor = vec4(col, 1.);
      }`));
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p');
    gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
    U = Object.fromEntries(['res', 'mouse', 't', 'low', 'dim', 'a', 'b', 'c'].map(n => [n, gl.getUniformLocation(pr, n)]));
  }
  let sx = .5, sy = .5;
  function draw(dt) {
    if (!gl) return;
    time += dt * (1 + low * 2.5);
    pal.forEach((c, i) => c.forEach((v, k) => { c[k] += (target[i][k] - v) * .06; }));
    if (mx > -1e3) { sx += (mx / innerWidth - sx) * .04; sy += (1 - my / innerHeight - sy) * .04; }
    gl.uniform2f(U.res, canvas.width, canvas.height);
    gl.uniform2f(U.mouse, sx, sy);
    gl.uniform1f(U.t, time); gl.uniform1f(U.low, low);
    gl.uniform1f(U.dim, view === 'home' || view === 'contact' ? 1 : 0);   // white menu on top: keep it readable
    gl.uniform3fv(U.a, pal[0]); gl.uniform3fv(U.b, pal[1]); gl.uniform3fv(U.c, pal[2]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function size() {
    // draw at the screen's real sharpness (max 2x), so the grain stays fine on phones
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr);
    if (gl) { gl.viewport(0, 0, canvas.width, canvas.height); draw(0); }
    measure();
    fitMarks();
  }
  addEventListener('resize', size);

  let last = performance.now(), n = 0;
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (PREVIEW && playing) { fakeTime += dt; if (!(++n % 15)) tick(); }
    if (head && scrollY < headEnd) {
      if (view === 'home') moveLetters(now);
      draw(dt);
    }
    requestAnimationFrame(frame);
  }

  route(true);
  size();
  document.fonts.ready.then(() => { fitMarks(); measure(); });
  if (!calm) document.fonts.ready.then(() => { born = last = performance.now(); requestAnimationFrame(frame); });
})();