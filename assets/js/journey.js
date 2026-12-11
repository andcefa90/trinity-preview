/* ==========================================================================
   JOHAN RESTREPO — A JOURNEY THROUGH HIS LIFE
   Desktop: one pinned stage, one scrubbed timeline (so it plays forward and back with the scroll):
     opening grid → his photograph takes the frame → ink dissolve into the garden (Cali Scaping, 2021)
     → a collage that rearranges (recognition) → ink into the kitchen with a horizontal pass (Cali Home)
     → three worlds close into one, the Trinity mark appears.
   The ink is a small WebGL shader (fbm-noise threshold with displacement at the edge); without WebGL it falls back
   to a clip-path reveal. Phones, tablets and reduced motion read the same chapters as a vertical story.
   Loaded after main.js (which splits [data-words] headlines and sets [data-jimg] photos).
   ========================================================================== */
(() => {
  const J = document.getElementById('journey');
  if (!J || !window.gsap) return;
  const $ = (s, r = J) => r.querySelector(s);
  const $$ = (s, r = J) => [...r.querySelectorAll(s)];
  const ROOT = document.documentElement.dataset.root || '';
  const vw = (n) => (innerWidth * n) / 100;
  const vh = (n) => (innerHeight * n) / 100;

  // the Trinity mark for the finale, cloned from the page's template with its own ids
  const tmb = document.getElementById('tmbSource').content.querySelector('svg').cloneNode(true);
  tmb.removeAttribute('id'); tmb.setAttribute('class', 'tmb'); tmb.setAttribute('aria-hidden', 'true');
  tmb.innerHTML = tmb.innerHTML.replace(/tmbC(\d)/g, 'jxC$1').replace(/tmbShine/g, 'jxShine');
  $('.jx__mark').appendChild(tmb);

  /* ---------------- the ink layer ---------------- */
  function createInk(canvas, urls) {
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
    if (!gl) return createInkFallback(canvas, urls);
    const vs = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    const fs = `precision mediump float;
      uniform sampler2D T;uniform vec2 R,I;uniform float P,PAN,Z,TM;varying vec2 v;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float s=0.,a=.5;for(int k=0;k<5;k++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
      void main(){
        float rs=R.x/R.y,ri=I.x/I.y;
        vec2 sc=rs>ri?vec2(1.,ri/rs):vec2(rs/ri,1.);
        vec2 uv=vec2(v.x,1.-v.y);
        vec2 q=uv*vec2(rs,1.)*2.4+vec2(TM*.15,TM*.07);
        float f=fbm(q);
        float field=f*.62+(1.-distance(uv,vec2(.58,.5))*1.15)*.38;
        float th=1.02-P*1.12;
        float m=smoothstep(th,th+.09,field);
        float band=1.-abs(m*2.-1.);
        vec2 st=(uv-.5)*sc/Z+.5;
        st.x+=PAN*(1.-sc.x/Z)*.5;
        st+=(vec2(fbm(q*1.8),fbm(q*1.8+4.))-.5)*.08*band;
        vec3 c=texture2D(T,st).rgb;
        c*=mix(.34,.95,smoothstep(.0,.66,uv.x));
        c*=mix(1.,.62,smoothstep(.5,1.,uv.y)*(1.-smoothstep(.45,.8,uv.x)));
        c=mix(c,vec3(.91,.83,.64),band*.18);
        gl_FragColor=vec4(c*m,m);
      }`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return createInkFallback(canvas, urls);
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = Object.fromEntries(['T', 'R', 'I', 'P', 'PAN', 'Z', 'TM'].map((k) => [k, gl.getUniformLocation(prog, k)]));
    const tex = urls.map((url) => {
      const t = { id: gl.createTexture(), w: 16, h: 9, ready: false };
      const img = new Image();
      img.onload = () => {
        gl.bindTexture(gl.TEXTURE_2D, t.id);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        ['TEXTURE_WRAP_S', 'TEXTURE_WRAP_T'].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, gl[k], gl.CLAMP_TO_EDGE));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        Object.assign(t, { w: img.naturalWidth, h: img.naturalHeight, ready: true });
        draw();
      };
      img.src = url;
      return t;
    });
    const state = { tex: 0, p: 0, pan: 0, zoom: 1, t: 0 };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr); canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height); draw();
    };
    function draw() {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      const t = tex[state.tex];
      if (!t.ready || state.p <= 0.001) return;
      gl.bindTexture(gl.TEXTURE_2D, t.id);
      gl.uniform1i(U.T, 0); gl.uniform2f(U.R, canvas.width, canvas.height); gl.uniform2f(U.I, t.w, t.h);
      gl.uniform1f(U.P, state.p); gl.uniform1f(U.PAN, state.pan); gl.uniform1f(U.Z, state.zoom); gl.uniform1f(U.TM, state.t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    addEventListener('resize', size); size();
    return { state, draw };
  }
  // no WebGL: the same scenes revealed through a growing circle
  function createInkFallback(canvas, urls) {
    const box = document.createElement('div'); box.className = 'jx__gl jx__gl--css'; box.setAttribute('aria-hidden', 'true');
    const imgs = urls.map((u) => { const i = new Image(); i.src = u; i.alt = ''; box.appendChild(i); return i; });
    canvas.replaceWith(box);
    const state = { tex: 0, p: 0, pan: 0, zoom: 1, t: 0 };
    const draw = () => imgs.forEach((img, k) => {
      img.style.opacity = k === state.tex ? 1 : 0;
      img.style.clipPath = `circle(${state.p * 85}% at 58% 50%)`;
      img.style.objectPosition = `${50 + state.pan * 50}% 50%`;
      img.style.transform = `scale(${state.zoom})`;
    });
    return { state, draw };
  }

  const words = (el) => $$('.w > span', el);
  const mm = gsap.matchMedia();

  /* ---------------- desktop: the pinned film ---------------- */
  mm.add('(min-width: 1025px) and (prefers-reduced-motion: no-preference)', () => {
    J.classList.add('is-staged');
    const ink = createInk($('.jx__gl'), [`${ROOT}assets/img/scaping.webp`, `${ROOT}assets/img/home-kitchen.jpg`]);
    const S = ink.state;
    const ch = $$('.jx__ch'), hud = $$('.jx__hud button'), grid = $$('.jx__ph'), hero = $('.jx__ph--hero');
    const col = $$('.jx__cl'), strip = $('.jx__strip'), tri = $$('.jx__tp');
    const T = 20; // timeline length in "beats"; the pin runs ~0.6 screen per beat
    const STOPS = [2.9, 5.6, 9.2, 12.6, 18.6]; // where each chapter is fully told
    const bounds = [3.9, 7.0, 10.6, 14.2];
    let cur = -1;
    const setCh = (t) => {
      const i = bounds.findIndex((b) => t < b);
      const k = i < 0 ? 4 : i;
      if (k === cur) return; cur = k;
      hud.forEach((b, n) => { b.classList.toggle('is-lit', n <= k); b.toggleAttribute('aria-current', n === k); });
    };
    const textIn = (el, at) => tl
      .fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, at)
      .fromTo($('.jx__k', el), { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, at)
      .fromTo(words(el), { yPercent: 115 }, { yPercent: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' }, at + 0.1)
      .fromTo($$('.jx__p, .jx__brands, .jx__cta', el), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: 'power2.out' }, at + 0.45);
    const textOut = (el, at) => tl
      .to(words(el), { yPercent: -115, duration: 0.4, stagger: 0.03, ease: 'power2.in' }, at)
      .to($$('.jx__k, .jx__p', el), { y: -20, opacity: 0, duration: 0.35, ease: 'power2.in' }, at)
      .set(el, { autoAlpha: 0 }, at + 0.5);

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      onUpdate() { S.t = tl.time() * 0.35; ink.draw(); setCh(tl.time()); gsap.set('.jx__bar i', { scaleX: tl.progress() }); },
    });
    gsap.set(ch, { autoAlpha: 0 });
    gsap.set([...col, ...tri, strip, '.jx__mark'], { autoAlpha: 0 });

    /* A · the opening grid moves, reorganizes, and his photograph takes the frame (0 → 3.4) */
    const drift = [[-3, -14], [2, -22], [4, 12], [0, 0], [-4, 16], [3, -10], [-2, 20]];
    grid.forEach((g, i) => { if (g !== hero) tl.to(g, { x: vw(drift[i][0]), y: vh(drift[i][1]), rotation: i % 2 ? 2 : -2, duration: 1.2 }, 0); });
    tl.to(words($('.jx__open')), { yPercent: -115, duration: 0.5, stagger: 0.05, ease: 'power2.in' }, 0.35)
      .to($$('.jx__open .eyebrow, .jx__role, .jx__cue'), { opacity: 0, y: -24, duration: 0.4, ease: 'power2.in' }, 0.3);
    // the others gather toward the centre, then fall back into depth
    grid.forEach((g, i) => {
      if (g === hero) return;
      tl.to(g, { x: () => vw(50) - (g.offsetLeft + g.offsetWidth / 2), y: () => vh(50) - (g.offsetTop + g.offsetHeight / 2), scale: 0.55, duration: 0.8, ease: 'power2.inOut' }, 1.15)
        .to(g, { scale: 0.18, opacity: 0, duration: 0.6, ease: 'power2.in' }, 1.75 + i * 0.03);
    });
    // his photograph: from a tile of the grid to a tall frame (left/top/size in px, recomputed on resize)
    const frame = () => { const h = vh(80), w = h * 0.68; return { left: vw(56) - w / 2 + vw(8), top: vh(10), width: w, height: h }; };
    tl.to(hero, { left: () => frame().left, top: () => frame().top, width: () => frame().width, height: () => frame().height, duration: 1.3, ease: 'power3.inOut' }, 1.2)
      .fromTo($('img', hero), { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'power2.out' }, 1.2)
      .to(hero, { '--sepia': 1, duration: 0.8 }, 1.6);
    textIn(ch[0], 2.1);

    /* B · ink: the garden spreads over the memory — 2021, Cali Scaping (3.4 → 7) */
    textOut(ch[0], 3.5);
    tl.set(S, { tex: 0 }, 3.4)
      .fromTo(S, { p: 0 }, { p: 1, duration: 1.3, ease: 'power2.inOut' }, 3.5)
      .fromTo(S, { zoom: 1.22, pan: -1 }, { zoom: 1, pan: 1, duration: 3.2, ease: 'power1.inOut' }, 3.5)
      .to(hero, { scale: 0.92, opacity: 0, duration: 0.6 }, 4.4);
    // a shade on the reading side while photographs fill the screen (chapters 2 to 4)
    tl.fromTo('.jx__scrim', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 3.9).to('.jx__scrim', { opacity: 0, duration: 0.8 }, 14.2);
    textIn(ch[1], 4.3);
    tl.fromTo($('.jx__year', ch[1]), { x: 160, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, 4.4);

    /* C · the ink recedes; a collage of the work arrives from depth and rearranges (7 → 10.6) */
    textOut(ch[1], 6.6);
    tl.to(S, { p: 0, duration: 1, ease: 'power2.inOut' }, 6.7);
    const A = [[50, 12, 19, 44], [73, 26, 15, 34], [58, 62, 12, 28], [40, 52, 12, 30]];
    const B = [[56, 9, 25, 60], [44, 64, 11, 26], [84, 66, 11, 24], [84, 29, 11, 33]];
    const place = (arr) => (i) => ({ left: vw(arr[i][0]), top: vh(arr[i][1]), width: vw(arr[i][2]), height: vh(arr[i][3]) });
    col.forEach((c, i) => {
      gsap.set(c, place(A)(i));
      tl.fromTo(c, { autoAlpha: 0, scale: 0.35, y: vh(10) }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 7.1 + i * 0.12)
        .to(c, { left: () => place(B)(i).left, top: () => place(B)(i).top, width: () => place(B)(i).width, height: () => place(B)(i).height, duration: 1.4, ease: 'power3.inOut' }, 8.5 + i * 0.06);
    });
    textIn(ch[2], 7.7);

    /* D · ink into the kitchen, and a horizontal pass through the rooms — Cali Home (10.6 → 14.2) */
    textOut(ch[2], 10.3);
    col.forEach((c, i) => tl.to(c, { scale: 0.4, autoAlpha: 0, y: -vh(12), duration: 0.6, ease: 'power2.in' }, 10.3 + i * 0.05));
    tl.set(S, { tex: 1 }, 10.6)
      .fromTo(S, { p: 0 }, { p: 1, duration: 1.2, ease: 'power2.inOut', immediateRender: false }, 10.7)
      .fromTo(S, { zoom: 1.25, pan: 1 }, { zoom: 1.02, pan: -0.6, duration: 3, ease: 'power1.inOut', immediateRender: false }, 10.7)
      .fromTo(strip, { autoAlpha: 1, x: vw(100) }, { x: () => -strip.scrollWidth + vw(40), duration: 3, ease: 'none' }, 11.2);
    textIn(ch[3], 11.5);

    /* E · the three worlds close into one, and the mark appears (14.2 → 20) */
    textOut(ch[3], 14.1);
    tl.to(S, { p: 0, duration: 1, ease: 'power2.inOut' }, 14.2)
      .to(strip, { autoAlpha: 0, duration: 0.4 }, 14.2);
    const from = [{ x: -vw(60), rotation: -8 }, { y: vh(90) }, { x: vw(60), rotation: 8 }];
    const apart = [[34, 14, 19, 66], [55, 14, 19, 66], [76, 14, 19, 66]];
    const close = [[44, 12, 17.4, 74], [61.4, 12, 17.4, 74], [78.8, 12, 17.4, 74]];
    tri.forEach((p, i) => {
      gsap.set(p, place(apart)(i));
      tl.fromTo(p, { autoAlpha: 0, ...from[i] }, { autoAlpha: 1, x: 0, y: 0, rotation: 0, duration: 1.1, ease: 'power3.out' }, 14.6 + i * 0.15)
        .to(p, { left: () => place(close)(i).left, width: () => place(close)(i).width, top: () => place(close)(i).top, height: () => place(close)(i).height, duration: 1.1, ease: 'power3.inOut' }, 16)
        .to(p, { '--dim': 1, duration: 0.8 }, 16.6);
    });
    tl.fromTo('.jx__mark', { autoAlpha: 0, scale: 0.6, rotation: -20 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 1.2, ease: 'power3.out' }, 16.8);
    textIn(ch[4], 17.2);
    tl.to({}, { duration: 1.6 }, 18.4);

    const st = ScrollTrigger.create({
      id: 'journey', trigger: J, pin: '.jx__stage', start: 'top top', end: `+=${T * 60}%`, scrub: 0.8, animation: tl, invalidateOnRefresh: true,
    });
    const go = (i) => {
      const y = st.start + (st.end - st.start) * (STOPS[i] / tl.duration());
      window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.6 }) : window.scrollTo({ top: y, behavior: 'smooth' });
    };
    hud.forEach((b, i) => b.addEventListener('click', () => go(i)));
    setCh(0);
    return () => { J.classList.remove('is-staged'); };
  });

  /* ---------------- phones, tablets, reduced motion: the same chapters, top to bottom ---------------- */
  mm.add('(max-width: 1024px), (prefers-reduced-motion: reduce)', () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    $$('.jx__ch, .jx__mark').forEach((el) => {
      const img = $('img', el);
      const t = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none reverse' } });
      if (img) t.fromTo(img.parentNode, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.out' }, 0)
        .fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0);
      if (words(el).length) t.fromTo(words(el), { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.05, ease: 'expo.out' }, 0.2);
      t.fromTo($$('.jx__k, .jx__p, .jx__brands, .jx__cta', el), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' }, 0.35);
      if (el.matches('.jx__mark')) t.fromTo(el, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out' }, 0);
    });
  });
})();
