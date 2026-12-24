import { SITE_NAME, SITE_URL } from '../../core/seo/seo.constants';

export interface SocialProfile {
  label: string;
  handle: string;
  url: string;
}

export const AUTHOR = {
  name: 'Momin Imtiaz',
  role: 'Founder and author, Miraath Guide',
  email: 'contact@miraathguide.com',
  profilePath: '/about#author',
  /** 400px, used in structured data. */
  photo: '/images/author/momin-imtiaz.webp',
  /** 192px, for the 28-96px avatars on pages. */
  avatar: '/images/author/momin-imtiaz-192.webp',
  socials: [
    { label: 'Instagram', handle: '@momin_imtiaz_', url: 'https://www.instagram.com/momin_imtiaz_' },
    { label: 'YouTube', handle: '@momin_imtiaz', url: 'https://www.youtube.com/@momin_imtiaz' },
  ] satisfies SocialProfile[],
} as const;

/** Date the English content was last checked against the calculator's Hanafi rule set. */
export const CONTENT_REVIEWED_ON = '2026-12-18';

/** First-publication dates per content type (from the repository history). */
export const CONTENT_PUBLISHED_ON = {
  lessons: '2026-08-02',
  commonCases: '2026-08-12',
  guides: '2026-12-18',
} as const;

const ENGLISH_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "18 December 2026"; pass the locale's month names (byline.months) for a translated page. */
export function formatContentDate(isoDate: string, months: readonly string[] = ENGLISH_MONTHS): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const AUTHOR_ID = `${SITE_URL}/about#author`;

export function personSchema(): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': AUTHOR_ID,
    name: AUTHOR.name,
    jobTitle: AUTHOR.role,
    url: `${SITE_URL}${AUTHOR.profilePath}`,
    image: `${SITE_URL}${AUTHOR.photo}`,
    email: `mailto:${AUTHOR.email}`,
    sameAs: AUTHOR.socials.map((social) => social.url),
  };
}

export function organizationSchema(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.png`,
    email: AUTHOR.email,
    founder: { '@id': AUTHOR_ID },
    sameAs: AUTHOR.socials.map((social) => social.url),
  };
}

export interface ArticleSchemaInput {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  inLanguage?: string;
  about?: string[];
}

export function articleSchema(input: ArticleSchemaInput): Record<string, unknown> {
  const url = `${SITE_URL}${input.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    url,
    mainEntityOfPage: url,
    inLanguage: input.inLanguage ?? 'en',
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? CONTENT_REVIEWED_ON,
    author: personSchema(),
    publisher: organizationSchema(),
    ...(input.about ? { about: input.about.map((name) => ({ '@type': 'Thing', name })) } : {}),
  };
}

export interface Faq {
  question: string;
  answer: string;
}

export function faqSchema(faqs: readonly Faq[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}
