const WIDTH = 1200;
const HEIGHT = 630;
const CARD_X = 56;
const CARD_Y = 56;
const CARD_WIDTH = 1088;
const CARD_HEIGHT = 518;
const CARD_RADIUS = 36;
const CONTENT_X = 112;
const CONTENT_WIDTH = 976;
const BRAND_BASELINE = 142;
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
  background: '#f6f7fb',
  foreground: '#17181c',
  muted: '#5b6472',
  primary: '#5b4be0',
  highlight: '#d6f85e',
  card: '#ffffff',
  border: '#e3e6ef',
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
    <radialGradient id="og-violet" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${COLORS.primary}" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="${COLORS.primary}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="og-lime" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${COLORS.highlight}" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="${COLORS.highlight}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="${COLORS.background}"/>
  <circle cx="1130" cy="20" r="400" fill="url(#og-violet)"/>
  <circle cx="30" cy="640" r="360" fill="url(#og-lime)"/>
  <rect x="${CARD_X}" y="${CARD_Y}" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" rx="${CARD_RADIUS}" fill="${COLORS.card}" stroke="${COLORS.border}" stroke-width="2"/>
  <circle cx="1100" cy="70" r="260" fill="url(#og-violet)"/>
  <text x="${CONTENT_X}" y="${BRAND_BASELINE}" font-family="${FONT_FAMILY}" font-size="${BRAND_SIZE}" font-weight="700" fill="${COLORS.foreground}">${escapeXml(safeBrand)}</text>
  <rect x="${CONTENT_X}" y="${ACCENT_Y}" width="64" height="8" rx="4" fill="${COLORS.primary}"/>
  ${titleMarkup}
  ${subtitleMarkup}
  <text x="${CONTENT_X + CONTENT_WIDTH}" y="${DOMAIN_BASELINE}" text-anchor="end" font-family="${FONT_FAMILY}" font-size="${DOMAIN_SIZE}" fill="${COLORS.muted}">${escapeXml(safeDomain)}</text>
</svg>`;
}
