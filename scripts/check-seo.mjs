import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const distDir = resolve(process.cwd(), 'dist');
const srcDir = resolve(process.cwd(), 'src');

if (!existsSync(distDir)) {
  console.error('dist не найден; сначала npm run build');
  process.exit(1);
}

const SITE_URL = (process.env.SITE_URL?.trim() || 'https://xn--d1aiekgbe.xn--p1ai').replace(
  /\/+$/,
  '',
);
const SITE_HOST = new URL(SITE_URL).host;

const REQUIRED_ROUTES = [
  '/',
  '/courses/',
  '/pricing/',
  '/faq/',
  '/about/',
  '/mentors/',
  '/contacts/',
];
const INNER_ROUTES = ['/pricing/', '/about/', '/mentors/', '/contacts/'];
const REQUIRED_IDS_BY_ROUTE = {
  '/': ['steps'],
};
const COURSE_TAB_IDS = ['info', 'program', 'instructors', 'reviews'];
const COURSE_ROUTE_PATTERN = /^\/courses\/([^/]+)\/$/;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ALLOWED_MAILTO = new Set([
  'info@xn--d1aiekgbe.xn--p1ai',
  'partners@xn--d1aiekgbe.xn--p1ai',
  'offer@xn--d1aiekgbe.xn--p1ai',
]);
const ALLOWED_CLIENT_DIRECTIVES = new Set(['idle', 'visible']);
const SAME_HOST_EXTERNAL_PREFIXES = ['/blog'];
const FORBIDDEN_JSONLD_KEYS = ['aggregateRating', 'review'];
const TITLE_MIN = 50;
const TITLE_MAX = 60;
const DESCRIPTION_MIN = 140;
const DESCRIPTION_MAX = 160;
const FAQ_MIN_COUNT = 20;
const MAIN_TEXT_MIN = 300;
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const REVIEW_DRAFT_LABEL = 'Пример отзыва';

const errors = [];
const stats = new Map();

function record(category, ok, route, field, message) {
  const entry = stats.get(category) ?? { passed: 0, failed: 0 };
  if (ok) {
    entry.passed += 1;
  } else {
    entry.failed += 1;
    errors.push({ route, field, message });
  }
  stats.set(category, entry);
  return ok;
}

function must(category, route, field, condition, message) {
  return record(category, Boolean(condition), route, field, message);
}

const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
  mdash: '\u2014',
  ndash: '\u2013',
  laquo: '\u00ab',
  raquo: '\u00bb',
  hellip: '\u2026',
  copy: '\u00a9',
  reg: '\u00ae',
  trade: '\u2122',
  times: '\u00d7',
  middot: '\u00b7',
  rarr: '\u2192',
  larr: '\u2190',
  lsquo: '\u2018',
  rsquo: '\u2019',
  ldquo: '\u201c',
  rdquo: '\u201d',
  deg: '\u00b0',
  numero: '\u2116',
  rub: '\u20bd',
};

function decodeEntities(value) {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const point =
        code[1].toLowerCase() === 'x'
          ? Number.parseInt(code.slice(2), 16)
          : Number.parseInt(code.slice(1), 10);
      return Number.isFinite(point) && point > 0 && point <= 0x10ffff
        ? String.fromCodePoint(point)
        : match;
    }
    const decoded = NAMED_ENTITIES[code.toLowerCase()];
    return decoded === undefined ? match : decoded;
  });
}

