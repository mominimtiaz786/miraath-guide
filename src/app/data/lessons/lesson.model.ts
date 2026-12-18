import { AppIconName } from '../../shared/icons/icon-registry';
import { Faq } from '../site/author.data';

export type LessonCategory =
  | 'foundations'
  | 'fixed-share-heirs'
  | 'residuary-heirs'
  | 'special-rules'
  | 'worked-examples';

export type LessonDifficulty = string;

export interface LessonSection {
  heading: string;
  body: string;
}

export interface Lesson {
  id: string;
  number: number;
  slug: string;
  title: string;
  category: LessonCategory;
  icon: AppIconName;
  summary: string;
  metaTitle?: string;
  metaDescription?: string;
  difficulty: LessonDifficulty;
  readingMinutes: number;
  sections: LessonSection[];
  relatedGlossaryTerms: string[];
  /** English-only 2-3 sentence answer shown under the H1. */
  quickAnswer?: string;
  /** English-only FAQs, rendered on the English page and as FAQPage schema. */
  faqs?: Faq[];
  /** Ids from SOURCE_REFERENCES this lesson rests on. */
  sourceIds?: string[];
  /** Common-case slugs that illustrate the lesson. */
  relatedCases?: string[];
}
