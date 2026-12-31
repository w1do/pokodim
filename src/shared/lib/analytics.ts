import { ymCounterId } from '@/shared/config/analytics';

type ConsentValue = 'accepted' | 'declined';
type GoalParams = Record<string, unknown>;
type YmFunction = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };

declare global {
  interface Window {
    ym?: YmFunction;
  }
}

const CONSENT_KEY = 'pokodim:cookie-consent';
const UTM_KEY = 'utm_params';
const YM_SCRIPT_ID = 'yandex-metrika-script';
const YM_SCRIPT_URL = 'https://mc.yandex.ru/metrika/tag.js';
const COUNTER_ID = Number(ymCounterId);
const SITE_HOSTS = new Set(['xn--d1aiekgbe.xn--p1ai', 'www.xn--d1aiekgbe.xn--p1ai']);
const TELEGRAM_HOSTS = new Set(['t.me', 'www.t.me', 'telegram.me', 'www.telegram.me']);
const SCROLL_THRESHOLDS = [25, 50, 75, 100] as const;

let consentState: ConsentValue | null | undefined;
let metrikaStarted = false;
let runtimeStarted = false;
let scrollTrackingStarted = false;
const reachedScrollDepths = new Set<number>();

function storage(kind: 'local' | 'session'): Storage | null {
  try {
    return kind === 'local' ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

function readStorageValue(store: Storage, key: string): string | null {
  try {
    return store.getItem(key);
  } catch {
    return null;
  }
}

function writeStorageValue(store: Storage, key: string, value: string): void {
  try {
    store.setItem(key, value);
  } catch {
    return;
  }
}

function loadConsent(): ConsentValue | null {
  const store = storage('local');
  if (!store) return null;
  const value = readStorageValue(store, CONSENT_KEY);
  if (value === 'accepted' || value === 'declined') return value;
  return null;
}

function currentConsent(): ConsentValue | null {
  if (consentState === undefined) consentState = loadConsent();
  return consentState;
}

export function saveConsent(value: ConsentValue): void {
  consentState = value;
  const store = storage('local');
  if (store) writeStorageValue(store, CONSENT_KEY, value);
}

function saveUtmParams(): void {
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const [key, value] of params) {
    if (/^utm_/i.test(key) && value.trim().length > 0) utm[key] = value;
  }
  if (Object.keys(utm).length === 0) return;
  const store = storage('session');
  if (store) writeStorageValue(store, UTM_KEY, JSON.stringify(utm));
}

function ensureYmQueue(): YmFunction {
  if (window.ym) return window.ym;
  const queue: YmFunction = (...args) => {
    const items = queue.a ?? (queue.a = []);
    items.push(args);
  };
  queue.l = Date.now();
  window.ym = queue;
  return queue;
}

export function startMetrika(): void {
  if (metrikaStarted) return;
  if (currentConsent() !== 'accepted') return;
  metrikaStarted = true;
  const ym = ensureYmQueue();
  if (!document.getElementById(YM_SCRIPT_ID)) {
    const script = document.createElement('script');
    script.id = YM_SCRIPT_ID;
    script.async = true;
    script.src = `${YM_SCRIPT_URL}?id=${encodeURIComponent(ymCounterId)}`;
    document.head.appendChild(script);
  }
  ym(COUNTER_ID, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  });
}

export function trackGoal(name: string, params?: GoalParams): void {
  if (!metrikaStarted || currentConsent() !== 'accepted') return;
  const ym = window.ym;
  if (!ym) return;
  if (params) ym(COUNTER_ID, 'reachGoal', name, params);
  else ym(COUNTER_ID, 'reachGoal', name);
}

function isTelegramHref(value: string): boolean {
  const normalized = value.startsWith('//') ? `https:${value}` : value;
  try {
    return TELEGRAM_HOSTS.has(new URL(normalized).hostname);
  } catch {
    return /^(?:https?:\/\/)?(?:www\.)?(?:t\.me|telegram\.me)\//i.test(value);
  }
}

