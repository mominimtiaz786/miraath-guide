import { EN_SEO } from './en.seo';
import { SeoDictionary } from './seo.types';

export const FR_SEO: SeoDictionary = {
  home: {
    title: "Calculateur d'héritage islamique | Miraath Guide",
    description: "Calculez les parts d'héritage islamique avec Miraath Guide, un outil éducatif fondé sur les principes de l'Ilm al-Faraid.",
    keywords: ['calculateur héritage islamique', 'succession islamique', 'partage héritage islam'],
  },
  calculator: { title: "Calculateur de succession islamique - parts des héritiers | Miraath Guide", description: 'Estimez les parts des héritiers admissibles et comprenez comment le calcul a été établi.' },
  calculatorWizard: { title: "Assistant de calcul d'héritage | Miraath Guide", description: 'Répondez à des questions guidées pour calculer les parts de votre situation familiale.', robots: 'noindex, follow' },
  calculatorReview: { title: 'Réviser vos réponses | Miraath Guide', description: 'Vérifiez les détails familiaux avant de calculer les parts.', robots: 'noindex, follow' },
  calculatorResults: { title: "Résultats du calcul d'héritage | Miraath Guide", description: 'Voyez qui hérite, qui est exclu et les parts exactes.', robots: 'noindex, follow' },
  commonCases: { title: "Cas courants d'héritage islamique | Miraath Guide", description: 'Explorez des scénarios courants avec conjoints, parents, fils, filles et autres héritiers.' },
  learn: { title: "Apprendre l'héritage islamique et l'Ilm al-Faraid | Miraath Guide", description: 'Apprenez les bases, les parts coraniques, Hajb, Awl, Radd et les principes des Faraid.' },
  methodology: { title: "Méthode de calcul de l'héritage islamique | Miraath Guide", description: 'Consultez la méthode hanafite, les hypothèses et les limites éducatives utilisées par Miraath Guide.' },
  about: { title: 'À propos de Miraath Guide | Calculateur islamique', description: 'Découvrez Miraath Guide, un calculateur éducatif conçu pour rendre les Faraid plus clairs.' },
  glossary: { title: 'Glossaire des Faraid | Miraath Guide', description: 'Glossaire des termes Hajb, Kalalah, Awl, Radd et autres notions de succession islamique.' },
  inheritanceGuide: {
    title: 'Kit gratuit sur l’héritage familial (PDF en anglais) | Miraath Guide',
    description:
      'Téléchargez le cahier gratuit de Miraath Guide sur l’héritage familial : exemples hanafites, listes de contrôle de la succession et fiches pratiques pour préparer la suite. PDF en anglais.',
    ogImage: '/images/inheritance-guide/starter-kit-cover.jpg',
  },
  privacy: { title: 'Politique de confidentialité | Miraath Guide', description: 'Découvrez comment Miraath Guide traite vos données : pas de compte, calculs dans votre navigateur.', robots: 'noindex, follow' },
  disclaimer: { title: 'Avertissement | Miraath Guide', description: 'Limites importantes à lire avant de vous appuyer sur un résultat de Miraath Guide.', robots: 'noindex, follow' },
  notFound: { title: 'Page introuvable | Miraath Guide', description: 'La page recherchée a peut-être été déplacée ou n’existe plus.', robots: 'noindex, follow' },
  // Placeholders until translated: scripts/check-translations.mjs fails while these equal English.
  guides: EN_SEO.guides,
  guideNotFound: EN_SEO.guideNotFound,
  sources: EN_SEO.sources,
  contact: EN_SEO.contact,
};
