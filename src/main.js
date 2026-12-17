import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { profile, videos, videoFilters, workCats, workTotal, services, process, tools, stats, achievements, places } from './data.js';
import { initHero3D } from './hero3d.js';
import { orbitTools } from './logos.js';

gsap.registerPlugin(ScrollTrigger);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
const isMobile = () => window.innerWidth < 760;

/* ---------------- Render content ---------------- */
function render() {
  const wa = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappText)}`;
  $$('.js-wa').forEach((a) => (a.href = wa));
  $$('.js-mail').forEach((a) => (a.href = `mailto:${profile.email}`));
  $$('.js-mail-text').forEach((s) => (s.textContent = profile.email));
  $('.js-year').textContent = new Date().getFullYear();

  const typeLabel = { ai: 'AI Video', talk: 'Talking Head' };
  // 3D carousel: the realistic AI-human reels
  $('.rshow__stage').innerHTML = videos.map((v, i) => (v.look !== 'human' ? '' : `
    <article class="rcard" data-v="${i}" data-cursor="PLAY" tabindex="0" role="button" aria-label="Play ${v.title}">
      <div class="rcard__screen">
        <img src="${v.thumb}" alt="" width="360" height="640" />
        <span class="rcard__shine" aria-hidden="true"></span>
        <span class="reel__play" aria-hidden="true">▶</span>
      </div>
      <span class="rcard__reflect" aria-hidden="true" style="background-image:url('${v.thumb}')"></span>
    </article>`)).join('');
  $('.reels__grid').innerHTML = videos.map((v, i) => `
    <article class="reel" data-cursor="PLAY" data-v="${i}" data-type="${v.type}" tabindex="0" role="button" aria-label="Play ${v.title}">
      <div class="reel__screen">
        <span class="reel__notch"></span>
        <img src="${v.thumb}" alt="" loading="lazy" width="360" height="640" />
        <span class="reel__play" aria-hidden="true">▶</span>
        <div class="reel__side" aria-hidden="true"><span>♡</span><span>✦</span><span>↗</span></div>
        <div class="reel__ui"><h3>${v.title}</h3><p>${typeLabel[v.type]}</p></div>
      </div>
    </article>`).join('');
  const vcount = (k) => (k === 'all' ? videos.length : videos.filter((v) => v.type === k).length);
  $('.reels__filters').innerHTML = videoFilters.map((f, i) =>
    `<button role="tab" data-filter="${f.key}" class="${i === 0 ? 'is-active' : ''}">${f.label}<sup>${vcount(f.key)}</sup></button>`).join('');

  $('.services__list').innerHTML = services.map((s) => `
    <div class="svc">
      <span class="svc__no">${s.no}</span>
      <h3 class="svc__title">${s.title}</h3>
      <p class="svc__text">${s.text}</p>
      <div class="svc__tags">${s.tags.map((t) => `<span>${t}</span>`).join('')}</div>
    </div>`).join('');

  $('.timeline__ruler').innerHTML = process.map((_, i) => `<span>00:${String(i * 12).padStart(2, '0')}:00</span>`).join('');
  $('.timeline__tracks').innerHTML = process.map((p) => `
    <div class="clip"><span class="clip__no">V1 · CLIP ${p.no}</span><h3>${p.title}</h3><p>${p.text}</p><i class="clip__wave"></i></div>`).join('');

  // tools deck: one card per tool, plus a gradient "total" card at the end
  const B = import.meta.env.BASE_URL;
  $('.deck__cards').innerHTML = orbitTools.map((t, i) => `
    <div class="tcard" style="z-index:${orbitTools.length + 1 - i}">
      <div class="tcard__in">
        <img src="${B}${t.img}" alt="" width="64" height="64" loading="lazy" />
        <b>${t.name}</b>
        <small>${t.role}</small>
      </div>
    </div>`).join('') + `
    <div class="tcard tcard--total" style="z-index:0">
      <div class="tcard__in">
        <b class="tcard__num">${tools.length}+</b>
        <b>Tools in my kit</b>
        <small>Pro & AI, every day</small>
      </div>
    </div>`;

  $('.stats').innerHTML = stats.map((s) =>
    `<div class="stat"><b><span class="js-count" data-to="${s.value}">0</span><i>${s.suffix}</i></b><span>${s.label}</span></div>`).join('');

  // achievements: number cards + the places list beside the globe
  $('.ach__grid').innerHTML = achievements.map((a, i) => `
    <div class="ach-card">
      <span class="ach-card__no mono">${String(i + 1).padStart(2, '0')}${a.live ? '<em class="ach-card__live"><i></i>Live</em>' : ''}</span>
      <b class="ach-card__num"><span class="js-count" data-to="${a.value}">0</span><i>${a.suffix}</i></b>
      <h3>${a.label}</h3>
      <p class="mono">${a.note}</p>
      <span class="ach-card__bar" aria-hidden="true"><i></i></span>
    </div>`).join('');
  $('.places').innerHTML = places.map((p, i) => `
    <li data-i="${i}" tabindex="0">
      <span class="mono">${String(i + 1).padStart(2, '0')}</span>
      <b>${p.city}</b>
      <small class="mono">${p.country}</small>
      ${p.home ? '<em class="mono">Based here</em>' : '<i class="places__arrow" aria-hidden="true">↗</i>'}
    </li>`).join('');
  $('.js-places').textContent = places.length;
  $('.js-countries').textContent = new Set(places.map((p) => p.country)).size;

  // ticker: duplicate the row so the loop is seamless
  const tr = $('.ticker__track');
  tr.appendChild(tr.firstElementChild.cloneNode(true));
}

/* split text into characters, keeping words together */
function splitChars(el) {
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.innerHTML = text.split(' ').map((word) =>
    `<span style="display:inline-block;white-space:nowrap" aria-hidden="true">${[...word].map((c) => `<span class="char">${c}</span>`).join('')}</span>`).join(' ');
  const chars = $$('.char', el);
  // gradient words: moving letters can't share one gradient, so each letter gets its own slice of it
  if (el.closest('.hero__title .line--4, .contact__title .accent')) {
    const paint = () => {
      const w = el.offsetWidth;
      chars.forEach((c) => {
        c.classList.add('is-grad');
        c.style.setProperty('--gw', `${w}px`);
        c.style.setProperty('--gx', `${el.offsetLeft - c.offsetLeft}px`);
      });
    };
    paint();
    document.fonts?.ready.then(paint);
    new ResizeObserver(paint).observe(el); // re-measure whenever fonts or the viewport change the word's size
  }
  return chars;
}

/* ---------------- Smooth scroll ---------------- */
let lenis;
function initScroll() {
  if (reduce) return;
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
  window.__lenis = lenis;
}

function initAnchors() {
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const target = id === '#top' ? 0 : $(id);
    if (target === null) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    else window.scrollTo({ top: target === 0 ? 0 : target.offsetTop, behavior: 'smooth' });
  }));
}

/* ---------------- Cursor + magnetic ---------------- */
function initCursor() {
  if (isTouch) return;
  const c = $('.cursor'), label = $('.cursor__label');
  const xTo = gsap.quickTo(c, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(c, 'y', { duration: 0.35, ease: 'power3' });
  const hero = $('.hero');
  let overTarget = null;
  const update = () => {
    const hov = overTarget?.closest('a, button');
    const lab = !hov && overTarget?.closest('[data-cursor]');
    const tool = !hov && !lab && hero.dataset.tool; // name of the 3D logo under the mouse
    const text = lab ? lab.dataset.cursor : tool || '';
    c.classList.toggle('is-label', !!text);
    c.classList.toggle('is-hover', !text && !!hov);
    if (label.textContent !== text) label.textContent = text;
  };
  window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); update(); });
  document.addEventListener('pointerover', (e) => { overTarget = e.target; update(); });
  $$('[data-magnetic]').forEach((el) => {
    const xT = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yT = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xT((e.clientX - r.left - r.width / 2) * 0.3);
      yT((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener('pointerleave', () => { xT(0); yT(0); });
  });
}

/* ---------------- Timecode (HUD + loader) ---------------- */
function tc(sec) {
  const f = Math.floor((sec % 1) * 30);
  const s = Math.floor(sec) % 60, m = Math.floor(sec / 60) % 60, h = Math.floor(sec / 3600);
  return [h, m, s, f].map((n) => String(n).padStart(2, '0')).join(':');
}
function initTimecode() {
  const el = $('.hud__tc');
  const start = performance.now();
  gsap.ticker.add(() => { el.textContent = tc((performance.now() - start) / 1000); });
}

/* ---------------- Loader + hero intro ---------------- */
function runIntro(hero3d) {
  document.body.classList.add('is-loading');
  const words = $$('.loader__words span');
  const heroChars = $$('.hero__title .split').flatMap(splitChars);
  gsap.set(heroChars, { yPercent: 110 });
  gsap.set('.hero__title .amp', { scale: 0, rotate: -90 });
  gsap.set('.hero__portrait', { yPercent: 30, opacity: 0 });
  gsap.set(['.hero__meta', '.hero__side', '.hero__bottom', '.nav'], { opacity: 0, y: 20 });

  // greeting: Hi → नमस्कार (Hindi) → ନମସ୍କାର (Odia), each one rises in out of a blur and floats away
  const tl = gsap.timeline();
  const k = reduce ? 0.3 : 1;
  words.forEach((w, i) => {
    const last = i === words.length - 1;
    tl.fromTo(w,
      { opacity: 0, yPercent: 45, rotationX: -50, transformPerspective: 700, filter: 'blur(14px)', backgroundPosition: '0% 0' },
      { opacity: 1, yPercent: 0, rotationX: 0, filter: 'blur(0px)', backgroundPosition: '100% 0', duration: 0.5 * k, ease: 'expo.out' },
      i ? '-=0.18' : 0);
    if (!last) {
      tl.to(w, { opacity: 0, yPercent: -40, filter: 'blur(10px)', duration: 0.35 * k, ease: 'power2.in' }, `+=${0.45 * k}`);
    }
  });
  tl.to(words.at(-1), { scale: 1.08, duration: 0.5 * k, ease: 'power1.out' }, '+=0.05')
    .to('.loader', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '-=0.15')
    .add(() => { document.body.classList.remove('is-loading'); lenis?.start(); }, '-=0.4')
    .to(heroChars, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.025 }, '-=0.55')
    .to('.hero__title .amp', { scale: 1, rotate: 0, duration: 1, ease: 'back.out(2)' }, '<0.3')
    .to('.hero__portrait', { yPercent: 0, opacity: 1, duration: 1.4, ease: 'expo.out' }, '<-0.2')
    .to({ v: 0 }, { v: 1, duration: 2, ease: 'power3.out', onUpdate() { hero3d.setIntro?.(this.targets()[0].v); } }, '<')
    .to(['.nav', '.hero__meta', '.hero__side', '.hero__bottom'], { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, '<0.4')
    .add(() => $('.loader').remove());
}

/* ---------------- Hero scroll + mouse parallax ---------------- */
function initHero(hero3d) {
  const portrait = $('.hero__portrait');
  if (!isTouch) {
    const px = gsap.quickTo(portrait, 'x', { duration: 1, ease: 'power3' });
    const tx = gsap.quickTo('.hero__title .line', 'x', { duration: 1.2, ease: 'power3' });
    window.addEventListener('pointermove', (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      px(nx * -22); tx(nx * 30);
    });
  }
  ScrollTrigger.create({
    trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true,
    onUpdate: (st) => hero3d.setScroll(st.progress),
  });
  gsap.to('.hero__portrait img', { yPercent: 12, scale: 0.92, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__title .line--1, .hero__title .line--3', { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__title .line--2, .hero__title .line--4', { xPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------------- Nav: hide on scroll down ---------------- */
function initNav() {
  const nav = $('.nav');
  let last = 0;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (st) => {
      const y = st.scroll();
      nav.classList.toggle('is-hidden', y > last && y > 400);
      nav.classList.toggle('is-solid', y > 80);
      last = y;
    },
  });
  ['reels', 'work', 'services', 'process', 'about'].forEach((id) => {
    const link = $(`.nav__links a[href="#${id}"]`);
    ScrollTrigger.create({ trigger: `#${id}`, start: 'top 50%', end: 'bottom 50%', onToggle: (st) => link.classList.toggle('is-active', st.isActive) });
  });
}

