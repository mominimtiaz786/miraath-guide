import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { TranslationService } from '../../../i18n/translation.service';

/** The 2-3 sentence direct answer placed right under the H1. */
@Component({
  selector: 'app-quick-answer',
  standalone: true,
  template: `
    <aside class="quick-answer" [attr.aria-label]="i18n.t('common.shortAnswer')">
      <p class="quick-label">{{ i18n.t('common.shortAnswer') }}</p>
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
  protected readonly i18n = inject(TranslationService);
  readonly text = input.required<string>();
}
