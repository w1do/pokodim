import type { ContentBundle } from '../shared/api/content/types';
import { articles } from './articles';
import { categories } from './categories';
import { courses } from './courses';
import { faq } from './faq';
import { coursesHub } from './hub';
import { legalPages } from './legal';
import { mentors } from './mentors';
import { pages } from './pages';
import { pricing } from './pricing';
import { reviews } from './reviews';
import { site, uiCopy } from './site';

export {
  articles,
  categories,
  courses,
  coursesHub,
  faq,
  legalPages,
  mentors,
  pages,
  pricing,
  reviews,
  site,
  uiCopy,
};

export const contentBundle = {
  site,
  pages: [...pages, ...legalPages],
  courses,
  categories,
  pricing,
  faq,
  mentors,
  reviews,
  articles,
} satisfies ContentBundle;
