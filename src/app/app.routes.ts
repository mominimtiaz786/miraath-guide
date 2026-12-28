import { Routes } from '@angular/router';
import { calculatorProgressGuard } from './core/guards/calculator-progress.guard';
import { releasedPageGuard } from './core/guards/released.guard';
import { PREFIXED_LOCALE_CODES } from './i18n/config/locale.config';

const publicRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home-page.component').then((m) => m.HomePageComponent),
    data: { seoKey: 'home', canonicalPath: '/' },
  },
  {
    path: 'calculator',
    loadComponent: () =>
      import('./features/calculator/pages/calculator-intro-page.component').then((m) => m.CalculatorIntroPageComponent),
    data: { seoKey: 'calculator', canonicalPath: '/calculator' },
  },
  {
    path: 'calculator/wizard',
    loadComponent: () =>
      import('./features/calculator/pages/wizard-page.component').then((m) => m.WizardPageComponent),
    data: { seoKey: 'calculatorWizard', canonicalPath: '/calculator/wizard' },
  },
  {
    path: 'calculator/review',
    loadComponent: () =>
      import('./features/calculator/pages/review-page.component').then((m) => m.ReviewPageComponent),
    canActivate: [calculatorProgressGuard],
    data: { seoKey: 'calculatorReview', canonicalPath: '/calculator/review' },
  },
  {
    path: 'calculator/results',
    loadComponent: () =>
      import('./features/calculator/pages/results-page.component').then((m) => m.ResultsPageComponent),
    canActivate: [calculatorProgressGuard],
    data: { seoKey: 'calculatorResults', canonicalPath: '/calculator/results' },
  },
  {
    path: 'common-cases',
    canMatch: [releasedPageGuard],
    loadComponent: () =>
      import('./features/common-cases/pages/common-cases-list-page.component').then(
        (m) => m.CommonCasesListPageComponent,
      ),
    data: { seoKey: 'commonCases', canonicalPath: '/common-cases' },
  },
  {
    path: 'common-cases/:slug',
    canMatch: [releasedPageGuard],
    loadComponent: () =>
      import('./features/common-cases/pages/common-case-detail-page.component').then(
        (m) => m.CommonCaseDetailPageComponent,
      ),
  },
  {
    path: 'learn',
    canMatch: [releasedPageGuard],
    loadComponent: () =>
      import('./features/learn/pages/learn-landing-page.component').then((m) => m.LearnLandingPageComponent),
    data: { seoKey: 'learn', canonicalPath: '/learn' },
  },
  {
    path: 'learn/:slug',
    canMatch: [releasedPageGuard],
    loadComponent: () =>
      import('./features/learn/pages/lesson-detail-page.component').then((m) => m.LessonDetailPageComponent),
  },
  {
    path: 'methodology',
    loadComponent: () => import('./features/methodology/methodology-page.component').then((m) => m.MethodologyPageComponent),
    data: { seoKey: 'methodology', canonicalPath: '/methodology' },
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about-page.component').then((m) => m.AboutPageComponent),
    data: { seoKey: 'about', canonicalPath: '/about' },
  },
  {
    path: 'glossary',
    loadComponent: () => import('./features/glossary/glossary-page.component').then((m) => m.GlossaryPageComponent),
    data: { seoKey: 'glossary', canonicalPath: '/glossary' },
  },
  {
    path: 'inheritance-guide',
    loadComponent: () =>
      import('./features/inheritance-guide/inheritance-guide-page.component').then(
        (m) => m.InheritanceGuidePageComponent,
      ),
    data: { seoKey: 'inheritanceGuide', canonicalPath: '/inheritance-guide' },
  },
  {
    path: 'guides',
    canMatch: [releasedPageGuard],
    loadComponent: () => import('./features/guides/guides-list-page.component').then((m) => m.GuidesListPageComponent),
    // Content was English-only when this page launched: it stays out of any future hreflang set.
    data: { seoKey: 'guides', canonicalPath: '/guides', englishOnly: true },
  },
  {
    path: 'guides/:slug',
    canMatch: [releasedPageGuard],
    loadComponent: () => import('./features/guides/guide-detail-page.component').then((m) => m.GuideDetailPageComponent),
  },
  {
    path: 'sources',
    loadComponent: () => import('./features/sources/sources-page.component').then((m) => m.SourcesPageComponent),
    // Content was English-only when this page launched: it stays out of any future hreflang set.
    data: { seoKey: 'sources', canonicalPath: '/sources', englishOnly: true },
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact-page.component').then((m) => m.ContactPageComponent),
    // Content was English-only when this page launched: it stays out of any future hreflang set.
    data: { seoKey: 'contact', canonicalPath: '/contact', englishOnly: true },
  },
  {
    path: 'privacy',
    loadComponent: () => import('./features/misc/privacy-page.component').then((m) => m.PrivacyPageComponent),
    data: { seoKey: 'privacy', canonicalPath: '/privacy' },
  },
  {
    path: 'disclaimer',
    loadComponent: () => import('./features/misc/disclaimer-page.component').then((m) => m.DisclaimerPageComponent),
    data: { seoKey: 'disclaimer', canonicalPath: '/disclaimer' },
  },
  {
    path: '404',
    loadComponent: () => import('./features/misc/not-found-page.component').then((m) => m.NotFoundPageComponent),
    data: { seoKey: 'notFound', canonicalPath: '/404' },
  },
];

const notFoundRoute: Routes[number] = {
  path: '**',
  loadComponent: () => import('./features/misc/not-found-page.component').then((m) => m.NotFoundPageComponent),
  data: { seoKey: 'notFound', canonicalPath: '/404' },
};

const localizedRoutes: Routes = PREFIXED_LOCALE_CODES.map((locale) => ({
  path: locale,
  children: [...publicRoutes, notFoundRoute],
}));

export const routes: Routes = [
  ...publicRoutes,
  ...localizedRoutes,
  notFoundRoute,
];
