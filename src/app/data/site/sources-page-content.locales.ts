import { SOURCES_PAGE_CONTENT_UR } from './sources-page-content.ur';
import { SOURCES_PAGE_CONTENT_HI } from './sources-page-content.hi';
import { SOURCES_PAGE_CONTENT_FR } from './sources-page-content.fr';
import { SOURCES_PAGE_CONTENT_AR } from './sources-page-content.ar';
import { ByLocale } from '../localized-content';
import { SOURCES_PAGE_CONTENT_EN, SourcesPageContent } from './sources-page-content';

/** The /sources page text for every locale. */
export const SOURCES_PAGE_CONTENT: ByLocale<SourcesPageContent> = {
  en: SOURCES_PAGE_CONTENT_EN,
  ur: SOURCES_PAGE_CONTENT_UR,
  hi: SOURCES_PAGE_CONTENT_HI,
  fr: SOURCES_PAGE_CONTENT_FR,
  ar: SOURCES_PAGE_CONTENT_AR,
};