function parseAttrString(text) {
  const attrs = {};
  const pattern = /([^\s=/"'>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    const name = match[1].toLowerCase();
    const rawValue = match[2] ?? match[3] ?? match[4] ?? '';
    attrs[name] = decodeEntities(rawValue);
  }
  return attrs;
}

function parseTag(raw) {
  const inner = raw.replace(/^<\s*\/?\s*[^\s/>]+/, '').replace(/\/?\s*>$/, '');
  return parseAttrString(inner);
}

function collectTags(html, pattern) {
  return [...html.matchAll(pattern)].map((match) => ({
    raw: match[0],
    attrs: parseTag(match[0]),
  }));
}

function stripNonContent(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, ' ')
    .replace(/<template\b[^>]*>[\s\S]*?<\/template\s*>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
}

function normalizeText(html) {
  return decodeEntities(html.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function charLength(value) {
  return [...value].length;
}

function collectHtmlFiles(dir) {
  const result = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...collectHtmlFiles(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) result.push(full);
  }
  return result;
}

function routeForHtmlFile(file) {
  const rel = relative(distDir, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

function typeList(entity) {
  const type = entity['@type'];
  return Array.isArray(type) ? type : [type];
}

function topLevelEntities(block) {
  const list = Array.isArray(block) ? block : [block];
  const result = [];
  for (const item of list) {
    if (item && typeof item === 'object' && Array.isArray(item['@graph'])) {
      result.push(...item['@graph']);
    } else {
      result.push(item);
    }
  }
  return result.filter((item) => item && typeof item === 'object');
}

function findForbiddenKeys(value, path, found) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => findForbiddenKeys(item, `${path}[${index}]`, found));
    return;
  }
  if (!value || typeof value !== 'object') return;
  for (const [key, child] of Object.entries(value)) {
    if (FORBIDDEN_JSONLD_KEYS.includes(key)) found.push(`${path}.${key}`);
    findForbiddenKeys(child, `${path}.${key}`, found);
  }
}

function validateXml(xml) {
  const tagPattern =
    /<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\/?([A-Za-z_][\w.:-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
  const stack = [];
  let lastIndex = 0;
  let match;
  while ((match = tagPattern.exec(xml)) !== null) {
    if (xml.slice(lastIndex, match.index).includes('<')) return 'некорректный XML: лишний символ <';
    lastIndex = tagPattern.lastIndex;
    const raw = match[0];
    if (raw.startsWith('<?') || raw.startsWith('<!--') || raw.startsWith('<![CDATA[')) continue;
    const name = match[1];
    if (raw.startsWith('</')) {
      const opened = stack.pop();
      if (opened !== name)
        return `некорректный XML: ожидался </${opened ?? ''}>, получен </${name}>`;
    } else if (!raw.endsWith('/>')) {
      stack.push(name);
    }
  }
  if (xml.slice(lastIndex).includes('<')) return 'некорректный XML: лишний символ <';
  if (stack.length > 0) return `некорректный XML: не закрыты теги ${stack.join(', ')}`;
  return null;
}

function requiredTypesFor(route) {
  if (route === '/') return ['Organization', 'WebSite'];
  if (route === '/courses/') return ['ItemList', 'BreadcrumbList'];
  if (COURSE_ROUTE_PATTERN.test(route)) return ['Course', 'BreadcrumbList'];
  if (route === '/faq/') return ['FAQPage', 'BreadcrumbList'];
  if (route === '/mentors/') return ['BreadcrumbList', 'Person'];
  if (route === '/pricing/') return ['BreadcrumbList', 'Service'];
  if (INNER_ROUTES.includes(route)) return ['BreadcrumbList'];
  return [];
}

function buildPage(file) {
  const route = routeForHtmlFile(file);
  const html = readFileSync(file, 'utf8');
  const stripped = stripNonContent(html);
  const head = (html.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i) ?? [])[1] ?? '';
  const body = (html.match(/<body\b[^>]*>([\s\S]*?)<\/body\s*>/i) ?? [])[1] ?? html;
  const mainMatch = stripped.match(/<main\b[^>]*>([\s\S]*?)<\/main\s*>/i);
  const htmlTag = collectTags(html, /<html\b[^>]*>/gi)[0];
  const metas = collectTags(head, /<meta\b[^>]*>/gi);
  const metaByName = new Map();
  const metaByProperty = new Map();
  for (const tag of metas) {
    if (tag.attrs.name) metaByName.set(tag.attrs.name.toLowerCase(), tag.attrs.content ?? '');
    if (tag.attrs.property) {
      metaByProperty.set(tag.attrs.property.toLowerCase(), tag.attrs.content ?? '');
    }
  }
  const headLinks = collectTags(head, /<link\b[^>]*>/gi);
  const canonicalTag = headLinks.find((tag) =>
    (tag.attrs.rel ?? '').toLowerCase().split(/\s+/).includes('canonical'),
  );
  const titleMatch = head.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i);
  const title = titleMatch ? normalizeText(titleMatch[1]) : '';
  const idList = [...stripped.matchAll(/\sid\s*=\s*"([^"]*)"/gi)].map((match) => match[1]);
  const anchorTags = collectTags(stripped, /<a\b[^>]*>/gi);
  const anchors = new Set(
    anchorTags
      .map((tag) => tag.attrs.name)
      .filter((name) => typeof name === 'string' && name !== ''),
  );
  const headings = [...stripped.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1\s*>/gi)].map(
    (match) => ({
      level: Number(match[1]),
      text: normalizeText(match[2]),
    }),
  );
  const images = collectTags(stripped, /<img\b[^>]*>/gi).map((tag) => tag.attrs);
  const cards = [
    ...stripped.matchAll(/<article\b([^>]*\bdata-course-card\b[^>]*)>([\s\S]*?)<\/article\s*>/gi),
  ].map((match) => ({
    attrs: parseAttrString(match[1]),
    html: match[2],
    images: collectTags(match[2], /<img\b[^>]*>/gi).map((tag) => tag.attrs),
  }));
  const reviewCards = [
    ...stripped.matchAll(/<article\b([^>]*\bdata-review-card\b[^>]*)>([\s\S]*?)<\/article\s*>/gi),
  ].map((match) => ({
    attrs: parseAttrString(match[1]),
    text: normalizeText(match[2]),
  }));
  const planCards = [
    ...stripped.matchAll(/<article\b([^>]*\bdata-plan-card\b[^>]*)>([\s\S]*?)<\/article\s*>/gi),
  ].map((match) => ({
    attrs: parseAttrString(match[1]),
    text: normalizeText(match[2]),
  }));
  const jsonLdBlocks = collectTags(html, /<script\b[^>]*>[\s\S]*?<\/script\s*>/gi)
    .filter((tag) => (tag.attrs.type ?? '').toLowerCase() === 'application/ld+json')
    .map((tag) => tag.raw.replace(/^<script\b[^>]*>/i, '').replace(/<\/script\s*>$/i, ''));

  return {
    route,
    file,
    html,
    stripped,
    head,
    bodyHtml: body,
    body: stripNonContent(body),
    main: mainMatch ? normalizeText(mainMatch[1]) : '',
    htmlLang: (htmlTag?.attrs.lang ?? '').toLowerCase(),
    metas,
    metaByName,
    metaByProperty,
    canonical: canonicalTag?.attrs.href ?? '',
    title,
    description: metaByName.get('description') ?? '',
    robots: (metaByName.get('robots') ?? '').trim().toLowerCase(),
    ids: new Set(idList),
    idList,
    anchors,
    headings,
    images,
    cards,
    reviewCards,
    planCards,
    anchorTags,
    jsonLdBlocks,
  };
}

const pages = collectHtmlFiles(distDir)
  .map(buildPage)
  .sort((a, b) => a.route.localeCompare(b.route));
const pagesByRoute = new Map(pages.map((page) => [page.route, page]));

for (const route of REQUIRED_ROUTES) {
  must(
    'Маршруты',
    route,
    'routes.required',
    pagesByRoute.has(route),
    'обязательный маршрут отсутствует в dist',
  );
}

const courseRoutes = pages
  .map((page) => page.route)
  .filter((route) => COURSE_ROUTE_PATTERN.test(route));
