import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import {
  startTransition,
  useEffect,
  useId,
  useState,
  type ChangeEvent,
  type MouseEvent,
  type SubmitEvent,
} from 'react';
import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import {
  applyCatalogDom,
  CATALOG_STATE_EVENT,
  dispatchCatalogState,
  filterCourses,
  LEVELS,
  levelFromParam,
  readCatalogState,
  syncCatalogUrl,
  type CatalogFilterProps,
  type CatalogState,
} from './state';

function FilterOption({
  name,
  value,
  checked,
  label,
  count,
  onChange,
}: {
  name: 'category' | 'level';
  value: string;
  checked: boolean;
  label: string;
  count?: number;
  onChange: (value: string) => void;
}) {
  return (
    <label className="group flex min-h-12 cursor-pointer items-center gap-3 rounded-[14px] bg-card px-4 py-2.5 text-base leading-snug text-foreground">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="flex size-5 shrink-0 items-center justify-center rounded-[6px] border border-border bg-card text-primary-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#F3F5F4] [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100"
      >
        <Icon name="check" size={14} strokeWidth={2.4} />
      </span>
      <span className="flex-1 font-medium transition-colors group-hover:text-primary peer-checked:font-semibold">
        {label}
      </span>
      {typeof count === 'number' && (
        <span className="text-sm tabular-nums text-muted-foreground">{count}</span>
      )}
    </label>
  );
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
  const searchHeadingId = useId();
  const categoryHeadingId = useId();
  const levelHeadingId = useId();
  const [state, setState] = useState<CatalogState>({ q: '', category: 'all', level: 'all' });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const initial = readCatalogState(categories, window.location.search);
    startTransition(() => {
      setState(initial);
      setReady(true);
    });
    const handleState = (event: Event) => {
      const detail = (event as CustomEvent<CatalogState>).detail;
      if (detail) setState(detail);
    };
    window.addEventListener(CATALOG_STATE_EVENT, handleState);
    return () => window.removeEventListener(CATALOG_STATE_EVENT, handleState);
  }, [categories]);

  const { data: filteredCourses } = useQuery({
    queryKey: ['courses', { q: state.q, category: state.category, level: state.level }],
    queryFn: async () => filterCourses(courses, categories, state),
    initialData: courses,
    initialDataUpdatedAt: 0,
    placeholderData: (previousData) => previousData,
  });

  useEffect(() => {
    if (!ready) return;
    applyCatalogDom(courses, filteredCourses, ui);
  }, [ready, courses, filteredCourses, ui]);

  const update = (patch: Partial<CatalogState>) => {
    const next: CatalogState = { ...state, ...patch };
    setState(next);
    syncCatalogUrl(next);
    dispatchCatalogState(next);
  };

  const handleQueryChange = (event: ChangeEvent<HTMLInputElement>) => {
    update({ q: event.target.value });
  };

  const handleCategoryChange = (nextCategory: string) => {
    update({ category: nextCategory });
  };

  const handleLevelChange = (nextLevel: string) => {
    update({ level: levelFromParam(nextLevel) });
  };

  const handleReset = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    update({ q: '', category: 'all', level: 'all' });
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    syncCatalogUrl(state);
  };

  const sortedCategories = categories.slice().sort((first, second) => first.order - second.order);
  const categoryCounts = new Map<string, number>();
  for (const course of courses) {
    for (const categoryId of course.categoryIds) {
      categoryCounts.set(categoryId, (categoryCounts.get(categoryId) ?? 0) + 1);
    }
  }
  const hasActiveFilters =
    state.q.trim().length > 0 || state.category !== 'all' || state.level !== 'all';
  const allCoursesFilterLabel = allCoursesLabel ?? ui.allCategories;

  return (
    <form
      method="get"
      action={routes.courses}
      role="search"
      aria-label={ui.filtersLabel}
      onSubmit={handleSubmit}
      className="flex flex-col gap-[30px]"
    >
      <section
        aria-labelledby={searchHeadingId}
        className="rounded-[18px] bg-[#F3F5F4] px-6 py-8 sm:px-9 sm:py-10 xl:px-10"
      >
        <h2 id={searchHeadingId} className="text-2xl font-semibold leading-7 text-foreground">
          {ui.searchLabel}
        </h2>
        <div className="relative mt-[15px]">
          <Label htmlFor={searchId} className="sr-only">
            {ui.searchLabel}
          </Label>
          <Input
            id={searchId}
            name="q"
            type="search"
            value={state.q}
            onChange={handleQueryChange}
            placeholder={ui.searchPlaceholder}
            autoComplete="off"
            className="h-[60px] rounded-[14px] border-border pl-5 pr-[78px] text-lg max-sm:text-base"
          />
          <Button
            type="submit"
            size="icon"
            aria-label={ui.applyFilter}
            className="absolute inset-y-0 right-0 h-full w-[66px] rounded-[14px] focus-visible:ring-offset-[#F3F5F4]"
          >
            <Icon name="search" size={20} />
          </Button>
        </div>
      </section>
      <section
        aria-labelledby={categoryHeadingId}
        className="rounded-[18px] bg-[#F3F5F4] px-6 py-8 sm:px-9 sm:py-10 xl:px-10"
      >
        <h2 id={categoryHeadingId} className="text-2xl font-semibold leading-7 text-foreground">
          {ui.categoryFilterLabel}
        </h2>
        <div
          role="radiogroup"
          aria-labelledby={categoryHeadingId}
          className="mt-[15px] flex flex-col gap-2.5"
        >
          <FilterOption
            name="category"
            value="all"
            checked={state.category === 'all'}
            label={allCoursesFilterLabel}
            count={courses.length}
            onChange={handleCategoryChange}
          />
          {sortedCategories.map((item) => (
            <FilterOption
              key={item.id}
              name="category"
              value={item.slug}
              checked={state.category === item.slug}
              label={item.title}
              count={categoryCounts.get(item.id) ?? 0}
              onChange={handleCategoryChange}
            />
          ))}
        </div>
      </section>
      <section
        aria-labelledby={levelHeadingId}
        className="rounded-[18px] bg-[#F3F5F4] px-6 py-8 sm:px-9 sm:py-10 xl:px-10"
      >
        <h2 id={levelHeadingId} className="text-2xl font-semibold leading-7 text-foreground">
          {ui.levelLabel}
        </h2>
        <div
          role="radiogroup"
          aria-labelledby={levelHeadingId}
          className="mt-[15px] flex flex-col gap-2.5"
        >
          <FilterOption
            name="level"
            value="all"
            checked={state.level === 'all'}
            label={ui.allLevels}
            onChange={handleLevelChange}
          />
          {LEVELS.map((item) => (
            <FilterOption
              key={item}
              name="level"
              value={item}
              checked={state.level === item}
              label={ui.levelLabels[item]}
              onChange={handleLevelChange}
            />
          ))}
        </div>
      </section>
      <Button asChild variant="outline" size="md">
        <a
          href={routes.courses}
          data-catalog-reset
          hidden={!hasActiveFilters}
          onClick={handleReset}
        >
          {ui.resetFilter}
        </a>
      </Button>
    </form>
  );
}

export default CatalogFilter;
