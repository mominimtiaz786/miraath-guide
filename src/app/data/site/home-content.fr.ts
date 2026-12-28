import { HomeContent } from './home-content';

export const HOME_CONTENT_FR: HomeContent = {
  overview: {
    heading: 'Comment l’héritage est partagé en islam',
    intro:
      'L’héritage islamique (Faraid) répartit ce que laisse un musulman selon des parts fixées dans le Coran, dans la sourate An-Nisa, aux [versets 11 et 12](https://quran.com/4/11-12) et au [verset 176](https://quran.com/4/176), et expliquées dans la Sunna. Les conjoints, les parents et les filles reçoivent des fractions fixes comme 1/8, 1/6 ou 1/2. Ce qui reste revient au parent de sexe masculin le plus proche, généralement un fils, et chaque fille reçoit la moitié de ce que reçoit chaque fils.',
    paidHeading: 'Ce qui est payé avant le partage de la succession',
    paidSteps: [
      'Les frais funéraires et d’inhumation, dans une mesure modérée.',
      'Toutes les dettes, y compris le mahr (dot) impayé d’une épouse, les prêts et les factures impayées.',
      'Tout legs (wasiyyah) fait par le défunt, dans la limite du tiers de ce qui reste. Un legs à un héritier, ou tout ce qui dépasse le tiers, n’est valable que si les autres héritiers majeurs y consentent après le décès.',
    ],
    paidAfter:
      'Seul le montant qui reste après ces trois étapes est hérité. Saisissez ce montant net dans le calculateur, ou laissez-le de côté pour ne voir que les fractions et les pourcentages.',
    sharesHeading: 'Qui reçoit une part fixe et qui prend le reste',
    sharesBody:
      'Les proches parents comme le conjoint, les parents et les filles reçoivent des fractions fixes. Ce qui reste revient au parent de sexe masculin le plus proche par la lignée paternelle, généralement un fils, chaque fille recevant la moitié de la part de chaque fils. Les parents plus proches excluent les plus éloignés : un fils, par exemple, exclut les frères et sœurs du défunt, et un père exclut le grand-père.',
    shareTableCaption: 'Les principales parts de l’héritage islamique (école hanafite)',
    shareTableHeaders: ['Héritier', 'Part', 'Quand'],
    adjustHeading: 'Quand les fractions ne tombent pas juste',
    adjustBody:
      "Comme chaque part est fixée indépendamment, leur total dépasse parfois la succession entière. Chaque part fixe est alors réduite proportionnellement, selon une règle appelée ['awl](/learn/awl). Lorsque leur total est inférieur et qu’il n’existe aucun héritier résiduaire, le surplus est rendu aux parents par le sang, selon une règle appelée [radd](/learn/radd). Le calculateur applique les deux automatiquement et montre le détail du calcul.",
    exampleHeading: 'Exemple pratique : un mari laisse une épouse, un fils et une fille',
    exampleBody:
      'L’épouse reçoit 1/8 parce que son mari a laissé des enfants. Les 7/8 restants vont aux enfants, le fils prenant deux parts pour chaque part de la fille. La part du fils est donc de 7/12 et celle de la fille de 7/24. Les fractions totalisent exactement la succession entière.',
    exampleCaption: 'Parts d’un actif net successoral de PKR 12,000,000 (ou £240,000)',
    exampleHeaders: ['Héritier', 'Part', 'Pourcentage', 'PKR 12,000,000', '£240,000'],
    exampleAfter:
      'Si la mère du mari était encore en vie, elle prendrait 1/6 et les enfants se partageraient ce qui reste après les parts de l’épouse et de la mère.',
    exampleCaseLink: 'Le [cas épouse, fils et fille](/common-cases/wife-son-daughter) détaille chaque étape.',
    howToHeading: 'Comment utiliser le calculateur',
    howToBody:
      'Indiquez le sexe du défunt, puis répondez par oui ou par non et donnez le nombre de proches survivants. Les questions s’adaptent au fur et à mesure : si vous indiquez que le père est vivant, on ne vous interrogera pas sur le grand-père ni sur les frères et sœurs, car il les exclut. Ajoutez la valeur de l’actif net successoral si vous voulez des montants en plus des fractions. À la fin, vous voyez la fraction, le pourcentage et le montant de chaque héritier, qui est exclu et pourquoi, ainsi que le fondement coranique ou le hadith de chaque part. Vous pouvez télécharger le résultat au format PDF.',
    coversHeading: 'Ce que couvre ce calculateur d’héritage selon la charia',
    coversBody:
      "Le calculateur suit l’école hanafite, que suivent la plupart des musulmans du Pakistan, de l’Inde, du Bangladesh, de Turquie et d’Asie centrale. La plupart des résultats sont identiques dans les quatre écoles sunnites ; elles divergent dans quelques cas, comme celui d’un grand-père en présence de frères et sœurs. Les règles chiites (jafarites) diffèrent plus largement et ne sont pas couvertes. Il traite les conjoints (jusqu’à quatre épouses), les enfants et les petits-enfants par les fils, les parents et les grands-parents, les frères et sœurs germains, consanguins et utérins, les neveux, les oncles et les cousins, et applique automatiquement l’exclusion, le 'awl et le radd.",
    scholarHeading: 'Les cas à soumettre à un savant',
    scholarBody:
      'Un enfant à naître, un héritier disparu, des proches morts ensemble sans ordre de décès établi, un mariage ou un divorce contesté, ou des héritiers d’une autre religion : tous ces cas exigent la décision d’un savant. Utilisez le calculateur pour comprendre les parts, puis faites confirmer tout partage réel par un savant qualifié.',
    guidesHeading: 'Guides sur les questions courantes',
  },
  shareTable: [
    { heir: 'Mari', share: '1/2 ou 1/4', when: '1/4 si l’épouse a laissé un enfant ou un enfant d’un fils' },
    { heir: 'Épouse (ou épouses ensemble)', share: '1/4 ou 1/8', when: '1/8 si le mari a laissé un enfant ou un enfant d’un fils ; les coépouses se partagent une seule part' },
    { heir: 'Fils', share: 'Reliquat', when: 'Prend ce qui reste après les parts fixes, soit le double de la part de chaque fille' },
    { heir: 'Fille', share: '1/2, 2/3 ou reliquat', when: '1/2 seule, 2/3 partagés entre deux filles ou plus, ou la moitié de la part d’un fils lorsqu’il y a un fils' },
    { heir: 'Mère', share: '1/6 ou 1/3', when: '1/6 s’il y a un enfant ou deux frères et sœurs ou plus ; 1/3 du reliquat avec un conjoint et le père' },
    { heir: 'Père', share: '1/6, 1/6 + reliquat, ou reliquat', when: 'Dépend de la présence d’un fils, de filles seulement, ou de l’absence d’enfant survivant' },
    { heir: 'Grand-mère', share: '1/6', when: 'Seulement si la mère est décédée ; deux grands-mères se la partagent' },
    { heir: 'Sœur germaine', share: '1/2, 2/3 ou reliquat', when: 'Seulement s’il n’y a ni fils, ni père, ni grand-père paternel' },
    { heir: 'Frères et sœurs utérins', share: '1/6 ou 1/3', when: 'Seulement s’il n’y a ni enfant, ni père, ni grand-père ; hommes et femmes partagent à parts égales' },
  ],
  workedExample: [
    { heir: 'Épouse', fraction: '1/8', percent: '12.5%', pkr: 'PKR 1,500,000', gbp: '£30,000' },
    { heir: 'Fils', fraction: '7/12', percent: '58.33%', pkr: 'PKR 7,000,000', gbp: '£140,000' },
    { heir: 'Fille', fraction: '7/24', percent: '29.17%', pkr: 'PKR 3,500,000', gbp: '£70,000' },
  ],
  faqs: [
    {
      question: 'Comment l’héritage est-il partagé en islam ?',
      answer:
        'On paie d’abord les frais funéraires, les dettes et tout legs dans la limite du tiers. Le reste est partagé entre les héritiers : les conjoints, les parents, les filles et quelques autres reçoivent des fractions fixes établies dans le Coran, et ce qui reste revient au parent de sexe masculin le plus proche, généralement un fils. Les fils reçoivent le double de la part des filles.',
    },
    {
      question: 'Comment calculer un héritage selon l’islam ?',
      answer:
        "1. Payez les frais funéraires, toutes les dettes et tout legs dans la limite du tiers. 2. Dressez la liste des proches survivants. 3. Retirez toute personne exclue par un parent plus proche, comme les frères lorsqu’il y a un fils. 4. Attribuez les parts fixes au conjoint, aux parents, aux filles et aux autres héritiers à part fixe. 5. Donnez ce qui reste au parent de sexe masculin le plus proche, généralement un fils, chaque fille prenant la moitié de la part d’un fils. Si le total des parts fixes est supérieur ou inférieur à la succession, le 'awl ou le radd les ajuste.",
    },
    {
      question: 'Quels sont les pourcentages de l’héritage en islam ?',
      answer:
        'Les parts fixes du Coran sont 1/2 (50%), 1/4 (25%), 1/8 (12.5%), 2/3 (environ 66.7%), 1/3 (environ 33.3%) et 1/6 (environ 16.7%). Par exemple, une épouse reçoit 12.5% si son mari a laissé des enfants et 25% sinon, un mari 25% ou 50%, une fille seule 50%, et chaque parent au moins 16.7% lorsqu’il y a des enfants. Les fils et les autres héritiers résiduaires prennent le pourcentage qui reste.',
    },
    {
      question: 'Quelle est la part de l’épouse dans les biens de son mari après son décès ?',
      answer:
        'Un huitième s’il a laissé un enfant, et un quart s’il n’en a pas laissé. Deux épouses ou plus se partagent cette part à égalité. Tout mahr impayé est une dette : il lui est donc versé en totalité avant le partage de la succession, en plus de sa part.',
    },
    {
      question: 'Quelle est la part du mari dans les biens de son épouse ?',
      answer:
        'La moitié si elle n’a laissé aucun enfant, et un quart si elle en a laissé. Son mahr et tout ce qu’elle possédait en son propre nom font partie de sa succession.',
    },
    {
      question: 'Quelle est la part d’une fille dans les biens de son père ?',
      answer:
        'Une fille seule prend la moitié, deux filles ou plus se partagent les deux tiers, et en présence d’un fils, chaque fille prend la moitié de ce que prend chaque fils. Le mariage, ou le trousseau qu’on lui a donné à son mariage, ne réduit pas sa part.',
    },
    {
      question: 'Qui hérite si le défunt n’avait pas d’enfant ?',
      answer:
        'La part du conjoint passe à 1/2 (mari) ou à 1/4 (épouse), la mère prend 1/3 ou 1/6, et le père prend le reste. Si le père est lui aussi décédé, les frères et sœurs héritent.',
    },
    {
      question: 'Les petits-enfants héritent-ils si leur parent est décédé avant ?',
      answer:
        'Selon les règles hanafites, les enfants d’un fils n’héritent que si le défunt n’a laissé aucun fils, et les enfants d’une fille n’héritent que dans de rares cas où il n’existe aucun héritier plus proche. La Muslim Family Laws Ordinance de 1961 du Pakistan (article 4) donne aux petits-enfants orphelins la part de leur parent ; le calculateur suit la règle hanafite classique : consultez donc un avocat pour une revendication juridique au Pakistan. Un grand-parent peut aussi leur léguer jusqu’au tiers par testament.',
    },
    {
      question: 'Puis-je calculer les parts d’une maison, d’un terrain ou d’or ?',
      answer:
        'Oui. Saisissez sa valeur comme montant de la succession. Les parts sont des fractions : elles s’appliquent donc à n’importe quel bien. Les héritiers peuvent le vendre et partager l’argent, le conserver en indivision dans ces proportions, ou convenir qu’un héritier rachète la part des autres.',
    },
    {
      question: 'Ce calculateur d’héritage islamique est-il gratuit ?',
      answer: 'Oui. Il n’y a ni inscription ni paiement. Vous pouvez télécharger chaque résultat au format PDF.',
    },
    {
      question: 'Le calculateur affiche-t-il les montants en livres ou en dollars ?',
      answer:
        'Pour l’instant, les montants sont affichés en PKR. Les fractions et les pourcentages sont les mêmes dans toutes les devises : vous pouvez donc les appliquer à une succession en livres, en dollars ou dans toute autre devise.',
    },
    {
      question: 'Quelle école de droit islamique le calculateur suit-il ?',
      answer:
        'L’école hanafite. La plupart des résultats sont identiques dans les quatre écoles sunnites, mais elles divergent dans certains cas, comme celui d’un grand-père avec des frères et sœurs. Les règles successorales chiites (jafarites) diffèrent plus largement et ne sont pas couvertes.',
    },
    {
      question: 'Mes informations familiales sont-elles conservées ?',
      answer:
        'Non. Le calculateur fonctionne dans votre navigateur, ne nécessite aucun compte et n’envoie pas vos réponses à un serveur.',
    },
  ],
};