/* ---------------- Statement: words light up ---------------- */
function initStatement() {
  const el = $('.js-words');
  el.innerHTML = el.textContent.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
  gsap.to($$('.w', el), {
    opacity: 1, stagger: 0.1, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 40%', scrub: true },
  });
}

/* ---------------- Reels: video grid + Drive player ---------------- */
function initReels() {
  const cards = $$('.reel');
  const more = $('.reels__more');
  const PAGE = () => (isMobile() ? 6 : 10);
  let filter = 'all', limit = PAGE();

  // 3D tilt on hover
  if (!isTouch) cards.forEach((card) => {
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3' });
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 20);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 20);
    });
    card.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });

  const reveal = (els) => gsap.fromTo(els, { y: 80, opacity: 0, rotate: (i) => (i % 2 ? 3 : -3) }, { y: 0, opacity: 1, rotate: 0, duration: 1, ease: 'expo.out', stagger: 0.05, overwrite: true });
  const visible = () => cards.filter((c) => !c.classList.contains('is-hidden'));
  function apply() {
    const matching = cards.filter((c) => filter === 'all' || c.dataset.type === filter);
    const shown = matching.slice(0, limit);
    cards.forEach((c) => c.classList.toggle('is-hidden', !shown.includes(c)));
    more.classList.toggle('is-done', shown.length >= matching.length);
    ScrollTrigger.refresh();
  }
  gsap.set(cards, { opacity: 0 });
  apply();
  ScrollTrigger.create({ trigger: '.reels__grid', start: 'top 85%', once: true, onEnter: () => reveal(visible()) });

  $('.reels__filters').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    $$('.reels__filters button').forEach((x) => x.classList.toggle('is-active', x === b));
    filter = b.dataset.filter;
    limit = PAGE();
    apply();
    reveal(visible());
  });
  $('button', more).addEventListener('click', () => {
    const before = visible();
    limit += PAGE();
    apply();
    reveal(visible().filter((c) => !before.includes(c)));
  });

  // Player: loads the Drive video only when someone opens it
  const modal = $('.vmodal'), frame = $('iframe', modal), cap = $('.vmodal__cap', modal);
  let list = [], pos = 0;
  const show = () => {
    const v = videos[list[pos]];
    frame.src = `https://drive.google.com/file/d/${v.id}/preview`;
    cap.textContent = `${String(pos + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')} · ${v.title}`;
  };
  // ids: the playlist (video indexes) the arrows step through; i: the video to start with
  const open = (i, ids = cards.filter((c) => filter === 'all' || c.dataset.type === filter).map((c) => +c.dataset.v)) => {
    list = ids;
    pos = Math.max(0, list.indexOf(i));
    show();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    lenis?.stop();
  };
  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    lenis?.start();
    setTimeout(() => { frame.src = 'about:blank'; }, 300); // stops playback
  };
  const step = (d) => { pos = (pos + d + list.length) % list.length; show(); };
  cards.forEach((c) => {
    c.addEventListener('click', () => open(+c.dataset.v));
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(+c.dataset.v); } });
  });
  $('.vmodal__close').addEventListener('click', close);
  $('.vmodal__prev').addEventListener('click', () => step(-1));
  $('.vmodal__next').addEventListener('click', () => step(1));
  modal.addEventListener('click', (e) => { if (e.target === modal || e.target.classList.contains('vmodal__body')) close(); });
  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  initCarousel(open);
}

