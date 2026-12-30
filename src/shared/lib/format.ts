const MINUTES_PER_HOUR = 60;

export type PluralForms = readonly [one: string, few: string, many: string];

export function formatDuration(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) return '0 мин';
  const totalMinutes = Math.round(minutes);
  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
  const restMinutes = totalMinutes % MINUTES_PER_HOUR;
  if (hours === 0) return `${restMinutes} мин`;
  if (restMinutes === 0) return `${hours} ч`;
  return `${hours} ч ${restMinutes} мин`;
}

export function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function pluralRu(value: number, forms: PluralForms): string {
  const absolute = Math.abs(Math.trunc(value));
  const lastDigit = absolute % 10;
  const lastTwoDigits = absolute % 100;
  if (lastDigit === 1 && lastTwoDigits !== 11) return forms[0];
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) {
    return forms[1];
  }
  return forms[2];
}
