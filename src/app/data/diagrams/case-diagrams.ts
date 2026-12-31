import {
  CaseDiagram,
  DiagramPerson,
  DiagramRelative,
  SectionDiagrams,
} from './case-diagram.model';

/**
 * Family-tree diagrams for the common cases: `main` replaces the small tree at
 * the top of the case page and uses the case's own shares on its example
 * estate; `sections` follow the worked paragraphs in common-cases.extras.ts
 * (section index -> paragraph index). Every figure is copied from the case
 * page; case-diagrams.spec.ts checks the totals. Paragraphs that show a wrong
 * division on purpose, or repeat the main case, have no diagram.
 */

type Extra = Pick<DiagramPerson, 'count' | 'each' | 'share'>;
const person =
  (status: DiagramPerson['status']) =>
  (
    heir: DiagramRelative,
    amount: number,
    extra: Extra = {},
  ): DiagramPerson => ({ heir, status, amount, ...extra });
const fixed = person('fixed');
const rest = person('residuary');
const fixedRest = person('fixed-plus-residue');
const radd = person('radd');
const none = (heir: DiagramRelative, count?: number): DiagramPerson => ({
  heir,
  status: 'excluded',
  count,
});
const absent = (heir: DiagramRelative): DiagramPerson => ({
  heir,
  status: 'absent',
});
const tree = (
  estate: number,
  people: DiagramPerson[],
  note?: CaseDiagram['note'],
): CaseDiagram => ({ estate, people, note });
const KALALAH = [absent('father'), absent('children')];

export interface CaseDiagrams {
  main: CaseDiagram;
  sections?: SectionDiagrams;
}