/* ---------------- Reels: 3D coverflow carousel, turned by scrolling ---------------- */
function initCarousel(open) {
  const section = $('.rshow'), stage = $('.rshow__stage'), rcards = $$('.rcard'), n = rcards.length;
  if (!n) return;
  const featured = rcards.map((c) => +c.dataset.v);
  const bgTitle = $('.rshow__bgtitle span'), countB = $('.rshow__count b'), prog = $('.rshow__progress i');
  const nowT = $('.rshow__now em'), nowS = $('.rshow__now small');
  const amb = $$('.rshow__ambient img');
  let ambI = 0, active = -1;
  $('.rshow__count i').textContent = String(n).padStart(2, '0');
  const state = { p: 0 };
  const clamp1 = gsap.utils.clamp(-1, 1);

  function setActive(a) {
    active = a;
    rcards.forEach((c, i) => c.classList.toggle('is-active', i === a));
    const v = videos[featured[a]];
    countB.textContent = String(a + 1).padStart(2, '0');
    nowT.textContent = v.title;
    nowS.textContent = 'AI Video · 9:16';
    bgTitle.textContent = v.title;
    gsap.fromTo(bgTitle, { yPercent: 35, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'expo.out', overwrite: true });
    gsap.fromTo([nowT, nowS], { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'expo.out', stagger: 0.05, overwrite: true });
    // the blurred colour glow behind the carousel takes on the active reel's colours
    ambI ^= 1;
    amb[ambI].src = v.thumb;
    amb[ambI].classList.add('is-on');
    amb[ambI ^ 1].classList.remove('is-on');
  }

  function layout() {
    const w = rcards[0].offsetWidth, mobile = isMobile();
    const near = w * (mobile ? 0.6 : 0.78), far = w * (mobile ? 0.3 : 0.45), depth = mobile ? 170 : 240;
    rcards.forEach((c, i) => {
      const d = i - state.p, ad = Math.abs(d), s = Math.sign(d);
      const x = s * (Math.min(ad, 1) * near + Math.max(ad - 1, 0) * far);
      const z = -Math.min(ad, 6) * depth;
      const ry = -clamp1(d) * 50 - (d - clamp1(d)) * 3;
      c.style.transform = `translate3d(${x}px, ${Math.min(ad, 4) * 8}px, ${z}px) rotateY(${ry}deg)`;
      c.style.opacity = ad > 4.6 ? 0 : Math.min(1, 1 - (ad - 3.2) * 0.7);
      c.style.zIndex = 100 - Math.round(ad * 10);
      c.style.setProperty('--dim', Math.min(ad, 3) * 0.22);
    });
    const a = Math.round(state.p);
    if (a !== active) setActive(a);
    prog.style.transform = `scaleX(${n > 1 ? state.p / (n - 1) : 1})`;
  }

  // The carousel is not pinned: the page scrolls past it as normal.
  // Scrolling with the pointer ON the reels turns them; scrolling in the empty space at the sides moves the page.
  let target = 0;
  const go = (i) => {
    target = gsap.utils.clamp(0, n - 1, i);
    gsap.to(state, { p: target, duration: 0.9, ease: 'expo.out', overwrite: true, onUpdate: layout });
  };
  layout();
  window.addEventListener('resize', layout);

  // is the pointer over the visible reels (not the free space left and right of them)?
  const overCards = (x, y) => rcards.some((c, i) => {
    if (Math.abs(i - state.p) > 3.5) return false;
    const r = c.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  });

  let wheelAcc = 0, wheelTimer;
  section.addEventListener('wheel', (e) => {
    if (e.ctrlKey || !overCards(e.clientX, e.clientY)) return; // side space or pinch-zoom: let the page scroll
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const dir = Math.sign(d);
    // at the first or last reel, let the scroll carry on down or up the page
    if (!dir || (dir < 0 && target <= 0) || (dir > 0 && target >= n - 1)) return;
    e.preventDefault();
    e.stopPropagation(); // keep Lenis (listening on window) from scrolling the page
    // mouse wheels send big steps, trackpads many small ones: collect them, one reel per ~90px
    wheelAcc += e.deltaMode === 1 ? d * 30 : d;
    if (Math.abs(wheelAcc) >= 90) {
      go(target + Math.sign(wheelAcc));
      wheelAcc = 0;
    }
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => { wheelAcc = 0; }, 160);
  }, { passive: false });

  // phones: swipe left/right on the reels to change them; swiping up/down still scrolls the page
  let sx = 0, sy = 0, swiping = false;
  stage.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiping = true; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (!swiping) return;
    swiping = false;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      go(target - Math.sign(dx));
    }
  }, { passive: true });

  // keyboard: arrows when a reel has focus
  section.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(target + 1); rcards[target].focus({ preventScroll: true }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(target - 1); rcards[target].focus({ preventScroll: true }); }
  });

  // the stage tilts up into place as the section arrives
  gsap.fromTo(stage, { rotationX: 28, yPercent: 18, scale: 0.86, opacity: 0.2 }, {
    rotationX: 0, yPercent: 0, scale: 1, opacity: 1, ease: 'none',
    scrollTrigger: { trigger: section, start: 'top 90%', end: 'top top', scrub: true },
  });

  // mouse gently turns the whole stage
  if (!isTouch) {
    const ry = gsap.quickTo(stage, 'rotationY', { duration: 0.8, ease: 'power3' });
    section.addEventListener('pointermove', (e) => ry(((e.clientX / window.innerWidth) - 0.5) * 10));
    section.addEventListener('pointerleave', () => ry(0));
  }

  // tap the front reel to play it; tap a side reel to bring it to the front
  rcards.forEach((c, i) => {
    const act = () => (i === active ? open(featured[i], featured) : go(i));
    c.addEventListener('click', act);
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
  });
}

