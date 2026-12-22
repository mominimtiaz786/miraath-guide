import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GlossaryTerm } from '../../../data/glossary/glossary-term.model';
import { AppIconComponent } from '../../icons/app-icon.component';
import { LocaleUrlService } from '../../../i18n/locale-url.service';
import { TranslationService } from '../../../i18n/translation.service';
import { LessonRepository } from '../../../data/lessons/lesson.repository';

@Component({
  selector: 'app-glossary-term-card',
  standalone: true,
  imports: [AppIconComponent, RouterLink],
  template: `
    <article class="term-card" [id]="term().id">
      <div class="icon-badge"><app-icon [name]="term().icon" [size]="20" /></div>
      <div class="text">
        <h3>
          {{ term().term }}
          @if (term().romanUrdu) {
            <span class="roman-urdu">({{ term().romanUrdu }})</span>
          }
        </h3>
        @if (term().arabic) {
          <p class="arabic"><bdi lang="ar">{{ term().arabic }}</bdi></p>
        }
        <p>{{ term().definition }}</p>
        @if (lessonTitle(); as title) {
          <a class="lesson-link" [routerLink]="localeUrl.localize('/learn/' + term().lessonSlug)">
            {{ i18n.t('glossaryPage.lessonLink', { title }) }}
          </a>
        }
      </div>
    </article>
  `,
  styles: [
    `
      .term-card {
        display: flex;
        gap: var(--space-4);
        background: var(--color-bg);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        padding: var(--space-5);
      }
      .icon-badge {
        flex-shrink: 0;
        width: 40px;
        height: 40px;
        border-radius: var(--radius-md);
        background: var(--color-green-soft-09);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      h3 {
        font-size: var(--fs-card-heading);
        font-weight: 600;
        margin-bottom: var(--space-1);
      }
      .roman-urdu {
        font-weight: 400;
        font-size: var(--fs-helper);
        color: var(--color-text-secondary);
      }
      p {
        margin: 0;
        color: var(--color-text-secondary);
        font-size: var(--fs-body);
      }
      .arabic {
        font-family: 'Noto Naskh Arabic', serif;
        font-size: var(--fs-body-lg);
        color: var(--color-text);
        margin-bottom: var(--space-2);
        text-align: start;
      }
      .lesson-link {
        display: inline-block;
        margin-top: var(--space-2);
        color: var(--color-primary);
        font-weight: 600;
        font-size: var(--fs-helper);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GlossaryTermCardComponent {
  readonly term = input.required<GlossaryTerm>();
  protected readonly localeUrl = inject(LocaleUrlService);
  protected readonly i18n = inject(TranslationService);
  private readonly lessons = inject(LessonRepository);
  /** The linked lesson's own title, so the anchor says where it goes. */
  protected readonly lessonTitle = computed(() => {
    const slug = this.term().lessonSlug;
    return slug ? (this.lessons.findBySlug(slug)?.title ?? null) : null;
  });
}
