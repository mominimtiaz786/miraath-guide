import { ALL_COMMON_CASES } from '../common-cases/common-cases.data';
import { COMMON_CASE_EXTRAS } from '../common-cases/common-cases.extras';
import { CaseDiagram, paragraphsOf } from './case-diagram.model';
import { CASE_DIAGRAMS } from './case-diagrams';

const format = new Intl.NumberFormat('en-US');

/** Amounts the case page prints for the main case: estate x each key share. */
function mainAmounts(slug: string): number[] {
  const c = ALL_COMMON_CASES.find((x) => x.slug === slug)!;
  return c.keyShares.flatMap((share) => {
    const m = share.value.match(/^(\d+)\/(\d+)$/);
    return m
      ? [Math.round((c.exampleEstate * Number(m[1])) / Number(m[2]))]
      : [];
  });
}

describe('CASE_DIAGRAMS', () => {
  const all: {
    id: string;
    slug: string;
    diagram: CaseDiagram;
    section?: number;
    paragraph?: number;
  }[] = Object.entries(CASE_DIAGRAMS).flatMap(([slug, d]) => [
    { id: `${slug} main`, slug, diagram: d.main },
    ...Object.entries(d.sections ?? {}).flatMap(([section, byParagraph]) =>
      Object.entries(byParagraph).flatMap(([paragraph, diagrams]) =>
        diagrams.map((diagram, i) => ({
          id: `${slug} §${section}.${paragraph}#${i}`,
          slug,
          diagram,
          section: +section,
          paragraph: +paragraph,
        })),
      ),
    ),
  ]);

  it('has a main diagram for every case', () => {
    for (const c of ALL_COMMON_CASES) {
      expect(CASE_DIAGRAMS[c.slug]?.main).withContext(c.slug).toBeDefined();
      expect(CASE_DIAGRAMS[c.slug].main.estate)
        .withContext(c.slug)
        .toBe(c.exampleEstate);
    }
  });

  it('gives the main diagram exactly the amounts the case page shows', () => {
    for (const [slug, d] of Object.entries(CASE_DIAGRAMS)) {
      const shown = mainAmounts(slug);
      for (const p of d.main.people.filter((x) => x.amount !== undefined)) {
        expect(shown).withContext(`${slug} ${p.heir}`).toContain(p.amount!);
      }
    }
  });

  it('places every section diagram on an existing paragraph', () => {
    for (const { id, slug, section, paragraph } of all.filter(
      (x) => x.section !== undefined,
    )) {
      const body = COMMON_CASE_EXTRAS[slug].sections[section!]?.body ?? '';
      expect(paragraph!)
        .withContext(id)
        .toBeLessThan(paragraphsOf(body).length);
    }
  });

  it('divides exactly the estate (allowing rounding to the rupee)', () => {
    for (const { id, diagram } of all) {
      const total = diagram.people.reduce((sum, p) => sum + (p.amount ?? 0), 0);
      expect(Math.abs(total - diagram.estate))
        .withContext(id)
        .toBeLessThanOrEqual(2);
    }
  });

  it('keeps group amounts consistent with the amount each person receives', () => {
    for (const { id, diagram } of all) {
      for (const p of diagram.people.filter((x) => x.each !== undefined)) {
        expect(p.count ?? 1)
          .withContext(id)
          .toBeGreaterThan(1);
        expect(Math.abs((p.amount ?? 0) - p.each! * (p.count ?? 1)))
          .withContext(id)
          .toBeLessThanOrEqual(2);
      }
    }
  });

  it('gives no amount to anyone who does not inherit', () => {
    for (const { id, diagram } of all) {
      for (const p of diagram.people.filter(
        (x) => x.status === 'excluded' || x.status === 'absent',
      )) {
        expect(p.amount).withContext(`${id} ${p.heir}`).toBeUndefined();
      }
    }
  });

  it('shows only amounts that are written on the case page', () => {
    for (const { id, slug, diagram, section } of all) {
      if (section === undefined) continue;
      const page = [
        ...COMMON_CASE_EXTRAS[slug].sections.map((s) => s.body),
        ...mainAmounts(slug).map((n) => format.format(n)),
      ].join(' ');
      for (const p of diagram.people) {
        const shown = p.each ?? p.amount;
        if (shown !== undefined)
          expect(page)
            .withContext(`${id} ${p.heir}`)
            .toContain(format.format(shown));
      }
    }
  });
});
