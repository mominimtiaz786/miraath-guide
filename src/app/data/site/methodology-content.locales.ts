import { METHODOLOGY_CONTENT_UR } from './methodology-content.ur';
import { METHODOLOGY_CONTENT_HI } from './methodology-content.hi';
import { METHODOLOGY_CONTENT_FR } from './methodology-content.fr';
import { METHODOLOGY_CONTENT_AR } from './methodology-content.ar';
import { ByLocale } from '../localized-content';
import { METHODOLOGY_CONTENT_EN, MethodologyContent } from './methodology-content';

/** The /methodology formula, positions and test cases for every locale. */
export const METHODOLOGY_CONTENT: ByLocale<MethodologyContent> = {
  en: METHODOLOGY_CONTENT_EN,
  ur: METHODOLOGY_CONTENT_UR,
  hi: METHODOLOGY_CONTENT_HI,
  fr: METHODOLOGY_CONTENT_FR,
  ar: METHODOLOGY_CONTENT_AR,
};
