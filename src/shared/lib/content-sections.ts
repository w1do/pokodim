import type {
  ContentSection,
  ContentTextSection,
  FaqQuestion,
  PageSection,
} from '@/shared/api/content/types';

export type ContentBackground = 'background' | 'card' | 'stage';

const BACKGROUND_ORDER: ContentBackground[] = ['background', 'card', 'stage'];

export function isContentSection(
  section: ContentSection | PageSection,
): section is ContentSection {
  return 'kind' in section;
}

export function findLegacySection(
  sections: readonly (ContentSection | PageSection)[] | undefined,
  id: string,
): PageSection | undefined {
  return (sections ?? []).find(
    (section): section is PageSection => !isContentSection(section) && section.id === id,
  );
}

export function selectContentSections(
  sections?: readonly (ContentSection | PageSection)[],
): ContentSection[] {
  return (sections ?? []).filter(isContentSection);
}

export interface ContentTextGroup {
  kind: 'text-group';
  id: string;
  sections: ContentTextSection[];
}

export type ContentBlock = ContentSection | ContentTextGroup;

export function buildContentBlocks(sections: ContentSection[]): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  for (const section of sections) {
    if (section.kind !== 'text' || !section.group) {
      blocks.push(section);
      continue;
    }
    const previous = blocks[blocks.length - 1];
    if (previous && previous.kind === 'text-group' && previous.id === section.group) {
      previous.sections.push(section);
    } else {
      blocks.push({ kind: 'text-group', id: section.group, sections: [section] });
    }
  }
  return blocks;
}

export function splitFinalCta(sections?: readonly (ContentSection | PageSection)[]): {
  body: (ContentSection | PageSection)[];
  cta?: ContentTextSection;
} {
  const body = [...(sections ?? [])];
  const last = body[body.length - 1];
  if (last && isContentSection(last) && last.kind === 'text' && last.cta) {
    body.pop();
    return { body, cta: last };
  }
  return { body };
}

export function sectionFaqQuestions(
  sections?: readonly (ContentSection | PageSection)[],
): FaqQuestion[] {
  return selectContentSections(sections).flatMap((section) =>
    section.kind === 'faq' ? section.items : [],
  );
}

export function mergeFaqQuestions(...lists: FaqQuestion[][]): FaqQuestion[] {
  const seen = new Set<string>();
  const result: FaqQuestion[] = [];
  for (const item of lists.flat()) {
    const key = item.question.replace(/\s+/g, ' ').trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

export function assignContentBackgrounds(
  count: number,
  before: ContentBackground = 'background',
  after: ContentBackground = 'background',
): ContentBackground[] {
  if (count <= 0) return [];
  const start = (BACKGROUND_ORDER.indexOf(before) + 1) % BACKGROUND_ORDER.length;
  const result = Array.from(
    { length: count },
    (_, index) => BACKGROUND_ORDER[(start + index) % BACKGROUND_ORDER.length] ?? 'background',
  );
  const last = result[count - 1];
  if (last === after) {
    const previous = count > 1 ? result[count - 2] : before;
    const replacement = BACKGROUND_ORDER.find(
      (background) => background !== previous && background !== after,
    );
    if (replacement) result[count - 1] = replacement;
  }
  return result;
}
