import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppIconComponent } from '../../shared/icons/app-icon.component';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { SeoService } from '../../core/seo/seo.service';
import { GUIDES } from '../../data/guides/guides.data';
import { LocaleUrlService } from '../../i18n/locale-url.service';
import { isPathReleased } from '../../data/release/release';

@Component({
  selector: 'app-guides-list-page',
  standalone: true,
  imports: [RouterLink, AppIconComponent, PageHeroComponent],
  template: `
    <app-page-hero
      eyebrow="INHERITANCE GUIDES"
      heading="Islamic inheritance guides"
      body="Clear answers to the questions families ask most, with the Qur'anic basis and worked examples in real amounts."
    ></app-page-hero>
    <div class="detail">
      <section class="guide-section">
        <h2>Inheritance in Islam for women</h2>
        <p>
          The Qur'an gives women a fixed share in their own right (An-Nisa 4:7). A wife inherits 1/8 of her husband's
          estate if he leaves children and 1/4 if he does not. A daughter alone inherits 1/2, two or more daughters share
          2/3, and with a son each daughter takes half of each son's share. A mother takes 1/6 or 1/3, a full sister 1/2 or
          2/3 when there is no closer heir, and maternal sisters share equally with maternal brothers.
        </p>
        <p>
          Each guide below answers one of the questions families ask most, with the Qur'anic basis, worked examples in real
          amounts and the cases that need a scholar. To work out the shares for your own family, use the
          <a [routerLink]="localeUrl.localize('/')">Islamic inheritance calculator</a>; for unfamiliar terms, see the
          <a [routerLink]="localeUrl.localize('/glossary')">Faraid glossary</a>.
        </p>
        @if (released('/learn/foundations-of-inheritance')) {
        <p>
          The guides assume the basic rules. If Faraid is new to you, start with the lesson on the
          <a [routerLink]="localeUrl.localize('/learn/foundations-of-inheritance')">rules of inheritance in Islam</a>: it
          explains who can inherit, what is paid from the estate before anyone else, and why some relatives take a fixed
          fraction while others take what is left. The other
          <a [routerLink]="localeUrl.localize('/learn')">Faraid lessons</a> then take each step in turn.
        </p>
        }
        @if (released('/common-cases')) {
        <p>
          The guides answer a question across every family situation. If you would rather see one family worked through from
          start to finish, with each step and amount, the
          <a [routerLink]="localeUrl.localize('/common-cases')">worked inheritance cases</a> do that.
        </p>
        }
      </section>
      <ul class="guide-list">
        @for (guide of guides; track guide.slug) {
          <li>
            <a class="guide-card" [routerLink]="localeUrl.localize('/guides/' + guide.slug)">
              <h2>{{ guide.title }}</h2>
              <p>{{ guide.summary }}</p>
              <span class="read-more">Read the guide <app-icon name="ArrowRight" [size]="16" /></span>
            </a>
          </li>
        }
      </ul>
    </div>
  `,
  styleUrl: './guides.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuidesListPageComponent {
  protected readonly released = isPathReleased;
  protected readonly localeUrl = inject(LocaleUrlService);
  protected readonly guides = GUIDES;

  constructor() {
    inject(SeoService).update({
      title: 'Islamic Inheritance Guides for Women and Families | Miraath Guide',
      description:
        "Plain-English guides to inheritance in Islam: the wife's and daughter's shares, women's rights, inheritance with no children, and worked examples.",
      canonicalPath: '/guides',
      englishOnly: true,
    });
  }
}
