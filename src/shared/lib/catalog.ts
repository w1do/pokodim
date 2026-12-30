import type { UiCopy } from '@/shared/api/content/types';
import { pluralRu } from './format';

export function catalogCountLabel(
  shown: number,
  total: number,
  ui: Pick<UiCopy, 'shownCourses' | 'ofCourses' | 'courseFew' | 'courseMany'>,
): string {
  const range = shown > 1 ? `1–${shown}` : String(shown);
  const genitive = pluralRu(total, [ui.courseFew, ui.courseMany, ui.courseMany]);
  return `${ui.shownCourses} ${range} ${ui.ofCourses} ${total} ${genitive}`;
}
