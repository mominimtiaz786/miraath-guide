import { CaseExtrasText, CaseText } from '../content-localization.util';

export const FR_CASE_TEXT_PART1: Record<string, CaseText> = {
  'wife-and-both-parents': {
    title: "Épouse et les deux parents (Umariyyatayn)",
    heirs: [
      { label: "Épouse", icon: 'UserRound' },
      { label: "Mère", icon: 'UserRound' },
      { label: "Père", icon: 'UserRound' },
    ],
    summary: "Une épouse et les deux parents en vie, sans enfants : un cas classique d’Umariyyatayn (les deux cas d’Omar).",
    keyShares: [
      { label: "Épouse", value: '1/4' },
      { label: "Mère", value: '1/4' },
      { label: "Père", value: '1/2' },
    ],
    scenario:
      "Un homme décède en laissant son épouse et ses deux parents. Il n’a pas d’enfants. Comme un conjoint et les deux parents sont les seuls héritiers, sans descendants et avec moins de deux frères et sœurs, la règle de l’Umariyyatayn s’applique.",
    eligibleHeirs: [
      { label: "Épouse", value: "1/4 - part fixe (aucun descendant)" },
      { label: "Mère", value: "1/4 - un tiers du reliquat après la part de l’épouse (Umariyyatayn)" },
      { label: "Père", value: "Le reliquat, en tant qu’héritier résiduaire" },
    ],
    blockedHeirs: [],
    calculationSteps: [
      "L’épouse prend sa part fixe de 1/4 (aucun descendant présent).",
      "Reliquat après l’épouse : 1 - 1/4 = 3/4.",
      "Umariyyatayn : la mère prend 1/3 de ce reliquat, et non 1/3 de toute la succession : 3/4 x 1/3 = 1/4.",
      "Le père prend ce qui reste : 3/4 - 1/4 = 1/2.",
      "Total : 1/4 + 1/4 + 1/2 = 1.",
    ],
    ruleExplanation:
      "La règle de l’Umariyyatayn s’applique lorsqu’un conjoint et les deux parents sont les seuls héritiers, qu’il n’y a pas de descendants et qu’il y a moins de deux frères et sœurs. Sans cette règle, le 1/3 ordinaire de la mère pourrait égaler ou dépasser la part du père, ce que la position hanafite corrige en calculant son tiers sur le reliquat laissé après le conjoint.",
    relatedConcepts: ["Umariyyatayn", "Ashab al-Furud", "Asabah"],
  },
  'wife-son-daughter': {
    title: "Épouse, un fils et une fille",
    heirs: [
      { label: "Épouse", icon: 'UserRound' },
      { label: "Fils", icon: 'UserRound' },
      { label: "Fille", icon: 'UserRound' },
    ],
    summary: "Une épouse, un fils et une fille : les enfants se partagent le reliquat dans un rapport de 2:1.",
    keyShares: [
      { label: "Épouse", value: '1/8' },
      { label: "Fils", value: '7/12' },
      { label: "Fille", value: '7/24' },
    ],
    scenario:
      "Un homme décède en laissant son épouse, un fils et une fille. Aucun de ses parents n’est encore en vie.",
    eligibleHeirs: [
      { label: "Épouse", value: "1/8 - part fixe (des descendants sont présents)" },
      { label: "Fils", value: "7/12 - résiduaire, 2 parts" },
      { label: "Fille", value: "7/24 - résiduaire, 1 part" },
    ],
    blockedHeirs: [],
    calculationSteps: [
      "L’épouse prend sa part fixe de 1/8 (des descendants sont présents).",
      "Reliquat : 1 - 1/8 = 7/8.",
      "Le fils et la fille sont résiduaires et se partagent le reliquat dans un rapport de 2:1, soit 3 unités au total.",
      "Chaque unité = 7/8 / 3 = 7/24.",
      "Le fils prend 2 unités = 7/12. La fille prend 1 unité = 7/24.",
      "Total : 1/8 + 7/12 + 7/24 = 1.",
    ],
    ruleExplanation:
      "Un fils rend toujours les filles résiduaires à ses côtés plutôt qu’héritières à part fixe, et ils se partagent le reliquat dans un rapport de 2:1 entre l’homme et la femme.",
    relatedConcepts: ["Asabah", "Ashab al-Furud"],
  },
  'parents-one-daughter': {
    title: "Les parents et une fille",
    heirs: [
      { label: "Père", icon: 'UserRound' },
      { label: "Mère", icon: 'UserRound' },
      { label: "Fille", icon: 'UserRound' },
    ],
    summary: "La fille reçoit sa moitié coranique, et le reliquat revient aux parents.",
    keyShares: [
      { label: "Fille", value: '1/2' },
      { label: "Mère", value: '1/6' },
      { label: "Père", value: '1/3' },
    ],
    scenario: "Une personne décède en laissant ses deux parents et une fille, sans autre descendant.",
    eligibleHeirs: [
      { label: "Fille", value: "1/2 - part fixe (fille unique du défunt, pas de fils)" },
      { label: "Mère", value: "1/6 - part fixe (un descendant est présent)" },
      { label: "Père", value: "1/3 - 1/6 fixe, plus 1/6 de reliquat en tant qu’agnat le plus proche" },
    ],
    blockedHeirs: [],
    calculationSteps: [
      "La fille prend sa part fixe de 1/2 (aucun fils présent).",
      "La mère prend sa part fixe de 1/6 (un descendant est présent).",
      "Le père prend sa part fixe de 1/6.",
      "Somme à ce stade : 1/2 + 1/6 + 1/6 = 5/6. Reliquat : 1/6.",
      "Il n’existe aucun héritier résiduaire plus proche que le père, il prend donc aussi le reliquat de 1/6 : 1/6 + 1/6 = 1/3.",
    ],
    ruleExplanation:
      "Le père est à la fois un héritier à part fixe (1/6, puisqu’un descendant est présent) et l’héritier résiduaire de dernier recours : lorsqu’il n’existe aucun agnat plus proche, tout reliquat restant s’ajoute à sa part fixe.",
    relatedConcepts: ["Ashab al-Furud", "Asabah"],
  },
  'wife-daughter-and-brother': {
    title: "Épouse, une fille et un frère",
    heirs: [
      { label: "Épouse", icon: 'UserRound' },
      { label: "Fille", icon: 'UserRound' },
      { label: "Frère germain", icon: 'UserRound' },
    ],
    summary: "Une épouse, une fille et le frère germain du défunt : la fille prend la moitié et le frère prend ce qui reste.",
    keyShares: [
      { label: "Épouse", value: '1/8' },
      { label: "Fille", value: '1/2' },
      { label: "Frère germain", value: '3/8' },
    ],
    scenario:
      "Un homme décède en laissant son épouse, une fille et un frère germain. Il n’a pas de fils, et son père et son grand-père paternel sont déjà décédés.",
    eligibleHeirs: [
      { label: "Épouse", value: "1/8 - part fixe (un descendant est présent)" },
      { label: "Fille", value: "1/2 - part fixe (fille unique, pas de fils)" },
      { label: "Frère germain", value: "3/8 - héritier résiduaire, prend le reliquat" },
    ],
    blockedHeirs: [],
    calculationSteps: [
      "L’épouse prend sa part fixe de 1/8 (un descendant est présent).",
      "La fille unique, sans fils, prend sa part fixe de 1/2.",
      "Parts fixes à ce stade : 1/8 + 1/2 = 5/8. Reliquat : 3/8.",
      "Il n’y a ni fils, ni père, ni grand-père paternel : l’héritier résiduaire le plus proche est donc le frère germain. Il prend les 3/8 restants.",
      "Total : 1/8 + 1/2 + 3/8 = 1.",
    ],
    ruleExplanation:
      "Une fille n’exclut pas les frères de son père. Elle prend sa moitié fixe, et tout ce qui reste après les parts fixes revient au parent masculin le plus proche par la lignée paternelle, ici le frère germain. S’il n’y avait pas de frère, le reliquat passerait à un neveu, puis à un oncle paternel, et ce n’est qu’en l’absence de tout parent de ce type qu’il serait rendu à la fille par le radd (retour du surplus aux héritiers à part fixe).",
    relatedConcepts: ["Ashab al-Furud", "Asabah"],
  },
  'two-daughters-with-parents': {
    title: "Deux filles ou plus avec les parents",
    heirs: [
      { label: "Père", icon: 'UserRound' },
      { label: "Mère", icon: 'UserRound' },
      { label: "Filles", icon: 'UsersRound' },
    ],
    summary: "Deux filles ou plus se partagent ensemble les deux tiers, et les parents prennent leurs sixièmes fixes.",
    keyShares: [
      { label: "Filles (2+)", value: '2/3' },
      { label: "Mère", value: '1/6' },
      { label: "Père", value: '1/6' },
    ],
    scenario: "Une personne décède en laissant ses deux parents et deux filles (ou plus), sans fils.",
    eligibleHeirs: [
      { label: "Filles (2+)", value: "2/3 - partagés à parts égales, part fixe (aucun fils présent)" },
      { label: "Mère", value: "1/6 - part fixe" },
      { label: "Père", value: "1/6 - part fixe uniquement, il ne reste aucun reliquat" },
    ],
    blockedHeirs: [],
    calculationSteps: [
      "Deux filles ou plus, sans fils, se partagent ensemble 2/3.",
      "La mère prend sa part fixe de 1/6.",
      "Le père prend sa part fixe de 1/6.",
      "Total : 2/3 + 1/6 + 1/6 = 1 - la succession est exactement épuisée, donc le père ne reçoit aucun reliquat supplémentaire.",
    ],
    ruleExplanation:
      "Lorsque deux filles ou plus sont présentes avec les deux parents, les parts fixes totalisent exactement une succession entière, sans laisser de reliquat que le père pourrait ajouter à son 1/6.",
    relatedConcepts: ["Ashab al-Furud"],
  },
};

