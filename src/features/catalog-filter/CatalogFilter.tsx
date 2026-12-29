import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import {
  startTransition,
  useEffect,
  useId,
  useState,
  type ChangeEvent,
  type SubmitEvent,
} from 'react';
import type { Category, Course, UiCopy } from '@/shared/api/content/types';
import { routes } from '@/shared/config/routes';
import { pluralRu } from '@/shared/lib/format';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

export interface CatalogFilterProps {
  courses: Course[];
  categories: Category[];
  ui: UiCopy;
  allCoursesLabel?: string;
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/ё/g, 'е');
}

function filterCourses(
  courses: Course[],
  query: string,
  category: string,
  categories: Category[],
): Course[] {
  const normalizedQuery = normalize(query.trim());
  const categoryFilter = category && category !== 'all' ? category : '';
  const categoryId = categoryFilter
    ? (categories.find((item) => item.slug === categoryFilter || item.id === categoryFilter)?.id ??
      categoryFilter)
    : '';
  return courses.filter((course) => {
    if (categoryId && !course.categoryIds.includes(categoryId)) return false;
    if (!normalizedQuery) return true;
    const haystack = normalize(
      [course.title, course.summary, course.description, ...course.categoryIds].join(' '),
    );
    return haystack.includes(normalizedQuery);
  });
}

export function CatalogFilter({ courses, categories, ui, allCoursesLabel }: CatalogFilterProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 300000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <CatalogFilterForm
        courses={courses}
        categories={categories}
        ui={ui}
        allCoursesLabel={allCoursesLabel}
      />
    </QueryClientProvider>
  );
}

function CatalogFilterForm({ courses, categories, ui, allCoursesLabel }: CatalogFilterProps) {
  const searchId = useId();
  const categoryId = useId();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextQuery = params.get('q') ?? '';
    const nextCategory = params.get('category') ?? 'all';
    startTransition(() => {
      setQuery(nextQuery);
      setCategory(nextCategory);
    });
  }, []);

  const {
    data: filteredCourses,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['courses', { q: query, category }],
    queryFn: async () => filterCourses(courses, query, category, categories),
    initialData: filterCourses(courses, query, category, categories),
    initialDataUpdatedAt: 0,
    placeholderData: (previousData) => previousData,
  });

  useEffect(() => {
    const visibleSlugs = new Set(filteredCourses.map((course) => course.slug));
    document.querySelectorAll<HTMLElement>('[data-course-card]').forEach((card) => {
      const slug = card.dataset.courseSlug ?? '';
      card.hidden = !visibleSlugs.has(slug);
    });
    const emptyBlock = document.querySelector<HTMLElement>('[data-catalog-empty]');
    if (emptyBlock) {
      emptyBlock.hidden = visibleSlugs.size > 0;
    }
  }, [filteredCourses]);

  const syncUrl = (nextQuery: string, nextCategory: string) => {
    const params = new URLSearchParams(window.location.search);
    const trimmedQuery = nextQuery.trim();
    if (trimmedQuery) {
      params.set('q', trimmedQuery);
    } else {
      params.delete('q');
    }
    if (nextCategory && nextCategory !== 'all') {
      params.set('category', nextCategory);
    } else {
      params.delete('category');
    }
    const search = params.toString();
    const nextUrl = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;
    window.history.replaceState(window.history.state, '', nextUrl);
  };

  const handleQueryChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextQuery = event.target.value;
    setQuery(nextQuery);
    syncUrl(nextQuery, category);
  };

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextCategory = event.target.value;
    setCategory(nextCategory);
    syncUrl(query, nextCategory);
  };

  const handleReset = () => {
    setQuery('');
    setCategory('all');
    syncUrl('', 'all');
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    syncUrl(query, category);
  };

  const resultsLabel = `${ui.foundCourses}: ${filteredCourses.length} ${pluralRu(
    filteredCourses.length,
    [ui.courseOne, ui.courseFew, ui.courseMany],
  )}`;

  return (
    <form
      method="get"
      action={routes.courses}
      role="search"
      aria-label={ui.filtersLabel}
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5 text-card-foreground shadow-card md:p-6"
    >
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)_auto] md:items-end">
        <div className="flex flex-col gap-2">
          <Label htmlFor={searchId}>{ui.searchLabel}</Label>
          <Input
            id={searchId}
            name="q"
            type="search"
            value={query}
            onChange={handleQueryChange}
            placeholder={ui.searchPlaceholder}
            aria-label={ui.searchLabel}
            autoComplete="off"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={categoryId}>{ui.categoryFilterLabel}</Label>
          <select
            id={categoryId}
            name="category"
            value={category}
            onChange={handleCategoryChange}
            aria-label={ui.categoryFilterLabel}
            className="h-12 w-full rounded-md border border-input bg-card px-4 text-base text-foreground transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <option value="all">{allCoursesLabel ?? ui.allCategories}</option>
            {categories.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Button type="submit">{ui.applyFilter}</Button>
          <Button type="button" variant="secondary" onClick={handleReset}>
            {ui.resetFilter}
          </Button>
        </div>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
        {resultsLabel}
      </p>
      {isError && (
        <div role="alert" className="flex flex-wrap items-center gap-3 text-sm text-destructive">
          <span>{ui.errorMessage}</span>
          <Button type="button" variant="ghost" size="sm" onClick={() => void refetch()}>
            {ui.retry}
          </Button>
        </div>
      )}
    </form>
  );
}

export default CatalogFilter;
