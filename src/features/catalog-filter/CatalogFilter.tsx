import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import {
  startTransition,
  useEffect,
  useId,
  useState,
  type MouseEvent,
} from 'react';
import { routes } from '@/shared/config/routes';
import {
  applyCatalogDom,
  CATALOG_FORM_ID,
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

function FilterPill({
  name,
  value,
  checked,
  label,
  onChange,
}: {
  name: 'category' | 'level';
  value: string;
  checked: boolean;
  label: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="relative inline-flex cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        form={CATALOG_FORM_ID}
        checked={checked}
        onChange={() => onChange(value)}
        className="peer sr-only"
      />
      <span
        className="custom-pill peer-checked:border-ink peer-checked:bg-ink peer-checked:text-on-ink peer-focus-visible:outline-solid peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-ring"
      >
        {label}
      </span>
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

  const { data: filteredCourses = filterCourses(courses, categories, state) } = useQuery({
    queryKey: ['courses', { q: state.q, category: state.category, level: state.level }],
    queryFn: async () => filterCourses(courses, categories, state),
    initialData: () => filterCourses(courses, categories, state),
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

  const sortedCategories = categories.slice().sort((first, second) => first.order - second.order);
  const allCoursesFilterLabel = allCoursesLabel ?? ui.allCategories;

  return (
    <div role="group" aria-label={ui.filtersLabel} className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <h3
          id={categoryHeadingId}
          className="text-base font-semibold leading-snug text-foreground"
        >
          {ui.categoryFilterLabel}
        </h3>
        <div
          role="radiogroup"
          aria-labelledby={categoryHeadingId}
          className="custom-pills custom-pills--rail -mx-1.5 scroll-pl-1.5 scroll-pr-1.5 px-1.5 py-1.5 sm:mx-0 sm:snap-none sm:flex-wrap sm:overflow-visible sm:px-0 sm:py-0"
        >
          <FilterPill
            name="category"
            value="all"
            checked={state.category === 'all'}
            label={allCoursesFilterLabel}
            onChange={handleCategoryChange}
          />
          {sortedCategories.map((item) => (
            <FilterPill
              key={item.id}
              name="category"
              value={item.slug}
              checked={state.category === item.slug}
              label={item.title}
              onChange={handleCategoryChange}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <h3 id={levelHeadingId} className="text-base font-semibold leading-snug text-foreground">
          {ui.levelLabel}
        </h3>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div
            role="radiogroup"
            aria-labelledby={levelHeadingId}
            className="custom-pills custom-pills--rail -mx-1.5 scroll-pl-1.5 scroll-pr-1.5 px-1.5 py-1.5 sm:mx-0 sm:snap-none sm:flex-wrap sm:overflow-visible sm:px-0 sm:py-0"
          >
            <FilterPill
              name="level"
              value="all"
              checked={state.level === 'all'}
              label={ui.allLevels}
              onChange={handleLevelChange}
            />
            {LEVELS.map((item) => (
              <FilterPill
                key={item}
                name="level"
                value={item}
                checked={state.level === item}
                label={ui.levelLabels[item]}
                onChange={handleLevelChange}
              />
            ))}
          </div>
          <a
            href={routes.courses}
            data-catalog-reset
            onClick={handleReset}
            className="btn btn-outline btn-sm self-start sm:self-auto"
          >
            {ui.resetFilter}
          </a>
        </div>
      </div>
    </div>
  );
}

export default CatalogFilter;