must(
  'Маршруты',
  'dist',
  'routes.courses',
  courseRoutes.length >= 6,
  `страниц курсов ${courseRoutes.length}, нужно не менее 6`,
);
for (const route of courseRoutes) {
  const slug = route.match(COURSE_ROUTE_PATTERN)[1];
  must(
    'Маршруты',
    route,
    'routes.courseSlug',
    SLUG_PATTERN.test(slug),
    `slug «${slug}» не соответствует kebab-case`,
  );
}

function checkBasic(page) {
  const { route } = page;
  must(
    'HTML',
    route,
    'html.lang',
    page.htmlLang === 'ru',
    `lang="${page.htmlLang}", ожидается "ru"`,
  );
  const charset = page.metas.find((tag) => Object.hasOwn(tag.attrs, 'charset'));
  must(
    'HTML',
    route,
    'meta.charset',
    (charset?.attrs.charset ?? '').toLowerCase() === 'utf-8',
    'нет <meta charset="utf-8">',
  );
  must(
    'HTML',
    route,
    'meta.viewport',
    (page.metaByName.get('viewport') ?? '').includes('width=device-width'),
    'нет viewport с width=device-width',
  );
  const h1Count = page.headings.filter((heading) => heading.level === 1).length;
  must(
    'Заголовки',
    route,
    'headings.h1.count',
    h1Count === 1,
    `H1 на странице: ${h1Count}, нужен ровно один`,
  );
  if (page.headings.length > 0) {
    must(
      'Заголовки',
      route,
      'headings.first',
      page.headings[0].level === 1,
      'первый заголовок страницы не H1',
    );
    let previous = 0;
    for (const heading of page.headings) {
      if (previous > 0 && heading.level > previous + 1) {
        must(
          'Заголовки',
          route,
          'headings.order',
          false,
          `пропуск уровня: h${previous} -> h${heading.level} («${heading.text.slice(0, 60)}»)`,
        );
      } else {
        must('Заголовки', route, 'headings.order', true, '');
      }
      previous = heading.level;
    }
  } else {
    must('Заголовки', route, 'headings.first', false, 'на странице нет заголовков');
  }
  const duplicates = [
    ...new Set(page.idList.filter((id, index) => page.idList.indexOf(id) !== index)),
  ];
  must('HTML', route, 'id.unique', duplicates.length === 0, `дубли id: ${duplicates.join(', ')}`);
}

function checkMeta(page) {
  const { route } = page;
  const titleLength = charLength(page.title);
  must('Метаданные', route, 'meta.title.present', page.title.length > 0, 'title отсутствует');
  must(
    'Метаданные',
    route,
    'meta.title.length',
    titleLength >= TITLE_MIN && titleLength <= TITLE_MAX,
    `длина title ${titleLength}, нужна ${TITLE_MIN}-${TITLE_MAX}: «${page.title}»`,
  );
  const descriptionLength = charLength(page.description);
  must(
    'Метаданные',
    route,
    'meta.description.present',
    page.description.length > 0,
    'description отсутствует',
  );
  must(
    'Метаданные',
    route,
    'meta.description.length',
    descriptionLength >= DESCRIPTION_MIN && descriptionLength <= DESCRIPTION_MAX,
    `длина description ${descriptionLength}, нужна ${DESCRIPTION_MIN}-${DESCRIPTION_MAX}`,
  );
  const expectedCanonical = `${SITE_URL}${route}`;
  must(
    'Canonical и robots',
    route,
    'canonical.value',
    page.canonical === expectedCanonical,
    `canonical «${page.canonical}», ожидается «${expectedCanonical}»`,
  );
  const expectedRobots = route === '/404/' ? 'noindex,follow' : 'index,follow';
  must(
    'Canonical и robots',
    route,
    'meta.robots',
    page.robots === expectedRobots,
    `robots «${page.robots}», ожидается «${expectedRobots}»`,
  );
}

function isPngWithSize(file) {
  const buffer = readFileSync(file);
  if (buffer.length < 24) return false;
  if (!buffer.subarray(0, 8).equals(PNG_SIGNATURE)) return false;
  return buffer.readUInt32BE(16) === OG_WIDTH && buffer.readUInt32BE(20) === OG_HEIGHT;
}

function checkOpenGraph(page) {
  const { route } = page;
  const property = (name) => page.metaByProperty.get(name) ?? '';
  const nonEmpty = (name) => property(name).trim().length > 0;
  const ogImage = property('og:image');
  const twitterImage = page.metaByName.get('twitter:image') ?? '';

  must('Open Graph и Twitter', route, 'og.title', nonEmpty('og:title'), 'og:title отсутствует');
  must(
    'Open Graph и Twitter',
    route,
    'og.description',
    nonEmpty('og:description'),
    'og:description отсутствует',
  );
  must('Open Graph и Twitter', route, 'og.type', nonEmpty('og:type'), 'og:type отсутствует');
  must(
    'Open Graph и Twitter',
    route,
    'og.url',
    property('og:url') === page.canonical && page.canonical.length > 0,
    `og:url «${property('og:url')}» не совпадает с canonical «${page.canonical}»`,
  );
  must(
    'Open Graph и Twitter',
    route,
    'og.image',
    ogImage.startsWith(`${SITE_URL}/`),
    `og:image «${ogImage}» не абсолютный URL на ${SITE_URL}`,
  );
  must(
    'Open Graph и Twitter',
    route,
    'og.image.width',
    property('og:image:width') === String(OG_WIDTH),
    `og:image:width «${property('og:image:width')}», ожидается ${OG_WIDTH}`,
  );
  must(
    'Open Graph и Twitter',
    route,
    'og.image.height',
    property('og:image:height') === String(OG_HEIGHT),
    `og:image:height «${property('og:image:height')}», ожидается ${OG_HEIGHT}`,
  );
  must(
    'Open Graph и Twitter',
    route,
    'twitter.card',
    page.metaByName.get('twitter:card') === 'summary_large_image',
    `twitter:card «${page.metaByName.get('twitter:card') ?? ''}», ожидается summary_large_image`,
  );
  must(
    'Open Graph и Twitter',
    route,
    'twitter.title',
    (page.metaByName.get('twitter:title') ?? '').trim().length > 0,
    'twitter:title отсутствует',
  );
  must(
    'Open Graph и Twitter',
    route,
    'twitter.description',
    (page.metaByName.get('twitter:description') ?? '').trim().length > 0,
    'twitter:description отсутствует',
  );
  must(
    'Open Graph и Twitter',
    route,
    'twitter.image',
    twitterImage === ogImage && twitterImage.length > 0,
    `twitter:image «${twitterImage}» не совпадает с og:image «${ogImage}»`,
  );

  if (ogImage.startsWith(`${SITE_URL}/`)) {
    let pathname = '';
    try {
      pathname = new URL(ogImage).pathname;
    } catch {
      pathname = '';
    }
    const imageFile = resolve(distDir, `.${pathname}`);
    const exists = pathname.length > 0 && existsSync(imageFile) && statSync(imageFile).isFile();
    must(
      'Open Graph и Twitter',
      route,
      'og.image.file',
      exists,
      `файл og:image не найден в dist: ${pathname}`,
    );
    if (exists) {
      must(
        'Open Graph и Twitter',
        route,
        'og.image.png',
        isPngWithSize(imageFile),
        `og:image не PNG ${OG_WIDTH}x${OG_HEIGHT}: ${pathname}`,
      );
    }
  }
  return ogImage;
}

