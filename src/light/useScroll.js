import { useEffect } from 'react';
const clamp = (v) => Math.min(1, Math.max(0, v));

/** Things arrive as you scroll ([data-in] gets .in), pinned chapters get --pin (0 to 1) and --go says how far something has crossed the screen. */
export default function useScroll(path) {
  useEffect(() => {
    const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)'), quiet = () => still.matches || root.dataset.motion === 'off'; let pins = [], goes = [], frame = 0;
    root.classList.toggle('moves', !quiet());
    const seen = new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }, { rootMargin: '0px 0px -11% 0px', threshold: 0.04 });
    function scan() {
      document.querySelectorAll('[data-in]:not(.in)').forEach((e) => (quiet() ? e.classList.add('in') : seen.observe(e)));
      pins = [...document.querySelectorAll('[data-pin]')]; goes = [...document.querySelectorAll('[data-go]')];
      for (const p of pins) { const t = p.querySelector('[data-track]'); if (t) p.style.setProperty('--far', `${Math.max(0, t.scrollWidth - t.parentElement.clientWidth)}px`); }
      wake();
    }
    function update() {
      frame = 0; const H = innerHeight; let day = 0;
      for (const p of pins) { const b = p.getBoundingClientRect(); if (b.bottom < -H || b.top > H * 2) continue; const v = clamp(-b.top / Math.max(1, b.height - H)); p.style.setProperty('--pin', v.toFixed(4)); if (p.dataset.pin === 'day') { const into = clamp((H * 0.55 - b.top) / (H * 0.75)), out = clamp((b.bottom - H * 0.55) / (H * 0.6)); day = Math.min(into, out); } }
      for (const e of goes) { const b = e.getBoundingClientRect(); if (b.bottom < -H * 0.3 || b.top > H * 1.3) continue; e.style.setProperty('--go', clamp((H - b.top) / (H + b.height)).toFixed(4)); }
      root.style.setProperty('--day', day.toFixed(3)); root.classList.toggle('day', day > 0.5); root.classList.toggle('scrolled', scrollY > 30);
    }
    function wake() { if (!frame) frame = requestAnimationFrame(update); }
    const later = new MutationObserver(scan); later.observe(document.getElementById('main') || document.body, { childList: true, subtree: true });
    const motion = new MutationObserver(() => { root.classList.toggle('moves', !quiet()); scan(); }); motion.observe(root, { attributes: true, attributeFilter: ['data-motion'] });
    addEventListener('scroll', wake, { passive: true }); addEventListener('resize', scan); addEventListener('load', scan); scan(); const t = setTimeout(scan, 600);
    return () => { clearTimeout(t); cancelAnimationFrame(frame); seen.disconnect(); later.disconnect(); motion.disconnect(); removeEventListener('scroll', wake); removeEventListener('resize', scan); removeEventListener('load', scan); root.style.setProperty('--day', 0); root.classList.remove('day'); };
  }, [path]);
}
