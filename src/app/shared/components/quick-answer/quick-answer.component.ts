import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** The 2-3 sentence direct answer placed right under the H1. */
@Component({
  selector: 'app-quick-answer',
  standalone: true,
  template: `
    <aside class="quick-answer" aria-label="Short answer">
      <p class="quick-label">Short answer</p>
      <p>{{ text() }}</p>
    </aside>
  `,
  styles: `
    .quick-answer {
      border-inline-start: 4px solid var(--color-primary);
      background: var(--color-bg-green-tint);
      border-radius: var(--radius-md);
      padding: var(--space-4) var(--space-5);
    }
    p {
      margin: 0;
      font-size: var(--fs-body-lg);
    }
    .quick-label {
      font-size: var(--fs-eyebrow);
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--color-primary);
      margin-bottom: var(--space-2);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuickAnswerComponent {
  readonly text = input.required<string>();
}
