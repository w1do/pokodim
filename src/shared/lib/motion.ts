const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

interface CounterState {
  target: number;
  decimals: number;
  prefix: string;
  suffix: string;
}

function initReveal(): void {
  const targets = Array.from(
    document.querySelectorAll<HTMLElement>('[data-anim], .custom-reveal'),
  );
  if (targets.length === 0) return;
  if (motionQuery.matches || !('IntersectionObserver' in window)) {
    targets.forEach((target) => target.classList.add('is-revealed'));
    return;
  }
  const viewportHeight = window.innerHeight;
  const visible: HTMLElement[] = [];
  const hidden: HTMLElement[] = [];
  targets.forEach((target) => {
    const rect = target.getBoundingClientRect();
    if (rect.top < viewportHeight && rect.bottom > 0) visible.push(target);
    else hidden.push(target);
  });
  visible.forEach((target) => target.classList.add('is-revealed'));
  if (hidden.length === 0) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -120px 0px' },
  );
  hidden.forEach((target) => observer.observe(target));
}

function parseCounter(text: string): CounterState | null {
  const match = text.match(/-?\d+(?:[\s\u00A0\u202F]\d{3})*(?:[.,]\d+)?/);
  if (!match || match.index === undefined) return null;
  const token = match[0];
  const decimalsMatch = token.match(/[.,](\d+)$/);
  const decimals = decimalsMatch?.[1]?.length ?? 0;
  const cleaned = token.replace(/[\s\u00A0\u202F]/g, '').replace(',', '.');
  const target = Number(cleaned);
  if (!Number.isFinite(target)) return null;
  return {
    target,
    decimals,
    prefix: text.slice(0, match.index),
    suffix: text.slice(match.index + token.length),
  };
}

function formatCounter(value: number, decimals: number): string {
  const fixed = decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
  const [integer = '0', fraction] = fixed.split('.');
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return fraction ? `${grouped},${fraction}` : grouped;
}

function runCounter(element: HTMLElement): void {
  const state = parseCounter(element.textContent ?? '');
  if (!state) return;
  const width = element.getBoundingClientRect().width;
  if (width > 0) element.style.minWidth = `${width}px`;
  const start = performance.now();
  const duration = 2000;
  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - (1 - progress) ** 3;
    const value = progress < 1 ? state.target * eased : state.target;
    element.textContent = `${state.prefix}${formatCounter(value, state.decimals)}${state.suffix}`;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initCounters(): void {
  const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-counter]'));
  if (counters.length === 0 || motionQuery.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        runCounter(element);
      });
    },
    { threshold: 0.5 },
  );
  counters.forEach((counter) => observer.observe(counter));
}

function initMarquee(): void {
  const marquees = Array.from(document.querySelectorAll<HTMLElement>('.custom-marquee'));
  if (marquees.length === 0) return;
  const reduced = motionQuery.matches;
  marquees.forEach((marquee) => {
    const toggle = marquee.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
    if (toggle) {
      const initialPaused = marquee.getAttribute('data-paused') === 'true';
      toggle.setAttribute('aria-pressed', initialPaused ? 'true' : 'false');
      toggle.addEventListener('click', () => {
        const paused = marquee.getAttribute('data-paused') === 'true';
        if (paused) marquee.removeAttribute('data-paused');
        else marquee.setAttribute('data-paused', 'true');
        toggle.setAttribute('aria-pressed', paused ? 'false' : 'true');
      });
    }
    if (reduced || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) marquee.removeAttribute('data-visible');
          else marquee.setAttribute('data-visible', 'false');
        });
      },
      { threshold: 0.05 },
    );
    observer.observe(marquee);
  });
}

function initMotion(): void {
  const canAnimate = !motionQuery.matches && 'IntersectionObserver' in window;
  initReveal();
  initCounters();
  initMarquee();
  if (canAnimate) document.documentElement.classList.add('is-anim-ready');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMotion, { once: true });
} else {
  initMotion();
}
