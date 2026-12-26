import { CaseExtrasText, CaseText } from '../content-localization.util';

export const FR_CASE_TEXT_PART2: Record<string, CaseText> = {
  'siblings-in-kalalah': {
    title: "Frères et sœurs dans un cas de kalalah",
    summary:
      "En l’absence de descendants et de père ou grand-père paternel, un frère germain et une sœur germaine se partagent la succession en tant qu’héritiers résiduaires.",
    scenario:
      "Une personne décède en laissant un frère germain et une sœur germaine, sans descendants, sans père et sans grand-père paternel : c’est un cas de kalalah.",
    heirs: [
      { label: "Frère germain", icon: 'UserRound' },
      { label: "Sœur germaine", icon: 'UserRound' },
    ],
    keyShares: [
      { label: "Frère germain", value: '2/3' },
      { label: "Sœur germaine", value: '1/3' },
    ],
    eligibleHeirs: [
      { label: "Frère germain", value: "2/3 - résiduaire, 2 parts" },
      { label: "Sœur germaine", value: "1/3 - résiduaire, 1 part" },
    ],
    blockedHeirs: [],
    calculationSteps: [
      "Il n’existe ni descendant ni père ni grand-père paternel : les frères et sœurs germains deviennent donc les héritiers effectifs.",
      "Aucun autre héritier à part fixe n’étant présent, le frère et la sœur germains prennent toute la succession en tant que résiduaires, selon un rapport de 2:1.",
      "Unités : frère 2, sœur 1 = 3 unités. Chaque unité = 1/3.",
      "Frère : 2/3. Sœur : 1/3.",
    ],
    ruleExplanation:
      "Dans un cas de kalalah, les frères germains sont toujours des héritiers résiduaires ; les sœurs germaines se joignent à eux selon le rapport habituel de 2:1 entre homme et femme.",
    relatedConcepts: ["Kalalah", "Asabah"],
  },
  'sister-with-a-daughter': {
    title: "Sœur avec une fille",
    summary:
      "Une sœur germaine devient héritière résiduaire (asabah ma'a al-ghayr) aux côtés de la fille du défunt.",
    scenario:
      "Une personne décède en laissant une fille et une sœur germaine, sans père ou grand-père paternel, sans fils et sans frère germain.",
    heirs: [
      { label: "Fille", icon: 'UserRound' },
      { label: "Sœur germaine", icon: 'UserRound' },
    ],
    keyShares: [
      { label: "Fille", value: '1/2' },
      { label: "Sœur germaine", value: '1/2' },
    ],
    eligibleHeirs: [
      { label: "Fille", value: "1/2 - part fixe (pas de fils)" },
      { label: "Sœur germaine", value: "1/2 - résiduaire (asabah ma'a al-ghayr), prend le reliquat" },
    ],
    blockedHeirs: [],
    calculationSteps: [
      "La fille prend sa part fixe de 1/2 (pas de fils).",
      "Comme une descendante est présente et qu’il n’existe pas de frère germain, la sœur germaine passe du statut d’héritière à part fixe à celui d’héritière résiduaire (asabah ma'a al-ghayr).",
      "Elle prend la totalité du reliquat : 1 - 1/2 = 1/2.",
    ],
    ruleExplanation:
      "C’est l’asabah ma'a al-ghayr, « résiduaire avec autrui » : une sœur germaine (ou consanguine) qui recevrait normalement une part fixe devient résiduaire parce qu’une fille ou une fille du fils est présente, et elle absorbe le reliquat après la part fixe de la descendante.",
    relatedConcepts: ["Asabah ma'a al-ghayr", "Ashab al-Furud", "Asabah"],
  },
  'mother-and-full-sisters': {
    title: "Mère et sœurs germaines",
    summary:
      "En l’absence d’autres héritiers, le reliquat restant est rendu (radd) à la mère et aux sœurs.",
    scenario:
      "Une personne décède en laissant sa mère et deux sœurs germaines, sans descendants, sans père ou grand-père paternel et sans conjoint.",
    heirs: [
      { label: "Mère", icon: 'UserRound' },
      { label: "Sœurs germaines", icon: 'UsersRound' },
    ],
    keyShares: [
      { label: "Mère", value: '1/5' },
      { label: "Sœurs germaines (2+)", value: '4/5' },
    ],
    eligibleHeirs: [
      { label: "Mère", value: "1/5 - part fixe de 1/6, augmentée par le radd" },
      { label: "Sœurs germaines (2+)", value: "4/5 - part fixe de 2/3, augmentée par le radd" },
    ],
    blockedHeirs: [],
    calculationSteps: [
      "Deux frères et sœurs ou plus (ici, les sœurs) réduisent la part de la mère à son 1/6, même si aucun descendant ne la concurrence.",
      "Deux sœurs germaines ou plus, sans frère germain, se partagent une part fixe de 2/3.",
      "Total des parts fixes : 1/6 + 2/3 = 5/6. Reliquat : 1/6.",
      "Aucun héritier résiduaire n’existe pour réclamer le reliquat, il est donc rendu (radd) proportionnellement : la mère et les sœurs étaient dans un rapport de 1:4.",
      "Mère : 1/6 + (1/6 x 1/5) = 1/5. Sœurs : 2/3 + (1/6 x 4/5) = 4/5.",
    ],
    ruleExplanation:
      "En l’absence de conjoint, le radd répartit le reliquat non réclamé entre tous les héritiers à part fixe, proportionnellement à leurs parts existantes : ici, la mère et les sœurs.",
    relatedConcepts: ["Radd", "Kalalah", "Ashab al-Furud"],
  },
  'awl-example': {
    title: "Exemple de 'awl (réduction)",
    summary:
      "Les parts fixes dépassent la succession entière, donc chaque part est réduite proportionnellement ('awl).",
    scenario:
      "Une femme décède en laissant son mari, sa mère et deux sœurs germaines, sans père ou grand-père paternel et sans descendants.",
    heirs: [
      { label: "Mari", icon: 'UserRound' },
      { label: "Mère", icon: 'UserRound' },
      { label: "Sœurs germaines", icon: 'UsersRound' },
    ],
    keyShares: [
      { label: "Mari", value: '3/8' },
      { label: "Mère", value: '1/8' },
      { label: "Sœurs germaines (2+)", value: '1/2' },
    ],
    eligibleHeirs: [
      { label: "Mari", value: "3/8 - part réduite par le 'awl à partir de 1/2" },
      { label: "Mère", value: "1/8 - part réduite par le 'awl à partir de 1/6" },
      { label: "Sœurs germaines (2+)", value: "1/2 - part réduite par le 'awl à partir de 2/3" },
    ],
    blockedHeirs: [],
    calculationSteps: [
      "Mari (pas de descendant) : 1/2. Mère (2+ frères et sœurs réduisent sa part) : 1/6. Sœurs germaines (2+, pas de frère) : 2/3.",
      "Dénominateur commun 6 : mari 3/6, mère 1/6, sœurs 4/6 - total 8/6, ce qui dépasse 1.",
      "Le 'awl multiplie chaque part par 6/8 : mari 3/6 x 6/8 = 3/8, mère 1/6 x 6/8 = 1/8, sœurs 4/6 x 6/8 = 1/2.",
      "Nouveau total : 3/8 + 1/8 + 1/2 = 1 (désormais exprimé sur un dénominateur de 8 au lieu de 6).",
    ],
    ruleExplanation:
      "Le 'awl s’applique lorsque les parts fixes seules dépassent la succession entière. La part de chaque héritier à part fixe, conjoint compris, est réduite selon le même rapport, de sorte que le total revient exactement à un.",
    relatedConcepts: ["'Awl", "Ashab al-Furud"],
  },
  'radd-example': {
    title: "Exemple de radd (retour du reliquat)",
    summary:
      "Après les parts fixes, le reliquat est rendu aux héritiers par le sang, jamais au conjoint.",
    scenario: "Un homme décède en laissant son épouse et une fille, sans autres héritiers.",
    heirs: [
      { label: "Épouse", icon: 'UserRound' },
      { label: "Fille", icon: 'UserRound' },
    ],
    keyShares: [
      { label: "Épouse", value: '1/8' },
      { label: "Fille", value: '7/8' },
    ],
    eligibleHeirs: [
      { label: "Épouse", value: "1/8 - part fixe, inchangée par le radd" },
      { label: "Fille", value: "7/8 - part fixe de 1/2, augmentée de tout le surplus du radd" },
    ],
    blockedHeirs: [],
    calculationSteps: [
      "L’épouse prend sa part fixe de 1/8 (un descendant est présent).",
      "La fille prend sa part fixe de 1/2 (pas de fils).",
      "Total des parts fixes : 1/8 + 1/2 = 5/8. Reliquat : 3/8.",
      "Il n’existe aucun héritier résiduaire, le reliquat est donc rendu (radd), mais seulement aux héritiers par le sang, jamais au conjoint.",
      "La fille est la seule héritière à part fixe autre que le conjoint ; elle reçoit donc la totalité du surplus de 3/8 : 1/2 + 3/8 = 7/8.",
    ],
    ruleExplanation:
      "Le radd rend le reliquat non réclamé aux héritiers à part fixe lorsqu’il n’existe aucun héritier résiduaire, mais la part du conjoint n’augmente jamais par le radd : ici, l’épouse reste à exactement 1/8 tandis que la fille absorbe le reste.",
    relatedConcepts: ["Radd", "Ashab al-Furud"],
  },
};