export const CASE_DIAGRAMS: Record<string, CaseDiagrams> = {
  'wife-and-both-parents': {
    main: tree(
      4_000_000,
      [
        fixed('wife', 1_000_000, { share: '1/4' }),
        fixed('mother', 1_000_000, { share: '1/4' }),
        rest('father', 2_000_000, { share: '1/2' }),
      ],
      { type: 'umariyyatayn' },
    ),
    sections: {
      3: {
        0: [
          tree(
            4_000_000,
            [
              fixed('husband', 2_000_000, { share: '1/2' }),
              fixed('mother', 666_667),
              rest('father', 1_333_333),
            ],
            {
              type: 'umariyyatayn',
            },
          ),
        ],
        1: [
          tree(4_000_000, [
            fixed('wife', 1_000_000),
            fixed('mother', 666_667, { share: '1/6' }),
            rest('father', 2_333_333),
            none('fullBrother', 2),
          ]),
        ],
        2: [
          tree(4_000_000, [
            absent('father'),
            fixed('mother', 1_333_333, { share: '1/3' }),
            rest('paternalGrandfather', 1_666_667),
            fixed('wife', 1_000_000),
          ]),
        ],
      },
    },
  },
  'wife-son-daughter': {
    main: tree(2_400_000, [
      absent('father'),
      absent('mother'),
      fixed('wife', 300_000, { share: '1/8' }),
      rest('son', 1_400_000, { share: '7/12' }),
      rest('daughter', 700_000, { share: '7/24' }),
    ]),
    sections: {
      3: {
        0: [
          tree(2_400_000, [
            absent('father'),
            fixed('mother', 400_000, { share: '1/6' }),
            fixed('wife', 300_000, { share: '1/8' }),
            rest('son', 1_133_333),
            rest('daughter', 566_667),
          ]),
        ],
        1: [
          tree(2_400_000, [
            fixed('husband', 600_000, { share: '1/4' }),
            rest('son', 1_200_000),
            rest('daughter', 600_000),
          ]),
        ],
        2: [
          tree(2_400_000, [
            fixed('wife', 300_000),
            rest('son', 1_680_000, { count: 2, each: 840_000 }),
            rest('daughter', 420_000),
          ]),
        ],
      },
    },
  },
  'parents-one-daughter': {
    main: tree(3_000_000, [
      fixedRest('father', 1_000_000, { share: '1/3' }),
      fixed('mother', 500_000, { share: '1/6' }),
      fixed('daughter', 1_500_000, { share: '1/2' }),
    ]),
    sections: {
      1: {
        1: [
          tree(
            3_000_000,
            [
              absent('father'),
              radd('mother', 750_000, { share: '1/6' }),
              radd('daughter', 2_250_000, { share: '1/2' }),
            ],
            {
              type: 'radd',
            },
          ),
        ],
      },
      2: {
        0: [
          tree(
            3_000_000,
            [
              fixed('father', 461_538, { share: '1/6' }),
              fixed('mother', 461_538, { share: '1/6' }),
              fixed('husband', 692_308, { share: '1/4' }),
              fixed('daughter', 1_384_615, { share: '1/2' }),
            ],
            { type: 'awl', from: 12, to: 13 },
          ),
        ],
      },
      3: {
        0: [
          tree(3_000_000, [
            fixedRest('father', 625_000),
            fixed('mother', 500_000),
            fixed('wife', 375_000, { share: '1/8' }),
            fixed('daughter', 1_500_000),
          ]),
        ],
        1: [
          tree(3_000_000, [
            absent('father'),
            fixed('mother', 500_000),
            rest('fullBrother', 1_000_000),
            fixed('daughter', 1_500_000),
          ]),
        ],
        2: [
          tree(3_000_000, [
            fixed('father', 500_000, { share: '1/6' }),
            fixed('mother', 500_000),
            rest('son', 2_000_000),
          ]),
        ],
      },
    },
  },
  'wife-daughter-and-brother': {
    main: tree(2_400_000, [
      absent('father'),
      fixed('wife', 300_000, { share: '1/8' }),
      fixed('daughter', 1_200_000, { share: '1/2' }),
      rest('fullBrother', 900_000, { share: '3/8' }),
    ]),
    sections: {
      1: {
        1: [
          tree(4_800_000, [
            absent('father'),
            fixed('wife', 600_000),
            fixed('daughter', 2_400_000, { share: '1/2' }),
            rest('fullBrother', 1_800_000),
          ]),
        ],
      },
      3: {
        0: [
          tree(2_400_000, [
            absent('father'),
            fixed('wife', 300_000),
            fixed('daughter', 1_600_000, {
              share: '2/3',
              count: 2,
              each: 800_000,
            }),
            rest('fullBrother', 500_000),
          ]),
        ],
        1: [
          tree(2_400_000, [
            absent('father'),
            fixed('wife', 300_000),
            fixed('daughter', 1_200_000),
            rest('fullSister', 900_000, { share: '3/8' }),
          ]),
        ],
        2: [
          tree(2_400_000, [
            fixedRest('father', 900_000),
            fixed('wife', 300_000),
            fixed('daughter', 1_200_000),
            none('fullBrother'),
          ]),
        ],
        3: [
          tree(
            2_400_000,
            [
              absent('father'),
              fixed('wife', 300_000),
              radd('daughter', 2_100_000),
            ],
            { type: 'radd' },
          ),
        ],
      },
    },
  },
  'two-daughters-with-parents': {
    main: tree(3_000_000, [
      fixed('father', 500_000, { share: '1/6' }),
      fixed('mother', 500_000, { share: '1/6' }),
      fixed('daughter', 2_000_000, { share: '2/3', count: 2, each: 1_000_000 }),
    ]),
    sections: {
      1: {
        1: [
          tree(3_000_000, [
            absent('father'),
            fixed('mother', 500_000, { share: '1/6' }),
            rest('fullBrother', 500_000),
            fixed('daughter', 2_000_000, {
              share: '2/3',
              count: 2,
              each: 1_000_000,
            }),
          ]),
        ],
      },
      3: {
        0: [
          tree(3_000_000, [
            fixed('father', 500_000),
            fixed('mother', 500_000),
            fixed('daughter', 2_000_000, {
              share: '2/3',
              count: 3,
              each: 666_667,
            }),
          ]),
        ],
        1: [
          tree(
            3_000_000,
            [
              fixed('father', 444_444),
              fixed('mother', 444_444),
              fixed('wife', 333_333),
              fixed('daughter', 1_777_778, { count: 2, each: 888_889 }),
            ],
            { type: 'awl', from: 24, to: 27 },
          ),
        ],
      },
    },
  },
  'siblings-in-kalalah': {
    main: tree(1_500_000, [
      ...KALALAH,
      rest('fullBrother', 1_000_000, { share: '2/3' }),
      rest('fullSister', 500_000, { share: '1/3' }),
    ]),
    sections: {
      1: {
        1: [
          tree(1_500_000, [
            ...KALALAH,
            rest('fullBrother', 750_000),
            rest('fullSister', 375_000),
            fixed('wife', 375_000, { share: '1/4' }),
          ]),
        ],
        2: [
          tree(1_500_000, [
            ...KALALAH,
            rest('fullBrother', 500_000),
            rest('fullSister', 250_000),
            fixed('husband', 750_000, { share: '1/2' }),
          ]),
        ],
      },
      2: {
        0: [
          tree(500_000, [
            fixed('husband', 125_000, { share: '1/4' }),
            rest('son', 375_000),
          ]),
        ],
      },
      3: {
        0: [
          tree(1_500_000, [
            ...KALALAH,
            fixed('mother', 250_000, { share: '1/6' }),
            rest('fullBrother', 833_333),
            rest('fullSister', 416_667),
          ]),
        ],
      },
    },
  },
  'sister-with-a-daughter': {
    main: tree(2_000_000, [
      absent('father'),
      rest('fullSister', 1_000_000, { share: '1/2' }),
      fixed('daughter', 1_000_000, { share: '1/2' }),
    ]),
    sections: {
      1: {
        0: [
          tree(2_000_000, [
            absent('father'),
            rest('fullSister', 750_000),
            fixed('wife', 250_000, { share: '1/8' }),
            fixed('daughter', 1_000_000, { share: '1/2' }),
          ]),
        ],
      },
      2: {
        0: [
          tree(2_000_000, [
            absent('father'),
            rest('fullSister', 666_667, { share: '1/3' }),
            fixed('daughter', 1_000_000, { share: '1/2' }),
            fixed('sonsDaughter', 333_333, { share: '1/6' }),
          ]),
        ],
      },
      3: {
        0: [
          tree(2_000_000, [
            absent('father'),
            rest('fullSister', 666_667),
            fixed('daughter', 1_333_333, {
              share: '2/3',
              count: 2,
              each: 666_667,
            }),
          ]),
        ],
        1: [
          tree(2_000_000, [
            absent('father'),
            rest('fullSister', 1_000_000),
            none('paternalHalfBrother'),
            fixed('daughter', 1_000_000),
          ]),
        ],
        2: [
          tree(2_000_000, [
            absent('father'),
            rest('fullBrother', 666_667),
            rest('fullSister', 333_333),
            fixed('daughter', 1_000_000),
          ]),
        ],
      },
    },
  },
  'mother-and-full-sisters': {
    main: tree(
      1_000_000,
      [
        ...KALALAH,
        radd('mother', 200_000, { share: '1/5' }),
        radd('fullSister', 800_000, { share: '4/5', count: 2, each: 400_000 }),
      ],
      { type: 'radd' },
    ),
    sections: {
      1: {
        0: [
          tree(
            1_000_000,
            [
              ...KALALAH,
              radd('mother', 400_000, { share: '1/3' }),
              radd('fullSister', 600_000, { share: '1/2' }),
            ],
            {
              type: 'radd',
            },
          ),
        ],
      },
      2: {
        0: [
          tree(1_000_000, [
            ...KALALAH,
            fixed('mother', 166_667, { share: '1/6' }),
            fixed('fullSister', 666_666, {
              share: '2/3',
              count: 2,
              each: 333_333,
            }),
            rest('fullCousin', 166_667),
          ]),
        ],
      },
      3: {
        0: [
          tree(1_000_000, [
            ...KALALAH,
            fixed('mother', 166_667, { share: '1/6' }),
            rest('fullBrother', 416_667),
            rest('fullSister', 416_666, { count: 2, each: 208_333 }),
          ]),
        ],
      },
    },
  },
  'awl-example': {
    main: tree(
      1_600_000,
      [
        ...KALALAH,
        fixed('mother', 200_000, { share: '1/8' }),
        fixed('fullSister', 800_000, { share: '1/2', count: 2, each: 400_000 }),
        fixed('husband', 600_000, { share: '3/8' }),
      ],
      { type: 'awl', from: 6, to: 8 },
    ),
    sections: {
      2: {
        0: [
          tree(
            1_600_000,
            [
              ...KALALAH,
              fixed('mother', 400_000, { share: '1/3' }),
              fixed('fullSister', 600_000, { share: '1/2' }),
              fixed('husband', 600_000, { share: '1/2' }),
            ],
            { type: 'awl', from: 6, to: 8 },
          ),
        ],
      },
    },
  },
  'radd-example': {
    main: tree(
      800_000,
      [
        fixed('wife', 100_000, { share: '1/8' }),
        radd('daughter', 700_000, { share: '7/8' }),
      ],
      { type: 'radd' },
    ),
    sections: {
      2: {
        0: [
          tree(
            800_000,
            [
              radd('mother', 140_000, { share: '1/6' }),
              fixed('wife', 100_000, { share: '1/8' }),
              radd('daughter', 560_000, {
                share: '2/3',
                count: 2,
                each: 280_000,
              }),
            ],
            { type: 'radd' },
          ),
        ],
      },
      3: {
        0: [
          tree(
            800_000,
            [
              fixed('wife', 100_000),
              radd('daughter', 700_000, { count: 2, each: 350_000 }),
            ],
            { type: 'radd' },
          ),
        ],
        1: [
          tree(
            800_000,
            [
              radd('mother', 175_000, { share: '1/6' }),
              fixed('wife', 100_000),
              radd('daughter', 525_000, { share: '1/2' }),
            ],
            { type: 'radd' },
          ),
        ],
        2: [
          tree(
            800_000,
            [
              fixed('husband', 200_000, { share: '1/4' }),
              radd('daughter', 600_000),
            ],
            { type: 'radd' },
          ),
        ],
      },
    },
  },
};
