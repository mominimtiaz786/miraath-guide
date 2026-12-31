import { ALL_LESSONS } from '../lessons/lessons.data';
import { LESSON_DIAGRAMS } from './lesson-diagrams';

const paragraphs = (body: string) =>
  body.split(/\n\s*\n/).filter((p) => p.trim());

describe('LESSON_DIAGRAMS', () => {
  const entries = Object.entries(LESSON_DIAGRAMS).flatMap(([slug, sections]) =>
    Object.entries(sections).flatMap(([section, byParagraph]) =>
      Object.entries(byParagraph).flatMap(([paragraph, diagrams]) =>
        diagrams.map((diagram, i) => ({
          id: `${slug} §${section}.${paragraph}#${i}`,
          slug,
          section: +section,
          paragraph: +paragraph,
          diagram,
        })),
      ),
    ),
  );

  it('has diagrams to check', () => {
    expect(entries.length).toBeGreaterThan(30);
  });

  it('places every diagram on an existing lesson paragraph', () => {
    for (const { id, slug, section, paragraph } of entries) {
      const lesson = ALL_LESSONS.find((l) => l.slug === slug);
      expect(lesson).withContext(id).toBeDefined();
      const body = lesson!.sections[section]?.body ?? '';
      expect(paragraph).withContext(id).toBeLessThan(paragraphs(body).length);
    }
  });

  it('divides exactly the estate (to the rupee, allowing rounding)', () => {
    for (const { id, diagram } of entries) {
      const total = diagram.people.reduce((sum, p) => sum + (p.amount ?? 0), 0);
      expect(Math.abs(total - diagram.estate))
        .withContext(id)
        .toBeLessThanOrEqual(2);
    }
  });

  it('keeps group amounts consistent with the amount each person receives', () => {
    for (const { id, diagram } of entries) {
      for (const person of diagram.people) {
        if (person.each === undefined) continue;
        expect(person.count ?? 1)
          .withContext(id)
          .toBeGreaterThan(1);
        expect(
          Math.abs((person.amount ?? 0) - person.each * (person.count ?? 1)),
        )
          .withContext(id)
          .toBeLessThanOrEqual(1);
      }
    }
  });

  it('gives no amount to anyone who does not inherit', () => {
    for (const { id, diagram } of entries) {
      for (const person of diagram.people.filter(
        (p) => p.status === 'excluded' || p.status === 'absent',
      )) {
        expect(person.amount)
          .withContext(`${id} ${person.heir}`)
          .toBeUndefined();
      }
    }
  });

  it('mentions every stated amount in the paragraph it illustrates', () => {
    const format = new Intl.NumberFormat('en-US');
    for (const { id, slug, section, paragraph, diagram } of entries) {
      const lesson = ALL_LESSONS.find((l) => l.slug === slug)!;
      const text = paragraphs(lesson.sections[section].body)[paragraph];
      for (const person of diagram.people) {
        const shown = person.each ?? person.amount;
        if (shown === undefined) continue;
        // "...and the son the rest": the residuary amount is simply what is left.
        if (person.status === 'residuary' && /\bthe rest\b/.test(text))
          continue;
        expect(text)
          .withContext(`${id} ${person.heir}`)
          .toContain(format.format(shown));
      }
    }
  });
});
