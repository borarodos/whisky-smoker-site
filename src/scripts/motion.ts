/**
 * Site motion. Names follow MOTION-SOZLUGU.md.
 *
 * Desktop (≥1024px, fine pointer):
 *   - Smooth scroll (Lenis, lerp 0.1)
 *   - Intro: hero copy fades out to the left while the manifesto card rides up over the film
 *   - Ritual sticky stage: when the next step takes over, its photo fades in while growing from 70%
 *     to 100%; the blurred backdrop crossfades to the same photo
 *   - Crafted by hand: photo grows from 70% to full screen, title rises in over it
 *   - Machine: scroll scrubs the film forwards/backwards, title then specs arrive one by one
 * Everywhere (motion allowed): line rise titles, clip reveal photos, staggered rows,
 * count-up figure, progress line.
 * prefers-reduced-motion: none of it; content is simply visible.
 */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'expo.out'; // ≈ cubic-bezier(.16, 1, .3, 1)
const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(s));

/** Take an element away from the generic fade-in so GSAP can own it. */
const unreveal = (els: Element[]) => els.forEach((el) => el.removeAttribute('data-reveal'));

let lenis: Lenis | null = null;

if (!reduce) {
  setupSmoothScroll();
  setupProgress();
  setupEntrances();

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    setupIntro();
    setupRitual();
    setupCraft();
    setupMachine();
  });

  // Fonts change line breaks and section heights; measure again once they're in.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

/* ------------------------------------------------------------------ */

function setupSmoothScroll() {
  if (!window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches) return;
  lenis = new Lenis({ lerp: 0.1, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  if (import.meta.env.DEV) (window as unknown as { __lenis: Lenis }).__lenis = lenis;
}

function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y, behavior: 'smooth' });
}

function setupProgress() {
  const bar = document.createElement('div');
  bar.className = 'progress';
  bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = '<span></span>';
  document.body.append(bar);
  gsap.to(bar.firstElementChild, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: true },
  });
}

/* ---------------- Intro: hero → manifesto ---------------- */

function setupIntro() {
  const intro = $('.intro');
  const exit = $('[data-hero-exit]');
  if (!intro || !exit) return;

  // Copy drifts left and fades while the card comes up.
  gsap.to(exit, {
    x: -140,
    opacity: 0,
    ease: 'none',
    scrollTrigger: { trigger: intro, start: 'top top', end: () => `+=${window.innerHeight * 0.55}`, scrub: true },
  });

  // The card is part of the scroll itself (sticky in CSS); make its contents simply present.
  const card = $$('.manifesto [data-reveal]');
  unreveal(card);

  // Scroll cue: land with the card centred over the film.
  $('.hero__scroll')?.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToY(window.innerHeight);
  });

  return () => gsap.set(exit, { clearProps: 'all' });
}

/* ---------------- Ritual sticky stage ---------------- */

