import { MethodologyContent } from './methodology-content';

export const METHODOLOGY_CONTENT_FR: MethodologyContent = {
  formulaHeading: 'La formule de calcul de l’héritage islamique',
  formulaIntro:
    'La part de chaque héritier est une fraction d’un même dénominateur commun. Le calculateur trouve le plus petit nombre que toutes les parts fixes divisent exactement (2, 3, 4, 6, 8, 12 ou 24), attribue à chaque héritier ses parts de ce nombre, puis calcule :',
  formula: 'montant de l’héritier = parts de l’héritier ÷ dénominateur commun × actif net successoral',
  formulaAfter:
    "Si le total des parts est inférieur au dénominateur, l’héritier résiduaire prend le reste. S’il est supérieur, le dénominateur est porté à ce total ('awl). Prenons une femme qui laisse son mari, sa mère et deux sœurs germaines, et un actif net successoral de PKR 2,400,000. Leurs parts coraniques sont 1/2, 1/6 et 2/3 : le dénominateur est donc 6 et les parts sont 3, 1 et 4. Leur total est de 8, si bien que le dénominateur devient 8 :",
  formulaCaption: "Le 'awl en pratique : dénominateur 6 porté à 8",
  formulaHeaders: ['Héritier', 'Part coranique', 'Parts', 'Part finale', 'PKR 2,400,000'],
  formulaRows: [
    { heir: 'Mari', quranicShare: '1/2', parts: '3 sur 6', final: '3/8', amount: 'PKR 900,000' },
    { heir: 'Mère', quranicShare: '1/6', parts: '1 sur 6', final: '1/8', amount: 'PKR 300,000' },
    { heir: 'Deux sœurs germaines ensemble', quranicShare: '2/3', parts: '4 sur 6', final: '4/8', amount: 'PKR 1,200,000' },
  ],
  exactNote:
    'Le calculateur travaille en fractions exactes du début à la fin et n’arrondit que les pourcentages et les montants qu’il vous affiche ; les parts totalisent donc toujours la succession entière.',
  positionsHeading: 'Les règles successorales hanafites là où les écoles divergent',
  positionsIntro:
    'La plupart des cas donnent le même résultat dans les quatre écoles sunnites. Là où elles divergent, le calculateur applique la position hanafite ci-dessous, celle de l’école que suivent la plupart des musulmans du Pakistan, de l’Inde et du Bangladesh.',
  positionsCaption: 'Positions appliquées par le calculateur',
  positionsHeaders: ['Situation', 'Position hanafite appliquée', 'Autres avis'],
  positions: [
    {
      question: 'Grand-père paternel avec des frères et sœurs',
      applied: 'Le grand-père exclut les frères et sœurs, comme le ferait le père (avis de l’imam Abu Hanifa).',
      otherViews: 'Les écoles chaféite, malékite et hanbalite, ainsi qu’Abu Yusuf et Muhammad, permettent aux frères et sœurs de partager avec lui.',
    },
    {
      question: 'Mushtaraka : mari, mère, frères et sœurs utérins et un frère germain',
      applied: 'Les parts fixes épuisent la succession : le frère germain ne reçoit donc rien.',
      otherViews: 'Les écoles chaféite et malékite permettent au frère germain de partager le tiers des frères et sœurs utérins.',
    },
    {
      question: 'Umariyyatayn : un conjoint avec les deux parents et sans enfant',
      applied: 'La mère reçoit le tiers de ce qui reste après la part du conjoint, et non le tiers de la totalité.',
      otherViews: 'Ibn Abbas donnait à la mère le tiers de toute la succession. Les quatre écoles sunnites suivent l’avis appliqué ici.',
    },
    {
      question: 'Des parts fixes dont le total dépasse la succession',
      applied: "'Awl : le dénominateur commun est augmenté afin que chaque part fixe soit réduite dans la même proportion.",
      otherViews: "Les quatre écoles sunnites appliquent le 'awl. Ibn Abbas ne l’appliquait pas.",
    },
    {
      question: 'Un surplus sans héritier résiduaire',
      applied:
        'Radd : le surplus revient aux parents par le sang qui ont une part fixe, au prorata de leurs parts, jamais au conjoint.',
      otherViews:
        'Si un conjoint est le seul héritier, le calculateur indique le surplus comme non attribué. Les savants hanafites se tournent alors vers des parents plus éloignés (dhawu al-arham) : interrogez donc un savant sur ce cas.',
    },
  ],
  testsHeading: 'Testé sur 20 cas classiques',
  testsIntro:
    'Chaque modification du calculateur est vérifiée automatiquement sur ces cas. Chacun a des parts connues et exactes, tirées d’exemples classiques résolus et confirmées par une implémentation de référence indépendante des règles. Ils n’ont pas encore été validés par un savant nommément désigné ; cette relecture est prévue.',
  testCases: [
    'Épouse, deux fils, une fille, le père et la mère',
    "Minbariyya : épouse, deux filles, le père et la mère ('awl à 27)",
    'Umariyyatayn : épouse, père et mère',
    'Umariyyatayn : mari, père et mère',
    'Umariyyatayn avec un frère exclu',
    'Deux frères exclus réduisent quand même la part de la mère à 1/6',
    "'Awl à 8 : mari, mère et deux sœurs germaines",
    "'Awl à 7 : mari et deux sœurs germaines",
    'Le radd n’augmente jamais la part du conjoint : épouse et une fille',
    'Radd entre parents par le sang : mère et une fille',
    'Une fille du fils complète les deux tiers avec une fille',
    'Une sœur devient résiduaire avec une fille et exclut un frère consanguin',
    'Une sœur germaine seule n’exclut pas un frère consanguin',
    'Kalalah : mari, un frère utérin ou une sœur utérine et un frère germain',
    'Mushtaraka (hanafite) : mari, mère, deux frères et sœurs utérins et un frère germain',
    'Le grand-père paternel exclut les frères germains (hanafite)',
    'Le fils d’un frère germain exclut les fils de frères consanguins',
    'Le fils d’un frère consanguin hérite aux côtés d’une fille',
    'Un oncle paternel germain exclut les oncles paternels consanguins',
    'Un mari sans aucun autre parent',
  ],
  notCoveredHeading: 'Ce que le calculateur ne traite pas',
  notCovered: [
    'Les parents éloignés (dhawu al-arham), comme les enfants d’une fille ou les oncles maternels, lorsqu’il n’existe aucun héritier plus proche',
    'Un enfant à naître, une personne disparue, ou des proches morts ensemble sans ordre de décès connu',
    'Un second décès avant le partage de la succession (munasakha) : traitez chaque décès séparément',
    'Les dettes, les frais funéraires et les legs : déduisez-les d’abord et saisissez l’actif net successoral',
    'Les règles successorales chiites (jafarites)',
  ],
  notCoveredAfter:
    'Dans tous ces cas, utilisez le calculateur pour comprendre les parts principales, puis soumettez l’ensemble des faits à un savant qualifié. La [page des sources](/sources) recense les versets coraniques, les hadiths et les références de fiqh qui fondent chaque règle.',
  lessonLink:
    'Pour un parcours en langage simple à travers les mêmes règles, des conditions pour hériter jusqu’aux empêchements qui excluent un héritier, lisez la leçon sur les [règles de l’héritage en islam](/learn/foundations-of-inheritance).',
};
