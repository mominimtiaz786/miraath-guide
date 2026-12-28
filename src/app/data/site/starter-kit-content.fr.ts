import { StarterKitContent } from './starter-kit-content';

export const STARTER_KIT_CONTENT_FR: StarterKitContent = {
  contentsHeading: 'Le contenu du guide PDF sur l’héritage islamique',
  contentsIntro:
    'Le guide est un cahier pratique A4 de 36 pages, rédigé en anglais simple. Lisez d’abord les pages 3 à 5, remplissez la fiche récapitulative du cas en page 26, puis passez directement à la partie qui correspond à votre situation. Vous n’avez pas besoin d’apprendre toutes les règles avant de commencer à rassembler les bons éléments.',
  contentsCaption: 'Sommaire du Family Inheritance Starter Kit',
  contentsHeaders: ['Partie', 'Pages', 'Ce qu’elle couvre'],
  contents: [
    { part: 'Premières démarches après un décès', pages: '3–5', covers: 'Le champ du guide, les premières démarches pratiques et l’ordre dans lequel une succession est établie' },
    { part: 'Ce qui fait partie de la succession', pages: '6–8', covers: 'La propriété des biens, les dettes, le mahr impayé et la limite du tiers pour un legs (wasiyyah)' },
    { part: 'Qui doit être inclus', pages: '9–12', covers: 'Dresser la liste des proches, sept erreurs courantes, les termes clés et l’utilisation du calculateur' },
    { part: 'Sept exemples pratiques', pages: '13–19', covers: "Des familles entièrement décrites, avec des fractions exactes et des montants en PKR, y compris le 'awl et le radd" },
    { part: 'Biens immobiliers et cas particuliers', pages: '20–23', covers: 'Quatre solutions pour une maison familiale, les loyers et les entreprises, plusieurs décès, les faits manquants et les donations' },
    { part: 'Se préparer au Pakistan', pages: '24', covers: 'Pourquoi un calcul de parts n’est pas un transfert de propriété, et la procédure officielle à évoquer avec un avocat' },
    { part: 'La réunion de famille', pages: '25', covers: 'Un ordre du jour de 45 minutes et un plan de sept jours pour s’organiser' },
    { part: 'Neuf fiches de travail', pages: '26–34', covers: 'Fiche récapitulative du cas, registre des proches, actifs, dettes, actif net successoral et notes de relecture' },
    { part: 'Sources', pages: '35–36', covers: 'Les fondements tirés du Coran et des hadiths, et des lectures complémentaires' },
  ],
  stagesHeading: 'Comment partager un héritage en islam : les cinq étapes du guide',
  stagesIntro:
    'Les parts ne sont calculées qu’une fois la succession elle-même clairement établie. Le guide suit cet ordre, qui est celui que les savants hanafites appliquent à toute succession :',
  stages: [
    { stage: 'Propriété et droits préalables', detail: 'Séparez ce que le défunt possédait réellement de ce qui appartient à d’autres, comme les bijoux d’un conjoint ou la part d’un associé.' },
    { stage: 'Frais funéraires', detail: 'Payez les frais raisonnables de préparation et d’inhumation. Les rassemblements et les dons ne sont pas automatiquement des frais de la succession.' },
    { stage: 'Dettes et obligations', detail: 'Payez les dettes vérifiées, y compris le mahr impayé d’une épouse lorsqu’il est dû.' },
    { stage: 'Une wasiyyah valide', detail: 'Exécutez un legs dans la limite du tiers de ce qui reste, en faveur d’une personne qui n’est pas héritière.' },
    { stage: 'Parts d’héritage', detail: 'Partagez l’actif net successoral entre les héritiers, puis effectuez le transfert légal.' },
  ],
  stagesAfter:
    'Si les dettes risquent de dépasser les actifs, ou si la propriété d’un bien est contestée, le guide vous indique de vous arrêter et de demander conseil avant toute distribution.',
  examplesHeading: 'Les sept exemples pratiques',
  examplesIntro:
    'Chaque exemple présente la famille, l’actif net successoral en PKR et chaque part sous forme de fraction et de montant, afin que vous puissiez vérifier vous-même les calculs.',
  examples: [
    { title: 'Épouse, fils et fille', point: 'Comment le reliquat passe aux enfants, un fils prenant le double de la part d’une fille.', caseSlug: 'wife-son-daughter', caseLabel: 'Cas épouse, fils et fille' },
    { title: 'Épouse, parents et enfants', point: 'Comment des parents vivants réduisent ce qui reste pour les enfants.' },
    { title: 'Une fille et les deux parents', point: 'Comment le père peut prendre une part fixe et le reliquat.', caseSlug: 'parents-one-daughter', caseLabel: 'Cas des parents et d’une fille' },
    { title: 'Épouse et les deux parents', point: 'L’un des deux cas particuliers du conjoint avec les parents (Umariyyatayn).', caseSlug: 'wife-and-both-parents', caseLabel: 'Cas des Umariyyatayn' },
    { title: 'Quand les parts fixes dépassent 100%', point: "Comment le 'awl réduit chaque part proportionnellement.", caseSlug: 'awl-example', caseLabel: "Exemple pratique de 'awl" },
    { title: 'Quand il reste quelque chose', point: 'Comment le radd rend le reliquat aux parents par le sang.', caseSlug: 'radd-example', caseLabel: 'Exemple pratique de radd' },
    { title: 'Une maison familiale en copropriété', point: 'Pourquoi les parts ne s’appliquent qu’à la part du défunt dans la maison.' },
  ],
  audienceHeading: 'À qui s’adresse le guide',
  audienceBody:
    'Aux familles qui viennent de perdre un proche et doivent savoir quoi faire en premier, aux héritiers qui veulent comprendre leur part avant une discussion familiale, et à toute personne qui prépare des questions pour un savant ou un avocat. Il est particulièrement utile lorsque la succession comprend une maison familiale, un terrain, des revenus locatifs ou une entreprise, car les pages 20 à 23 expliquent les options pour les partager équitablement.',
};
