// Site behaviour: hero entrance, reveals, header, mobile menu, scroll-spy,
// count-up, services explorer, call bar. No dependencies.

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Hero entrance ----------
// Normalise every stroke in the hero drawing so it can draw itself in.
document.querySelectorAll<SVGGeometryElement>('.house--hero .cam :is(path, rect, circle):not(.dash)').forEach((el) => {
  el.setAttribute('pathLength', '1');
});
const ready = () => requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready')));
if (document.fonts?.ready) {
  // Wait briefly for Organetto so the headline doesn't reveal in the fallback face.
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 600))]).then(ready);
  setTimeout(() => root.classList.add("is-ready"), 1200); // never leave the hero hidden
} else ready();

// ---------- Scroll reveals ----------
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-in'));
} else {
  // Clip-path reveals are observed through their parent: a fully clipped
  // element never reports an intersection.
  const targets = new Map<Element, HTMLElement>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        targets.get(entry.target)?.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealEls.forEach((el) => {
    const observed = el.dataset.reveal === 'wipe' && el.parentElement ? el.parentElement : el;
    targets.set(observed, el);
    io.observe(observed);
  });
}

// ---------- Header: background on scroll, hide on scroll down ----------
const header = document.getElementById('site-header');
const callBar = document.querySelector<HTMLElement>('[data-call-bar]');
const hero = document.getElementById('top');
let lastY = window.scrollY;
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const menuOpen = toggle?.getAttribute('aria-expanded') === 'true';
  header?.classList.toggle('is-scrolled', y > 12);
  if (!menuOpen) header?.classList.toggle('is-hidden', y > lastY && y > 400);
  const heroBottom = hero ? hero.offsetHeight * 0.6 : 400;
  const nearEnd = window.innerHeight + y > document.body.scrollHeight - 200;
  callBar?.classList.toggle('is-visible', y > heroBottom && !nearEnd && !menuOpen);
  lastY = y;
  ticking = false;
}
window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true },
);

// ---------- Hero drawing parallax (subtle) ----------
const parallax = document.querySelector<HTMLElement>('[data-parallax]');
if (parallax && !reduceMotion && window.matchMedia('(min-width: 48rem)').matches) {
  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) parallax.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
    },
    { passive: true },
  );
}

// ---------- Mobile menu ----------
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
let closeTimer: number | undefined;
function setMenu(open: boolean, returnFocus = true) {
  if (!toggle || !menu) return;
  window.clearTimeout(closeTimer);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  root.style.overflow = open ? 'hidden' : '';
  header?.classList.remove('is-hidden');
  callBar?.classList.remove('is-visible');
  if (open) {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
  } else {
    menu.classList.remove('is-open');
    closeTimer = window.setTimeout(() => (menu.hidden = true), reduceMotion ? 0 : 700);
    if (returnFocus) toggle.focus({ preventScroll: true });
  }
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false, false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') setMenu(false);
});
window.matchMedia('(min-width: 64rem)').addEventListener('change', (e) => e.matches && setMenu(false, false));
onScroll();

// ---------- Scroll-spy ----------
const spyLinks = document.querySelectorAll<HTMLAnchorElement>('[data-spy]');
const spyTargets = [...spyLinks].map((a) => document.getElementById(a.dataset.spy!)).filter((el): el is HTMLElement => !!el);
if (spyTargets.length && 'IntersectionObserver' in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        spyLinks.forEach((a) => {
          if (a.dataset.spy !== entry.target.id) return;
          entry.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
        });
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  spyTargets.forEach((t) => spy.observe(t));
}

// ---------- Count-up (final value stays in the HTML) ----------
const counters = document.querySelectorAll<HTMLElement>('[data-countup]');
if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.countup) || 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1600);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 4))));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const countIO = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        countIO.unobserve(entry.target);
        run(entry.target as HTMLElement);
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => {
    el.textContent = '0';
    countIO.observe(el);
  });
}

// ---------- Services explorer: tabs + camera move on the drawing ----------
const explorer = document.querySelector<HTMLElement>('[data-explorer]');
if (explorer) {
  const tabs = [...explorer.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const cam = explorer.querySelector<SVGGElement>('.house--cam .cam');
  const zones = [...explorer.querySelectorAll<SVGGElement>('.house--cam [data-zone]')];
  const fig = explorer.querySelector('[data-fig]');
  const figName = explorer.querySelector('[data-fig-name]');
  const wide = window.matchMedia('(min-width: 64rem)');

  const frame = (box: number[]) => {
    const [x, y, w, h] = box;
    const s = Math.min(800 / w, 600 / h, 2.3) * 0.92;
    const cx = x + w / 2;
    const cy = y + h / 2;
    // Bias the focus up/left: the detail card covers the lower right.
    const fx = wide.matches ? 360 : 400;
    const fy = wide.matches ? 250 : 270;
    return `translate(${fx - cx * s}px, ${fy - cy * s}px) scale(${s})`;
  };

  function select(tab: HTMLButtonElement, focus = false) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls')!);
      if (!panel) return;
      panel.hidden = !on;
      if (on) {
        panel.classList.remove('is-entering');
        void panel.offsetWidth;
        panel.classList.add('is-entering');
      }
    });
    const zone = tab.dataset.zone!;
    zones.forEach((z) => {
      const id = z.dataset.zone;
      z.classList.toggle('is-on', id === zone || (zone === 'repairs' && id === 'structure'));
    });
    if (cam) cam.style.transform = frame(tab.dataset.cam!.split(',').map(Number));
    const i = tabs.indexOf(tab);
    if (fig) fig.textContent = String(i + 1).padStart(2, '0');
    if (figName) figName.textContent = tab.querySelector('.t-name')?.textContent ?? '';
    if (focus) {
      tab.focus();
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (e.key in keys) {
        e.preventDefault();
        select(tabs[(i + keys[e.key] + tabs.length) % tabs.length], true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        select(tabs[0], true);
      } else if (e.key === 'End') {
        e.preventDefault();
        select(tabs[tabs.length - 1], true);
      }
    });
  });
  // Initial state without the entrance animation
  const initial = tabs.find((t) => t.getAttribute('aria-selected') === 'true') ?? tabs[0];
  if (cam) {
    cam.style.transition = 'none';
    select(initial);
    requestAnimationFrame(() => (cam.style.transition = ''));
  }
  wide.addEventListener('change', () => {
    const cur = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
    if (cur && cam) cam.style.transform = frame(cur.dataset.cam!.split(',').map(Number));
  });
}
