import { GlossaryText, localizeGlossary } from '../content-localization.util';
import { GLOSSARY_TERMS } from './glossary.data';

/** Every glossary term in this locale, keyed by term id. */
export const FR_GLOSSARY_TEXT: Record<string, GlossaryText> = {
  // --- Notions de base ---
  faraid: {
    term: 'Faraid',
    romanUrdu: 'Faraid',
    definition:
      'La science islamique de l’héritage (ilm al-faraid). Le mot est le pluriel de farida, une part obligatoire : les parts fixes du Coran et les règles de répartition d’une succession entre les héritiers.',
  },
  mirath: {
    term: 'Mirath',
    romanUrdu: 'Mirath / Wirasat',
    definition:
      'L’héritage : les biens qui passent aux héritiers et le droit de les recevoir. En ourdou, la même idée s’appelle généralement wirasat ou miras.',
  },
  tarikah: {
    term: 'Tarikah',
    romanUrdu: 'Tarka',
    definition:
      'Tout ce que le défunt possédait au moment de son décès : biens, argent, or, parts d’entreprise et créances qui lui étaient dues. Les frais funéraires, les dettes et tout legs valide sont payés sur cette masse avant que les héritiers ne reçoivent quoi que ce soit.',
  },
  muwarrith: {
    term: 'Muwarrith',
    romanUrdu: 'Murris',
    definition: 'La personne décédée dont la succession est partagée.',
  },
  warith: {
    term: 'Warith',
    romanUrdu: 'Waris',
    definition:
      'Un héritier : un parent ou un conjoint vivant au moment du décès et ayant droit à une part. Le pluriel est waratha (en ourdou : wurasa).',
  },

  // --- Catégories d’héritiers ---
  fard: {
    term: 'Fard (pluriel furud)',
    romanUrdu: 'Farz',
    definition:
      'Une part fixe nommée dans le Coran. Il y en a six : 1/2, 1/4, 1/8, 2/3, 1/3 et 1/6. Les Umariyyatayn en ajoutent une septième : le tiers du reliquat.',
  },
  'ashab-al-furud': {
    term: 'Ashab al-Furud',
    romanUrdu: 'Ashab-ul-Furooz',
    definition:
      'Les héritiers à part fixe. Les textes hanafites en énumèrent douze : le mari, l’épouse, le père, le grand-père paternel, la mère, la grand-mère, la fille, la fille du fils, la sœur germaine, la sœur consanguine, ainsi que le frère utérin et la sœur utérine.',
  },
  asabah: {
    term: 'Asabah',
    romanUrdu: 'Asba',
    definition:
      'Les héritiers résiduaires, qui prennent ce qui reste après les parts fixes, ou toute la succession si personne n’a de part fixe. Le fils en est l’exemple le plus clair ; le père devient résiduaire lorsqu’il n’y a pas de fils.',
  },
  'asabah-bi-nafsihi': {
    term: 'Asabah bi-nafsihi',
    romanUrdu: 'Asba binafsihi',
    definition:
      '« Résiduaire par lui-même » : les parents de sexe masculin liés au défunt uniquement par des hommes, dans cet ordre : les fils et leurs fils, puis le père et le grand-père, puis les frères et leurs fils, puis les oncles paternels et leurs fils. Un groupe plus proche exclut un groupe plus éloigné.',
  },
  'asabah-bil-ghayr': {
    term: 'Asabah bil-ghayr',
    romanUrdu: 'Asba bilghair',
    definition:
      '« Résiduaire par autrui » : une femme qui hérite du reliquat aux côtés de son frère au lieu de prendre une part fixe, comme une fille avec un fils ou une sœur avec un frère. Chaque homme prend le double de ce que prend chaque femme.',
  },
  'asabah-maa-al-ghayr': {
    term: "Asabah ma'a al-ghayr",
    romanUrdu: 'Asba maal ghair',
    definition:
      '« Résiduaire avec autrui » : les sœurs germaines ou consanguines qui deviennent héritières résiduaires parce qu’une fille ou une fille du fils est présente ; elles prennent ce qui reste après la part fixe de la fille.',
  },
  'dhawil-al-arham': {
    term: 'Dhawil al-Arham',
    romanUrdu: 'Zawil Arham',
    definition:
      'Des parents éloignés qui ne sont ni héritiers à part fixe ni héritiers résiduaires, comme les enfants d’une fille, les enfants d’une sœur et les oncles maternels. Dans l’école hanafite, ils n’héritent que s’il n’existe aucun autre héritier, hormis un conjoint. Le calculateur ne répartit pas de succession entre eux.',
  },

  // --- Exclusion ---
  hajb: {
    term: 'Hajb',
    romanUrdu: 'Hajb',
    definition:
      'L’exclusion : un parent plus proche supprime ou réduit la part d’un parent plus éloigné. Par exemple, un père vivant exclut entièrement le grand-père paternel.',
  },
  'hajb-hirman': {
    term: 'Hajb al-hirman',
    romanUrdu: 'Hajb-e-hirman',
    definition:
      'L’exclusion totale, comme lorsqu’un fils exclut les frères et sœurs du défunt. Six héritiers ne peuvent jamais être totalement exclus : le mari, l’épouse, le père, la mère, le fils et la fille.',
  },
  'hajb-nuqsan': {
    term: 'Hajb al-nuqsan',
    romanUrdu: 'Hajb-e-nuqsan',
    definition:
      'L’exclusion partielle, qui réduit une part au lieu de la supprimer. Un enfant fait passer l’épouse de 1/4 à 1/8, et deux frères et sœurs ou plus font passer la mère de 1/3 à 1/6, même s’ils n’héritent eux-mêmes de rien.',
  },
  'mawani-al-irth': {
    term: "Mawani' al-irth",
    romanUrdu: 'Mawane-e-irs',
    definition:
      'Les empêchements à l’héritage, qui empêchent totalement un parent d’hériter : avoir tué le défunt, et la différence de religion entre le défunt et l’héritier (et, historiquement, l’esclavage). Le calculateur suppose que chaque héritier que vous saisissez a droit à l’héritage.',
  },
  kalalah: {
    term: 'Kalalah',
    romanUrdu: 'Kalalah',
    definition:
      'Une personne qui meurt sans laisser d’enfant ou de descendant du fils, ni de père (dans l’école hanafite, ni de grand-père paternel non plus). Les parts fixes des frères et sœurs dans les versets 4:12 et 4:176 du Coran s’appliquent dans cette situation. Les frères et sœurs germains et consanguins peuvent aussi hériter d’un reliquat aux côtés de filles ou de filles du fils selon les règles du fiqh.',
  },

  // --- Calcul des parts ---
  'asl-al-masala': {
    term: "Asl al-mas'ala",
    romanUrdu: 'Asl-e-masla',
    definition:
      'Le dénominateur commun d’un cas : le plus petit nombre que chaque part fixe divise exactement. Il existe sept dénominateurs possibles : 2, 3, 4, 6, 8, 12 et 24.',
  },
  tashih: {
    term: 'Tashih',
    romanUrdu: 'Tasheeh',
    definition:
      'La correction du dénominateur commun lorsqu’un groupe d’héritiers ne peut pas se partager ses parts à égalité, par exemple 3 parts entre 2 sœurs. Le dénominateur est multiplié afin que chaque héritier reçoive un nombre entier de parts.',
  },
  awl: {
    term: "'Awl",
    romanUrdu: 'Aul',
    definition:
      'La réduction proportionnelle lorsque le total des parts fixes dépasse la succession entière. Le dénominateur commun est augmenté (6 peut devenir 7, 8, 9 ou 10 ; 12 peut devenir 13, 15 ou 17 ; 24 peut devenir 27), de sorte que chaque part fixe, y compris celle du conjoint, diminue dans la même proportion.',
  },
  radd: {
    term: 'Radd',
    romanUrdu: 'Radd',
    definition:
      'Le retour du surplus : lorsque les parts fixes laissent un reliquat et qu’il n’y a aucun héritier résiduaire, ce reliquat revient aux héritiers à part fixe liés au défunt par le sang, au prorata de leurs parts. Le conjoint n’y participe pas.',
  },

  // --- Cas particuliers nommés ---
  umariyyatayn: {
    term: 'Umariyyatayn',
    romanUrdu: 'Umariyyatayn',
    definition:
      '« Les deux cas d’Omar » : lorsque le conjoint et les deux parents sont les seuls héritiers, la mère reçoit le tiers de ce qui reste après la part du conjoint, et non le tiers de toute la succession.',
  },
  mushtaraka: {
    term: 'Mushtaraka',
    romanUrdu: 'Mushtaraka',
    definition:
      'Une femme laisse son mari, sa mère, deux frères et sœurs utérins ou plus et un frère germain. Les parts fixes épuisent la succession. Dans l’école hanafite, le frère germain ne reçoit rien ; les écoles chaféite et malékite lui permettent de partager le tiers des frères et sœurs utérins.',
  },
  minbariyya: {
    term: 'Minbariyya',
    romanUrdu: 'Minbariya',
    definition:
      "Un homme laisse son épouse, deux filles et ses deux parents. Le dénominateur de 24 est porté à 27 par le 'awl, de sorte que le huitième de l’épouse devient un neuvième. Le nom vient du récit selon lequel Ali répondit à la question du haut de la chaire (minbar).",
  },
  munasakha: {
    term: 'Munasakha',
    romanUrdu: 'Munasakha',
    definition:
      'Le cas où un héritier meurt avant le partage de la succession. Sa part entre dans sa propre succession : chaque décès est donc traité à son tour, et la seconde succession est partagée entre les héritiers de la seconde personne.',
  },

  // --- Avant le partage de la succession ---
  wasiyyah: {
    term: 'Wasiyyah',
    romanUrdu: 'Wasiyat',
    definition:
      'Un legs pouvant atteindre le tiers de la succession, payé après les dettes et avant les parts du Faraid. Un legs à un héritier, ou au-delà du tiers, exige le consentement des autres héritiers après le décès. Dans le calculateur, saisissez la succession déduction faite de tout legs.',
  },
  mahr: {
    term: 'Mahr',
    romanUrdu: 'Haq mehr',
    definition:
      'La dot que le mari doit à son épouse. Si une partie en reste impayée à son décès, c’est une dette sur sa succession, versée à l’épouse en totalité avant le partage, en plus de sa part de veuve.',
  },
  hiba: {
    term: 'Hiba',
    romanUrdu: 'Hiba',
    definition:
      'Une donation faite de son vivant. Elle appartient au bénéficiaire dès que la possession lui est remise ; elle ne fait donc pas partie de la succession. Une donation faite pendant la dernière maladie est traitée comme un legs et limitée au tiers.',
  },
  takharuj: {
    term: 'Takharuj',
    romanUrdu: 'Takharuj',
    definition:
      'Un retrait convenu : après le décès, un héritier renonce à sa part en échange d’un paiement ou d’un bien déterminé, avec le consentement des autres héritiers. Ce doit être un libre choix, et non le fruit d’une pression.',
  },
};

export const FR_GLOSSARY_TERMS = localizeGlossary(GLOSSARY_TERMS, FR_GLOSSARY_TEXT);