function checkJsonLd(page) {
  const { route } = page;
  const entities = [];
  let parseFailed = false;
  for (const raw of page.jsonLdBlocks) {
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      parseFailed = true;
      must('JSON-LD', route, 'jsonld.parse', false, `невалидный JSON: ${error.message}`);
      continue;
    }
    must('JSON-LD', route, 'jsonld.parse', true, '');
    entities.push(...topLevelEntities(parsed));
    const forbidden = [];
    findForbiddenKeys(parsed, '$', forbidden);
    must(
      'JSON-LD',
      route,
      'jsonld.trust',
      forbidden.length === 0,
      `запрещённые ключи без подтверждённых данных: ${forbidden.join(', ')}`,
    );
  }
  if (!parseFailed && page.jsonLdBlocks.length === 0) {
    must('JSON-LD', route, 'jsonld.parse', true, '');
    must('JSON-LD', route, 'jsonld.trust', true, '');
  }
  const presentTypes = new Set(entities.flatMap((entity) => typeList(entity)));
  for (const requiredType of requiredTypesFor(route)) {
    must(
      'JSON-LD',
      route,
      `jsonld.${requiredType}`,
      presentTypes.has(requiredType),
      `нет обязательного типа ${requiredType}`,
    );
  }

  const website = entities.find((entity) => typeList(entity).includes('WebSite'));
  if (route === '/' && website) {
    const actions = Array.isArray(website.potentialAction)
      ? website.potentialAction
      : website.potentialAction
        ? [website.potentialAction]
        : [];
    const searchAction = actions.find(
      (action) => action && typeList(action).includes('SearchAction'),
    );
    const target = searchAction?.target;
    const targetValue =
      typeof target === 'string'
        ? target
        : typeof target?.urlTemplate === 'string'
          ? target.urlTemplate
          : '';
    must(
      'JSON-LD',
      route,
      'jsonld.SearchAction',
      targetValue.includes('/courses/?q={search_term_string}'),
      `SearchAction должен вести на /courses/?q={search_term_string}, получено «${targetValue}»`,
    );
  }

  const faqPages = entities.filter((entity) => typeList(entity).includes('FAQPage'));
  const bodyText = normalizeText(page.body);
  for (const faq of faqPages) {
    const items = Array.isArray(faq.mainEntity)
      ? faq.mainEntity
      : faq.mainEntity
        ? [faq.mainEntity]
        : [];
    must('JSON-LD', route, 'jsonld.FAQPage.count', items.length > 0, 'FAQPage без вопросов');
    if (route === '/faq/') {
      must(
        'JSON-LD',
        route,
        'jsonld.FAQPage.min',
        items.length >= FAQ_MIN_COUNT,
        `на /faq/ вопросов ${items.length}, нужно не менее ${FAQ_MIN_COUNT}`,
      );
    }
    for (const item of items) {
      const question = normalizeText(String(item?.name ?? ''));
      must(
        'JSON-LD',
        route,
        'jsonld.FAQPage.question',
        question.length > 0 && bodyText.includes(question),
        `вопрос FAQPage не найден в видимом HTML: «${question.slice(0, 80)}»`,
      );
      const answer = normalizeText(String(item?.acceptedAnswer?.text ?? ''));
      must(
        'JSON-LD',
        route,
        'jsonld.FAQPage.answer',
        answer.length > 0 && bodyText.includes(answer),
        `ответ FAQPage не найден в видимом HTML для вопроса «${question.slice(0, 80)}»`,
      );
    }
  }

  const courses = entities.filter((entity) => typeList(entity).includes('Course'));
  for (const course of courses) {
    must(
      'JSON-LD',
      route,
      'jsonld.Course.fields',
      typeof course.name === 'string' &&
        course.name.trim().length > 0 &&
        typeof course.description === 'string' &&
        course.description.trim().length > 0 &&
        typeof course.url === 'string' &&
        course.provider &&
        typeof course.provider === 'object',
      'Course должен содержать name, description, provider и url',
    );
    must(
      'JSON-LD',
      route,
      'jsonld.Course.url',
      course.url === `${SITE_URL}${route}`,
      `Course.url «${String(course.url)}» не совпадает с canonical`,
    );
    must(
      'JSON-LD',
      route,
      'jsonld.Course.noOffers',
      !Object.hasOwn(course, 'offers'),
      'Course.offers выводится при неподтверждённой цене',
    );
    must(
      'JSON-LD',
      route,
      'jsonld.Course.visible',
      page.body.includes(normalizeText(String(course.name ?? ''))),
      'название Course не встречается в видимом HTML',
    );
  }

  const itemLists = entities.filter((entity) => typeList(entity).includes('ItemList'));
  for (const itemList of itemLists) {
    const items = Array.isArray(itemList.itemListElement) ? itemList.itemListElement : [];
    const urls = items.map((item) => String(item?.url ?? ''));
    const expectedUrls = new Set(courseRoutes.map((courseRoute) => `${SITE_URL}${courseRoute}`));
    const matchesCourses =
      items.length === courseRoutes.length &&
      urls.every((url) => expectedUrls.has(url)) &&
      new Set(urls).size === urls.length;
    must(
      'JSON-LD',
      route,
      'jsonld.ItemList.courses',
      matchesCourses,
      `ItemList должен перечислять все ${courseRoutes.length} курсов, получено ${items.length}`,
    );
    must(
      'JSON-LD',
      route,
      'jsonld.ItemList.numberOfItems',
      itemList.numberOfItems === items.length,
      `numberOfItems ${String(itemList.numberOfItems)} не совпадает с числом элементов ${items.length}`,
    );
  }

  if (route === '/pricing/') {
    const services = entities.filter((entity) => typeList(entity).includes('Service'));
    for (const service of services) {
      const rawOffers = Array.isArray(service.offers)
        ? service.offers
        : service.offers
          ? [service.offers]
          : [];
      const offers = rawOffers.filter((offer) => offer && typeList(offer).includes('Offer'));
      must(
        'JSON-LD',
        route,
        'jsonld.Service.provider',
        Boolean(service.provider) && typeList(service.provider).includes('Organization'),
        'Service должен содержать provider типа Organization',
      );
      must(
        'JSON-LD',
        route,
        'jsonld.Service.offers.count',
        offers.length > 0 && offers.length === page.planCards.length,
        `у Service ${offers.length} Offer, а карточек тарифов в HTML ${page.planCards.length}`,
      );
      for (const offer of offers) {
        const offerUrl = String(offer.url ?? '');
        const hashIndex = offerUrl.lastIndexOf('#');
        const planId = hashIndex === -1 ? '' : offerUrl.slice(hashIndex + 1);
        const card = page.planCards.find((item) => item.attrs['data-plan-id'] === planId);
        const price = Number(offer.price);
        const priceText = Number.isFinite(price)
          ? new Intl.NumberFormat('ru-RU', {
              style: 'currency',
              currency: String(offer.priceCurrency ?? 'RUB'),
              maximumFractionDigits: 0,
            })
              .format(price)
              .replace(/\s+/g, ' ')
          : '';
        const spec = offer.priceSpecification;
        const monthly =
          Boolean(spec) &&
          !Array.isArray(spec) &&
          typeList(spec).includes('UnitPriceSpecification') &&
          spec.billingDuration === 'P1M';
        must(
          'JSON-LD',
          route,
          'jsonld.Offer.price',
          Boolean(card) &&
            Number.isFinite(price) &&
            offer.priceCurrency === 'RUB' &&
            typeof offer.name === 'string' &&
            offer.name.trim().length > 0 &&
            priceText.length > 0 &&
            card.text.includes(priceText),
          `Offer «${String(offer.name ?? '')}» (${priceText || 'нет цены'}) не совпадает с видимой карточкой тарифа`,
        );
        must(
          'JSON-LD',
          route,
          'jsonld.Offer.priceSpecification',
          monthly && Number(spec.price) === price && spec.priceCurrency === offer.priceCurrency,
          `у Offer «${String(offer.name ?? '')}» нет помесячной priceSpecification`,
        );
      }
    }
  }

  const persons = entities.filter((entity) => typeList(entity).includes('Person'));
  if (route === '/mentors/') {
    must(
      'JSON-LD',
      route,
      'jsonld.Person.count',
      persons.length === 1,
      `Person на /mentors/ должен быть один (только Денис Митрофанов), получено ${persons.length}`,
    );
    for (const person of persons) {
      const image = String(person.image ?? '');
      const url = String(person.url ?? '');
      const sameAs = Array.isArray(person.sameAs)
        ? person.sameAs.map(String)
        : person.sameAs
          ? [String(person.sameAs)]
          : [];
      const knowsAbout = Array.isArray(person.knowsAbout)
        ? person.knowsAbout
        : person.knowsAbout
          ? [person.knowsAbout]
          : [];
      must(
        'JSON-LD',
        route,
        'jsonld.Person.fields',
        typeof person.name === 'string' &&
          person.name.trim().length > 0 &&
          typeof person.jobTitle === 'string' &&
          person.jobTitle.trim().length > 0 &&
          image.startsWith(`${SITE_URL}/`) &&
          url.startsWith(`${SITE_URL}/`) &&
          person.worksFor &&
          typeof person.worksFor === 'object' &&
          knowsAbout.length > 0 &&
          sameAs.length > 0 &&
          sameAs.every((item) => item.startsWith('https://')),
        'Person должен содержать name, jobTitle, image, url, worksFor, knowsAbout и непустой sameAs с адресами https',
      );
      must(
        'JSON-LD',
        route,
        'jsonld.Person.visible',
        page.body.includes(normalizeText(String(person.name ?? ''))),
        'имя Person не встречается в видимом HTML',
      );
    }
  }

  const breadcrumbs = entities.filter((entity) => typeList(entity).includes('BreadcrumbList'));
  for (const breadcrumb of breadcrumbs) {
    const items = Array.isArray(breadcrumb.itemListElement) ? breadcrumb.itemListElement : [];
    must(
      'JSON-LD',
      route,
      'jsonld.BreadcrumbList.items',
      items.length > 0,
      'BreadcrumbList без элементов',
    );
    for (const item of items) {
      const itemUrl = String(item?.item ?? '');
      let ok = itemUrl.startsWith(`${SITE_URL}/`) && itemUrl.endsWith('/');
      if (ok) {
        try {
          ok = pagesByRoute.has(new URL(itemUrl).pathname);
        } catch {
          ok = false;
        }
      }
      must(
        'JSON-LD',
        route,
        'jsonld.BreadcrumbList.item',
        ok && typeof item?.name === 'string' && item.name.trim().length > 0,
        `элемент BreadcrumbList «${String(item?.name)}» ведёт на неизвестный URL «${itemUrl}»`,
      );
    }
  }
}

