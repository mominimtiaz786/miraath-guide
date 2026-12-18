import { AppLocale } from '../../i18n/config/locale.types';

export const SITE_URL = 'https://miraath-guide.islamictools.app';
export const SITE_NAME = 'Miraath Guide';
export const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large';
export const NOINDEX_ROBOTS = 'noindex, follow';

/**
 * Locales Google is asked to index. For now only English: the translated pages
 * stay live for visitors but are `noindex` until the English pages have earned
 * indexing, so the site doesn't present ~5x its real size as thin translations.
 * With a single indexable locale no hreflang alternates are emitted.
 */
export const INDEXABLE_LOCALES: readonly AppLocale[] = ['en'];
