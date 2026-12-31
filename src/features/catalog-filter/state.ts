import type { Category, Course, CourseLevel, UiCopy } from '@/shared/api/content/types';
import { catalogCountLabel } from '@/shared/lib/catalog';

export type CatalogCourse = Pick<
  Course,
  'slug' | 'title' | 'summary' | 'description' | 'level' | 'categoryIds'
>;

export type CatalogCategory = Pick<Category, 'id' | 'slug' | 'title' | 'order'>;

export type CatalogFilterUi = Pick<
  UiCopy,
  | 'allCategories'
  | 'allLevels'
  | 'applyFilter'
  | 'categoryFilterLabel'
  | 'courseFew'
  | 'courseMany'
  | 'courseOne'
  | 'errorMessage'
  | 'filtersLabel'
  | 'levelLabel'
  | 'levelLabels'
  | 'ofCourses'
  | 'resetFilter'
  | 'retry'
  | 'searchLabel'
  | 'searchPlaceholder'
  | 'shownCourses'
>;

export type CatalogCountUi = Pick<
  UiCopy,
  'shownCourses' | 'ofCourses' | 'courseFew' | 'courseMany'
>;

export interface CatalogFilterProps {
  courses: CatalogCourse[];
  categories: CatalogCategory[];
  ui: CatalogFilterUi;
  allCoursesLabel?: string;
}

export type LevelFilter = 'all' | CourseLevel;

export interface CatalogState {
  q: string;
  category: string;
  level: LevelFilter;
}

export const LEVELS: readonly CourseLevel[] = ['beginner', 'middle', 'advanced'];

export const CATALOG_STATE_EVENT = 'catalog:state';

export const CATALOG_FORM_ID = 'catalog-search-form';

export function normalize(value: string): string {
  return value.toLowerCase().replace(/ё/g, 'е');
}

export function levelFromParam(value: string): LevelFilter {
  return value === 'beginner' || value === 'middle' || value === 'advanced' ? value : 'all';
}

export function readCatalogState(categories: CatalogCategory[], search: string): CatalogState {
  const params = new URLSearchParams(search);
  const rawCategory = params.get('category') ?? 'all';
  const matchedCategory = categories.find(
    (item) => item.slug === rawCategory || item.id === rawCategory,
  );
  return {
    q: params.get('q') ?? '',
    category: rawCategory === 'all' ? 'all' : (matchedCategory?.slug ?? 'all'),
    level: levelFromParam(params.get('level') ?? 'all'),
  };
}

export function filterCourses(
  courses: CatalogCourse[],
  categories: CatalogCategory[],
  state: CatalogState,
): CatalogCourse[] {
  const normalizedQuery = normalize(state.q.trim());
  const categoryFilter = state.category && state.category !== 'all' ? state.category : '';
  const categoryId = categoryFilter
    ? (categories.find((item) => item.slug === categoryFilter || item.id === categoryFilter)?.id ??
      categoryFilter)
    : '';
  return courses.filter((course) => {
    if (categoryId && !course.categoryIds.includes(categoryId)) return false;
    if (state.level !== 'all' && course.level !== state.level) return false;
    if (!normalizedQuery) return true;
    const categoryTitles = course.categoryIds
      .map((id) => categories.find((item) => item.id === id)?.title ?? '')
      .join(' ');
    const haystack = normalize(
      [course.title, course.summary, course.description, ...course.categoryIds, categoryTitles].join(
        ' ',
      ),
    );
    return haystack.includes(normalizedQuery);
  });
}

export function syncCatalogUrl(state: CatalogState): void {
  const params = new URLSearchParams(window.location.search);
  const entries = {
    q: state.q.trim(),
    category: state.category === 'all' ? '' : state.category,
    level: state.level === 'all' ? '' : state.level,
  };
  for (const [key, value] of Object.entries(entries)) {
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
  }
  const search = params.toString();
  const nextUrl = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;
  window.history.replaceState(window.history.state, '', nextUrl);
}

export function dispatchCatalogState(state: CatalogState): void {
  window.dispatchEvent(new CustomEvent<CatalogState>(CATALOG_STATE_EVENT, { detail: state }));
}

export function applyCatalogDom(
  courses: CatalogCourse[],
  filtered: CatalogCourse[],
  ui: CatalogCountUi,
): void {
  const visibleSlugs = new Set(filtered.map((course) => course.slug));
  document.querySelectorAll<HTMLElement>('[data-course-card]').forEach((card) => {
    const slug = card.dataset.courseSlug ?? '';
    card.hidden = !visibleSlugs.has(slug);
  });
  const emptyBlock = document.querySelector<HTMLElement>('[data-catalog-empty]');
  if (emptyBlock) {
    emptyBlock.hidden = visibleSlugs.size > 0;
  }
  const countNode = document.querySelector<HTMLElement>('[data-catalog-count]');
  if (countNode) {
    countNode.textContent = catalogCountLabel(visibleSlugs.size, courses.length, ui);
  }
}