function checkImages(page) {
  const { route } = page;
  for (const image of page.images) {
    must(
      'Изображения',
      route,
      'img.alt',
      Object.hasOwn(image, 'alt'),
      `у <img> нет alt: ${image.src ?? ''}`,
    );
    const src = (image.src ?? '').trim();
    if (!src) {
      must('Изображения', route, 'img.src', false, 'у <img> нет src');
      continue;
    }
    if (src.startsWith('data:')) continue;
    if (/^(https?:)?\/\//i.test(src)) {
      must('Изображения', route, 'img.src.local', false, `внешний src изображения: ${src}`);
      continue;
    }
    const cleanSrc = src.split(/[?#]/)[0];
    const file = resolve(distDir, `.${cleanSrc.startsWith('/') ? cleanSrc : `/${cleanSrc}`}`);
    const exists =
      file.startsWith(`${distDir}${sep}`) && existsSync(file) && statSync(file).isFile();
    must('Изображения', route, 'img.src.file', exists, `файл изображения не найден в dist: ${src}`);
  }
  for (const card of page.cards) {
    for (const image of card.images) {
      must(
        'Изображения',
        route,
        'img.alt.card',
        typeof image.alt === 'string' && image.alt.trim().length > 0,
        `у изображения в карточке курса пустой alt: ${image.src ?? ''}`,
      );
    }
  }
}

function resolveInternalTarget(targetPath, currentPage) {
  if (targetPath === '') {
    return { file: currentPage.file, route: currentPage.route };
  }
  if (!targetPath.startsWith('/')) {
    return { error: `относительная ссылка без ведущего слэша: ${targetPath}` };
  }
  let decoded;
  try {
    decoded = decodeURIComponent(targetPath);
  } catch {
    decoded = targetPath;
  }
  let file;
  if (decoded.endsWith('/')) {
    file =
      decoded === '/404/'
        ? join(distDir, '404.html')
        : join(distDir, decoded.slice(1), 'index.html');
  } else {
    file = join(distDir, decoded.slice(1));
  }
  if (!file.startsWith(`${distDir}${sep}`)) {
    return { error: `ссылка ведёт за пределы dist: ${targetPath}` };
  }
  if (!existsSync(file) || !statSync(file).isFile()) {
    return { error: `битая внутренняя ссылка: ${targetPath}` };
  }
  if (file.endsWith('.html')) {
    return { file, route: routeForHtmlFile(file) };
  }
  return { file, route: null };
}

function checkLinks(page) {
  const { route } = page;
  for (const tag of page.anchorTags) {
    if (!Object.hasOwn(tag.attrs, 'href')) continue;
    const href = (tag.attrs.href ?? '').trim();
    if (href === '' || href === '#') {
      must('Ссылки и якоря', route, 'link.href', false, `пустой href или "#": <a> без цели`);
      continue;
    }
    if (/^javascript:/i.test(href)) {
      must('Ссылки и якоря', route, 'link.href', false, `javascript: ссылка: ${href}`);
      continue;
    }
    if (/^tel:/i.test(href)) {
      must(
        'Ссылки и якоря',
        route,
        'link.tel',
        false,
        `tel: ссылка без подтверждённого телефона: ${href}`,
      );
      continue;
    }
    if (/^mailto:/i.test(href)) {
      const address = href.slice('mailto:'.length).split('?')[0].trim().toLowerCase();
      must(
        'Ссылки и якоря',
        route,
        'link.mailto',
        ALLOWED_MAILTO.has(address),
        `mailto на неподтверждённый адрес: ${href}`,
      );
      continue;
    }
    let internalHref = href;
    if (/^https?:\/\//i.test(href)) {
      let url;
      try {
        url = new URL(href);
      } catch {
        must('Ссылки и якоря', route, 'link.external', false, `некорректный внешний URL: ${href}`);
        continue;
      }
      if (url.host !== SITE_HOST) {
        must('Ссылки и якоря', route, 'link.external', true, '');
        continue;
      }
      const isSameHostExternal = SAME_HOST_EXTERNAL_PREFIXES.some(
        (prefix) => url.pathname === prefix || url.pathname.startsWith(`${prefix}/`),
      );
      if (isSameHostExternal) {
        must('Ссылки и якоря', route, 'link.external', true, '');
        continue;
      }
      internalHref = `${url.pathname}${url.search}${url.hash}`;
    } else if (href.startsWith('//')) {
      try {
        new URL(`https:${href}`);
        must('Ссылки и якоря', route, 'link.external', true, '');
      } catch {
        must('Ссылки и якоря', route, 'link.external', false, `некорректный URL: ${href}`);
      }
      continue;
    } else if (/^[a-z][a-z0-9+.-]*:/i.test(href)) {
      must('Ссылки и якоря', route, 'link.href', false, `неподдерживаемая схема ссылки: ${href}`);
      continue;
    }

    const hashIndex = internalHref.indexOf('#');
    const hash = hashIndex === -1 ? '' : internalHref.slice(hashIndex + 1);
    const pathAndQuery = hashIndex === -1 ? internalHref : internalHref.slice(0, hashIndex);
    const hasTrailingHash = hashIndex !== -1 && hash === '';
    must('Ссылки и якоря', route, 'link.hash', !hasTrailingHash, `пустой якорь в ссылке: ${href}`);
    const queryIndex = pathAndQuery.indexOf('?');
    const pathname = queryIndex === -1 ? pathAndQuery : pathAndQuery.slice(0, queryIndex);
    if (pathname !== '' && !pathname.startsWith('/')) {
      must(
        'Ссылки и якоря',
        route,
        'link.relative',
        false,
        `относительная ссылка без ведущего слэша: ${href}`,
      );
      continue;
    }
    const target = resolveInternalTarget(pathname, page);
    if (target.error) {
      must('Ссылки и якоря', route, 'link.internal', false, target.error);
      continue;
    }
    must('Ссылки и якоря', route, 'link.internal', true, '');
    if (hash !== '') {
      let decodedHash;
      try {
        decodedHash = decodeURIComponent(hash);
      } catch {
        decodedHash = hash;
      }
      const targetPage = target.route ? pagesByRoute.get(target.route) : null;
      const anchorExists =
        Boolean(targetPage) &&
        (targetPage.ids.has(decodedHash) || targetPage.anchors.has(decodedHash));
      must(
        'Ссылки и якоря',
        route,
        'link.anchor',
        anchorExists,
        `якорь #${decodedHash} не найден на странице ${target.route ?? target.file}`,
      );
    }
  }
}

function checkNoJsContent(page) {
  const { route } = page;
  if (route === '/404/') return;
  must(
    'HTML без JS',
    route,
    'main.text',
    [...page.main].length >= MAIN_TEXT_MIN,
    `текст в <main> короче ${MAIN_TEXT_MIN} символов (${[...page.main].length})`,
  );
  if (route === '/courses/') {
    const cardSlugs = new Set(
      page.cards.map((card) => card.attrs['data-course-slug']).filter(Boolean),
    );
    const missing = courseRoutes
      .map((courseRoute) => courseRoute.match(COURSE_ROUTE_PATTERN)[1])
      .filter((slug) => !cardSlugs.has(slug));
    must(
      'HTML без JS',
      route,
      'catalog.cards',
      missing.length === 0 && page.cards.length >= 6,
      `в HTML каталога нет карточек курсов: ${missing.join(', ') || 'карточек меньше 6'}`,
    );
  }
  if (route === '/') {
    must(
      'HTML без JS',
      route,
      'reviews.cards',
      page.reviewCards.length > 0,
      'на главной нет карточек отзывов в HTML без JavaScript',
    );
    const draftCards = page.reviewCards.filter(
      (card) => card.attrs['data-review-status'] === 'draft',
    );
    must(
      'HTML без JS',
      route,
      'reviews.draft.label',
      draftCards.every((card) => card.text.includes(REVIEW_DRAFT_LABEL)),
      `у карточки отзыва со статусом draft нет текста метки «${REVIEW_DRAFT_LABEL}»`,
    );
  }
  const requiredIds = [
    ...(REQUIRED_IDS_BY_ROUTE[route] ?? []),
    ...(COURSE_ROUTE_PATTERN.test(route) ? COURSE_TAB_IDS : []),
  ];
  for (const id of requiredIds) {
    must('HTML без JS', route, `id.${id}`, page.ids.has(id), `нет якоря id="${id}"`);
  }
}

function checkHydration(page) {
  for (const tag of collectTags(page.stripped, /<astro-island\b[^>]*>/gi)) {
    const directive = tag.attrs.client ?? '';
    must(
      'Гидрация',
      page.route,
      'island.client',
      directive === '' || ALLOWED_CLIENT_DIRECTIVES.has(directive),
      `недопустимая директива гидрации client="${directive}"`,
    );
  }
  must(
    'Гидрация',
    page.route,
    'island.forbidden',
    !/<astro-island\b[^>]*\bclient="(?:load|only)"/i.test(page.stripped),
    'найден остров с client="load" или client="only"',
  );
}

function checkSourceDirectives() {
  const offenders = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (/\.(astro|tsx?|jsx?|mjs|mdx?|md)$/.test(entry.name)) {
        const content = readFileSync(full, 'utf8');
        if (/\bclient:(?:load|only)\b/.test(content)) {
          offenders.push(relative(process.cwd(), full));
        }
      }
    }
  };
  walk(srcDir);
  must(
    'Гидрация',
    'src',
    'source.client',
    offenders.length === 0,
    `в исходниках найдены client:load/client:only: ${offenders.join(', ')}`,
  );
}