/* ---------------- Work: category index + masonry grid + lightbox ---------------- */
function initWork() {
  const tabs = $('.wk__cats'), grid = $('.wk__grid'), more = $('.wk__more'), stage = $('.wk__stage');
  const noEl = $('.wk__no'), titleEl = $('.wk__title'), blurbEl = $('.wk__blurb');
  const pad = (n) => String(n).padStart(2, '0');
  const narrow = () => window.innerWidth < 900;

  $('.wk__total-n').textContent = workTotal;
  $('.wk__total-c').textContent = workCats.length;
  tabs.innerHTML = workCats.map((c, i) => `
    <button role="tab" type="button" data-i="${i}" aria-selected="false">
      <span class="wk__tab-no mono">${pad(i + 1)}</span><span class="wk__tab-name">${c.name}</span><sup>${c.items.length}</sup>
    </button>`).join('');
  const tabBtns = $$('button', tabs);

  // columns follow the shape of the work: 9:16 covers sit narrow, 16:9 thumbnails sit wide
  const colsFor = (c) => {
    if (c.key === 'reel-covers') return narrow() ? 2 : 4;
    if (c.key === 'thumbnail') return narrow() ? 1 : 2;
    return narrow() ? 2 : 3;
  };
  const firstCount = (c) => (narrow() ? 6 : colsFor(c) * 3);

  let cur = -1, shown = 0, cards = [], token = 0;
  const byIndex = (list) => [...list].sort((a, b) => a.dataset.i - b.dataset.i);

  const cardHTML = (c, it, i) => `
    <figure class="wk__card" data-i="${i}" data-cursor="OPEN" tabindex="0">
      <div class="wk__img"><img src="${it.src}" alt="${it.title}" width="${it.w}" height="${it.h}" loading="lazy" decoding="async" /></div>
      <figcaption><span class="mono">${pad(i + 1)}</span><h4>${it.title}</h4></figcaption>
    </figure>`;

  // masonry: each card drops into the shortest column, so the best designs fill the first rows.
  // Placement only depends on the cards before it, so "Show all" keeps the first cards where they were.
  function layout(c, n) {
    const cols = colsFor(c), heights = Array(cols).fill(0), buckets = Array.from({ length: cols }, () => []);
    c.items.slice(0, n).forEach((it, i) => {
      const k = heights.indexOf(Math.min(...heights));
      buckets[k].push(cardHTML(c, it, i));
      heights[k] += it.h / it.w;
    });
    grid.style.setProperty('--cols', cols);
    grid.dataset.cat = c.key;
    grid.innerHTML = buckets.map((b) => `<div class="wk__col">${b.join('')}</div>`).join('');
    cards = $$('.wk__card', grid);
    cards.forEach(bindCard);
    shown = n;
    more.hidden = n >= c.items.length;
    $('span', more).textContent = `Show all ${c.items.length} designs`;
  }

  function animateIn(list) {
    if (reduce || !list.length) return;
    gsap.fromTo(list,
      { opacity: 0, y: 70, rotationX: 22, transformPerspective: 1000, transformOrigin: '50% 100%' },
      { opacity: 1, y: 0, rotationX: 0, duration: 1, ease: 'expo.out', stagger: 0.055, overwrite: true, clearProps: 'transform' });
  }

  function setHead(c, i, animate) {
    noEl.textContent = `${pad(i + 1)} / ${pad(workCats.length)} · ${c.items.length} designs`;
    titleEl.textContent = c.name;
    blurbEl.textContent = c.blurb;
    if (animate && !reduce) gsap.fromTo([noEl, titleEl, blurbEl], { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out', stagger: 0.06, overwrite: true });
  }

  function select(i, animate = true) {
    if (i === cur) return;
    const c = workCats[i], t = ++token;
    tabBtns.forEach((b, j) => { b.classList.toggle('is-active', j === i); b.setAttribute('aria-selected', String(j === i)); });
    // phones: slide the tab row so the chosen tab sits in the middle
    const btn = tabBtns[i];
    if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: btn.offsetLeft - (tabs.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' });
    // if the visitor is deep in a long category, bring the top of the new one into view
    if (animate && stage.getBoundingClientRect().top < 0) {
      const y = window.scrollY + stage.getBoundingClientRect().top - (narrow() ? 200 : 110); // phones: room for the menu bar + the sticky tab row
      if (lenis) lenis.scrollTo(y, { duration: 0.9 }); else window.scrollTo({ top: y, behavior: 'smooth' });
    }
    const swap = () => {
      if (t !== token) return; // a newer click won
      cur = i;
      setHead(c, i, animate);
      layout(c, firstCount(c));
      if (animate) animateIn(byIndex(cards));
      ScrollTrigger.refresh();
    };
    if (animate && cards.length && !reduce) gsap.to(cards, { opacity: 0, y: -26, scale: 0.97, duration: 0.28, ease: 'power2.in', stagger: 0.012, overwrite: true, onComplete: swap });
    else swap();
  }

  tabBtns.forEach((b, i) => b.addEventListener('click', () => select(i)));
  tabs.addEventListener('keydown', (e) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (cur + d + workCats.length) % workCats.length;
    select(n);
    tabBtns[n].focus({ preventScroll: true });
  });

  more.addEventListener('click', () => {
    const c = workCats[cur], prev = shown;
    layout(c, c.items.length);
    animateIn(byIndex(cards).filter((x) => +x.dataset.i >= prev));
    ScrollTrigger.refresh();
  });

  // the column count changes at the phone breakpoint: re-lay the grid, keeping what was open
  let wasNarrow = narrow();
  window.addEventListener('resize', () => {
    if (narrow() === wasNarrow) return;
    wasNarrow = narrow();
    const c = workCats[cur];
    layout(c, Math.max(shown >= c.items.length ? c.items.length : firstCount(c), 0));
    ScrollTrigger.refresh();
  });

  // hover: the design tilts toward the mouse and a soft light follows it
  function bindCard(card) {
    card.addEventListener('click', () => open(+card.dataset.i));
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(+card.dataset.i); } });
    if (isTouch || reduce) return;
    const box = $('.wk__img', card);
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      box.style.setProperty('--rx', `${(0.5 - y) * 9}deg`);
      box.style.setProperty('--ry', `${(x - 0.5) * 9}deg`);
      box.style.setProperty('--mx', `${x * 100}%`);
      box.style.setProperty('--my', `${y * 100}%`);
    });
    card.addEventListener('pointerleave', () => { box.style.setProperty('--rx', '0deg'); box.style.setProperty('--ry', '0deg'); });
  }

  // first category; its cards rise in when the grid scrolls into view
  select(0, false);
  if (!reduce) {
    gsap.set(cards, { opacity: 0 });
    ScrollTrigger.create({ trigger: grid, start: 'top 88%', once: true, onEnter: () => animateIn(byIndex(cards)) });
    gsap.from('.wk__index', { opacity: 0, x: -30, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.wk', start: 'top 85%', once: true } });
  }

  // reels library images load lazily and change the page height: re-measure scroll positions as they arrive
  let refreshTimer;
  const refreshSoon = () => { clearTimeout(refreshTimer); refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 250); };
  $$('.reels__grid img').forEach((img) => { if (!img.complete) img.addEventListener('load', refreshSoon, { once: true }); });

  // Lightbox: walks through every design in the open category, at full size
  const lb = $('.lightbox'), img = $('img', lb), cap = $('figcaption', lb);
  let pos = 0;
  const items = () => workCats[cur].items;
  const show = () => {
    const list = items(), it = list[pos];
    img.src = it.full;
    img.alt = it.title;
    cap.textContent = `${workCats[cur].name} · ${pad(pos + 1)} / ${pad(list.length)} · ${it.title}`;
    new Image().src = list[(pos + 1) % list.length].full; // have the next one ready
  };
  const open = (i) => { pos = i; show(); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); lenis?.stop(); };
  const close = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); lenis?.start(); };
  const step = (d) => { pos = (pos + d + items().length) % items().length; show(); };
  $('.lightbox__close').addEventListener('click', close);
  $('.lightbox__nav--prev').addEventListener('click', () => step(-1));
  $('.lightbox__nav--next').addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.tagName === 'FIGURE') close(); });
  window.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
}

