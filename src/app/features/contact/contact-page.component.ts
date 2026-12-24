import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { StructuredDataService } from '../../core/seo/structured-data.service';
import { SITE_URL } from '../../core/seo/seo.constants';
import { AUTHOR, organizationSchema } from '../../data/site/author.data';
import { TranslationService } from '../../i18n/translation.service';
import { RichTextComponent } from '../../shared/components/rich-text/rich-text.component';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [PageHeroComponent, RichTextComponent],
  templateUrl: './contact-page.component.html',
  styleUrl: '../misc/misc-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPageComponent implements OnDestroy {
  private readonly structuredData = inject(StructuredDataService);
  protected readonly author = AUTHOR;
  protected readonly i18n = inject(TranslationService);
  protected readonly reportItems = () => this.i18n.value<string[]>('contactPage.reportItems');

  constructor() {
    this.structuredData.set('contact-page', {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      url: `${SITE_URL}/contact`,
      about: organizationSchema(),
    });
  }

  ngOnDestroy(): void {
    this.structuredData.remove('contact-page');
  }
}
