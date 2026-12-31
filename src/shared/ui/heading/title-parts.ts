export interface TitlePart {
  text: string;
  accent?: boolean;
  nowrap?: boolean;
}

function splitNowrap(text: string, nowrap?: string): TitlePart[] {
  if (!nowrap) return [{ text }];
  const index = text.indexOf(nowrap);
  if (index < 0) return [{ text }];
  const parts: TitlePart[] = [];
  const before = text.slice(0, index);
  const after = text.slice(index + nowrap.length);
  if (before) parts.push({ text: before });
  parts.push({ text: nowrap, nowrap: true });
  if (after) parts.push({ text: after });
  return parts;
}

export function splitTitle(title: string, accent?: string, nowrap?: string): TitlePart[] {
  if (!title) return [];
  if (!accent) return splitNowrap(title, nowrap);
  const index = title.indexOf(accent);
  if (index < 0) return splitNowrap(title, nowrap);
  const parts: TitlePart[] = [];
  const before = title.slice(0, index);
  const after = title.slice(index + accent.length);
  if (before) parts.push(...splitNowrap(before, nowrap));
  parts.push({ text: accent, accent: true });
  if (after) parts.push(...splitNowrap(after, nowrap));
  return parts;
}

export interface TitleSegment extends TitlePart {
  punctuation?: string;
}

const LEADING_PUNCTUATION = /^[,.;:!?…)\]}»”"'’]+/u;

export function groupTitleParts(parts: TitlePart[]): TitleSegment[] {
  const list = parts.map((part) => ({ ...part }));
  const segments: TitleSegment[] = [];
  for (let index = 0; index < list.length; index += 1) {
    const part = list[index];
    if (!part) continue;
    if (!part.accent) {
      if (part.text) segments.push(part);
      continue;
    }
    let punctuation = '';
    const next = list[index + 1];
    if (next && !next.accent) {
      const match = next.text.match(LEADING_PUNCTUATION);
      if (match) {
        punctuation = match[0];
        next.text = next.text.slice(punctuation.length);
      }
    }
    segments.push({ ...part, punctuation });
  }
  return segments;
}