function setupRitual() {
  const steps = $$('[data-ritual-step]');
  const imgs = $$('[data-ritual-img]');
  const bds = $$('[data-ritual-bd]');
  if (!steps.length || imgs.length !== steps.length) return;

  const showBackdrop = (i: number) => bds.forEach((bd, j) => bd.classList.toggle('is-on', j === i));

  steps.forEach((step, i) => {
    // A step takes over when its top crosses the middle of the screen (the previous one dims).
    ScrollTrigger.create({
      trigger: step,
      start: i === 0 ? 'top bottom' : 'top center',
      end: i === steps.length - 1 ? 'bottom top' : 'bottom center',
      toggleClass: 'is-active',
      onToggle: (self) => {
        if (self.isActive) showBackdrop(i);
      },
    });

    if (i === 0) return;
    // At that moment its photo fades in while growing from 70% to full size. Scrolling back reverses it.
    const tl = gsap
      .timeline({ paused: true })
      .fromTo(imgs[i], { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power1.out' }, 0)
      .fromTo(imgs[i], { scale: 0.7 }, { scale: 1, duration: 1.2, ease: 'power3.out' }, 0);
    ScrollTrigger.create({
      trigger: step,
      start: 'top center',
      onEnter: () => tl.timeScale(1).play(),
      onLeaveBack: () => tl.timeScale(1.6).reverse(),
    });
  });
}

/* ---------------- Crafted by hand ---------------- */

function setupCraft() {
  const section = $('[data-craft]');
  const media = $('[data-craft-media]');
  const copy = $('[data-craft-copy]');
  if (!section || !media || !copy) return;
  unreveal($$('[data-reveal]', copy));

  const tl = gsap.timeline({
    scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
  });
  tl.fromTo(media, { scale: 0.7 }, { scale: 1, ease: 'power1.inOut', duration: 0.5 })
    .fromTo(copy, { opacity: 0, y: 70 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.3 }, 0.42)
    .to({}, { duration: 0.28 }); // hold before it scrolls on
}

/* ---------------- Inside the machine ---------------- */

function setupMachine() {
  const section = $('.machine');
  const video = $<HTMLVideoElement>('[data-machine-video]');
  if (!section || !video) return;

  const heads = $$('[data-machine-head]', section);
  const rows = $$('[data-machine-row]', section);
  unreveal([...heads, ...$$('[data-reveal]', section)]);

  video.loop = false;
  video.preload = 'auto';
  video.pause();

  // Seek on animation frames only, and only when the target actually moved.
  const film = { p: 0 };
  let want = 0;
  let queued = false;
  const seek = () => {
    queued = false;
    if (!video.duration) return;
    const t = Math.min(video.duration - 0.05, want * video.duration);
    if (Math.abs(video.currentTime - t) > 0.01 && !video.seeking) video.currentTime = t;
    else if (video.seeking) queueSeek();
  };
  const queueSeek = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(seek);
    }
  };
  video.addEventListener('seeked', () => {
    if (Math.abs(video.currentTime - want * video.duration) > 0.04) queueSeek();
  });
  video.addEventListener('loadedmetadata', queueSeek);

  const tl = gsap.timeline({
    defaults: { ease: 'power2.out' },
    scrollTrigger: { trigger: section, start: 'top 35%', end: 'bottom bottom', scrub: 0.6 },
  });
  // Video runs the whole way and finishes as the last spec lands.
  const lastIn = 0.25 + (rows.length - 1) * 0.13 + 0.12;
  tl.to(
    film,
    {
      p: 1,
      ease: 'none',
      duration: lastIn,
      onUpdate: () => {
        want = film.p;
        queueSeek();
      },
    },
    0,
  );
  tl.fromTo(heads, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.14, stagger: 0.06 }, 0.02);
  rows.forEach((row, i) => {
    tl.fromTo(row, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.12 }, 0.25 + i * 0.13);
  });
  tl.to({}, { duration: 0.06 });

  return () => {
    video.loop = true;
    gsap.set([...heads, ...rows], { clearProps: 'all' });
  };
}

/* ---------------- Entrances for the lower sections ---------------- */

function setupEntrances() {
  // Line rise: titles come up line by line from under a mask.
  const titles = $$('.film__title, .case .title, .personal .title, .aromas .display, .order .display, .faq .title');
  unreveal(titles);
  document.fonts?.ready.then(() => {
    titles.forEach((el) => {
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 105,
            duration: 0.9,
            ease: EASE,
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }),
      });
    });
  });

  // Clip reveal: photos open from the bottom while easing back from a slight zoom.
  const photos = $$('.case__media, .personal__img, .aromas__media');
  unreveal([...photos, ...photos.map((p) => p.closest('figure')).filter(Boolean)] as Element[]);
  photos.forEach((el) => {
    const img = $('img', el);
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: EASE });
    if (img)
      tl.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1.4, ease: EASE, clearProps: 'transform' }, 0);
  });

  // Rows arrive one after another.
  const groups = [$$('.case__list li'), $$('.aroma'), $$('.faq .qa')];
  unreveal([...groups.flat(), ...$$('.faq__list')]);
  groups.forEach((items) => {
    if (!items.length) return;
    gsap.set(items, { opacity: 0, y: 24 });
    ScrollTrigger.batch(items, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.12, clearProps: 'transform' }),
    });
  });

  // Count-up: "10–15" counts the first number, then the second.
  const fig = $('.order__figure');
  const text = fig?.firstChild;
  if (fig && text?.nodeType === Node.TEXT_NODE) {
    const original = text.textContent ?? '';
    const m = original.match(/^(\d+)\s*([–-])\s*(\d+)$/);
    if (m) {
      const [a, dash, b] = [Number(m[1]), m[2], Number(m[3])];
      const n = { a: 0, b: a };
      text.textContent = '0';
      gsap
        .timeline({ scrollTrigger: { trigger: fig, start: 'top 85%', once: true } })
        .to(n, { a, duration: 0.8, ease: 'power2.out', onUpdate: () => (text.textContent = String(Math.round(n.a))) })
        .to(n, {
          b,
          duration: 0.8,
          ease: 'power2.out',
          onUpdate: () => (text.textContent = `${a}${dash}${Math.round(n.b)}`),
          onComplete: () => (text.textContent = original),
        });
    }
  }
}
