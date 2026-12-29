import { httpContentRepository } from './http';
import { localContentRepository } from './local';
import type { ContentRepository } from './repository';

export type * from './types';
export { COURSE_FORMATS } from './types';
export type { ContentRepository } from './repository';
export { validateContent } from './schema';
export { localContentRepository } from './local';
export { httpContentRepository } from './http';

export function getContentRepository(): ContentRepository {
  const source = (process.env.CONTENT_SOURCE ?? 'local').trim().toLowerCase();
  if (source === '' || source === 'local') return localContentRepository;
  if (source === 'cms') return httpContentRepository;
  throw new Error(
    `Неизвестный источник контента CONTENT_SOURCE="${source}". Допустимые значения: local, cms.`,
  );
}
