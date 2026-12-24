/**
 * Flattens English content and its translations into comparable "units":
 * one translatable string each, keyed by area / page / field path.
 */
const UP = { ur: 'UR', hi: 'HI', fr: 'FR', ar: 'AR' };

/** Leaf strings of a value, keyed by dotted path. Non-strings are ignored. */
export function leaves(value, prefix = '', out = new Map()) {
  if (typeof value === 'string') {
    out.set(prefix, value);
  } else if (Array.isArray(value)) {
    value.forEach((item, i) => leaves(item, prefix ? `${prefix}.${i}` : String(i), out));
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) leaves(item, prefix ? `${prefix}.${key}` : key, out);
  }
  return out;
}

const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));

const LESSON_FIELDS = ['title', 'summary', 'metaTitle', 'metaDescription', 'difficulty', 'quickAnswer', 'sections', 'faqs', 'relatedGlossaryTerms'];
const GUIDE_FIELDS = ['title', 'metaTitle', 'metaDescription', 'summary', 'quickAnswer', 'sections', 'faqs'];
const CASE_FIELDS = ['title', 'summary', 'scenario', 'heirs', 'keyShares', 'eligibleHeirs', 'blockedHeirs', 'calculationSteps', 'ruleExplanation', 'relatedConcepts'];
const EXTRAS_FIELDS = ['metaTitle', 'metaDescription', 'quickAnswer', 'sections', 'faqs'];
const GLOSSARY_FIELDS = ['term', 'definition'];
const SOURCE_FIELDS = ['label', 'translation', 'note'];

/** Strips non-text fields (icons) out of case heirs. */
function caseText(c) {
  const t = pick(c, CASE_FIELDS);
  if (t.heirs) t.heirs = t.heirs.map((h) => ({ label: h.label }));
  return t;
}

/**
 * Groups of units for one locale ('en' for the source). Each group is
 * { area, page, units: Map<path, string> }.
 */
export function contentGroups(c, locale) {
  const U = UP[locale];
  const groups = [];
  const add = (area, page, value) => groups.push({ area, page, units: leaves(value) });
  const isEn = locale === 'en';

  add('ui', 'en.ts', isEn ? c.EN_TRANSLATIONS : c[`${U}_TRANSLATIONS`]);
  add('seo', 'seo', isEn ? c.EN_SEO : c[`${U}_SEO`]);
  const expl = isEn ? c.EN_EXPLANATIONS : c[`${U}_EXPLANATIONS`];
  add('explanations', 'explanations', Object.fromEntries(Object.entries(expl ?? {}).map(([k, v]) => [k, pick(v, ['simple', 'detailed'])])));

  const lessonText = isEn ? null : c[`${U}_LESSON_TEXT`] ?? {};
  for (const lesson of c.ALL_LESSONS) {
    add('lessons', `/learn/${lesson.slug}`, isEn ? pick(lesson, LESSON_FIELDS) : pick(lessonText[lesson.id] ?? {}, LESSON_FIELDS));
  }
  const guideText = isEn ? null : c[`${U}_GUIDE_TEXT`] ?? {};
  for (const guide of c.ALL_GUIDES) {
    add('guides', `/guides/${guide.slug}`, isEn ? pick(guide, GUIDE_FIELDS) : pick(guideText[guide.slug] ?? {}, GUIDE_FIELDS));
  }
  const caseTextMap = isEn ? null : c[`${U}_CASE_TEXT`] ?? {};
  const extrasEn = c.COMMON_CASE_EXTRAS_BY_LOCALE.en;
  const extrasText = isEn ? null : c[`${U}_CASE_EXTRAS_TEXT`] ?? {};
  for (const commonCase of c.ALL_COMMON_CASES) {
    const base = isEn ? caseText(commonCase) : caseText(caseTextMap[commonCase.id] ?? {});
    const extras = isEn ? pick(extrasEn[commonCase.id] ?? {}, EXTRAS_FIELDS) : pick(extrasText[commonCase.id] ?? {}, EXTRAS_FIELDS);
    add('cases', `/common-cases/${commonCase.slug}`, { ...base, extras });
  }
  const glossaryText = isEn ? null : c[`${U}_GLOSSARY_TEXT`] ?? {};
  add(
    'glossary',
    '/glossary',
    Object.fromEntries(c.GLOSSARY_TERMS.map((t) => [t.id, isEn ? pick(t, GLOSSARY_FIELDS) : pick(glossaryText[t.id] ?? {}, GLOSSARY_FIELDS)])),
  );
  const sources = isEn ? c.SOURCE_REFERENCES : c[`${U}_SOURCE_REFERENCES`];
  add('sources-data', 'source references', Object.fromEntries(Object.entries(sources).map(([id, s]) => [id, pick(s, SOURCE_FIELDS)])));

  for (const [name, page] of [
    ['HOME_CONTENT', '/'],
    ['METHODOLOGY_CONTENT', '/methodology'],
    ['STARTER_KIT_CONTENT', '/inheritance-guide'],
    ['SOURCES_PAGE_CONTENT', '/sources'],
  ]) {
    add('site', page, c[name][locale] ?? {});
  }
  return groups;
}

export function wordCount(text) {
  return (text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').match(/\S+/g) ?? []).length;
}