function sameSitePathname(value: string): string | null {
  if (value.startsWith('//')) {
    try {
      const url = new URL(`https:${value}`);
      return SITE_HOSTS.has(url.hostname) ? url.pathname : null;
    } catch {
      return null;
    }
  }
  if (/^[a-z][a-z\d+.-]*:/i.test(value)) {
    if (!/^https?:/i.test(value)) return null;
    try {
      const url = new URL(value);
      return SITE_HOSTS.has(url.hostname) ? url.pathname : null;
    } catch {
      return null;
    }
  }
  const path = value.split(/[?#]/)[0] ?? '';
  if (!path) return null;
  return path.startsWith('/') ? path : `/${path}`;
}

export function goalForHref(href: string): string | undefined {
  const value = href.trim();
  if (!value || value.startsWith('#')) return undefined;
  if (/^mailto:/i.test(value)) return 'contact_email_click';
  if (isTelegramHref(value)) return 'contact_telegram_click';
  const pathname = sameSitePathname(value);
  if (pathname === null) return 'cta_click_other';
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (path === '/courses/') return 'cta_click_courses';
  if (path.startsWith('/courses/')) return 'cta_click_course';
  if (path === '/pricing/') return 'cta_click_pricing';
  if (path === '/about/') return 'cta_click_about';
  if (path === '/mentors/') return 'cta_click_mentors';
  if (path === '/contacts/') return 'cta_click_contacts';
  if (path === '/faq/') return 'cta_click_faq';
  return 'cta_click_other';
}

function contactGoalForHref(href: string): string | undefined {
  const value = href.trim();
  if (!value || value.startsWith('#')) return undefined;
  if (/^mailto:/i.test(value)) return 'contact_email_click';
  if (isTelegramHref(value)) return 'contact_telegram_click';
  return undefined;
}

function setupDocumentListeners(): void {
  document.addEventListener('click', (event) => {
    const target = event.target;
    const element =
      target instanceof Element ? target : target instanceof Node ? target.parentElement : null;
    const anchor = element?.closest<HTMLAnchorElement>('a[href]');
    if (!anchor) return;
    const goal = anchor.dataset.ymGoal || contactGoalForHref(anchor.getAttribute('href') ?? '');
    if (goal) trackGoal(goal);
  });
  document.addEventListener('submit', (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (!form.matches('form[role="search"], form[data-catalog-search]')) return;
    const input = form.querySelector<HTMLInputElement>('input[name="q"]');
    if (input && input.value.trim().length > 0) trackGoal('form_submit_search');
  });
  document.addEventListener(
    'toggle',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLDetailsElement) || !target.open) return;
      if (target.matches('details[data-faq-row]')) trackGoal('faq_open');
      else if (target.matches('details[data-mobile-menu]')) trackGoal('mobile_menu_open');
    },
    true,
  );
}

function setupScrollTracking(): void {
  if (scrollTrackingStarted) return;
  scrollTrackingStarted = true;
  let frame = 0;
  const measure = () => {
    frame = 0;
    const scrollHeight = document.documentElement.scrollHeight;
    if (scrollHeight <= 0) return;
    const depth = ((window.scrollY + window.innerHeight) / scrollHeight) * 100;
    for (const threshold of SCROLL_THRESHOLDS) {
      if (depth < threshold || reachedScrollDepths.has(threshold)) continue;
      reachedScrollDepths.add(threshold);
      trackGoal(`scroll_depth_${threshold}`);
    }
  };
  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(measure);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('load', schedule);
  schedule();
}

export function initAnalyticsRuntime(): void {
  if (runtimeStarted) return;
  runtimeStarted = true;
  saveUtmParams();
  const consent = currentConsent();
  if (consent === 'accepted') {
    startMetrika();
  } else if (consent === null) {
    const banner = document.querySelector<HTMLElement>('[data-cookie-banner]');
    if (banner) banner.hidden = false;
  }
  setupDocumentListeners();
  setupScrollTracking();
}
