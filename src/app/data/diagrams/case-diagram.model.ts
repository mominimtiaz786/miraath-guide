import { HeirRelationship } from '../../features/calculator/models/heir.model';

/**
 * How a person in a worked example ends up:
 * - `fixed`: a Qur'anic fraction (green);
 * - `residuary`: takes what is left (gold);
 * - `radd`: a fixed share enlarged by Radd;
 * - `fixed-plus-residue`: a fixed share and the remainder (the father with only daughters);
 * - `excluded`: alive but receives nothing in this case (blocked, or nothing left);
 * - `absent`: not alive, or there is none (dashed outline).
 */
export type DiagramStatus =
  'fixed' | 'residuary' | 'fixed-plus-residue' | 'radd' | 'excluded' | 'absent';

/** `children` is only used for an absent node ("no child"), as in a kalalah case. */
export type DiagramRelative = HeirRelationship | 'children';

export interface DiagramPerson {
  heir: DiagramRelative;
  status: DiagramStatus;
  /** Number of people in this group (2 daughters, 3 brothers). Defaults to 1. */
  count?: number;
  /** The fraction exactly as the text states it, e.g. '1/2', '2/3', '3/8'. */
  share?: string;
  /** Amount received by the whole group, in the estate's currency. */
  amount?: number;
  /** Amount received by each member of a group of two or more. */
  each?: number;
}

export interface CaseDiagram {
  /** Estate being divided (after funeral costs, debts and bequests). */
  estate: number;
  people: DiagramPerson[];
  /** Shown under the tree, from the calculator's adjustment notes. */
  note?:
    | { type: 'awl'; from: number; to: number }
    | { type: 'radd' }
    | { type: 'umariyyatayn' };
}

/**
 * Diagrams placed inside a page's sections:
 * section index -> paragraph index -> the diagrams shown after that paragraph.
 */
export type SectionDiagrams = Record<number, Record<number, CaseDiagram[]>>;

/** Same paragraph split as RichTextComponent, so a diagram can follow its own example. */
export function paragraphsOf(body: string): string[] {
  return body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

/**
 * Diagrams shown after paragraph `index` of a section with `count` paragraphs.
 * Any whose paragraph a translation lacks go after the last paragraph instead.
 */
export function diagramsAfter(
  section: Record<number, CaseDiagram[]>,
  index: number,
  count: number,
): CaseDiagram[] {
  const own = section[index] ?? [];
  if (index !== count - 1) return own;
  const overflow = Object.entries(section)
    .filter(([key]) => Number(key) >= count)
    .flatMap(([, diagrams]) => diagrams);
  return [...own, ...overflow];
}
