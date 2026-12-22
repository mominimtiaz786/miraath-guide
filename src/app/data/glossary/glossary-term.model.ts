import { AppIconName } from '../../shared/icons/icon-registry';

/** Sections of the glossary page, in display order. Labels live in i18n under glossaryPage.categories. */
export const GLOSSARY_CATEGORIES = ['basics', 'heirs', 'blocking', 'calculation', 'special', 'estate'] as const;
export type GlossaryCategory = (typeof GLOSSARY_CATEGORIES)[number];

export interface GlossaryTerm {
  id: string;
  term: string;
  romanUrdu?: string;
  /** The term in Arabic script. Kept the same in every locale. */
  arabic?: string;
  icon: AppIconName;
  category: GlossaryCategory;
  definition: string;
  /** Lesson that explains the term in depth (/learn/<slug>). Hidden by release gating until that lesson is live. */
  lessonSlug?: string;
}
