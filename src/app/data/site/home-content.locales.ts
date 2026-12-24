import { HOME_CONTENT_UR } from './home-content.ur';
import { HOME_CONTENT_HI } from './home-content.hi';
import { HOME_CONTENT_FR } from './home-content.fr';
import { HOME_CONTENT_AR } from './home-content.ar';
import { ByLocale } from '../localized-content';
import { HOME_CONTENT_EN, HomeContent } from './home-content';

/** The homepage overview, share tables and FAQs for every locale. */
export const HOME_CONTENT: ByLocale<HomeContent> = {
  en: HOME_CONTENT_EN,
  ur: HOME_CONTENT_UR,
  hi: HOME_CONTENT_HI,
  fr: HOME_CONTENT_FR,
  ar: HOME_CONTENT_AR,
};
