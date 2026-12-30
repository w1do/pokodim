const WIDTH = 1200;
const HEIGHT = 630;
const CARD_X = 56;
const CARD_Y = 56;
const CARD_WIDTH = 1088;
const CARD_HEIGHT = 518;
const CARD_RADIUS = 36;
const CONTENT_X = 112;
const CONTENT_WIDTH = 976;
const BRAND_SIZE = 30;
const ACCENT_Y = 164;
const TITLE_BASELINE = 252;
const TITLE_MAX_LINES = 3;
const TITLE_SIZES = [60, 54, 48] as const;
const SUBTITLE_SIZE = 26;
const SUBTITLE_LINE_HEIGHT = 35;
const SUBTITLE_MAX_LINES = 2;
const DOMAIN_BASELINE = 538;
const DOMAIN_SIZE = 22;
const FONT_FAMILY = 'DejaVu Sans, Arial, sans-serif';

const COLORS = {
  background: '#f0fbf8',
  backgroundSoft: '#edf7f2',
  foreground: '#111111',
  muted: '#555555',
  primary: '#56755e',
  accent: '#618169',
  card: '#ffffff',
  border: '#e5e5e5',
} as const;

export type OgCardContent = {
  title: string;
  subtitle: string;
  brand: string;
  domain: string;
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function estimateCharWidth(char: string, fontSize: number): number {
  if (char === ' ') return fontSize * 0.32;
  if ('.,:;!?|\'"()[]-—–/'.includes(char)) return fontSize * 0.34;
  if ('mwMWШЩЮЫФЖшщюыфж'.includes(char)) return fontSize * 0.86;
  if (/[A-ZА-ЯЁ]/.test(char)) return fontSize * 0.72;
  if (/[0-9]/.test(char)) return fontSize * 0.64;
  return fontSize * 0.64;
}

function estimateTextWidth(text: string, fontSize: number): number {
  let width = 0;
  for (const char of text) {
    width += estimateCharWidth(char, fontSize);
  }
  return width;
}

function ellipsize(text: string, fontSize: number, maxWidth: number): string {
  const suffix = '…';
  let trimmed = text.trimEnd();
  while (trimmed.length > 0 && estimateTextWidth(`${trimmed}${suffix}`, fontSize) > maxWidth) {
    trimmed = trimmed.slice(0, -1).trimEnd();
  }
  return `${trimmed}${suffix}`;
}

function wrapText(text: string, fontSize: number, maxWidth: number, maxLines: number): string[] {
  const words = text
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter((word) => word.length > 0);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current.length > 0 ? `${current} ${word}` : word;
    if (estimateTextWidth(candidate, fontSize) <= maxWidth) {
      current = candidate;
      continue;
    }
    if (current.length > 0) {
      lines.push(current);
      current = '';
    }
    let rest = word;
    while (estimateTextWidth(rest, fontSize) > maxWidth && rest.length > 1) {
      let cut = rest.length - 1;
      while (cut > 1 && estimateTextWidth(rest.slice(0, cut), fontSize) > maxWidth) {
        cut -= 1;
      }
      lines.push(rest.slice(0, cut));
      rest = rest.slice(cut);
    }
    current = rest;
  }

  if (current.length > 0) lines.push(current);
  if (lines.length <= maxLines) return lines;

  const visible = lines.slice(0, maxLines);
  const lastIndex = visible.length - 1;
  const lastLine = visible[lastIndex] ?? '';
  visible[lastIndex] = ellipsize(lastLine, fontSize, maxWidth);
  return visible;
}

interface TitleLayout {
  lines: string[];
  fontSize: number;
  lineHeight: number;
}

function layoutTitle(title: string): TitleLayout {
  let layout: TitleLayout = {
    lines: wrapText(title, TITLE_SIZES[0], CONTENT_WIDTH, TITLE_MAX_LINES),
    fontSize: TITLE_SIZES[0],
    lineHeight: Math.round(TITLE_SIZES[0] * 1.13),
  };
  for (const fontSize of TITLE_SIZES) {
    const lines = wrapText(title, fontSize, CONTENT_WIDTH, TITLE_MAX_LINES);
    layout = {
      lines,
      fontSize,
      lineHeight: Math.round(fontSize * 1.13),
    };
    if (lines.length <= 2) break;
  }
  return layout;
}

