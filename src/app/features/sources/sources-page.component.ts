import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { QuranReferenceCardComponent } from '../../shared/components/quran-reference-card/quran-reference-card.component';
import { AuthorBylineComponent } from '../../shared/components/author-byline/author-byline.component';
import { SeoService } from '../../core/seo/seo.service';
import { StructuredDataService } from '../../core/seo/structured-data.service';
import { SOURCE_REFERENCES } from '../../data/sources/sources.data';
import { CONTENT_PUBLISHED_ON, articleSchema } from '../../data/site/author.data';
import { LocaleUrlService } from '../../i18n/locale-url.service';

interface ReferenceEntry {
  title: string;
  detail: string;
  usedFor: string;
  url?: string;
}

@Component({
  selector: 'app-sources-page',
  standalone: true,
  imports: [PageHeroComponent, QuranReferenceCardComponent, AuthorBylineComponent, RouterLink],
  templateUrl: './sources-page.component.html',
  styleUrl: '../misc/misc-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SourcesPageComponent implements OnDestroy {
  protected readonly localeUrl = inject(LocaleUrlService);
  private readonly structuredData = inject(StructuredDataService);

  protected readonly quranSources = ['quran-4-11', 'quran-4-12', 'quran-4-176'].map((id) => SOURCE_REFERENCES[id]);

  protected readonly otherVerses: ReferenceEntry[] = [
    {
      title: "Qur'an 4:7",
      url: 'https://quran.com/4/7',
      detail: 'For men is a share of what parents and close relatives leave, and for women is a share of what parents and close relatives leave, whether it is little or much: an obligatory share.',
      usedFor: 'The principle that women inherit as a right, which is why the calculator never treats a daughter, wife, mother or sister as optional.',
    },
    {
      title: "Qur'an 4:13-14",
      url: 'https://quran.com/4/13-14',
      detail: 'The verses that close the inheritance passage, calling the shares the limits set by Allah.',
      usedFor: 'Why the fixed shares cannot be changed by family agreement or by a will.',
    },
    {
      title: "Qur'an 33:4-5",
      url: 'https://quran.com/33/4-5',
      detail: 'Adopted children are to be called by the names of their biological fathers.',
      usedFor: 'Why an adopted child is not an heir. A person may still leave an adopted child up to one-third of the estate by bequest.',
    },
  ];

  protected readonly hadith: ReferenceEntry[] = [
    {
      title: 'Sahih al-Bukhari 6732',
      url: 'https://sunnah.com/bukhari:6732',
      detail: SOURCE_REFERENCES['bukhari-6732'].translation,
      usedFor: 'The residuary (asabah) order: after the fixed shares, the remainder goes to the nearest male relative through the male line.',
    },
    {
      title: "Sahih al-Bukhari, Book of Wills: the hadith of Sa'd ibn Abi Waqqas",
      detail: "The Prophet (peace be upon him) allowed Sa'd to bequeath one-third of his wealth and said that one-third is a lot.",
      usedFor: 'The one-third ceiling on a bequest (wasiyyah), applied before the Faraid shares.',
    },
    {
      title: 'Sunan Abi Dawud and Jami\' al-Tirmidhi, Book of Wills: "No bequest for an heir"',
      detail: 'A bequest may not be made to someone who already inherits a fixed or residuary share.',
      usedFor: 'Why a will cannot increase an heir\'s share. In the Hanafi school such a bequest only takes effect if the other adult heirs consent after the death.',
    },
    {
      title: 'Sahih al-Bukhari and Sahih Muslim: "A Muslim does not inherit from a disbeliever, nor a disbeliever from a Muslim"',
      detail: 'Difference of religion prevents inheritance in both directions.',
      usedFor: 'One of the impediments (mawani) to inheritance. The calculator assumes every heir you enter is eligible and does not test impediments.',
    },
    {
      title: "Sunan Abi Dawud, Book of Inheritance: the report of al-Mughirah ibn Shu'bah",
      detail: 'Abu Bakr gave the grandmother one-sixth after al-Mughirah and Muhammad ibn Maslamah testified that the Prophet (peace be upon him) had done so.',
      usedFor: "The grandmother's 1/6, shared between eligible grandmothers.",
    },
  ];

  protected readonly classicalWorks: ReferenceEntry[] = [
    {
      title: 'Al-Sirajiyyah (al-Faraid al-Sirajiyyah), Siraj al-Din al-Sajawandi',
      detail: 'The standard Hanafi textbook of inheritance, taught in madrasas across South Asia and the Arab world for centuries.',
      usedFor: 'The order of heirs, the blocking (hajb) rules, Awl, Radd and the case structure the calculator follows.',
    },
    {
      title: 'Al-Sharifiyyah, al-Sayyid al-Sharif al-Jurjani',
      detail: 'The classical commentary on al-Sirajiyyah.',
      usedFor: 'Explanations of the harder cases, including Umariyyatayn and the sisters who become residuary with daughters.',
    },
    {
      title: "Radd al-Muhtar 'ala al-Durr al-Mukhtar (Hashiyat Ibn 'Abidin), Book of Inheritance",
      detail: "The most relied-upon late Hanafi reference work, by Ibn 'Abidin al-Shami.",
      usedFor: 'The positions the Hanafi school gives fatwa on, such as the paternal grandfather excluding all siblings.',
    },
  ];

  constructor() {
    const seo = inject(SeoService);
    const description =
      "The Qur'anic verses, hadith and classical Hanafi works behind Miraath Guide's inheritance rules, and what each one is used for in the calculator.";
    seo.update({
      title: 'Sources for Islamic Inheritance Rules | Miraath Guide',
      description,
      canonicalPath: '/sources',
      englishOnly: true,
    });
    this.structuredData.set(
      'sources-article',
      articleSchema({
        headline: 'Sources behind the Miraath Guide inheritance rules',
        description,
        path: '/sources',
        datePublished: CONTENT_PUBLISHED_ON.guides,
      }),
    );
  }

  ngOnDestroy(): void {
    this.structuredData.remove('sources-article');
  }
}