export const FR_CASE_EXTRAS_TEXT_PART2: Record<string, CaseExtrasText> = {
  'siblings-in-kalalah': {
    metaTitle: "Héritage d’un frère et d’une sœur sans parents ni enfants",
    metaDescription:
      "Qui hérite d’une personne sans enfants ni père en islam : frère et sœur à 2:1, avec un conjoint, si l’un d’eux meurt avant le partage, et montants.",
    quickAnswer:
      "En l’absence d’enfants, de père et de grand-père, un frère germain et une sœur germaine se partagent toute la succession à 2:1 : le frère prend 2/3 et la sœur 1/3.",
    sections: [
      {
        heading: "Pourquoi les frères et sœurs héritent ici",
        body:
          "Ce cas relève du [kalalah](/learn/kalalah) : le défunt n’a laissé ni enfant, ni enfant de fils, ni père, ni grand-père paternel, de sorte que les frères et sœurs héritent de toute la succession. Le verset [Coran 4:176](https://quran.com/4/176) accorde aux frères et sœurs germains le même rapport de 2:1 qu’aux fils et aux filles. Dans l’école hanafite, le grand-père paternel exclut les frères et sœurs exactement comme le père ; les autres écoles permettent aux frères et sœurs de partager avec lui.",
      },
      {
        heading: "Si le défunt était marié",
        body:
          "Le conjoint prend toujours sa part en premier, et le frère et la sœur se partagent le reste à 2:1.\n\nUn homme laisse son épouse, un frère germain et une sœur germaine : épouse 1/4 = 375,000 (pas d’enfants) ; frère 750,000 ; sœur 375,000.\n\nUne femme laisse son mari, un frère germain et une sœur germaine : mari 1/2 = 750,000 ; frère 500,000 ; sœur 250,000.",
      },
      {
        heading: "Si la sœur décède avant le partage de la succession",
        body:
          "Ses 500,000 lui appartenaient dès l’instant du décès de son frère ou de sa sœur ; ils ne reviennent donc pas à son frère. Ils entrent dans sa propre succession et passent à ses propres héritiers. Si elle laisse son mari et un fils, le mari prend 1/4 (125,000) et le fils 375,000. Chaque décès est calculé séparément, comme l’explique la leçon sur [ce qui est payé avant l’héritage](/learn/estate-before-distribution).",
      },
      {
        heading: "Ce qui change si la famille est différente (succession de PKR 1,500,000)",
        body:
          "La mère est aussi en vie : deux frères et sœurs réduisent sa part à 1/6 = 250,000. Les 1,250,000 restants sont partagés à 2:1 : frère 833,333, sœur 416,667.\n\nLe père est en vie : il prend tout, et le frère comme la sœur sont exclus.\n\nSeule la sœur survit : elle prend sa part fixe de 1/2, et l’autre moitié lui revient par le radd (retour du surplus), de sorte qu’elle reçoit toute la succession.",
      },
    ],
    faqs: [
      {
        question: "Les frères et les sœurs partagent-ils à parts égales ?",
        answer:
          "Les frères et sœurs germains et consanguins partagent à 2:1, le frère prenant le double de la sœur. Les frères et sœurs utérins partagent à parts égales.",
      },
      {
        question: "Les enfants d’un frère décédé héritent-ils aux côtés de ses frères et sœurs ?",
        answer:
          "Non. Un frère vivant exclut les neveux. Les neveux n’héritent que s’il n’y a ni frère ni autre héritier résiduaire plus proche.",
      },
      {
        question: "Et si les seules héritières sont deux sœurs germaines ?",
        answer:
          "Elles prennent leur part fixe de 2/3, et le 1/3 restant leur revient par le radd, de sorte qu’elles se partagent toute la succession.",
      },
      {
        question: "Les frères et sœurs utérins héritent-ils aux côtés des frères et sœurs germains ?",
        answer:
          "Oui. Les frères et sœurs utérins prennent 1/6 (un seul) ou 1/3 (deux ou plus), et les frères et sœurs germains prennent le reliquat.",
      },
      {
        question: "Le grand-père paternel exclut-il les frères et sœurs ?",
        answer: "Dans l’école hanafite, oui, exactement comme le père.",
      },
    ],
  },
  'sister-with-a-daughter': {
    metaTitle: "Part de la sœur en présence d’une fille en islam",
    metaDescription:
      "Pourquoi la sœur germaine hérite avec la fille du défunt en islam, pourquoi elle prend le reliquat plutôt qu’une moitié fixe, et exemples chiffrés.",
    quickAnswer:
      "La fille prend sa part fixe de 1/2. La sœur germaine du défunt devient héritière résiduaire grâce à la fille et prend l’autre 1/2.",
    sections: [
      {
        heading: "Résiduaire « avec autrui »",
        body:
          "Une sœur germaine a normalement une part fixe. Lorsque le défunt laisse une fille (ou une fille du fils) et pas de fils, la sœur prend plutôt ce qui reste après la part de la fille. Les savants appellent cela [asabah ma'a al-ghayr](/learn/full-and-half-siblings). Cela repose sur le jugement d’Abdullah ibn Mas'ud (rapporté dans Sahih al-Bukhari), qui déclara suivre le propre jugement du Prophète (paix et bénédictions sur lui) : la fille prit la moitié, la fille du fils un sixième, et la sœur le reste.",
      },
      {
        heading: "Pourquoi elle prend le reliquat et non une moitié fixe",
        body:
          "Dans cette famille, la réponse est la même dans les deux cas : moitié-moitié. La différence apparaît dès qu’on ajoute une épouse. En tant qu’héritière résiduaire, la sœur prend ce qui reste après le 1/8 de l’épouse et le 1/2 de la fille : sur PKR 2,000,000, cela donne épouse 250,000, fille 1,000,000, sœur 750,000.\n\nSi elle gardait plutôt une moitié fixe, les parts totaliseraient 9/8 et le 'awl (réduction proportionnelle des parts) réduirait toutes les parts, celles de l’épouse et de la fille comprises : environ 222,222, 888,889 et 888,889. La règle selon laquelle une sœur devient résiduaire avec une fille protège les parts entières de la fille et de la veuve.",
      },
      {
        heading: "Avec une fille et une fille du fils",
        body:
          "C’est le cas qu’a tranché Abdullah ibn Mas'ud. La fille prend 1/2 et la fille du fils 1/6, ce qui complète les deux tiers que les filles peuvent prendre ensemble. La sœur prend ce qui reste, 1/3. Sur PKR 2,000,000 : fille 1,000,000 ; fille du fils 333,333 ; sœur 666,667.",
      },
      {
        heading: "Ce qui change si la famille est différente (succession de PKR 2,000,000)",
        body:
          "Deux filles et une sœur : filles 2/3 = 1,333,333 (666,667 chacune) ; sœur 666,667.\n\nUn frère consanguin est aussi en vie : la sœur, désormais résiduaire, a le rang d’un frère germain et l’exclut. Fille 1,000,000 ; sœur 1,000,000.\n\nUn frère germain est aussi en vie : le frère et la sœur se partagent les 1,000,000 restants à 2:1, frère 666,667 et sœur 333,333.",
      },
    ],
    faqs: [
      {
        question: "Une fille exclut-elle sa tante (la sœur du défunt) ?",
        answer:
          "Non. Une fille exclut les frères et sœurs utérins, mais les sœurs germaines et consanguines deviennent héritières résiduaires à ses côtés.",
      },
      {
        question: "La même règle s’applique-t-elle à une sœur consanguine ?",
        answer: "Oui, s’il n’y a ni sœur germaine ni frère germain avant elle.",
      },
      {
        question: "Combien reçoit la sœur ?",
        answer: "Ce qui reste après la part de la fille : 1/2 dans ce cas.",
      },
      {
        question: "Qu’est-ce qui change si le défunt a aussi laissé une épouse ?",
        answer: "L’épouse prend 1/8, la fille 1/2, et la sœur les 3/8 restants.",
      },
      {
        question: "Et si le défunt a laissé un fils ?",
        answer: "Un fils exclut entièrement la sœur ; elle n’hérite de rien.",
      },
    ],
  },
  'mother-and-full-sisters': {
    metaTitle: "Héritage de la mère et des sœurs en islam : le partage par radd",
    metaDescription:
      "Quand seules la mère et les sœurs germaines héritent en islam : leurs parts, le retour du surplus, l’effet d’une seule sœur et le parent souvent oublié.",
    quickAnswer:
      "Le 1/6 de la mère et les 2/3 des deux sœurs laissent 1/6 non réclamé. Le radd (retour du surplus) le rend proportionnellement, si bien que la mère reçoit 1/5 et les sœurs 4/5 de la succession.",
    sections: [
      {
        heading: "Comment le surplus est rendu",
        body:
          "Les parts fixes ici (1/6 pour la mère, 2/3 pour les sœurs) ne totalisent que 5/6, et il n’y a aucun héritier résiduaire pour prendre le reste. Le [radd](/learn/radd) rend le surplus aux héritiers à part fixe proportionnellement à leurs parts. Le 1/6 de la mère et les 4/6 des sœurs sont dans un rapport de 1 à 4 : la succession est donc divisée en 5 parts, une pour la mère, quatre pour les sœurs.",
      },
      {
        heading: "Une sœur au lieu de deux",
        body:
          "Le nombre de sœurs modifie la part de la mère en plus de la leur. Avec une seule sœur germaine, la part de la mère n’est pas réduite : elle prend 1/3, et la sœur 1/2. Ces parts totalisent 5/6, et le radd divise donc toute la succession dans le rapport de 2 à 3. Sur PKR 1,000,000, la mère reçoit 400,000 et la sœur 600,000, soit le double des 200,000 de la mère dans le cas des deux sœurs.",
      },
      {
        heading: "Vérifiez d’abord l’existence d’un parent masculin du côté paternel",
        body:
          "Le radd n’a lieu que lorsqu’il n’existe absolument aucun héritier résiduaire, et les familles oublient souvent les plus éloignés. Un oncle paternel, ou le fils d’un oncle paternel, compte toujours. Si un tel cousin est en vie, il n’y a pas de radd : la mère garde 1/6 (166,667), les deux sœurs 2/3 (333,333 chacune), et le cousin prend les 166,667 restants.\n\nAvant de partager par le radd, assurez-vous que le défunt n’a laissé ni frère, ni neveu, ni oncle paternel, ni fils d’oncle, que le lien soit germain ou consanguin.",
      },
      {
        heading: "Ce qui change si la famille est différente (succession de PKR 1,000,000)",
        body:
          "Un frère germain est aussi en vie : les sœurs deviennent résiduaires avec lui et il n’y a pas de surplus. Mère 1/6 = 166,667 ; les 833,333 restants se partagent à raison de 2 parts pour le frère et 1 part pour chaque sœur : frère 416,667, sœurs 208,333 chacune.\n\nUn mari est aussi en vie : les parts fixes dépassent alors la succession et le 'awl (réduction proportionnelle des parts) s’applique. Voir le [cas pratique de 'awl](/common-cases/awl-example).",
      },
    ],
    faqs: [
      {
        question: "Pourquoi la part de la mère est-elle réduite à 1/6 alors qu’il n’y a pas d’enfants ?",
        answer:
          "Deux frères et sœurs ou plus du défunt réduisent la part de la mère de 1/3 à 1/6, même lorsqu’ils n’héritent eux-mêmes de rien.",
      },
      {
        question: "Un conjoint participerait-il au radd ?",
        answer:
          "Non. Dans l’école hanafite, le surplus n’est rendu qu’aux parents par le sang, jamais au mari ni à l’épouse.",
      },
      {
        question: "Combien reçoit chaque sœur ?",
        answer: "Les sœurs se partagent 4/5, donc deux sœurs reçoivent 2/5 chacune.",
      },
      {
        question: "Pourquoi les sœurs reçoivent-elles plus que la mère ?",
        answer: "Leur part fixe (2/3) vaut quatre fois celle de la mère (1/6), et le radd conserve cette proportion.",
      },
      {
        question: "Et si le père était en vie ?",
        answer:
          "Il exclurait les sœurs. La mère prendrait toujours 1/6 à cause des deux sœurs, et le père les 5/6 restants.",
      },
    ],
  },
  'awl-example': {
    metaTitle: "Héritage du mari, de la mère et de deux sœurs en islam ('awl)",
    metaDescription:
      "Une femme laisse mari, mère et deux sœurs : pourquoi les parts coraniques dépassent la succession, comment le 'awl les réduit d’un quart, et le cas d’une sœur.",
    quickAnswer:
      "Le 1/2 du mari, le 1/6 de la mère et les 2/3 des sœurs totalisent 8/6 de la succession. Le 'awl réduit chaque part selon le même rapport : mari 3/8, mère 1/8, sœurs 1/2.",
    sections: [
      {
        heading: "Pourquoi le 'awl est nécessaire",
        body:
          "Sans ajustement, les parts seraient ici : mari 800,000, mère 266,667 et sœurs 1,066,667, soit un total de 2,133,333 pour une succession de 1,600,000. Le ['awl](/learn/awl) (réduction proportionnelle des parts) réduit chaque part fixe selon le même rapport, de sorte que chaque héritier supporte le manque en proportion de sa part et que personne n’est écarté. Cette pratique remonte à Omar ibn al-Khattab, qui l’adopta après avoir consulté les Compagnons ; Ibn Abbas ne l’accepta pas.",
      },
      {
        heading: "Chacun renonce au même quart",
        body:
          "Une façon simple d’expliquer ce cas à une famille : les droits totalisent 8 parts alors qu’il n’en existe que 6, donc chaque héritier reçoit 6/8, soit les trois quarts, de ce que sa fraction coranique lui aurait donné. Les 800,000 du mari deviennent 600,000, les 266,667 de la mère deviennent 200,000, et les 1,066,667 des sœurs deviennent 800,000 (400,000 chacune). Personne n’est visé en particulier, et personne ne perd proportionnellement plus que les autres.",
      },
      {
        heading: "Avec une seule sœur",
        body:
          "Une seule sœur germaine change deux choses. Elle prend 1/2 au lieu des 2/3 que se partagent deux sœurs, et un seul frère ou une seule sœur ne réduit pas la part de la mère : celle-ci prend désormais 1/3. Les parts deviennent 1/2, 1/3 et 1/2, ce qui dépasse encore la succession, à 4/3. Sur une base de 6, cela fait de nouveau 3 + 2 + 3 = 8. Sur PKR 1,600,000 : mari 600,000 ; mère 400,000 ; sœur 600,000.",
      },
      {
        heading: "Comment on écrit le 'awl",
        body:
          "Les savants expriment le 'awl en augmentant le dénominateur commun. Ici, la base de 6 passe à 8 : les parts (3 pour le mari, 1 pour la mère et 4 pour les sœurs) s’entendent désormais sur 8 au lieu de 6. Dans le Faraid classique, une base de 6 peut passer à 7, 8, 9 ou 10, une base de 12 à 13, 15 ou 17, et une base de 24 seulement à 27.",
      },
    ],
    faqs: [
      {
        question: "Le 'awl réduit-il aussi la part du mari ?",
        answer:
          "Oui. Le 'awl est le seul ajustement qui réduit la part d’un conjoint. La part de chaque héritier à part fixe est réduite selon le même rapport.",
      },
      {
        question: "Le 'awl est-il l’inverse du radd ?",
        answer:
          "Oui. Le 'awl réduit des parts dont le total dépasse la succession ; le radd augmente des parts dont le total lui est inférieur, lorsqu’il n’existe aucun héritier résiduaire.",
      },
      {
        question: "Combien reçoit le mari ?",
        answer: "Les trois huitièmes de la succession après le 'awl, au lieu de la moitié.",
      },
      {
        question: "Pourquoi les sœurs ne peuvent-elles pas simplement prendre moins ?",
        answer:
          "Toutes les parts ici sont fixées par le Coran, aucune n’a donc la priorité. Le 'awl répartit équitablement le manque entre tous les héritiers.",
      },
      {
        question: "Un frère germain changerait-il le résultat ?",
        answer:
          "Oui. Avec un frère germain, les sœurs deviennent résiduaires, le mari et la mère gardent 1/2 et 1/6, et le frère et les sœurs se partagent le 1/3 restant, de sorte qu’aucun 'awl n’est nécessaire.",
      },
    ],
  },
  'radd-example': {
    metaTitle: "Exemple de radd : héritage d’une épouse et d’une fille en islam",
    metaDescription:
      "Exemple de radd : un homme laisse son épouse et une fille. Pourquoi la fille reçoit 7/8, pourquoi l’épouse reste à 1/8, et ce que d’autres familles changent.",
    quickAnswer:
      "L’épouse garde sa part fixe de 1/8. La fille prend son 1/2 plus tout le surplus de 3/8 par le radd, et reçoit ainsi 7/8, car le conjoint ne participe jamais au radd.",
    sections: [
      {
        heading: "Pourquoi la part de l’épouse n’augmente pas",
        body:
          "La part de l’épouse est fixée par le verset [Coran 4:12](https://quran.com/4/12) et, dans l’école hanafite, elle n’augmente jamais par le radd, car le [radd](/learn/radd) suit la parenté par le sang et le mariage n’est pas un lien de sang. La fille, seule parente par le sang ici, reçoit sa moitié fixe et la totalité du surplus.",
      },
      {
        heading: "Résoudre ce cas étape par étape",
        body:
          "1. Vérifiez qu’il n’existe aucun héritier résiduaire : ni fils ni fils du fils, ni père ni grand-père paternel, ni frère, neveu, oncle paternel ou fils d’oncle. Si l’un d’eux est en vie, il prend le reliquat et il ne s’agit pas d’un cas de radd.\n\n2. Donnez à l’épouse sa part fixe de 1/8 : 100,000.\n\n3. Donnez à la fille sa part fixe de 1/2 : 400,000. Il reste 300,000 non réclamés.\n\n4. Rendez les 300,000 aux parents par le sang en proportion de leurs parts. La fille est la seule, elle reçoit donc la totalité et termine avec 700,000.",
      },
      {
        heading: "Deux filles et la mère",
        body:
          "Lorsqu’il y a plus d’un parent par le sang, le surplus est partagé proportionnellement. Avec l’épouse, deux filles et la mère du défunt : l’épouse prend 1/8 (100,000). Les 2/3 des filles et le 1/6 de la mère sont dans un rapport de 4 à 1, donc les 700,000 restants sont divisés en cinq parts : les filles reçoivent 560,000 (280,000 chacune) et la mère 140,000.",
      },
      {
        heading: "Ce qui change si la famille est différente (succession de PKR 800,000)",
        body:
          "Deux filles : épouse 100,000 ; les filles se partagent les 700,000 restants, 350,000 chacune.\n\nLa mère du défunt est aussi en vie : épouse 100,000. Le 1/2 de la fille et le 1/6 de la mère sont dans un rapport de 3 à 1, donc les 700,000 restants se répartissent ainsi : fille 525,000, mère 175,000.\n\nUne femme laisse son mari et une fille : mari 1/4 = 200,000 ; fille 600,000.",
      },
    ],
    faqs: [
      {
        question: "Et si l’épouse est la seule héritière ?",
        answer:
          "Elle prend 1/4. Classiquement, le reste va aux parents éloignés, puis au trésor public ; de nombreux savants hanafites ultérieurs permettent qu’il lui revienne lorsqu’il n’existe aucun parent. Soumettez ce cas à un savant.",
      },
      {
        question: "Le frère du défunt ne prend-il pas le surplus ?",
        answer:
          "Il le prendrait s’il existait : un frère est un héritier résiduaire, et le radd n’a lieu que lorsqu’il n’existe absolument aucun héritier résiduaire.",
      },
      {
        question: "Combien reçoit la fille ?",
        answer: "Les sept huitièmes : sa part fixe de 1/2 plus le surplus de 3/8.",
      },
      {
        question: "Et si le père du défunt était en vie ?",
        answer:
          "Il prendrait 1/6 plus le reliquat, soit 3/8 au total. L’épouse garde 1/8, la fille 1/2, et il n’y a pas de radd.",
      },
      {
        question: "Que signifie radd ?",
        answer:
          "Retour. Le surplus qu’aucun héritier résiduaire ne peut réclamer est rendu aux parents par le sang qui détiennent des parts fixes.",
      },
    ],
  },
};
