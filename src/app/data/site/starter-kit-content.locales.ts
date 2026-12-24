import { STARTER_KIT_CONTENT_UR } from './starter-kit-content.ur';
import { STARTER_KIT_CONTENT_HI } from './starter-kit-content.hi';
import { STARTER_KIT_CONTENT_FR } from './starter-kit-content.fr';
import { STARTER_KIT_CONTENT_AR } from './starter-kit-content.ar';
import { ByLocale } from '../localized-content';
import { STARTER_KIT_CONTENT_EN, StarterKitContent } from './starter-kit-content';

/** The starter kit page's contents table, stages and examples for every locale. */
export const STARTER_KIT_CONTENT: ByLocale<StarterKitContent> = {
  en: STARTER_KIT_CONTENT_EN,
  ur: STARTER_KIT_CONTENT_UR,
  hi: STARTER_KIT_CONTENT_HI,
  fr: STARTER_KIT_CONTENT_FR,
  ar: STARTER_KIT_CONTENT_AR,
};