for (const page of pages) {
  checkBasic(page);
  checkMeta(page);
  checkNoJsContent(page);
  checkHydration(page);
  checkLinks(page);
  checkImages(page);
  checkJsonLd(page);
}
checkSourceDirectives();

const ogImagesByRoute = new Map();
for (const page of pages) {
  const ogImage = checkOpenGraph(page);
  ogImagesByRoute.set(page.route, ogImage);
}
const ogImageOwners = new Map();
for (const [route, image] of ogImagesByRoute) {
  if (!ogImageOwners.has(image)) ogImageOwners.set(image, []);
  ogImageOwners.get(image).push(route);
}
for (const [image, routes] of ogImageOwners) {
  must(
    'Open Graph и Twitter',
    routes.join(', '),
    'og.image.unique',
    routes.length === 1,
    `og:image ${image} повторяется у маршрутов: ${routes.join(', ')}`,
  );
}

const titleOwners = new Map();
const descriptionOwners = new Map();
for (const page of pages) {
  if (page.title) {
    if (!titleOwners.has(page.title)) titleOwners.set(page.title, []);
    titleOwners.get(page.title).push(page.route);
  }
  if (page.description) {
    if (!descriptionOwners.has(page.description)) descriptionOwners.set(page.description, []);
    descriptionOwners.get(page.description).push(page.route);
  }
}
for (const routes of titleOwners.values()) {
  must(
    'Метаданные',
    routes.join(', '),
    'meta.title.unique',
    routes.length === 1,
    `title повторяется у маршрутов: ${routes.join(', ')}`,
  );
}
for (const routes of descriptionOwners.values()) {
  must(
    'Метаданные',
    routes.join(', '),
    'meta.description.unique',
    routes.length === 1,
    `description повторяется у маршрутов: ${routes.join(', ')}`,
  );
}