export const FR_CASE_EXTRAS_TEXT_PART1: Record<string, CaseExtrasText> = {
  'wife-and-both-parents': {
    metaTitle: "Umariyyatayn : épouse et deux parents dans l’héritage islamique",
    metaDescription:
      "Le cas d’Umariyyatayn expliqué : épouse ou mari avec les deux parents, pourquoi la mère prend 1/3 du reliquat, l’erreur courante et des montants.",
    quickAnswer:
      "Avec une épouse et les deux parents, sans enfants, l’épouse prend 1/4, la mère prend 1/3 de ce qui reste (1/4 de la succession) et le père prend le reste (1/2). C’est la règle de l’Umariyyatayn (les deux cas d’Omar).",
    sections: [
      {
        heading: "Pourquoi la mère prend un tiers du reliquat",
        body:
          "Lu littéralement, le [Coran 4:11](https://quran.com/4/11) donne 1/3 à la mère lorsqu’il n’y a pas d’enfant. Avec une épouse et les deux parents, cela laisserait au père 5/12 contre 4/12 pour la mère. Omar ibn al-Khattab a jugé que dans ce cas, ainsi que dans le cas correspondant d’un mari et des deux parents, la mère prend un tiers de ce qui reste après le conjoint. Cela maintient la part du père au double de celle de la mère, le même rapport que le verset fixe lorsque les parents héritent seuls. Les quatre écoles sunnites suivent cette décision ; Ibn Abbas s’en tenait à la lecture littérale.",
      },
      {
        heading: "Comment reconnaître un cas d’Umariyyatayn",
        body:
          "Les quatre conditions doivent toutes être réunies. Un mari ou une épouse survit. Le père et la mère survivent tous les deux (le père lui-même, et non un grand-père). Le défunt n’a laissé ni enfant ni enfant d’un fils. Et le défunt a laissé au plus un frère ou une sœur, car deux ou plus réduiraient la part de la mère à 1/6 et la règle particulière ne serait plus nécessaire.\n\nLorsque les quatre conditions sont réunies, la part de la mère revient toujours à 1/4 de la succession entière avec une épouse, ou à 1/6 avec un mari, et celle du père en est toujours le double.",
      },
      {
        heading: "L’erreur courante, en montants",
        body:
          "Beaucoup de familles donnent à la mère un tiers pur et simple de tout. Sur les PKR 4,000,000 de ce cas, cela donnerait épouse 1,000,000, mère 1,333,333 et père seulement 1,666,667 : la mère recevrait presque autant que le père.\n\nLa répartition correcte est : épouse 1,000,000, mère 1,000,000 (un tiers des 3,000,000 restant après l’épouse) et père 2,000,000. Pour une succession de £240,000, les mêmes fractions donnent à l’épouse £60,000, à la mère £60,000 et au père £120,000.",
      },
      {
        heading: "Ce qui change si la famille est différente (succession de PKR 4,000,000)",
        body:
          "Une femme laissant son mari et ses deux parents : mari 1/2 = 2,000,000 ; mère 1/3 de la moitié restante = 666,667 ; père 1,333,333.\n\nLe même homme laissant aussi deux frères : les frères [réduisent la part de la mère à 1/6](/learn/parents-and-grandparents), donc l’Umariyyatayn ne s’applique plus. Épouse 1,000,000 ; mère 666,667 ; père 2,333,333. Les frères eux-mêmes n’héritent de rien, car le père les exclut.\n\nUn grand-père paternel à la place du père : dans l’école hanafite, l’Umariyyatayn ne s’applique qu’avec le père, donc la mère prend 1/3 de la succession entière. Épouse 1,000,000 ; mère 1,333,333 ; grand-père 1,666,667.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi l’appelle-t-on Umariyyatayn ?",
        answer:
          "Le mot signifie « les deux cas d’Omar » : un mari avec les deux parents, et une épouse avec les deux parents. Omar ibn al-Khattab a tranché les deux, et la majorité des Compagnons a été d’accord.",
      },
      {
        question: "Les frères héritent-ils si le père est vivant ?",
        answer: "Non. Un père vivant exclut tous les frères et sœurs du défunt.",
      },
      {
        question: "Que reçoit l’épouse lorsqu’il n’y a pas d’enfants ?",
        answer: "Un quart de la succession. Seul un enfant ou un enfant d’un fils réduit sa part à un huitième.",
      },
      {
        question: "La règle de l’Umariyyatayn s’applique-t-elle encore s’il y a un frère ?",
        answer: "Oui. Un seul frère ou une seule sœur ne réduit pas la part de la mère, et le père exclut le frère, donc la mère prend toujours 1/3 du reliquat.",
      },
      {
        question: "Le cas est-il le même lorsqu’une femme laisse son mari et ses deux parents ?",
        answer: "Oui. Le mari prend 1/2, la mère 1/3 de l’autre moitié (1/6 de la succession) et le père le reste (1/3).",
      },
    ],
  },
  'wife-son-daughter': {
    metaTitle: "Héritage islamique au décès du père : épouse, fils et fille",
    metaDescription:
      "Un père décède en laissant épouse, fils et fille : le 1/8 de l’épouse, le partage 2:1 entre enfants, les loyers avant partage et des montants.",
    quickAnswer:
      "L’épouse prend 1/8 parce qu’il y a des enfants. Le fils et la fille se partagent les 7/8 restants dans un rapport de 2:1 : le fils reçoit donc 7/12 et la fille 7/24 de la succession.",
    sections: [
      {
        heading: "L’erreur courante",
        body:
          "Beaucoup de gens donnent à la fille une moitié fixe et au fils le reste. Cette règle ne s’applique que lorsqu’il n’y a pas de fils. Dès qu’un fils est présent, la fille n’a plus de part fixe : elle et son frère [se partagent ce qui reste](/guides/brother-and-sister-share-in-inheritance) après l’épouse, le fils prenant deux parts pour chaque part qu’elle prend.",
      },
      {
        heading: "Loyers et revenus avant le partage des biens",
        body:
          "Les familles laissent souvent une maison ou une boutique indivise pendant des années et la mettent en location. Le loyer appartient à tous les héritiers, dans les mêmes fractions que le bien lui-même, à compter du jour du décès.\n\nSi la maison louée de cette famille rapporte PKR 72,000 par mois après charges, la veuve reçoit 1/8 (9,000), le fils 7/12 (42,000) et la fille 7/24 (21,000) chaque mois. Un fils qui encaisse le loyer et le garde, ou une mère qui le dépense entièrement pour le foyer sans l’accord des autres, utilise de l’argent qui appartient aux autres héritiers.",
      },
      {
        heading: "Lorsque les enfants sont encore mineurs",
        body:
          "Les jeunes enfants héritent exactement des mêmes parts que les adultes. Leur portion ne peut pas être dépensée par les autres héritiers, donnée en leur nom, ni vendue à bas prix pour régler un différend familial. Elle est conservée pour eux et gérée par un tuteur jusqu’à leur majorité ; il est donc utile de consigner par écrit la part de chaque enfant dès que la succession est évaluée.",
      },
      {
        heading: "Ce qui change si la famille est différente (succession de PKR 2,400,000)",
        body:
          "La mère du défunt est aussi en vie : elle prend 1/6 = 400,000. Épouse 300,000 ([son 1/8](/guides/wife-share-in-inheritance)). Les 1,700,000 restants sont partagés à 2:1 : fils 1,133,333, fille 566,667.\n\nUne femme laissant son mari, un fils et une fille : le mari prend 1/4 = 600,000, et les 1,800,000 restants sont partagés à 2:1 : fils 1,200,000, fille 600,000.\n\nDeux fils et une fille : épouse 300,000, et les 2,100,000 restants sont divisés en 5 parts : chaque fils 840,000, fille 420,000.",
      },
    ],
    faqs: [
      {
        question: "Les enfants du fils héritent-ils de son vivant ?",
        answer: "Non. Un fils exclut ses propres enfants. Les enfants d’une fille sont des parents éloignés et n’héritent pas tant que des héritiers principaux existent.",
      },
      {
        question: "La part de l’épouse change-t-elle si les enfants sont jeunes ?",
        answer: "Non. L’âge des enfants n’affecte aucune part. Un tuteur gère la part d’un mineur jusqu’à sa majorité.",
      },
      {
        question: "Quelle part l’épouse reçoit-elle ici ?",
        answer: "Un huitième, parce que le mari a laissé des enfants.",
      },
      {
        question: "Pourquoi la fille ne reçoit-elle pas une moitié fixe ?",
        answer: "Sa part fixe ne s’applique que lorsqu’il n’y a pas de fils. Avec un frère, elle partage plutôt le reliquat avec lui.",
      },
      {
        question: "Et si l’homme a laissé deux épouses ?",
        answer: "Elles se partagent le même 1/8 à parts égales, soit 1/16 chacune. Les parts des enfants ne changent pas.",
      },
    ],
  },
  'parents-one-daughter': {
    metaTitle: "Héritage islamique avec une fille unique et les deux parents",
    metaDescription:
      "Une fille unique avec les deux parents du défunt en vie : pourquoi elle prend 1/2, pourquoi le père obtient 1/3, quand elle peut recevoir plus, et des montants.",
    quickAnswer:
      "La fille prend 1/2, la mère 1/6, et le père 1/6 plus le 1/6 restant, ce qui lui donne 1/3. Personne d’autre n’hérite tant que le père est en vie.",
    sections: [
      {
        heading: "Le père hérite de deux manières",
        body:
          "Le père apparaît deux fois dans ce calcul. Comme le défunt a laissé un enfant, il a une part fixe de 1/6, comme la mère. Comme il n’y a pas de fils pour prendre le reliquat, il est aussi [le parent masculin le plus proche](/learn/parents-and-grandparents) : le 1/6 qui reste après toutes les parts fixes s’ajoute donc à sa part. C’est pourquoi il finit avec 1/3 alors que la mère a 1/6.",
      },
      {
        heading: "Une fille unique prend-elle tout ?",
        body:
          "Non, même si beaucoup de familles s’y attendent. La part d’une fille unique est fixée à la moitié. Elle ne peut recevoir plus de la moitié que par le radd (retour du surplus aux héritiers à part fixe), lorsqu’il n’y a ni père, ni grand-père, ni autre parent masculin du côté paternel pour prendre le reliquat.\n\nPar exemple, si seules la mère du défunt et la fille survivent, leurs parts (1/6 et 1/2) sont dans un rapport de 1 à 3, et la totalité des PKR 3,000,000 est partagée ainsi : mère 750,000, fille 2,250,000. Tant que le père est en vie, comme dans ce cas, cela ne peut pas arriver, car il prend lui-même le reliquat.",
      },
      {
        heading: "Lorsque la défunte est une femme qui laisse aussi son mari",
        body:
          "Ajoutez un mari à cette famille et les parts fixes ne tiennent plus : mari 1/4, fille 1/2, mère 1/6 et père 1/6 font au total 13/12. Le ['awl](/learn/awl) (réduction proportionnelle des parts) porte le dénominateur commun de 12 à 13. Sur PKR 3,000,000, arrondi à la roupie : mari 692,308 ; fille 1,384,615 ; mère 461,538 ; père 461,538. Le père ne reçoit plus aucun reliquat, car il n’en reste aucun.",
      },
      {
        heading: "Ce qui change si la famille est différente (succession de PKR 3,000,000)",
        body:
          "Le défunt a aussi laissé une épouse : épouse 1/8 = 375,000 ; fille 1,500,000 ; mère 500,000 ; père 1/6 plus le petit reliquat = 625,000.\n\nLe père était déjà décédé et [un frère germain est en vie](/common-cases/wife-daughter-and-brother) : fille 1,500,000 ; mère 500,000 ; le frère prend le reliquat, 1,000,000.\n\nUn fils au lieu d’une fille : mère 500,000 ; père 500,000 (part fixe de 1/6 seulement) ; fils 2,000,000.",
      },
    ],
    faqs: [
      {
        question: "Pourquoi le père reçoit-il plus que la mère ici ?",
        answer: "Les deux ont une part fixe de 1/6, mais le père prend aussi le reliquat en tant que parent masculin le plus proche, car il n’y a pas de fils.",
      },
      {
        question: "La part de la fille change-t-elle parce que ses grands-parents sont en vie ?",
        answer: "Non. Une seule fille, sans fils, a toujours une part fixe de 1/2.",
      },
      {
        question: "Que reçoit la mère ?",
        answer: "Un sixième, parce que le défunt a laissé un enfant.",
      },
      {
        question: "Les frères du défunt héritent-ils de quelque chose ici ?",
        answer: "Non. Un père vivant exclut tous les frères et sœurs.",
      },
      {
        question: "Qu’est-ce qui change avec deux filles ?",
        answer: "Les filles se partagent 2/3 et chaque parent prend 1/6. Il ne reste rien que le père puisse ajouter.",
      },
    ],
  },
  'wife-daughter-and-brother': {
    metaTitle: "Le frère hérite-t-il s’il y a une fille ? Règle islamique",
    metaDescription:
      "Pourquoi le frère du défunt hérite aux côtés de la fille de celui-ci en islam, les deux mythes opposés, comment le frère peut donner sa part, et des montants.",
    quickAnswer:
      "L’épouse prend 1/8 et la fille 1/2. En l’absence de fils, de père ou de grand-père, le frère germain du défunt prend les 3/8 restants en tant que parent masculin le plus proche.",
    sections: [
      {
        heading: "Pourquoi le frère hérite",
        body:
          "C’est l’une des questions les plus fréquentes des familles : pourquoi l’oncle reçoit-il une part alors qu’il y a une fille ? La part de la fille est fixée par le Coran à 1/2. Le Prophète (paix et bénédictions sur lui) a enseigné qu’une fois les parts fixes attribuées, ce qui reste appartient au parent masculin le plus proche ([Sahih al-Bukhari 6732](https://sunnah.com/bukhari:6732)). En l’absence de fils, de père ou de grand-père paternel, ce parent est le frère du défunt.",
      },
      {
        heading: "Deux mythes opposés",
        body:
          "Dans cette situation, les familles commettent généralement l’une de ces deux erreurs. Certains croient que, faute de fils, le frère prend toute la succession en tant que chef de famille. D’autres croient que la fille unique prend tout parce qu’elle est la parente la plus proche. Les deux ont tort.\n\nSur une succession de PKR 4,800,000, la fille reçoit sa moitié fixe (2,400,000), la veuve son huitième (600,000), et le frère ce qui reste (1,800,000). Ni la fille ni l’oncle ne peut exclure l’autre.",
      },
      {
        heading: "Donner la part du frère à sa nièce",
        body:
          "Beaucoup d’oncles sont mal à l’aise à l’idée de prendre un bien dans lequel la fille de leur frère a grandi. La part revient tout de même de droit à l’oncle, mais une fois qu’elle est à lui, il est libre d’en donner une partie ou la totalité à sa nièce, à titre de donation. La famille peut aussi convenir d’un arrangement dans lequel il prend de l’argent au lieu d’une part de la maison.\n\nCe que personne ne peut faire, c’est décider à l’avance que sa part est annulée, ou faire pression sur lui pour qu’il y renonce. Il en va de même s’il vit à l’étranger ou n’a plus de contact avec la famille : la distance et la brouille ne lui retirent pas son droit.",
      },
      {
        heading: "Ce qui change si la famille est différente (succession de PKR 2,400,000)",
        body:
          "Deux filles au lieu d’une : les filles se partagent 2/3 = 1,600,000 (800,000 chacune) ; épouse 300,000 ; frère 500,000.\n\nUne sœur germaine au lieu d’un frère : elle devient [héritière résiduaire grâce à la fille](/common-cases/sister-with-a-daughter) et prend les mêmes 3/8 = 900,000.\n\nLe père est en vie : il prend 1/6 plus le reliquat = 900,000, et le frère n’hérite de rien.\n\nNi frère, ni neveu, ni oncle, ni autre parent masculin du côté paternel : le reliquat est rendu à la fille par le [radd](/learn/radd) (retour du surplus aux héritiers à part fixe). Épouse 300,000 ; fille 2,100,000.",
      },
    ],
    faqs: [
      {
        question: "Le père peut-il léguer par testament la portion du frère à sa fille ?",
        answer:
          "Non. Un testament ne peut pas favoriser un héritier sans le consentement des autres héritiers. Un père peut donner un bien à sa fille de son vivant par une donation qui prend effet immédiatement.",
      },
      {
        question: "Les frères utérins héritent-ils dans ce cas ?",
        answer: "Non. Tout enfant du défunt, y compris une fille, exclut les frères et sœurs utérins.",
      },
      {
        question: "Combien reçoit la fille ?",
        answer: "La moitié, sa part fixe en tant que fille unique sans frère.",
      },
      {
        question: "Et s’il y a deux frères ?",
        answer: "Ils se partagent à parts égales le même reliquat de 3/8.",
      },
      {
        question: "La sœur du défunt hérite-t-elle aux côtés de son frère ?",
        answer: "Oui. Une sœur germaine partage le reliquat avec le frère germain, le frère prenant le double de sa part.",
      },
    ],
  },
  'two-daughters-with-parents': {
    metaTitle: "Héritage islamique avec seulement des filles : la règle des 2/3",
    metaDescription:
      "L’héritage en islam avec seulement des filles et sans fils : la part de 2/3, qui prend le dernier tiers, donner la maison aux filles, et des montants.",
    quickAnswer:
      "Deux filles ou plus se partagent 2/3, et la mère et le père prennent 1/6 chacun. Les parts totalisent exactement la succession entière, il ne reste donc rien.",
    sections: [
      {
        heading: "Pourquoi les deux tiers",
        body:
          "Le [Coran 4:11](https://quran.com/4/11) donne 2/3 à deux filles ou plus, partagés à parts égales quel que soit leur nombre. Le nombre de filles modifie la portion de chacune, mais pas le total. Ici, les parts fixes (2/3 + 1/6 + 1/6) épuisent exactement toute la succession, le père ne reçoit donc que son sixième fixe. La leçon sur [les enfants et les petits-enfants](/learn/children-and-grandchildren) montre comment cela change lorsqu’il y a un fils.",
      },
      {
        heading: "Si le père est déjà décédé : qui prend le dernier tiers ?",
        body:
          "Ici, les deux sixièmes des parents absorbent ce que les filles laissent. Lorsque le père est décédé, son sixième n’est plus une part fixe, et le reliquat revient à la place au parent masculin le plus proche du côté du père du défunt.\n\nAvec deux filles, la mère et un frère germain, sur PKR 3,000,000 : filles 2/3 = 2,000,000 (1,000,000 chacune) ; mère 1/6 = 500,000 ; frère les 500,000 restants. S’il n’existait aucun parent masculin de ce type, les filles et la mère se partageraient le surplus par le [radd](/learn/radd) (retour du surplus aux héritiers à part fixe).",
      },
      {
        heading: "Donner la maison aux filles de son vivant",
        body:
          "Des parents qui n’ont que des filles leur transfèrent parfois leur maison de leur vivant, afin que les proches du côté paternel reçoivent moins plus tard. Une donation (hiba) faite de son vivant n’est pas un héritage et peut être valide, mais seulement si trois conditions sont remplies.\n\nLes filles en prennent réellement possession : la maison leur est remise et les parents ne la considèrent plus comme la leur, et il ne suffit pas qu’elle soit enregistrée à leur nom sur le papier. La donation est faite pendant que le parent est en bonne santé, et non pendant une dernière maladie, où elle compterait comme un legs limité à un tiers. Et c’est une véritable donation, et non un stratagème dont le seul but est de priver d’autres héritiers, ce contre quoi les savants mettent en garde. Un testament ne peut pas aboutir au même résultat, car un legs à un héritier nécessite le consentement des autres héritiers.",
      },
      {
        heading: "Ce qui change si la famille est différente (succession de PKR 3,000,000)",
        body:
          "Trois filles : les 2/3 sont partagés en trois, 666,667 chacune ; mère et père 500,000 chacun.\n\nLe défunt a aussi laissé une épouse : les parts fixes totalisent maintenant 27/24 de la succession, donc le ['awl](/learn/awl) (réduction proportionnelle des parts) réduit chacune d’elles en proportion. Épouse 333,333 ; filles 888,889 chacune ; mère 444,444 ; père 444,444 (arrondi à la roupie la plus proche). C’est le cas de la Minbariyya : on rapporte qu’Ali ibn Abi Talib a été interrogé à ce sujet alors qu’il était en chaire (minbar), et qu’il a répondu que le huitième de l’épouse était devenu un neuvième. C’est aussi l’exemple 5 des [cas pratiques d’héritage](/learn/worked-examples).",
      },
    ],
    faqs: [
      {
        question: "Plus de filles reçoivent-elles une part totale plus grande ?",
        answer: "Non. Deux, trois ou dix filles se partagent les mêmes 2/3 entre elles.",
      },
      {
        question: "Le père reçoit-il un reliquat ici ?",
        answer: "Non. Les parts fixes totalisent déjà la succession entière, il ne reste donc rien.",
      },
      {
        question: "Combien chaque fille reçoit-elle ?",
        answer: "Les 2/3 sont divisés à parts égales : deux filles reçoivent 1/3 chacune et trois filles 2/9 chacune.",
      },
      {
        question: "Et s’il y a aussi un fils ?",
        answer: "Les parents gardent 1/6 chacun, et le fils et les filles se partagent les 2/3 restants à 2:1.",
      },
      {
        question: "Qu’advient-il de la part de l’épouse dans le cas de la Minbariyya ?",
        answer: "Son 1/8 est réduit par le 'awl à 3/27, soit 1/9.",
      },
    ],
  },
};
