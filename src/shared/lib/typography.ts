const PRICE_GROUP_GAP = /(\d)[ \u00a0](?=\d{3}(?!\d))/g;
const PRICE_CURRENCY_GAP = /(\d)[ \u00a0]₽/g;

export function normalizePriceSpacing(value: string): string {
  return value.replace(PRICE_GROUP_GAP, '$1\u00a0').replace(PRICE_CURRENCY_GAP, '$1\u00a0₽');
}

export function normalizeContentTypography<T>(value: T): T {
  if (typeof value === 'string') return normalizePriceSpacing(value) as T;
  if (Array.isArray(value)) return value.map((item) => normalizeContentTypography(item)) as T;
  if (value && typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      result[key] = normalizeContentTypography(item);
    }
    return result as T;
  }
  return value;
}