function checkSitemap() {
  const sitemapFile = join(distDir, 'sitemap.xml');
  if (
    !must(
      'sitemap.xml',
      '/sitemap.xml',
      'sitemap.exists',
      existsSync(sitemapFile),
      'файл sitemap.xml отсутствует',
    )
  ) {
    return;
  }
  const xml = readFileSync(sitemapFile, 'utf8');
  const xmlError = validateXml(xml);
  must('sitemap.xml', '/sitemap.xml', 'sitemap.xml', xmlError === null, xmlError ?? '');
  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => {
    const block = match[1];
    const loc = (block.match(/<loc>([\s\S]*?)<\/loc>/) ?? [])[1] ?? '';
    const lastmod = (block.match(/<lastmod>([\s\S]*?)<\/lastmod>/) ?? [])[1] ?? '';
    return { loc: decodeEntities(loc).trim(), lastmod: lastmod.trim() };
  });
  must('sitemap.xml', '/sitemap.xml', 'sitemap.entries', entries.length > 0, 'sitemap пуст');
  const locs = entries.map((entry) => entry.loc);
  must(
    'sitemap.xml',
    '/sitemap.xml',
    'sitemap.unique',
    new Set(locs).size === locs.length,
    'в sitemap есть повторяющиеся URL',
  );
  const indexableRoutes = pages
    .filter((page) => page.route !== '/404/' && !page.robots.includes('noindex'))
    .map((page) => page.route);
  const locRoutes = new Set();
  for (const entry of entries) {
    const { loc, lastmod } = entry;
    let url = null;
    try {
      url = new URL(loc);
    } catch {
      url = null;
    }
    const validUrl =
      url !== null && loc.startsWith(`${SITE_URL}/`) && url.origin === new URL(SITE_URL).origin;
    must(
      'sitemap.xml',
      loc || '/sitemap.xml',
      'sitemap.loc.absolute',
      validUrl,
      `URL «${loc}» не абсолютный на ${SITE_URL}`,
    );
    if (!validUrl) continue;
    const route = url.pathname;
    must(
      'sitemap.xml',
      route,
      'sitemap.loc.trailingSlash',
      route.endsWith('/'),
      `URL «${loc}» без завершающего слэша`,
    );
    must(
      'sitemap.xml',
      route,
      'sitemap.loc.exists',
      pagesByRoute.has(route),
      `URL «${loc}» не соответствует HTML-странице`,
    );
    must(
      'sitemap.xml',
      route,
      'sitemap.loc.indexable',
      route !== '/404/' && !(pagesByRoute.get(route)?.robots ?? '').includes('noindex'),
      `в sitemap попал неиндексируемый маршрут «${route}»`,
    );
    if (lastmod !== '') {
      must(
        'sitemap.xml',
        route,
        'sitemap.lastmod',
        /^\d{4}-\d{2}-\d{2}$/.test(lastmod),
        `lastmod «${lastmod}» не в формате YYYY-MM-DD`,
      );
    }
    if (COURSE_ROUTE_PATTERN.test(route)) {
      must(
        'sitemap.xml',
        route,
        'sitemap.courseLastmod',
        /^\d{4}-\d{2}-\d{2}$/.test(lastmod),
        'у курса нет lastmod YYYY-MM-DD',
      );
    }
    locRoutes.add(route);
  }
  for (const route of indexableRoutes) {
    must(
      'sitemap.xml',
      route,
      'sitemap.contains',
      locRoutes.has(route),
      'индексируемый маршрут отсутствует в sitemap',
    );
  }
  must(
    'sitemap.xml',
    '/404/',
    'sitemap.no404',
    !locs.some((loc) => loc.endsWith('/404/')),
    '404 не должен попадать в sitemap',
  );
}

