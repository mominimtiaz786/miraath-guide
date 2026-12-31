import {
  CaseDiagram,
  DiagramPerson,
  DiagramRelative,
  SectionDiagrams,
} from './case-diagram.model';

/**
 * Family-tree diagrams for the worked examples in the lessons, keyed by lesson
 * slug, then section index and paragraph index (the paragraph the example is
 * written in). Every figure is copied from that paragraph of lessons.data.ts;
 * lesson-diagrams.spec.ts checks that each diagram's amounts add up to its
 * estate. Labels come from the `heir.*` translations, so the diagrams need no
 * per-locale copy.
 */

type Extra = Pick<DiagramPerson, 'count' | 'each'>;
const fixed = (
  heir: DiagramRelative,
  share: string | undefined,
  amount: number,
  extra: Extra = {},
): DiagramPerson => ({
  heir,
  status: 'fixed',
  share,
  amount,
  ...extra,
});
const rest = (
  heir: DiagramRelative,
  amount: number,
  extra: Extra & { share?: string } = {},
): DiagramPerson => ({
  heir,
  status: 'residuary',
  amount,
  ...extra,
});
const radd = (
  heir: DiagramRelative,
  share: string,
  amount: number,
  extra: Extra = {},
): DiagramPerson => ({
  heir,
  status: 'radd',
  share,
  amount,
  ...extra,
});
const none = (heir: DiagramRelative, count?: number): DiagramPerson => ({
  heir,
  status: 'excluded',
  count,
});
const absent = (heir: DiagramRelative): DiagramPerson => ({
  heir,
  status: 'absent',
});

const PKR_12M = 12_000_000;
const tree = (
  people: DiagramPerson[],
  note?: CaseDiagram['note'],
  estate = PKR_12M,
): CaseDiagram => ({
  estate,
  people,
  note,
});
const KALALAH = [absent('father'), absent('children')];

