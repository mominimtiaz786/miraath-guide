import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppIconComponent } from '../../shared/icons/app-icon.component';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { SeoService } from '../../core/seo/seo.service';
import { GUIDES } from '../../data/guides/guides.data';
import { LocaleUrlService } from '../../i18n/locale-url.service';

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
  protected readonly localeUrl = inject(LocaleUrlService);
  protected readonly guides = GUIDES;

  constructor() {
    inject(SeoService).update({
      title: 'Islamic Inheritance Guides | Miraath Guide',
      description:
        "Guides to the wife's share, a daughter's share, inheritance with no children, and how brothers and sisters share property in Islam.",
      canonicalPath: '/guides',
      englishOnly: true,
    });
  }
}
