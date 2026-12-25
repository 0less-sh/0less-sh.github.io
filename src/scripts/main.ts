// 0less — small progressive enhancements (bundled by Astro/Vite as a deferred module).
// Everything on the page works without JS; this only powers the spend meter and nav state.
import { METER_STATES } from '../data/site';

document.documentElement.classList.add('js');

/* ---------- Spend meter: MORE -> ZERO -> LESS ---------- */
const meter = document.querySelector<HTMLElement>('[data-meter]');

if (meter) {
  const input = meter.querySelector<HTMLInputElement>('#spend');
  const word = meter.querySelector<HTMLElement>('[data-meter-word]');
  const desc = meter.querySelector<HTMLElement>('[data-meter-desc]');
  const output = meter.querySelector<HTMLOutputElement>('[data-meter-output]');
  const stops = Array.from(meter.querySelectorAll<HTMLElement>('[data-meter-stop]'));

  if (input && word && desc && output) {
    const apply = (raw: string | number, animate: boolean): void => {
      const value = Math.max(0, Math.min(METER_STATES.length - 1, Number(raw) || 0));
      const state = METER_STATES[value]!;

      meter.style.setProperty('--pos', String(value));

      if (word.textContent !== state.word) {
        word.textContent = state.word;
        if (animate) {
          word.classList.remove('is-swap');
          void word.offsetWidth;
          word.classList.add('is-swap');
        }
      }

      desc.textContent = state.desc;
      output.textContent = state.out;
      input.setAttribute('aria-valuetext', state.speak);

      stops.forEach((stop) => {
        stop.classList.toggle('is-active', Number(stop.dataset.meterStop) === value);
      });
    };

    apply(input.value, false);
    input.addEventListener('input', () => apply(input.value, true));

    stops.forEach((stop) => {
      stop.addEventListener('click', () => {
        input.value = stop.dataset.meterStop ?? input.value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.focus({ preventScroll: true });
      });
    });
  }
}

/* ---------- Header state + current section in the nav ---------- */
const header = document.querySelector<HTMLElement>('.site-header');

if (header) {
  const onScroll = (): void => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

const navLinks = new Map<string, HTMLAnchorElement>(
  Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]')).map((link) => [link.dataset.nav ?? '', link])
);

if (navLinks.size > 0 && 'IntersectionObserver' in window) {
  const setCurrent = (id: string | null): void => {
    navLinks.forEach((link, key) => {
      const current = key === id;
      link.classList.toggle('is-current', current);
      if (current) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );

  ['work', 'manifesto'].forEach((id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });

  // Once the reader scrolls back above Work, clear the highlight.
  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY < window.innerHeight * 0.55) setCurrent(null);
    },
    { passive: true }
  );
}
