import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { TranslationService } from '../../../i18n/translation.service';
import { AppIconComponent } from '../../icons/app-icon.component';
import {
  CaseDiagram,
  DiagramPerson,
  DiagramRelative,
  DiagramStatus,
} from '../../../data/diagrams/case-diagram.model';

type Generation =
  'parents' | 'siblings' | 'spouse' | 'children' | 'grandchildren';

const GENERATION: Record<DiagramRelative, Generation> = {
  father: 'parents',
  mother: 'parents',
  paternalGrandfather: 'parents',
  grandmother: 'parents',
  husband: 'spouse',
  wife: 'spouse',
  son: 'children',
  daughter: 'children',
  children: 'children',
  sonsSon: 'grandchildren',
  sonsDaughter: 'grandchildren',
  fullBrother: 'siblings',
  fullSister: 'siblings',
  paternalHalfBrother: 'siblings',
  paternalHalfSister: 'siblings',
  maternalSibling: 'siblings',
  fullNephew: 'siblings',
  halfNephew: 'siblings',
  fullNephewsSon: 'siblings',
  halfNephewsSon: 'siblings',
  fullUncle: 'siblings',
  halfUncle: 'siblings',
  fullCousin: 'siblings',
  halfCousin: 'siblings',
};

/** Layout units: one column is 100 wide; rows are in pixels. */
const COL = 100;
const ROW = 152;
const NODE = 36;
const TOP = 6;
/** Below the name, share and amount under a node: lines leaving a node start here. */
const TEXT_BOTTOM = 112;
const LEGEND_ORDER: DiagramStatus[] = [
  'fixed',
  'fixed-plus-residue',
  'residuary',
  'radd',
  'excluded',
  'absent',
];

interface PlacedNode {
  key: string;
  person: DiagramPerson | null;
  x: number;
  row: number;
  label: string;
  share: string;
  amount: string;
  each: string;
  status: DiagramStatus | 'root';
  group: boolean;
}

const amountFormat = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});

/**
 * The family tree of one worked example: parents above the deceased, brothers
 * and sisters beside them, the spouse joined on the other side and children
 * below. Each relative shows their share and amount, coloured by how they
 * inherit. The figures are always written out in the paragraph above, so the
 * diagram is a visual aid, never the only place a number appears.
 */