/* ---------------- Achievements: globe + number cards ---------------- */
function initAchievements() {
  // the globe code loads only when the section is close, so the first page load stays light
  let globe = null;
  const list = $$('.places li');
  ScrollTrigger.create({
    trigger: '.ach', start: 'top 150%', once: true,
    onEnter: () => import('./globe.js').then(({ initGlobe }) => {
      globe = initGlobe($('.globe__gl'), $('.globe__labels'), places);
    }),
  });

  // hover or tap a city: the globe turns to it
  const focus = (li) => {
    list.forEach((x) => x.classList.toggle('is-active', x === li));
    globe?.focus(+li.dataset.i);
  };
  list.forEach((li) => {
    li.addEventListener('pointerenter', () => focus(li));
    li.addEventListener('focus', () => focus(li));
    li.addEventListener('click', () => focus(li));
  });
  $('.places').addEventListener('pointerleave', () => { list.forEach((x) => x.classList.remove('is-active')); globe?.release(); });

  // globe rises in; the city list slides in one by one
  gsap.fromTo('.globe', { scale: 0.7, opacity: 0, rotate: -12 }, {
    scale: 1, opacity: 1, rotate: 0, ease: 'none',
    scrollTrigger: { trigger: '.ach__world', start: 'top 95%', end: 'top 35%', scrub: 0.6 },
  });
  gsap.from(list, { x: 60, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.places', start: 'top 85%' } });

  // number cards flip up in 3D, then their bars fill
  const cards = $$('.ach-card');
  gsap.fromTo(cards, { rotationX: -75, y: 80, opacity: 0, transformPerspective: 900, transformOrigin: '50% 100%' }, {
    rotationX: 0, y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: { each: 0.09, grid: 'auto', from: 'start' },
    scrollTrigger: { trigger: '.ach__grid', start: 'top 82%' },
  });
  gsap.fromTo($$('.ach-card__bar i'), { scaleX: 0 }, {
    scaleX: 1, duration: 1.6, ease: 'expo.inOut', stagger: 0.09, delay: 0.3,
    scrollTrigger: { trigger: '.ach__grid', start: 'top 82%' },
  });

  // gentle 3D tilt toward the mouse
  if (!isTouch) cards.forEach((c) => {
    const rx = gsap.quickTo(c, 'rotationX', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(c, 'rotationY', { duration: 0.5, ease: 'power3' });
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 14);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 14);
    });
    c.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

/* ---------------- Tools: deck of cards ---------------- */
// Stacked in a pile; hover (or focus, or tap) deals the cards out into a row.
// On touch screens they deal out by themselves when the deck scrolls into view.
function initDeck() {
  const deck = $('.deck'), cards = $$('.tcard'), n = cards.length;
  let dealt = false, slots = [];

  function measure() {
    const cw = cards[0].offsetWidth, ch = cards[0].offsetHeight, gap = Math.max(8, cw * 0.08);
    const cols = Math.max(1, Math.min(n, Math.floor((deck.clientWidth + gap) / (cw + gap))));
    const rows = Math.ceil(n / cols);
    slots = cards.map((_, i) => {
      const row = Math.floor(i / cols), inRow = row === rows - 1 ? n - row * cols : cols;
      const col = i - row * cols;
      return { x: (col - (inRow - 1) / 2) * (cw + gap), y: (row - (rows - 1) / 2) * (ch + gap) };
    });
    deck.style.height = `${rows * ch + (rows - 1) * gap + 60}px`; // room for the dealt layout, so nothing jumps
  }
  const stackPose = (i) => ({ x: i * 2.5, y: i * -2, rotation: i === 0 ? 0 : (i % 2 ? 1 : -1) * Math.min(2 + i * 0.9, 9) });

  function set(toDealt, instant) {
    dealt = toDealt;
    deck.classList.toggle('is-dealt', dealt);
    cards.forEach((c, i) => {
      const p = dealt ? { ...slots[i], rotation: 0 } : stackPose(i);
      gsap.to(c, {
        ...p, duration: instant ? 0 : dealt ? 0.85 : 0.6, ease: dealt ? 'expo.out' : 'power3.inOut',
        delay: instant ? 0 : dealt ? i * 0.045 : (n - 1 - i) * 0.025, overwrite: true,
      });
    });
  }

  measure();
  set(false, true);
  window.addEventListener('resize', () => { measure(); set(dealt, true); });

  if (isTouch) {
    ScrollTrigger.create({ trigger: deck, start: 'top 70%', once: true, onEnter: () => set(true) });
    deck.addEventListener('click', () => set(!dealt));
  } else {
    deck.addEventListener('pointerenter', () => set(true));
    deck.addEventListener('pointerleave', () => set(false));
  }
  deck.addEventListener('focus', () => set(true));
  deck.addEventListener('blur', () => set(false));

  // the pile rises in with a little 3D tilt
  gsap.from(deck, { y: 80, rotationX: 35, opacity: 0, transformPerspective: 900, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: deck, start: 'top 88%' } });
}

/* ---------------- Generic reveals ---------------- */
function initReveals() {
  $$('.h2').forEach((h) => {
    gsap.from(h, { y: 80, opacity: 0, skewY: 4, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
  });
  $$('.label').forEach((l) => gsap.from(l, { x: -30, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: l, start: 'top 90%' } }));

  gsap.from('.svc', { y: 50, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.services__list', start: 'top 80%' } });
  gsap.from('.clip', { scaleX: 0, transformOrigin: 'left', duration: 1, ease: 'expo.inOut', stagger: 0.12, scrollTrigger: { trigger: '.timeline', start: 'top 75%' } });

  // playhead scrubs across the timeline as you scroll
  ScrollTrigger.matchMedia({
    '(min-width: 901px)': () => {
      const ph = $('.timeline__playhead'), lab = $('span', ph);
      gsap.to(ph, {
        left: () => $('.timeline').clientWidth - 18, ease: 'none',
        scrollTrigger: {
          trigger: '.timeline', start: 'top 65%', end: 'bottom 25%', scrub: true, invalidateOnRefresh: true,
          onUpdate: (st) => { lab.textContent = `00:${String(Math.round(st.progress * 60)).padStart(2, '0')}`; },
        },
      });
    },
  });

  // about photo parallax + stats count
  gsap.fromTo('.about__frame img', { yPercent: 10 }, { yPercent: -4, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('.js-count').forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.to, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => (el.textContent = Math.round(o.v)) });
  });

  // ticker speeds up with scroll velocity
  const tick = $('.ticker__track');
  ScrollTrigger.create({
    onUpdate: (st) => {
      const v = gsap.utils.clamp(-6, 6, st.getVelocity() / 300);
      tick.getAnimations().forEach((a) => (a.playbackRate = 1 + Math.abs(v)));
    },
  });

  // contact headline
  const chars = $$('.contact__title .split').flatMap(splitChars);
  gsap.from(chars, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.015, scrollTrigger: { trigger: '.contact__title', start: 'top 80%' } });
}

/* ---------------- Boot ---------------- */
render();
initScroll();
// the 3D scene loads in the background; this stand-in remembers values until it is ready
const hero3d = {
  impl: null, scroll: 0, intro: 0,
  setScroll(v) { this.scroll = v; this.impl?.setScroll(v); },
  setIntro(v) { this.intro = v; this.impl?.setIntro(v); },
};
initHero3D($('.hero__gl'), $('.hero')).then((impl) => {
  hero3d.impl = impl;
  impl.setScroll(hero3d.scroll);
  impl.setIntro(hero3d.intro);
});
initAnchors();
initCursor();
initTimecode();
initNav();
initHero(hero3d);
initStatement();
initReels();
initWork();
initAchievements();
initDeck();
initReveals();
runIntro(hero3d);
window.addEventListener('load', () => ScrollTrigger.refresh());
