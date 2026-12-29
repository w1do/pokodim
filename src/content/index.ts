import type { ContentBundle } from '../shared/api/content/types';
import { articles } from './articles';
import { categories } from './categories';
import { courses } from './courses';
import { faq, generalFaq } from './faq';
import { coursesHub } from './hub';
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
  generalFaq,
  mentors,
  pages,
  pricing,
  reviews,
  site,
  uiCopy,
};

export const contentBundle = {
  site,
  pages,
  courses,
  categories,
  pricing,
  faq,
  mentors,
  reviews,
  articles,
} satisfies ContentBundle;
