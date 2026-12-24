import { SourceReference } from '../core/models/source-reference.model';
import { CommonCase } from './common-cases/common-case.model';
import { CommonCaseExtras } from './common-cases/common-cases.extras';
import { Guide } from './guides/guide.model';
import { GlossaryTerm } from './glossary/glossary-term.model';
import { Lesson } from './lessons/lesson.model';

export type LessonText = Partial<
  Pick<Lesson, 'title' | 'summary' | 'metaTitle' | 'metaDescription' | 'difficulty' | 'relatedGlossaryTerms' | 'quickAnswer' | 'faqs'>
> & {
  sections?: Lesson['sections'];
};

/** Everything a reader sees in a guide. Slugs and related pages are shared by every locale. */
export type GuideText = Partial<Pick<Guide, 'title' | 'metaTitle' | 'metaDescription' | 'summary' | 'quickAnswer' | 'sections' | 'faqs'>>;

/** The long-form part of a common case page. Related lessons and guides are shared by every locale. */
export type CaseExtrasText = Partial<Pick<CommonCaseExtras, 'metaTitle' | 'metaDescription' | 'quickAnswer' | 'sections' | 'faqs'>>;

export type CaseText = Partial<
  Pick<
    CommonCase,
    | 'title'
    | 'summary'
    | 'scenario'
    | 'heirs'
    | 'keyShares'
    | 'eligibleHeirs'
    | 'blockedHeirs'
    | 'calculationSteps'
    | 'ruleExplanation'
    | 'relatedConcepts'
  >
>;

export type GlossaryText = Partial<Pick<GlossaryTerm, 'term' | 'romanUrdu' | 'definition'>>;

/** The `arabic` field is deliberately excluded - scripture is never overridden per locale. */
export type SourceText = Partial<Pick<SourceReference, 'label' | 'translation' | 'note'>>;

export function localizeLessons(source: readonly Lesson[], overrides: Record<string, LessonText>): Lesson[] {
  return source.map((lesson) => ({
    ...lesson,
    ...overrides[lesson.id],
    sections: overrides[lesson.id]?.sections ?? lesson.sections,
  }));
}

export function localizeCommonCases(source: readonly CommonCase[], overrides: Record<string, CaseText>): CommonCase[] {
  return source.map((commonCase) => ({
    ...commonCase,
    ...overrides[commonCase.id],
  }));
}

export function localizeGlossary(source: readonly GlossaryTerm[], overrides: Record<string, GlossaryText>): GlossaryTerm[] {
  return source.map((term) => ({
    ...term,
    ...overrides[term.id],
  }));
}

export function localizeSources(
  source: Record<string, SourceReference>,
  overrides: Record<string, SourceText>,
): Record<string, SourceReference> {
  return Object.fromEntries(
    Object.entries(source).map(([id, reference]) => [id, { ...reference, ...overrides[id] }]),
  );
}

export function localizeGuides(source: readonly Guide[], overrides: Record<string, GuideText>): Guide[] {
  return source.map((guide) => ({
    ...guide,
    ...overrides[guide.slug],
  }));
}

export function localizeCaseExtras(
  source: Record<string, CommonCaseExtras>,
  overrides: Record<string, CaseExtrasText>,
): Record<string, CommonCaseExtras> {
  return Object.fromEntries(Object.entries(source).map(([id, extras]) => [id, { ...extras, ...overrides[id] }]));
}
