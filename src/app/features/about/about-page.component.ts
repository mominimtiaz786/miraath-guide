import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { InfoBannerComponent } from '../../shared/components/info-banner/info-banner.component';
import { StructuredDataService } from '../../core/seo/structured-data.service';
import { SITE_URL } from '../../core/seo/seo.constants';
import { AUTHOR, organizationSchema, personSchema } from '../../data/site/author.data';
import { LocaleUrlService } from '../../i18n/locale-url.service';
import { TranslationService } from '../../i18n/translation.service';
import { RichTextComponent } from '../../shared/components/rich-text/rich-text.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [PageHeroComponent, InfoBannerComponent, RouterLink, RichTextComponent],
  templateUrl: './about-page.component.html',
  styleUrl: '../misc/misc-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPageComponent implements OnDestroy {
  protected readonly i18n = inject(TranslationService);
  protected readonly localeUrl = inject(LocaleUrlService);
  private readonly structuredData = inject(StructuredDataService);
  protected readonly author = AUTHOR;
  /** The "how content is checked" section is written in English only, like the homepage overview. */
  protected readonly isEnglish = () => this.i18n.locale() === 'en';
  protected readonly checkedItems = () => this.i18n.value<string[]>('aboutPage.checkedItems');

  constructor() {
    this.structuredData.set('about-page', {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      url: `${SITE_URL}${this.localeUrl.localize('/about')}`,
      mainEntity: personSchema(),
      publisher: organizationSchema(),
    });
  }

  ngOnDestroy(): void {
    this.structuredData.remove('about-page');
  }
}
