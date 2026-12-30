/* ==========================================================================
   JOHAN RESTREPO — THE JOURNEY THAT BUILT TRINITY
   One SVG path, drawn by the scroll (and undrawn when scrolling back):
     the line of his life through four milestones → a curve into the first crossing of the rings
     → the three rings of the Trinity mark, one after another, passing from ring to ring at their crossings
     → the line widens to the ribbon and becomes the original gold mark, placed exactly on the same geometry.
   Ring geometry (in the original logo's own units, viewBox 24 15 214 202) was fitted to the artwork's ribbons:
     centre (130.881, 135.62), rings 37.608 from it at −90° / 30° / 150°, semi-axes 36.139 × 62.443, ribbon half-width ≈ 9.
   Loaded after main.js (which splits [data-words] headlines and sets [data-jimg] photos).
   ========================================================================== */
(() => {
  const J = document.getElementById('journey');
  if (!J || !window.gsap) return;
  const $ = (s, r = J) => r.querySelector(s);
  const $$ = (s, r = J) => [...r.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the mark: original artwork + its fitted geometry ---------- */
  const LOGO = { box: [24, 15, 214, 202], c: [130.881, 135.62], d: 37.608, a: 36.139, b: 62.443, w: 9 };
  const tmb = document.getElementById('tmbSource').content.querySelector('svg').cloneNode(true);
  tmb.removeAttribute('id'); tmb.setAttribute('class', 'tmb'); tmb.setAttribute('aria-hidden', 'true');
  tmb.innerHTML = tmb.innerHTML.replace(/tmbC(\d)/g, 'jlC$1').replace(/tmbShine/g, 'jlShine');
  $('.jl__logo').appendChild(tmb);
  if (reduce) return; // the page reads as a static story (see the CSS)

  const ring = (i) => {
    const ang = ((-90 + 120 * i) * Math.PI) / 180;
    return { cx: LOGO.c[0] + LOGO.d * Math.cos(ang), cy: LOGO.c[1] + LOGO.d * Math.sin(ang), rot: ang + Math.PI / 2 };
  };
  const ringPt = (i, t) => {
    const { cx, cy, rot } = ring(i); const x = LOGO.a * Math.cos(t), y = LOGO.b * Math.sin(t);
    return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)];
  };
  const inside = (j, [x, y]) => {
    const { cx, cy, rot } = ring(j); const dx = x - cx, dy = y - cy;
    const lx = dx * Math.cos(-rot) - dy * Math.sin(-rot), ly = dx * Math.sin(-rot) + dy * Math.cos(-rot);
    return (lx / LOGO.a) ** 2 + (ly / LOGO.b) ** 2 - 1;
  };
  // crossings of ring i with ring j, as parameters on ring i
  const crossings = (i, j) => {
    const out = []; const N = 720;
    for (let k = 0; k < N; k++) {
      let t0 = (k / N) * 2 * Math.PI, t1 = ((k + 1) / N) * 2 * Math.PI;
      if (Math.sign(inside(j, ringPt(i, t0))) !== Math.sign(inside(j, ringPt(i, t1)))) {
        for (let n = 0; n < 30; n++) { const tm = (t0 + t1) / 2; if (Math.sign(inside(j, ringPt(i, tm))) === Math.sign(inside(j, ringPt(i, t0)))) t0 = tm; else t1 = tm; }
        out.push((t0 + t1) / 2);
      }
    }
    return out;
  };
  const paramOn = (i, [x, y]) => { let best = 0, bd = 1e9; for (let k = 0; k < 1440; k++) { const t = (k / 1440) * 2 * Math.PI, p = ringPt(i, t), d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = t; } } return best; };
  const far = (pts) => pts.reduce((a, p) => (Math.hypot(p[0] - LOGO.c[0], p[1] - LOGO.c[1]) > Math.hypot(a[0] - LOGO.c[0], a[1] - LOGO.c[1]) ? p : a));
  // order: lower-left ring (2) → top ring (0) → lower-right ring (1), through their outer crossings
  const A = 2, B = 0, C = 1;
  const pAB = far(crossings(A, B).map((t) => ringPt(A, t)));
  const pBC = far(crossings(B, C).map((t) => ringPt(B, t)));
  const TAU = Math.PI * 2;
  const tA = paramOn(A, pAB), tB0 = paramOn(B, pAB), tB1 = paramOn(B, pBC), tC = paramOn(C, pBC);
  const loops = [
    [A, tA, tA + TAU],
    [B, tB0, tB0 + TAU + (((tB1 - tB0) % TAU) + TAU) % TAU],
    [C, tC, tC + TAU],
  ];

  /* ---------- layout + path (rebuilt for each screen size) ---------- */
  const svg = $('.jl__svg'), path = $('.jl__path'), nodesG = $('.jl__nodes'), logoBox = $('.jl__logo'), bg = $('.jl__bg');
  const chs = $$('.jl__ch'), hud = $$('.jl__hud button');
  const T = [1.4, 3.4, 5.4];                    // when each milestone is reached
  const STOPS = [1.9, 3.9, 5.9];                // where each chapter is fully told (the close has no menu entry)
  const R = T[T.length - 1] + 1.6;              // the line turns toward the rings
  let tl = null, st = null;

  function layout() {
    const W = innerWidth, H = innerHeight, mob = W <= 760;
    // phones: the line runs down the left of the upper half, the photo beside it; the chapter reads below
    const x = mob ? W * 0.16 : W * 0.52;
    const ys = mob ? [0.22, 0.34, 0.46].map((f) => f * H) : [0.28, 0.48, 0.68].map((f) => f * H);
    const start = [x, mob ? H * 0.1 : H * 0.08];
    let s = mob ? Math.min((W * 0.72) / LOGO.box[2], (H * 0.3) / LOGO.box[3]) : Math.min((H * 0.5) / LOGO.box[3], (W * 0.5) / LOGO.box[2]); // tall screens (iPad portrait): the width keeps the mark clear of the chapter menu
    let o = [W * 0.5, H * 0.39];
    if (mob) {
      // phones: the mark sits centred in the space between the header and the closing text
      const top = ($('.nav')?.offsetHeight || 64) + 12, bottom = H * 0.95 - ($('.jl__end')?.offsetHeight || H * 0.35) - 12;
      s = Math.min(s, (bottom - top - 24) / LOGO.box[3]);
      o = [W * 0.5, (top + bottom) / 2 - s * (LOGO.box[1] + LOGO.box[3] / 2 - LOGO.c[1])];
    }
    const toScreen = ([lx, ly]) => [o[0] + s * (lx - LOGO.c[0]), o[1] + s * (ly - LOGO.c[1])];
    return { W, H, mob, x, ys, start, s, o, toScreen };
  }

  function build() {
    const L = layout();
    svg.setAttribute('viewBox', `0 0 ${L.W} ${L.H}`);
    const f = (n) => n.toFixed(1);
    // the life line: gentle S-curves between milestones
    const seg = [`M${f(L.start[0])} ${f(L.start[1])}`];
    let prev = L.start;
    L.ys.forEach((y, k) => {
      const dx = (L.mob ? L.W * 0.05 : L.W * 0.028) * (k % 2 ? -1 : 1), dy = (y - prev[1]) * 0.5;
      seg.push(`C${f(prev[0] + dx)} ${f(prev[1] + dy)} ${f(L.x - dx)} ${f(y - dy)} ${f(L.x)} ${f(y)}`);
      prev = [L.x, y];
    });
    // into the first crossing, arriving along the first ring's direction
    const p0 = L.toScreen(pAB), p1 = L.toScreen(ringPt(A, tA + 0.02)); const tg = [p1[0] - p0[0], p1[1] - p0[1]]; const tn = Math.hypot(...tg);
    const k1 = L.mob ? L.H * 0.08 : L.H * 0.16, k2 = L.mob ? L.H * 0.14 : L.H * 0.22;
    seg.push(`C${f(prev[0])} ${f(prev[1] + k1)} ${f(p0[0] - (tg[0] / tn) * k2)} ${f(p0[1] - (tg[1] / tn) * k2)} ${f(p0[0])} ${f(p0[1])}`);
    // the three rings, crossing to the next at the shared points
    loops.forEach(([i, t0, t1]) => { const n = Math.ceil(((t1 - t0) / TAU) * 220); for (let k = 1; k <= n; k++) { const p = L.toScreen(ringPt(i, t0 + ((t1 - t0) * k) / n)); seg.push(`L${f(p[0])} ${f(p[1])}`); } });
    path.setAttribute('d', seg.join(''));
    // lengths along the path, measured on its prefixes
    const probe = document.createElementNS(NS, 'path'); svg.appendChild(probe);
    const lenOf = (n) => { probe.setAttribute('d', seg.slice(0, n).join('')); return probe.getTotalLength(); };
    const nodeLen = L.ys.map((_, k) => lenOf(k + 2));
    const approachLen = lenOf(L.ys.length + 2);
    probe.remove();
    const total = path.getTotalLength();
    // milestone nodes
    nodesG.innerHTML = L.ys.map((y) => `<g class="jl__node"><circle class="jl__halo" cx="${f(L.x)}" cy="${f(y)}" r="6"/><circle class="jl__dot" cx="${f(L.x)}" cy="${f(y)}" r="4"/></g>`).join('');
    // the original mark, placed on exactly the geometry the line draws
    const [bx, by, bw, bh] = LOGO.box;
    Object.assign(logoBox.style, { left: `${L.o[0] + L.s * (bx - LOGO.c[0])}px`, top: `${L.o[1] + L.s * (by - LOGO.c[1])}px`, width: `${bw * L.s}px`, height: `${bh * L.s}px` });
    return { L, nodeLen, approachLen, total, ribbon: LOGO.w * 2 * L.s };
  }

  const words = (el) => $$('.w > span', el);
  let cur = -1;
  const setCh = (t) => {
    const k = T.filter((x, i) => i === 0 || t >= x - 0.2).length - 1;
    if (k === cur) return; cur = k;
    hud.forEach((b, n) => { b.classList.toggle('is-lit', n <= k); b.toggleAttribute('aria-current', n === k); });
  };

  function run() {
    J.classList.add('is-staged');
    const G = build();
    const D = { drawn: 24, erased: 0, w: 2, op: 1 };
    const paint = () => { path.style.strokeDasharray = `${Math.max(0, D.drawn - D.erased)} ${G.total + 20}`; path.style.strokeDashoffset = `${-D.erased}`; path.style.strokeWidth = D.w; path.style.opacity = D.op; };
    gsap.set([...chs, '.jl__end'], { autoAlpha: 0 });
    gsap.set(logoBox, { autoAlpha: 0, scale: 0.96 });
    const nodes = $$('.jl__node', nodesG);

    tl = gsap.timeline({ defaults: { ease: 'none' }, onUpdate() { paint(); setCh(tl.time()); } });
    const textIn = (el, at) => tl
      .set(el, { autoAlpha: 1 }, at)
      .fromTo($('.jl__num', el), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, at)
      .fromTo($('.jl__k', el), { x: -30, opacity: 0, letterSpacing: '.4em' }, { x: 0, opacity: 1, letterSpacing: '.12em', duration: 0.5, ease: 'power3.out' }, at + 0.05)
      .fromTo(words(el), { yPercent: 115, x: 24 }, { yPercent: 0, x: 0, duration: 0.55, stagger: 0.05, ease: 'power3.out' }, at + 0.1)
      .fromTo($('.jl__yr', el), { opacity: 0 }, { opacity: 1, duration: 0.4 }, at + 0.1)
      .fromTo($$('.jl__p, .jl__ph', el), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: 'power2.out' }, at + 0.35);
    const textOut = (el, at) => tl
      .to(words(el), { yPercent: -115, duration: 0.35, stagger: 0.025, ease: 'power2.in' }, at)
      .to($$('.jl__num, .jl__k, .jl__yr, .jl__p, .jl__ph', el), { y: -20, opacity: 0, duration: 0.35, ease: 'power2.in' }, at)
      .set(el, { autoAlpha: 0 }, at + 0.45);
    const lightNode = (k, at) => tl
      .to($('.jl__dot', nodes[k]), { attr: { r: 6 }, duration: 0.3, ease: 'back.out(3)' }, at)
      .fromTo($('.jl__halo', nodes[k]), { attr: { r: 6 }, opacity: 0.9 }, { attr: { r: 20 }, opacity: 0.35, duration: 0.6, ease: 'power2.out' }, at)
      .set(nodes[k], { attr: { class: 'jl__node is-on' } }, at);

    // opening: the title leaves as the line sets out
    tl.to(words($('.jl__open')), { yPercent: -115, duration: 0.45, stagger: 0.04, ease: 'power2.in' }, 0.2)
      .to($$('.jl__open .eyebrow, .jl__sub, .jl__role, .jl__intro, .jl__cue, .jl__open .jl__ph'), { opacity: 0, y: -20, duration: 0.4, ease: 'power2.in' }, 0.2);
    // three milestones, one line
    T.forEach((t, k) => {
      tl.to(D, { drawn: G.nodeLen[k], duration: 1.2, ease: 'power1.inOut' }, t - 1.2);
      lightNode(k, t);
      textIn(chs[k], t - 0.1);
      if (k < T.length - 1) textOut(chs[k], t + 1.3);
    });
    // the line turns toward the centre and draws the three rings, while the path behind it lets go
    textOut(chs[T.length - 1], R - 0.4);
    tl.to(nodes, { opacity: 0, duration: 0.6 }, R)
      .to(D, { drawn: G.total, duration: 3, ease: 'power1.inOut' }, R)
      .to(D, { erased: G.approachLen, duration: 2.6, ease: 'power1.inOut' }, R + 0.3)
      // the line becomes the ribbon, and the ribbon the mark
      .to(D, { w: G.ribbon, duration: 0.8, ease: 'power2.inOut' }, R + 3)
      .to(logoBox, { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power2.out' }, R + 3.5)
      .to(D, { op: 0, duration: 0.4 }, R + 3.9);
    // the closing words
    const end = $('.jl__end');
    tl.fromTo(bg, { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 1.2, ease: 'power2.out' }, R + 3.2);
    tl.set(end, { autoAlpha: 1 }, R + 3.9)
      .fromTo($$('.jl__final > *', end), { yPercent: 60, opacity: 0, letterSpacing: '.08em' }, { yPercent: 0, opacity: 1, letterSpacing: '0em', duration: 0.6, stagger: 0.15, ease: 'power3.out' }, R + 4)
      .fromTo(words($('.jl__lead', end)), { yPercent: 115 }, { yPercent: 0, duration: 0.5, stagger: 0.02, ease: 'power3.out' }, R + 4.3)
      .fromTo($$('.jl__cta', end), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.12 }, R + 4.7)
      .to({}, { duration: 1 }, R + 5.1);
    paint();

    st = ScrollTrigger.create({ id: 'journey', trigger: J, pin: '.jl__stage', start: 'top top', end: `+=${tl.duration() * 55}%`, scrub: 0.6, animation: tl });
    setCh(0);
  }

  hud.forEach((b, i) => b.addEventListener('click', () => {
    if (!st) return;
    const y = st.start + (st.end - st.start) * (STOPS[i] / tl.duration());
    window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.6 }) : window.scrollTo({ top: y, behavior: 'smooth' });
  }));

  // rebuild when the screen changes size (the path and the mark are laid out in screen units)
  let lastW = innerWidth, timer = 0;
  addEventListener('resize', () => {
    if (Math.abs(innerWidth - lastW) < 2) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      lastW = innerWidth;
      const p = st ? st.progress : 0;
      st?.kill(true); tl?.kill(); cur = -1;
      gsap.set([...chs, '.jl__end', logoBox, bg, ...$$('.w > span'), ...$$('.jl__num, .jl__k, .jl__yr, .jl__p, .jl__ph, .jl__open *')], { clearProps: 'all' });
      run(); ScrollTrigger.refresh();
      window.scrollTo(0, st.start + (st.end - st.start) * p);
    }, 250);
  });
  run();
})();
