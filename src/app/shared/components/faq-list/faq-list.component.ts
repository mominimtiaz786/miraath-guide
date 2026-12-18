import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Faq } from '../../../data/site/author.data';

@Component({
  selector: 'app-faq-list',
  standalone: true,
  template: `
    <section class="faq" [attr.aria-labelledby]="headingId()">
      <h2 [id]="headingId()">{{ heading() }}</h2>
      @for (faq of faqs(); track faq.question) {
        <div class="faq-item">
          <h3>{{ faq.question }}</h3>
          <p>{{ faq.answer }}</p>
        </div>
      }
    </section>
  `,
  styles: `
    .faq {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }
    h2 {
      font-size: var(--fs-section-heading);
      margin: 0;
    }
    .faq-item {
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      background: var(--color-surface);
      padding: var(--space-4) var(--space-5);
    }
    h3 {
      font-size: var(--fs-body-lg);
      margin: 0 0 var(--space-2);
    }
    p {
      margin: 0;
      color: var(--color-text-secondary);
      font-size: var(--fs-body);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqListComponent {
  readonly faqs = input.required<readonly Faq[]>();
  readonly heading = input('Frequently asked questions');
  readonly headingId = input('faq-heading');
}