export const LESSON_DIAGRAMS: Record<string, SectionDiagrams> = {
  'foundations-of-inheritance': {
    7: {
      7: [
        tree([
          fixed('wife', '1/8', 1_500_000),
          rest('son', 5_250_000),
          rest('daughter', 5_250_000, { count: 2, each: 2_625_000 }),
          none('fullBrother'),
        ]),
      ],
    },
  },
  'estate-before-distribution': {
    2: {
      1: [
        tree(
          [
            fixed('wife', '1/8', 600_000),
            rest('son', 2_800_000),
            rest('daughter', 1_400_000),
          ],
          undefined,
          4_800_000,
        ),
      ],
    },
    6: {
      1: [
        tree(
          [
            absent('husband'),
            rest('son', 1_200_000, { count: 2, each: 600_000 }),
            rest('daughter', 300_000),
          ],
          undefined,
          1_500_000,
        ),
        tree(
          [absent('husband'), rest('son', 200_000), rest('daughter', 100_000)],
          undefined,
          300_000,
        ),
      ],
    },
  },
  'parents-and-grandparents': {
    1: {
      1: [
        tree([
          fixed('father', '1/6', 2_000_000),
          fixed('mother', '1/6', 2_000_000),
          fixed('wife', '1/8', 1_500_000),
          rest('son', 6_500_000),
        ]),
      ],
      2: [tree([rest('father', 8_000_000), fixed('mother', '1/3', 4_000_000)])],
      3: [
        tree([
          rest('father', 10_000_000),
          fixed('mother', '1/6', 2_000_000),
          none('fullBrother', 3),
        ]),
      ],
    },
    2: {
      1: [
        tree(
          [
            fixed('husband', '1/2', 6_000_000),
            fixed('mother', undefined, 2_000_000),
            rest('father', 4_000_000),
          ],
          {
            type: 'umariyyatayn',
          },
        ),
        tree(
          [
            fixed('wife', '1/4', 3_000_000),
            fixed('mother', undefined, 3_000_000),
            rest('father', 6_000_000),
          ],
          {
            type: 'umariyyatayn',
          },
        ),
      ],
    },
    6: {
      2: [
        tree([
          absent('father'),
          absent('mother'),
          fixed('grandmother', '1/6', 2_000_000),
          rest('son', 10_000_000),
        ]),
      ],
    },
  },
  'children-and-grandchildren': {
    1: {
      4: [
        tree([
          rest('son', 6_000_000),
          rest('daughter', 6_000_000, { count: 2, each: 3_000_000 }),
        ]),
      ],
    },
    2: {
      1: [
        tree([
          fixed('wife', '1/8', 1_500_000),
          fixed('daughter', '2/3', 8_000_000, { count: 2, each: 4_000_000 }),
          rest('fullBrother', 2_500_000),
        ]),
      ],
    },
    3: {
      4: [
        tree([
          fixed('daughter', '1/2', 6_000_000),
          fixed('sonsDaughter', '1/6', 2_000_000),
          rest('fullBrother', 4_000_000),
        ]),
      ],
    },
  },
  'full-and-half-siblings': {
    2: {
      2: [
        tree([rest('fullBrother', 8_000_000), rest('fullSister', 4_000_000)]),
      ],
    },
    3: {
      2: [
        tree([
          fixed('fullSister', '1/2', 6_000_000),
          rest('paternalHalfBrother', 6_000_000),
        ]),
      ],
    },
    4: {
      2: [
        tree([
          fixed('mother', '1/6', 2_000_000),
          fixed('maternalSibling', '1/3', 4_000_000, {
            count: 2,
            each: 2_000_000,
          }),
          rest('fullBrother', 6_000_000),
        ]),
      ],
    },
    6: {
      2: [
        tree([
          fixed('husband', '1/2', 6_000_000),
          fixed('mother', '1/6', 2_000_000),
          fixed('maternalSibling', '1/3', 4_000_000, {
            count: 2,
            each: 2_000_000,
          }),
          none('fullBrother'),
        ]),
      ],
    },
  },
  hajb: {
    6: {
      1: [
        tree([
          fixed('wife', '1/8', 1_500_000),
          rest('son', 10_500_000),
          none('fullBrother', 2),
        ]),
      ],
      2: [
        tree([
          fixed('wife', '1/4', 3_000_000),
          rest('fullNephew', 9_000_000),
          none('halfNephew', 3),
        ]),
      ],
      3: [
        tree([
          fixed('daughter', '1/2', 6_000_000),
          rest('halfNephew', 6_000_000),
        ]),
      ],
    },
  },
  kalalah: {
    5: {
      0: [
        tree([
          ...KALALAH,
          fixed('husband', '1/2', 6_000_000),
          fixed('maternalSibling', '1/6', 2_000_000),
          rest('fullBrother', 4_000_000),
        ]),
      ],
      1: [
        tree(
          [
            ...KALALAH,
            fixed('wife', '1/4', 2_769_231),
            fixed('mother', '1/6', 1_846_154),
            fixed('fullSister', '2/3', 7_384_616, {
              count: 2,
              each: 3_692_308,
            }),
          ],
          { type: 'awl', from: 12, to: 13 },
        ),
      ],
      2: [
        tree([
          ...KALALAH,
          fixed('mother', '1/3', 4_000_000),
          rest('fullBrother', 8_000_000),
        ]),
      ],
      3: [
        tree([
          ...KALALAH,
          fixed('wife', '1/4', 3_000_000),
          rest('fullBrother', 4_500_000),
          rest('fullSister', 4_500_000, { count: 2, each: 2_250_000 }),
        ]),
      ],
    },
  },
  awl: {
    2: {
      1: [
        tree(
          [
            fixed('husband', '3/8', 4_500_000),
            fixed('mother', '1/8', 1_500_000),
            fixed('fullSister', '4/8', 6_000_000, {
              count: 2,
              each: 3_000_000,
            }),
          ],
          { type: 'awl', from: 6, to: 8 },
        ),
      ],
    },
    3: {
      1: [
        tree(
          [
            fixed('wife', undefined, 1_333_333),
            fixed('daughter', undefined, 7_111_112, {
              count: 2,
              each: 3_555_556,
            }),
            fixed('father', undefined, 1_777_778),
            fixed('mother', undefined, 1_777_778),
          ],
          { type: 'awl', from: 24, to: 27 },
        ),
      ],
    },
    5: {
      1: [
        tree(
          [
            fixed('husband', '3/15', 2_400_000),
            fixed('daughter', '8/15', 6_400_000, { count: 2, each: 3_200_000 }),
            fixed('father', '2/15', 1_600_000),
            fixed('mother', '2/15', 1_600_000),
          ],
          { type: 'awl', from: 12, to: 15 },
        ),
      ],
    },
  },
  radd: {
    4: {
      0: [
        tree(
          [
            absent('father'),
            radd('mother', '1/6', 2_400_000),
            radd('daughter', '1/2', 7_200_000),
            radd('sonsDaughter', '1/6', 2_400_000),
          ],
          { type: 'radd' },
        ),
      ],
      1: [
        tree(
          [
            radd('mother', '1/6', 4_000_000),
            radd('maternalSibling', '1/3', 8_000_000, {
              count: 2,
              each: 4_000_000,
            }),
          ],
          {
            type: 'radd',
          },
        ),
      ],
    },
  },
  'worked-examples': {
    1: {
      1: [
        tree([
          fixed('wife', '1/8', 1_500_000),
          fixed('mother', '1/6', 2_000_000),
          fixed('father', '1/6', 2_000_000),
          rest('son', 5_200_000, { count: 2, each: 2_600_000 }),
          rest('daughter', 1_300_000),
        ]),
      ],
    },
    2: {
      1: [
        tree(
          [
            fixed('husband', '1/2', 6_000_000),
            fixed('mother', undefined, 2_000_000),
            rest('father', 4_000_000),
          ],
          {
            type: 'umariyyatayn',
          },
        ),
      ],
    },
    3: {
      1: [
        tree([
          fixed('wife', '1/8', 1_500_000),
          fixed('daughter', '1/2', 6_000_000),
          fixed('sonsDaughter', '1/6', 2_000_000),
          rest('fullSister', 2_500_000, { share: '5/24' }),
        ]),
      ],
    },
    4: {
      1: [
        tree(
          [
            fixed('husband', '1/2', 4_500_000),
            fixed('mother', '1/6', 1_500_000),
            fixed('fullSister', '2/3', 6_000_000, {
              count: 2,
              each: 3_000_000,
            }),
          ],
          { type: 'awl', from: 6, to: 8 },
        ),
      ],
    },
    5: {
      1: [
        tree(
          [
            fixed('wife', '1/8', 1_333_333),
            fixed('daughter', '2/3', 7_111_112, { count: 2, each: 3_555_556 }),
            fixed('father', '1/6', 1_777_778),
            fixed('mother', '1/6', 1_777_778),
          ],
          { type: 'awl', from: 24, to: 27 },
        ),
      ],
    },
    6: {
      1: [
        tree(
          [
            absent('father'),
            radd('mother', '1/6', 3_000_000),
            radd('daughter', '1/2', 9_000_000),
          ],
          { type: 'radd' },
        ),
      ],
    },
    7: {
      1: [
        tree([
          fixed('wife', '1/4', 3_000_000),
          fixed('mother', '1/6', 2_000_000),
          rest('father', 7_000_000),
          none('fullBrother', 2),
        ]),
      ],
    },
    8: {
      1: [
        tree([
          fixed('wife', '1/8', 1_500_000),
          fixed('daughter', '1/2', 6_000_000),
          rest('fullBrother', 4_500_000),
        ]),
      ],
    },
  },
};