function renderLines(
  lines: string[],
  x: number,
  startY: number,
  lineHeight: number,
  fontSize: number,
  fontWeight: number,
  fill: string,
): string {
  return lines
    .map((line, index) => {
      const y = startY + index * lineHeight;
      return `<text x="${x}" y="${y}" font-family="${FONT_FAMILY}" font-size="${fontSize}" font-weight="${fontWeight}" fill="${fill}">${escapeXml(line)}</text>`;
    })
    .join('\n  ');
}

export function renderOgCardSvg({ title, subtitle, brand, domain }: OgCardContent): string {
  const safeBrand = brand.trim();
  const safeTitle = title.trim() || safeBrand;
  const safeSubtitle = subtitle.replace(/\s+/g, ' ').trim();
  const safeDomain = domain.trim();

  const titleLayout = layoutTitle(safeTitle);
  const subtitleLines = safeSubtitle
    ? wrapText(safeSubtitle, SUBTITLE_SIZE, CONTENT_WIDTH, SUBTITLE_MAX_LINES)
    : [];
  const subtitleStart = TITLE_BASELINE + titleLayout.lines.length * titleLayout.lineHeight + 22;

  const titleMarkup = renderLines(
    titleLayout.lines,
    CONTENT_X,
    TITLE_BASELINE,
    titleLayout.lineHeight,
    titleLayout.fontSize,
    700,
    COLORS.foreground,
  );
  const subtitleMarkup = renderLines(
    subtitleLines,
    CONTENT_X,
    subtitleStart,
    SUBTITLE_LINE_HEIGHT,
    SUBTITLE_SIZE,
    400,
    COLORS.muted,
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <radialGradient id="og-mint" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${COLORS.accent}" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="${COLORS.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="og-soft" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${COLORS.card}" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="${COLORS.card}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="og-card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${COLORS.card}"/>
      <stop offset="100%" stop-color="${COLORS.backgroundSoft}"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="${COLORS.background}"/>
  <g fill="none" stroke="${COLORS.accent}" stroke-opacity="0.14" stroke-width="2">
    <path d="M-40 520 C 260 360 620 250 1240 190"/>
    <path d="M-40 600 C 300 440 700 330 1240 280"/>
    <path d="M120 680 C 420 520 780 430 1240 400"/>
    <path d="M400 680 C 640 560 900 500 1240 490"/>
  </g>
  <circle cx="1120" cy="30" r="380" fill="url(#og-mint)"/>
  <circle cx="40" cy="620" r="340" fill="url(#og-soft)"/>
  <rect x="${CARD_X}" y="${CARD_Y}" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" rx="${CARD_RADIUS}" fill="url(#og-card)" stroke="${COLORS.border}" stroke-width="2"/>
  <rect x="${CONTENT_X}" y="92" width="44" height="44" rx="14" fill="${COLORS.primary}"/>
  <text x="${CONTENT_X + 22}" y="124" text-anchor="middle" font-family="${FONT_FAMILY}" font-size="26" font-weight="700" fill="${COLORS.card}">П</text>
  <text x="${CONTENT_X + 58}" y="125" font-family="${FONT_FAMILY}" font-size="${BRAND_SIZE}" font-weight="700" fill="${COLORS.foreground}">${escapeXml(safeBrand)}</text>
  <rect x="${CONTENT_X}" y="${ACCENT_Y}" width="64" height="8" rx="4" fill="${COLORS.primary}"/>
  ${titleMarkup}
  ${subtitleMarkup}
  <circle cx="${CONTENT_X + 6}" cy="${DOMAIN_BASELINE - 7}" r="5" fill="${COLORS.primary}"/>
  <text x="${CONTENT_X + CONTENT_WIDTH}" y="${DOMAIN_BASELINE}" text-anchor="end" font-family="${FONT_FAMILY}" font-size="${DOMAIN_SIZE}" fill="${COLORS.muted}">${escapeXml(safeDomain)}</text>
</svg>`;
}