@Component({
  selector: 'app-case-diagram',
  standalone: true,
  imports: [AppIconComponent],
  templateUrl: './case-diagram.component.html',
  styleUrl: './case-diagram.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseDiagramComponent {
  readonly diagram = input.required<CaseDiagram>();
  private readonly i18n = inject(TranslationService);

  private readonly people = computed(() => {
    const people = [...this.diagram().people];
    // A son's child inherits through a son who has died.
    if (
      people.some((p) => GENERATION[p.heir] === 'grandchildren') &&
      !people.some((p) => p.heir === 'son')
    ) {
      people.push({ heir: 'son', status: 'absent' });
    }
    return people;
  });

  protected readonly layout = computed(() => {
    const people = this.people();
    const of = (generation: Generation) =>
      people.filter((p) => GENERATION[p.heir] === generation);
    const parents = of('parents');
    const siblings = of('siblings');
    const spouse = of('spouse');
    const children = of('children');
    const grandchildren = of('grandchildren');

    const parentRow = parents.length ? 0 : -1;
    const selfRow = parentRow + 1;
    const childRow = selfRow + 1;
    const grandRow = childRow + (children.length ? 1 : 0);

    const s = siblings.length;
    const spread = (count: number, centre: number) =>
      Array.from({ length: count }, (_, i) => centre - (count - 1) / 2 + i);
    const selfX = s;
    const coupleX = spouse.length ? selfX + 0.5 : selfX;
    const parentXs = spread(parents.length, selfX);
    const childXs = spread(children.length, coupleX);
    const deadSon = children.find(
      (c) => c.heir === 'son' && c.status === 'absent',
    );
    const grandCentre = deadSon ? childXs[children.indexOf(deadSon)] : coupleX;
    const grandXs = spread(grandchildren.length, grandCentre);

    const nodes: PlacedNode[] = [
      ...parents.map((p, i) => this.place(p, parentXs[i], parentRow)),
      ...siblings.map((p, i) => this.place(p, i, selfRow)),
      this.placeRoot(selfX, selfRow),
      ...spouse.map((p, i) => this.place(p, selfX + 1 + i, selfRow)),
      ...children.map((p, i) => this.place(p, childXs[i], childRow)),
      ...grandchildren.map((p, i) => this.place(p, grandXs[i], grandRow)),
    ];

    const minX = Math.min(...nodes.map((n) => n.x));
    const maxX = Math.max(...nodes.map((n) => n.x));
    const columns = maxX - minX + 1;
    const shift = (x: number) => (x - minX + 0.5) * COL;
    const rowTop = (row: number) => TOP + row * ROW;
    const centreY = (row: number) => rowTop(row) + NODE / 2;
    const lines: string[] = [];
    const line = (x1: number, y1: number, x2: number, y2: number) =>
      lines.push(`M${x1} ${y1}L${x2} ${y2}`);

    const sibLines: string[] = [];
    // Parents: the couple line, then straight down to the deceased.
    if (parents.length) {
      const xs = parentXs.map(shift);
      if (xs.length > 1)
        line(xs[0], centreY(parentRow), xs[xs.length - 1], centreY(parentRow));
      const fromY =
        xs.length > 1 ? centreY(parentRow) : rowTop(parentRow) + TEXT_BOTTOM;
      line(shift(selfX), fromY, shift(selfX), rowTop(selfRow));
    }
    // Brothers and sisters: a dashed line to the deceased. It says "sibling", not
    // which parent they share; each node's label gives the kind of sibling.
    if (siblings.length)
      sibLines.push(
        `M${shift(0)} ${centreY(selfRow)}L${shift(selfX)} ${centreY(selfRow)}`,
      );
    // Spouse beside the deceased.
    if (spouse.length)
      line(
        shift(selfX),
        centreY(selfRow),
        shift(selfX + spouse.length),
        centreY(selfRow),
      );
    // Children from the couple (or the deceased) down.
    if (children.length) {
      const fromX = shift(coupleX);
      const fromY = spouse.length
        ? centreY(selfRow)
        : rowTop(selfRow) + TEXT_BOTTOM;
      const barY = rowTop(childRow) - 16;
      const xs = childXs.map(shift);
      line(fromX, fromY, fromX, barY);
      line(Math.min(fromX, ...xs), barY, Math.max(fromX, ...xs), barY);
      for (const x of xs) line(x, barY, x, rowTop(childRow));
    }
    if (grandchildren.length) {
      const fromX = shift(grandCentre);
      const fromY = rowTop(childRow) + TEXT_BOTTOM;
      const barY = rowTop(grandRow) - 16;
      const xs = grandXs.map(shift);
      line(fromX, fromY, fromX, barY);
      line(Math.min(fromX, ...xs), barY, Math.max(fromX, ...xs), barY);
      for (const x of xs) line(x, barY, x, rowTop(grandRow));
    }

    const lastRow = grandchildren.length
      ? grandRow
      : children.length
        ? childRow
        : selfRow;
    // Labels in the bottom row can wrap to three lines on a phone, so leave room for them.
    const height = rowTop(lastRow) + TEXT_BOTTOM + 44;
    return {
      columns,
      width: columns * COL,
      height,
      path: lines.join(''),
      siblingPath: sibLines.join(''),
      nodes: nodes.map((n) => ({
        ...n,
        left: (shift(n.x) / (columns * COL)) * 100,
        top: rowTop(n.row),
      })),
    };
  });

  protected readonly estate = computed(
    () => `PKR ${amountFormat.format(this.diagram().estate)}`,
  );

  protected readonly legend = computed(() => {
    const present = new Set(this.people().map((p) => p.status));
    return LEGEND_ORDER.filter((status) => present.has(status)).map(
      (status) => ({ status, label: this.statusLabel(status) }),
    );
  });

  protected readonly note = computed(() => {
    const note = this.diagram().note;
    if (!note) return '';
    if (note.type === 'awl')
      return this.i18n.t('adjustment.awl', { from: note.from, to: note.to });
    return this.i18n.t(`adjustment.${note.type}`);
  });

  protected readonly ariaLabel = computed(() => {
    const parts = this.people().map((p) => {
      const node = this.place(p, 0, 0);
      const figures = [node.share, node.amount, node.each]
        .filter(Boolean)
        .join(', ');
      return `${node.label}: ${figures || this.statusLabel(p.status)}`;
    });
    return `${this.i18n.t('diagram.label')}. ${this.i18n.t('common.deceased')}, ${this.estate()}. ${parts.join('; ')}.`;
  });

  private statusLabel(status: DiagramStatus): string {
    switch (status) {
      case 'excluded':
        return this.i18n.t('results.doesNotInherit');
      case 'absent':
        return this.i18n.t('diagram.notAlive');
      default:
        return this.i18n.t(`shareTypes.${status}`);
    }
  }

  private place(person: DiagramPerson, x: number, row: number): PlacedNode {
    const count = person.count ?? 1;
    const name =
      person.heir === 'children'
        ? this.i18n.t('diagram.children')
        : this.i18n.t(
            `heir.${person.heir}.${count > 1 ? 'plural' : 'singular'}`,
          );
    return {
      key: `${person.heir}-${person.status}`,
      person,
      x,
      row,
      label: count > 1 ? `${name} ×${count}` : name,
      share: person.share ?? '',
      amount:
        person.amount !== undefined && count === 1
          ? amountFormat.format(person.amount)
          : '',
      each:
        person.each !== undefined
          ? this.i18n.t('diagram.each', {
              amount: amountFormat.format(person.each),
            })
          : '',
      status: person.status,
      group: count > 1 || person.heir === 'children',
    };
  }

  private placeRoot(x: number, row: number): PlacedNode {
    return {
      key: 'deceased',
      person: null,
      x,
      row,
      label: this.i18n.t('common.deceased'),
      share: '',
      amount: '',
      each: '',
      status: 'root',
      group: false,
    };
  }
}