function checkRobots() {
  const robotsFile = join(distDir, 'robots.txt');
  if (
    !must(
      'robots.txt',
      '/robots.txt',
      'robots.exists',
      existsSync(robotsFile),
      'файл robots.txt отсутствует',
    )
  ) {
    return;
  }
  const content = readFileSync(robotsFile, 'utf8');
  const lines = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  must(
    'robots.txt',
    '/robots.txt',
    'robots.userAgent',
    lines.includes('User-agent: *'),
    'нет строки User-agent: *',
  );
  must(
    'robots.txt',
    '/robots.txt',
    'robots.allow',
    lines.includes('Allow: /'),
    'нет строки Allow: /',
  );
  must(
    'robots.txt',
    '/robots.txt',
    'robots.sitemap',
    lines.includes(`Sitemap: ${SITE_URL}/sitemap.xml`),
    `нет строки Sitemap: ${SITE_URL}/sitemap.xml`,
  );
  const disallow = lines
    .filter((line) => /^disallow:/i.test(line))
    .map((line) => line.slice(line.indexOf(':') + 1).trim())
    .filter((value) => value.length > 0);
  const blocked = REQUIRED_ROUTES.filter((route) =>
    disallow.some((rule) => route.startsWith(rule)),
  );
  must(
    'robots.txt',
    '/robots.txt',
    'robots.noBlock',
    blocked.length === 0,
    `запрещены обязательные пути: ${blocked.join(', ')}`,
  );
}

checkSitemap();
checkRobots();

console.log(`Проверено страниц: ${pages.length}`);
for (const [category, entry] of stats) {
  const status = entry.failed === 0 ? 'OK  ' : 'FAIL';
  console.log(`${status} ${category}: успешно ${entry.passed}, ошибок ${entry.failed}`);
}

if (errors.length > 0) {
  console.error(`Ошибок: ${errors.length}`);
  for (const error of errors) {
    console.error(`- [${error.route}] ${error.field}: ${error.message}`);
  }
  process.exit(1);
}

console.log(`SEO OK: ${pages.length} страниц`);
