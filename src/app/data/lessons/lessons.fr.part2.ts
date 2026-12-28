import { LessonText } from '../content-localization.util';

/** French text for lessons 6 to 11 (full-and-half-siblings to worked-examples), translated from lessons.data.ts. */
export const FR_LESSON_TEXT_PART2: Record<string, LessonText> = {
  'full-and-half-siblings': {
    title: 'Héritage des demi-frères et demi-sœurs en islam : germains, consanguins et utérins',
    summary: 'Les règles applicables aux frères et sœurs, aux frères et sœurs utérins, et leurs droits à l’héritage.',
    metaTitle: 'Demi-frères et sœurs en islam : germains, consanguins, utérins',
    metaDescription:
      'Comment héritent en islam les frères et sœurs germains, consanguins et utérins : quand ils héritent, parts des sœurs, qui exclut qui, exemples chiffrés.',
    difficulty: 'Intermédiaire',
    quickAnswer:
      'Les frères et sœurs n’héritent que si le défunt n’a laissé ni fils, ni fils du fils, ni père, ni grand-père paternel. Les germains partagent à raison de 2:1, les consanguins viennent au rang inférieur, et les utérins reçoivent 1/6 ou 1/3, partagé à parts égales.',
    sections: [
      {
        heading: 'Trois sortes de frères et sœurs',
        body:
          'Le Faraid distingue les frères et sœurs germains (même mère et même père), les frères et sœurs consanguins (même père, mère différente) et les frères et sœurs utérins (même mère, père différent). Le verset 4:176 du Coran traite des deux premières catégories ; le verset 4:12 traite des frères et sœurs utérins.',
      },
      {
        heading: 'Quand les frères et sœurs peuvent-ils hériter ?',
        body:
          'Aucun frère ni aucune sœur, de quelque catégorie que ce soit, n’hérite tant que le défunt laisse un fils, un fils du fils, un père ou, dans l’école hanafite, un grand-père paternel. Les frères et sœurs utérins sont en outre exclus par toute fille ou fille du fils. Les germains et les consanguins ne sont pas exclus par les filles : ils prennent le reliquat après les parts des filles. Lorsque le défunt ne laisse aucun enfant ni père, le cas s’appelle [kalalah](/learn/kalalah).',
      },
      {
        heading: 'Frères germains et sœurs germaines',
        body:
          'Le frère germain est un héritier résiduaire. Lorsqu’il est présent, les sœurs germaines se partagent le reliquat avec lui, le frère recevant le double d’une sœur.\n\nEn l’absence de frère germain, une sœur germaine reçoit une part fixe de 1/2, et deux sœurs ou plus se partagent 2/3. Si le défunt a laissé une fille ou une fille du fils, la sœur germaine [devient plutôt résiduaire par elle](/common-cases/sister-with-a-daughter) (asabah ma’a al-ghayr) et prend ce que laisse la part de la fille.\n\nSur PKR 12,000,000 avec [un frère germain et une sœur germaine](/common-cases/siblings-in-kalalah) : le frère reçoit 8,000,000, la sœur 4,000,000.',
      },
      {
        heading: 'Frères et sœurs consanguins',
        body:
          'Les frères et sœurs consanguins suivent le même schéma que les germains, un rang plus bas. Un frère germain les exclut tous. Une sœur germaine devenue résiduaire par une fille les exclut également.\n\nUne sœur germaine seule, avec sa part de 1/2, laisse 1/6 à une sœur consanguine, ce qui complète les 2/3. Deux sœurs germaines ou plus épuisent les 2/3 et excluent les sœurs consanguines, sauf si un frère consanguin est présent et les rend résiduaires avec lui.\n\nSur PKR 12,000,000 avec une sœur germaine et un frère consanguin : la sœur reçoit 6,000,000 (1/2) ; le frère consanguin reçoit 6,000,000 (le reliquat).',
      },
      {
        heading: 'Frères et sœurs utérins',
        body:
          'Un frère utérin ou une sœur utérine seul(e) reçoit 1/6. Deux ou plus se partagent 1/3 à parts égales, hommes et femmes de même. C’est le seul endroit du Faraid où un [frère et une sœur](/guides/brother-and-sister-share-in-inheritance) de la même catégorie reçoivent toujours la même part.\n\nIls sont exclus par tout enfant ou enfant du fils du défunt, par le père et par le grand-père paternel, mais pas par les frères et sœurs germains : utérins et germains peuvent hériter ensemble.\n\nSur PKR 12,000,000 avec la mère, un frère utérin, une sœur utérine et un frère germain : la mère reçoit 1/6 (2,000,000), parce qu’il y a deux frères et sœurs ou plus. Le frère utérin et la sœur utérine se partagent 1/3 à parts égales : 2,000,000 chacun. Le frère germain prend les 6,000,000 restants.',
      },
      {
        heading: 'Demi-frères et sœurs et frères et sœurs par alliance : une différence',
        body:
          'Un demi-frère ou une demi-sœur a un parent en commun avec le défunt : c’est donc un parent par le sang, qui peut hériter selon les règles ci-dessus. Un frère ou une sœur par alliance n’a aucun parent en commun : c’est l’enfant d’un beau-parent issu d’un autre mariage. Les frères et sœurs par alliance n’héritent jamais les uns des autres, aussi proches qu’ils aient été, mais chacun peut recevoir jusqu’à un tiers par legs.',
      },
      {
        heading: 'Le cas de la Mushtaraka',
        body:
          'Une femme laisse son mari, sa mère, deux frères utérins et un frère germain. Le mari reçoit 1/2, la mère 1/6 et les frères utérins 1/3 : les parts fixes épuisent toute la succession, et le frère germain, héritier résiduaire, ne reçoit rien.\n\nCertaines écoles permettent au frère germain de partager le tiers des frères utérins, puisqu’il est lui aussi fils de la mère. L’école hanafite ne le permet pas : un héritier résiduaire ne prend que ce que laissent les parts fixes.\n\nSur PKR 12,000,000 : le mari reçoit 6,000,000 ; la mère 2,000,000 ; chaque frère utérin 2,000,000 ; le frère germain rien.',
      },
    ],
    faqs: [
      {
        question: 'Les frères et sœurs héritent-ils si la mère est vivante ?',
        answer: 'Oui. La mère n’exclut pas les frères et sœurs. Deux frères et sœurs ou plus réduisent sa part de 1/3 à 1/6.',
      },
      {
        question: 'Les frères et sœurs par alliance héritent-ils ?',
        answer: 'Non. Seuls les frères et sœurs qui ont au moins un parent en commun avec le défunt sont héritiers.',
      },
      {
        question: 'Une fille exclut-elle ses oncles ?',
        answer:
          'Non. Elle prend sa part fixe et, s’il n’y a ni fils, ni père, ni grand-père, le reliquat revient au parent mâle le plus proche du côté du père : un frère, puis un neveu, puis un oncle paternel. En revanche, elle exclut les frères et sœurs utérins du défunt.',
      },
      {
        question: 'Les frères et sœurs utérins reçoivent-ils des parts égales ?',
        answer: 'Oui. Les frères et sœurs utérins partagent toujours à parts égales : un seul reçoit 1/6 et deux ou plus se partagent 1/3.',
      },
      {
        question: 'Que reçoit une sœur germaine lorsque le défunt a laissé une fille ?',
        answer: 'Elle devient héritière résiduaire par la fille et prend tout ce qui reste après la part fixe de la fille.',
      },
    ],
    relatedGlossaryTerms: ['Kalalah', 'Hajb', "Asabah ma'a al-ghayr"],
  },
  'hajb': {
    title: 'Le hajb dans l’héritage islamique : qui exclut qui',
    summary: 'Comprendre les types de règles d’exclusion et la manière dont des héritiers peuvent être écartés.',
    metaTitle: 'Le hajb dans l’héritage islamique : qui exclut qui, exemples',
    metaDescription:
      'Le hajb (exclusion) dans l’héritage islamique : exclusion totale et partielle, ordre des résiduaires, héritage des neveux et exemples chiffrés.',
    difficulty: "Sujet central",
    quickAnswer:
      'Le hajb est l’exclusion : un parent plus proche écarte ou réduit un parent plus éloigné. Le mari, l’épouse, le père, la mère, le fils et la fille ne sont jamais exclus, et un fils, un père ou, chez les hanafites, un grand-père exclut tous les frères et sœurs.',
    sections: [
      {
        heading: 'Exclusion et empêchements',
        body:
          'Le hajb est l’exclusion ou la réduction de la part d’un héritier parce qu’un parent plus proche survit au défunt. Il se distingue d’un empêchement à l’héritage, comme l’homicide ou la différence de religion, qui écarte entièrement une personne.\n\nLa différence compte : une personne écartée par un empêchement est traitée comme absente et n’a d’effet sur personne. Une personne exclue par le hajb peut encore réduire la part d’autres héritiers. Deux frères exclus par le père [réduisent quand même la mère](/learn/parents-and-grandparents) de 1/3 à 1/6.',
      },
      {
        heading: 'Exclusion totale et exclusion partielle',
        body:
          'L’exclusion totale (hajb al-hirman) écarte entièrement un héritier : un fils exclut son propre fils, et un père exclut le grand-père paternel.\n\nL’exclusion partielle (hajb al-nuqsan) fait passer un héritier à une part plus petite : un enfant réduit [le mari](/learn/spouses-in-faraid) de 1/2 à 1/4, l’épouse de 1/4 à 1/8, et la mère de 1/3 à 1/6.',
      },
      {
        heading: 'Ceux qui peuvent seulement être réduits, jamais écartés',
        body:
          'L’exclusion totale ne touche jamais la famille la plus proche : les deux conjoints, les deux parents, les fils et les filles. L’exclusion partielle peut toutefois s’appliquer à eux, comme le montrent les exemples ci-dessus. La [leçon sur les fondements](/learn/foundations-of-inheritance) explique pourquoi ces six héritiers forment le noyau de chaque cas.',
      },
      {
        heading: 'Trois principes qui décident qui exclut qui',
        body:
          'Celui qui est apparenté par l’intermédiaire d’une personne est exclu par cette personne. Le père exclut le grand-père paternel, et le fils exclut le fils du fils. L’exception est la mère : elle n’exclut pas les frères et sœurs utérins, bien qu’ils soient apparentés au défunt par elle.\n\nLe plus proche exclut le plus éloigné. Un fils exclut un fils du fils ; un frère exclut un neveu ; un neveu exclut un oncle.\n\nÀ degré égal, le lien le plus fort exclut le plus faible. Un frère germain exclut un frère consanguin, parce qu’il est apparenté par les deux parents.',
      },
      {
        heading: 'L’ordre des héritiers résiduaires',
        body:
          'Une fois les parts fixes versées, le reliquat revient au premier parent mâle dans l’ordre suivant. Chaque groupe exclut tous ceux qui viennent après lui :\n\n1. Les fils, puis les fils des fils, à quelque degré que ce soit.\n\n2. Le père, puis le grand-père paternel.\n\n3. Les frères germains, puis les frères consanguins.\n\n4. Les fils des frères germains, puis les fils des frères consanguins, et leurs fils.\n\n5. Les oncles paternels germains, puis les oncles paternels consanguins.\n\n6. Les fils de ces oncles (cousins), et leurs fils.\n\nÀ l’intérieur d’un groupe, la génération la plus proche passe en premier et, à génération égale, un lien par les deux parents l’emporte sur un lien par le père seul. Les sœurs et les filles n’entrent dans cet ordre qu’aux côtés d’un frère de leur propre degré, ou lorsque des sœurs deviennent résiduaires avec une fille.',
      },
      {
        heading: 'Les neveux héritent-ils en islam ?',
        body:
          'Le fils d’un frère n’hérite que si le défunt n’a laissé ni fils, ni fils du fils, ni père, ni grand-père paternel, ni frère. Il prend alors le reliquat après les parts fixes. Le fils d’un frère germain passe aussi avant le fils d’un frère consanguin.\n\nLes enfants d’une sœur n’héritent jamais comme héritiers principaux : ce sont des parents éloignés (dhawil arham), comme les enfants d’une fille. Les nièces, y compris la fille d’un frère, sont dans la même situation.',
      },
      {
        heading: 'L’exclusion dans trois cas pratiques',
        body:
          'Chacun porte sur un actif net successoral de PKR 12,000,000.\n\nUn homme laisse son épouse, un fils et deux frères germains. Le fils exclut les deux frères. L’épouse reçoit 1/8 (1,500,000) et le fils les 10,500,000 restants.\n\nUn homme laisse son épouse, un fils de frère germain et trois fils de frère consanguin. Le lien plus fort du neveu germain exclut les trois neveux consanguins. L’épouse reçoit 1/4 (3,000,000), parce qu’il n’y a pas d’enfant, et le neveu germain les 9,000,000 restants.\n\nUn homme laisse une fille et un fils de frère consanguin. Une fille n’exclut pas les neveux : la fille reçoit donc 1/2 (6,000,000) et le neveu les 6,000,000 restants.',
      },
      {
        heading: 'Les règles d’exclusion les plus importantes en pratique',
        body:
          '[Un fils ou un fils du fils](/learn/children-and-grandchildren) exclut tous les frères, sœurs, neveux et oncles du défunt.\n\nUn père ou, dans l’école hanafite, un grand-père paternel exclut tous les frères et sœurs, de quelque catégorie que ce soit.\n\nTout enfant ou enfant du fils, y compris une fille, [exclut les frères et sœurs utérins](/learn/full-and-half-siblings). Une fille n’exclut pas les frères du défunt, comme le montre le [cas de l’épouse, de la fille et du frère](/common-cases/wife-daughter-and-brother).\n\nDeux filles ou plus excluent les filles du fils, sauf si un fils du fils est présent, et deux sœurs germaines ou plus excluent les sœurs consanguines, sauf si un frère consanguin est présent.',
      },
    ],
    faqs: [
      {
        question: 'Un héritier exclu peut-il encore influer sur les autres parts ?',
        answer: 'Oui. Les frères et sœurs exclus par le père réduisent quand même la mère à 1/6. Seule une personne écartée par un empêchement n’a aucun effet.',
      },
      {
        question: 'Une fille exclut-elle les frères du défunt ?',
        answer: 'Non. Une fille prend sa part fixe et les frères germains ou consanguins prennent le reliquat. Seul un fils ou un fils du fils les exclut.',
      },
      {
        question: 'Quels héritiers ne peuvent jamais être exclus ?',
        answer: 'Le mari, l’épouse, le père, la mère, le fils et la fille. Leurs parts peuvent être réduites, mais jamais supprimées.',
      },
      {
        question: 'Le grand-père paternel exclut-il les frères du défunt ?',
        answer: 'Oui, dans l’école hanafite il exclut tous les frères et sœurs, exactement comme le père. Les autres écoles leur permettent de partager avec lui.',
      },
      {
        question: 'Les neveux reçoivent-ils une part si le défunt a un frère ?',
        answer: 'Non. Un frère vivant exclut tous les neveux, y compris ses propres fils. Les neveux n’héritent que si aucun frère, fils, père ni grand-père paternel ne survit.',
      },
      {
        question: 'Un fils exclut-il ses cousins et ses neveux ?',
        answer: 'Oui. Un fils exclut tous les frères du défunt et tous ceux qui sont apparentés par eux, y compris les neveux et les cousins.',
      },
    ],
    relatedGlossaryTerms: ['Hajb'],
  },
  'kalalah': {
    title: 'Le kalalah en islam : l’héritage sans enfant ni père',
    summary: 'Ce qu’est le kalalah et la manière dont l’héritage se règle dans ces cas.',
    metaTitle: 'Le kalalah en islam (Coran 4:12 et 4:176) expliqué',
    metaDescription:
      'Sens du kalalah en islam : le mot, la définition d’Abu Bakr, pourquoi il fait hériter frères et sœurs, versets 4:12 et 4:176, exemples chiffrés.',
    difficulty: 'Intermédiaire',
    quickAnswer:
      'Le kalalah désigne une personne qui meurt sans laisser d’enfant ni d’enfant du fils, ni de père (ni, dans l’école hanafite, de grand-père paternel). Les parts des frères et sœurs dans ce cas viennent du verset 4:12 du Coran pour les utérins et du verset 4:176 pour les germains et les consanguins. Les germains et les consanguins peuvent aussi prendre un reliquat aux côtés de filles, mais les utérins n’héritent qu’en cas de kalalah.',
    sections: [
      {
        heading: 'Définir le kalalah',
        body:
          "Une personne meurt en état de kalalah lorsqu’elle ne laisse ni enfant, ni enfant du fils, ni père. Dans l’école hanafite, le [grand-père paternel](/learn/parents-and-grandparents) compte ici comme un père. Le mot apparaît deux fois dans la sourate An-Nisa, aux versets 12 et 176, chaque fois pour introduire les parts des frères et sœurs.\n\nLe dernier verset révélé sur l’héritage, 4:176, commence ainsi : « Ils te demandent ce qui a été décrété. Dis : Allah vous donne Son décret au sujet du kalalah. » Omar ibn al-Khattab a dit qu’il aurait souhaité que le Prophète (paix et bénédictions sur lui) explique le kalalah aux Compagnons plus en détail, ce qui montre avec quel soin ils abordaient la question.",
      },
      {
        heading: 'L’origine du mot',
        body:
          'Les savants classiques rattachent kalalah à l’arabe iklil, une couronne ou un bandeau qui entoure la tête. Les héritiers d’une personne en état de kalalah l’entourent par les côtés, comme frères, sœurs et autres parents, mais aucun ne vient de la ligne directe au-dessus ou au-dessous : ni parent, ni enfant. D’autres le rattachent à kall, la lassitude, parce que la lignée s’est épuisée.\n\nAbu Bakr, à qui l’on demanda de le définir, dit qu’il comprenait le kalalah comme une personne qui ne laisse ni enfant ni père, et Omar suivit plus tard son avis. C’est devenu le sens admis dans les écoles sunnites.',
      },
      {
        heading: 'Quand le verset 4:176 a été révélé',
        body:
          'Jabir ibn Abdullah a rapporté qu’il tomba gravement malade à une époque où ses seuls héritiers étaient ses sœurs, et qu’il demanda au Prophète (paix et bénédictions sur lui) comment ses biens devaient être partagés. Le verset sur le kalalah fut révélé en réponse (Sahih Muslim). C’est pourquoi le verset parle d’abord d’un homme qui laisse une sœur, puis de deux sœurs.',
      },
      {
        heading: 'Deux versets, deux sortes de frères et sœurs',
        body:
          'Le verset 12 attribue 1/6 à un seul frère ou une seule sœur, et 1/3 à deux ou plus, partagé à parts égales. Les savants s’accordent à dire que ce verset concerne les [frères et sœurs utérins](/learn/full-and-half-siblings) : certains Compagnons le récitaient avec les mots « du côté de la mère ».\n\nLe verset 176 attribue 1/2 à une sœur seule, 2/3 à deux sœurs, et la proportion de 2:1 aux frères et sœurs ensemble. Ce verset concerne les frères et sœurs germains et consanguins.',
      },
      {
        heading: 'Pourquoi c’est important',
        body:
          'Le kalalah est la porte par laquelle [tous les frères et sœurs héritent](/common-cases/siblings-in-kalalah). En dehors du kalalah, aucun frère ni aucune sœur germain ou consanguin n’hérite ; les utérins ont en plus besoin qu’il n’y ait ni fille ni fille du fils.',
      },
      {
        heading: 'Cas pratiques de kalalah (succession de PKR 12,000,000)',
        body:
          "Un mari, un frère utérin ou une sœur utérine et un frère germain : le mari reçoit 1/2 = 6,000,000 ; l’utérin 1/6 = 2,000,000 ; le frère germain prend les 4,000,000 restants.\n\nUne épouse, la mère et deux sœurs germaines : l’épouse reçoit 1/4 = 3,000,000 ; la mère 1/6 = 2,000,000 (réduite par les deux sœurs) ; les sœurs 2/3 = 8,000,000. Les parts totalisent 13/12 de la succession : le ['awl](/learn/awl) les réduit donc chacune proportionnellement : l’épouse 2,769,231 ; la mère 1,846,154 ; les sœurs 3,692,308 chacune.\n\nLa mère et un frère germain seulement : la mère reçoit 1/3 = 4,000,000 (un seul frère ou une seule sœur ne la réduit pas) ; le frère 8,000,000.\n\nUne épouse, un frère germain et deux sœurs germaines : l’épouse reçoit 1/4 = 3,000,000. Les 9,000,000 restants sont divisés en quatre parts, deux pour le frère et une pour chaque sœur : le frère reçoit 4,500,000 ; chaque sœur 2,250,000.",
      },
    ],
    faqs: [
      {
        question: 'Une personne qui a des filles mais pas de fils est-elle en état de kalalah ?',
        answer:
          'Non. Le kalalah suppose l’absence de tout enfant. Avec une fille, les frères et sœurs germains et consanguins peuvent encore hériter du reliquat, mais le cas n’est pas un kalalah.',
      },
      {
        question: 'La mère exclut-elle les frères et sœurs en cas de kalalah ?',
        answer: 'Non. La mère hérite aux côtés des frères et sœurs, et deux frères et sœurs ou plus la réduisent à 1/6.',
      },
      {
        question: 'Que signifie kalalah ?',
        answer:
          'Le mot désigne une personne qui meurt sans enfant ni enfant du fils, et sans père. Le Coran l’emploie aux versets 4:12 et 4:176 pour introduire les parts des frères et sœurs.',
      },
      {
        question: 'Les demi-frères et demi-sœurs héritent-ils en cas de kalalah ?',
        answer:
          'Les consanguins héritent, sauf si un frère germain les exclut. Les utérins reçoivent 1/6 s’il n’y en a qu’un, ou 1/3 partagé à parts égales s’ils sont deux ou plus.',
      },
      {
        question: 'Un grand-père paternel vivant empêche-t-il le kalalah ?',
        answer: 'Dans l’école hanafite, oui. Il exclut les frères et sœurs exactement comme le père.',
      },
    ],
    relatedGlossaryTerms: ['Kalalah'],
  },
  'awl': {
    title: 'Le \'awl dans l’héritage islamique : quand les parts dépassent la succession',
    summary: 'Quand le total des parts dépasse la succession, et comment le \'awl ajuste les fractions.',
    metaTitle: 'Le \'awl dans l’héritage islamique : sens, méthode, exemples',
    metaDescription:
      'Le \'awl en héritage islamique : comment le dénominateur est augmenté, quelles familles le causent, si les parts « s’additionnent », et montants chiffrés.',
    difficulty: 'Avancé',
    quickAnswer:
      'Le \'awl est la réduction proportionnelle appliquée lorsque les parts fixes totalisent plus que la succession entière. Chaque part fixe, y compris celle du conjoint, est réduite selon la même proportion en augmentant le dénominateur commun, par exemple de 6 à 8.',
    sections: [
      {
        heading: 'Quand le \'awl est nécessaire',
        body:
          'Chaque [part fixe](/learn/foundations-of-inheritance) est une fraction de la succession entière, et le Coran les fixe indépendamment les unes des autres. Il arrive que les fractions dues aux héritiers survivants totalisent plus d’une succession entière. Cela se produit le plus souvent lorsqu’un conjoint, les deux parents ou la mère, et des filles ou des sœurs héritent ensemble.',
      },
      {
        heading: 'Comment fonctionne l’ajustement',
        body:
          'Le \'awl (réduction proportionnelle des parts) réduit chaque part fixe selon la même proportion, afin que le total revienne exactement à un. Chaque héritier supporte le manque en proportion de sa part, et personne n’est écarté. Le \'awl est le seul ajustement qui [réduit la part d’un conjoint](/learn/spouses-in-faraid).\n\nEn pratique : écrivez chaque part sur un dénominateur commun, additionnez les numérateurs et prenez cette somme comme nouveau dénominateur.',
      },
      {
        heading: 'Exemple : le mari, la mère et deux sœurs germaines',
        body:
          '[Le mari 1/2, la mère 1/6 et deux sœurs germaines 2/3](/common-cases/awl-example). Sur un dénominateur de 6 : 3 + 1 + 4 = 8. Le dénominateur passe de 6 à 8.\n\nSur PKR 12,000,000 : le mari reçoit 3/8 = 4,500,000 ; la mère 1/8 = 1,500,000 ; les sœurs 4/8 = 6,000,000 (3,000,000 chacune). Sans le \'awl, les parts auraient atteint 16,000,000.',
      },
      {
        heading: 'Le cas de la Minbariyya',
        body:
          'Un homme laisse [son épouse, deux filles et ses deux parents](/common-cases/two-daughters-with-parents) : l’épouse 1/8, les filles 2/3, le père 1/6, la mère 1/6. Sur 24 : 3 + 16 + 4 + 4 = 27. Le cas tire son nom du minbar (la chaire) : selon un récit classique, Ali ibn Abi Talib fut interrogé à son sujet pendant un sermon et répondit aussitôt que le huitième de l’épouse était devenu un neuvième, puisque 3/27 font 1/9.\n\nSur PKR 12,000,000 : l’épouse reçoit 1,333,333 ; les filles 3,555,556 chacune ; le père 1,777,778 ; la mère 1,777,778.',
      },
      {
        heading: 'Quelles familles augmentent quel dénominateur',
        body:
          'Le Faraid classique travaille avec sept dénominateurs de base : 2, 3, 4, 6, 8, 12 et 24. Seuls 6, 12 et 24 peuvent augmenter, et seulement selon les schémas suivants (sans enfant ni père, sauf indication contraire) :\n\n6 devient 7 : un mari et deux sœurs germaines (3 + 4).\n\n6 devient 8 : un mari, la mère et deux sœurs germaines (3 + 1 + 4).\n\n6 devient 9 : comme ci-dessus, plus un frère utérin ou une sœur utérine (3 + 1 + 4 + 1).\n\n6 devient 10 : comme ci-dessus, mais avec deux frères et sœurs utérins qui se partagent 1/3 (3 + 1 + 4 + 2).\n\n12 devient 13 : une épouse, la mère et deux sœurs germaines (3 + 2 + 8).\n\n12 devient 15 : un mari, deux filles et les deux parents (3 + 8 + 2 + 2).\n\n12 devient 17 : une épouse, la mère, deux sœurs germaines et deux frères et sœurs utérins (3 + 2 + 8 + 4).\n\n24 devient 27 : la Minbariyya ci-dessus (3 + 16 + 4 + 4).',
      },
      {
        heading: 'Exemple : le dénominateur 12 porté à 15',
        body:
          'Une femme laisse son mari, deux filles et ses deux parents. En présence d’enfants, le mari reçoit 1/4, les filles 2/3 et chaque parent 1/6. Sur 12, cela fait 3 + 8 + 2 + 2 = 15 : chaque part se lit donc sur 15.\n\nSur PKR 12,000,000 : le mari reçoit 3/15 = 2,400,000 ; les filles 8/15 = 6,400,000 (3,200,000 chacune) ; le père 2/15 = 1,600,000 ; la mère 2/15 = 1,600,000.',
      },
      {
        heading: 'Les parts du Coran « ne s’additionnent-elles pas » ?',
        body:
          'Une objection courante affirme que les fractions de la sourate An-Nisa totalisent parfois plus de un, et que les versets contiendraient donc une erreur. Cette objection se méprend sur ce que font les versets. Chaque verset énonce ce à quoi un héritier a droit par rapport à la succession. Il ne prétend pas que tous les héritiers nommés dans la sourate survivront ensemble, et dans la plupart des familles les fractions plus le reliquat font exactement un.\n\nLorsqu’une famille particulière réunit des droits supérieurs à la succession, la situation est la même que celle d’une succession dont les dettes dépassent l’actif : chaque créance est valable, et chacune est payée en proportion. Les Compagnons l’ont reconnu immédiatement, c’est pourquoi le \'awl a été fixé moins d’une génération après le Prophète (paix et bénédictions sur lui) et est appliqué depuis. Les rares cas qui le nécessitent sont exactement ceux énumérés ci-dessus.',
      },
      {
        heading: 'Origine',
        body:
          'Le \'awl est apparu pour la première fois sous Omar ibn al-Khattab, qui l’adopta après avoir consulté les Compagnons. Ils comparèrent la succession à un débiteur dont l’actif ne suffit pas à couvrir ses dettes, où chaque créancier subit une réduction proportionnelle. Ibn Abbas n’acceptait pas le \'awl, mais les quatre écoles suivent la décision d’Omar.',
      },
    ],
    faqs: [
      {
        question: 'Le \'awl réduit-il la part du conjoint ?',
        answer: 'Oui. Chaque part fixe, y compris celle du mari ou de l’épouse, est réduite selon la même proportion.',
      },
      {
        question: 'Le \'awl peut-il se produire en présence d’un fils ?',
        answer: 'Rarement en pratique, car un fils prend le reliquat et non une part fixe. Le \'awl ne naît que des parts fixes.',
      },
      {
        question: 'Qu’est-ce que le \'awl, en termes simples ?',
        answer:
          'Lorsque les parts fixes totalisent plus que la succession entière, chaque part est réduite dans la même proportion afin que le total fasse exactement un.',
      },
      {
        question: 'Quels héritiers sont réduits par le \'awl ?',
        answer: 'Chaque héritier à part fixe du cas, en proportion de sa part. Personne n’est écarté.',
      },
      {
        question: 'Qui a introduit le \'awl ?',
        answer:
          'Omar ibn al-Khattab, après avoir consulté les Compagnons, lorsque le premier cas de ce genre s’est présenté. Les quatre écoles sunnites suivent sa décision.',
      },
    ],
    relatedGlossaryTerms: ["'Awl"],
  },
  'radd': {
    title: 'Le radd dans l’héritage islamique : le retour du surplus',
    summary: 'Quand il reste un surplus, et comment il est rendu aux héritiers admissibles.',
    metaTitle: 'Le radd dans l’héritage islamique : sens, règles et exemples',
    metaDescription:
      'Le radd en héritage islamique : quand un surplus est rendu, qui peut le recevoir, pourquoi le conjoint en est écarté chez les hanafites, et exemples.',
    difficulty: 'Avancé',
    quickAnswer:
      'Le radd rend un surplus aux héritiers à part fixe lorsque leurs parts totalisent moins que la succession et qu’il n’existe aucun héritier résiduaire. Dans l’école hanafite, le conjoint ne reçoit jamais le radd ; le surplus va aux parents par le sang, en proportion de leurs parts.',
    sections: [
      {
        heading: 'Quand le radd s’applique',
        body:
          'Le radd (retour du surplus) est l’inverse du [\'awl](/learn/awl). Lorsque les parts fixes totalisent moins que la succession entière et qu’il n’y a aucun héritier résiduaire pour prendre le reliquat, le surplus est rendu aux héritiers à part fixe. Le radd ne peut pas avoir lieu tant qu’un héritier résiduaire, même un cousin éloigné de la lignée paternelle, est en vie.',
      },
      {
        heading: 'Qui peut recevoir le radd',
        body:
          'Seuls les parents par le sang qui ont une part fixe y participent : la mère, une grand-mère, les filles, les filles du fils, les sœurs germaines, les sœurs consanguines et les frères et sœurs utérins.\n\nLe père et le grand-père paternel n’apparaissent jamais dans un cas de radd, pour une autre raison : chaque fois que l’un d’eux est en vie, il est lui-même héritier résiduaire et prend tout reliquat. Un surplus ne peut rester que s’il n’existe aucun parent mâle de ce type.',
      },
      {
        heading: 'Le conjoint en est écarté',
        body:
          'Dans l’école hanafite, le radd suit la parenté par le sang : il [ne va donc jamais au mari ni à l’épouse](/common-cases/radd-example). Le conjoint garde exactement sa fraction coranique et le surplus va aux parents par le sang.',
      },
      {
        heading: 'Comment le surplus est partagé',
        body:
          'Sans conjoint, le surplus est divisé en proportion des parts fixes, ce qui revient en pratique à diviser toute la succession dans cette proportion. Une mère (1/6) et une fille (1/2) sont dans un rapport de 1 à 3 : la succession est donc divisée en 4 parts. Sur PKR 12,000,000, la mère reçoit 3,000,000 et la fille 9,000,000.\n\nAvec un conjoint, donnez d’abord [sa part au conjoint](/learn/spouses-in-faraid), puis divisez tout ce qui reste entre les parents par le sang en proportion de leurs parts. Une épouse, une mère et une fille sur PKR 12,000,000 : l’épouse reçoit 1/8 = 1,500,000. Les 10,500,000 restants sont partagés dans un rapport de 1 à 3 : la mère reçoit 2,625,000, la fille 7,875,000.',
      },
      {
        heading: 'Deux autres exemples',
        body:
          'Trois héritiers par le sang : un homme laisse sa mère, une fille et une fille du fils, et aucun parent mâle du côté de son père. Leurs parts sont 1/6, 1/2 et 1/6, soit un rapport de 1 à 3 à 1 : la succession est donc divisée en cinq parts. Sur PKR 12,000,000 : la mère reçoit 2,400,000 ; la fille 7,200,000 ; la fille du fils 2,400,000.\n\nLa mère et des frères et sœurs utérins : une femme laisse sa mère et deux frères utérins. Comme il y a deux frères et sœurs, la mère reçoit 1/6, et les frères se partagent 1/3. Le rapport est de 1 à 2 : la mère reçoit donc 4,000,000 et chaque frère 4,000,000.',
      },
      {
        heading: 'Le radd et le \'awl comparés',
        body:
          'Tous deux ajustent des parts fixes dont le total n’est pas exactement un, dans des sens opposés. Le \'awl s’applique lorsque les parts totalisent plus que la succession, et il réduit chaque part fixe, y compris celle du conjoint. Le radd s’applique lorsqu’elles totalisent moins et qu’il n’existe aucun héritier résiduaire, et il augmente uniquement les parts des parents par le sang. Un cas ne peut jamais nécessiter les deux. Le radd ne s’applique jamais tant qu’un fils, un père ou tout autre héritier résiduaire est en vie pour prendre le reliquat ; le \'awl le peut, lorsque les parts fixes à elles seules dépassent déjà la succession, comme dans la Minbariyya, où le père est présent avec une part fixe de 1/6.',
      },
      {
        heading: 'Quand il ne reste qu’un conjoint',
        body:
          'Si le conjoint est le seul parent, il reçoit 1/2 ou 1/4. Classiquement, le reliquat va aux [parents éloignés (dhawil arham)](/glossary), comme les enfants d’une fille ou un oncle maternel, puis au trésor public. De nombreux savants hanafites ultérieurs permettent de le rendre au conjoint lorsqu’il n’existe aucun parent et qu’aucun trésor public en fonctionnement ne le distribue. Le calculateur ne tranche pas ce cas ; soumettez-le à un savant.',
      },
    ],
    faqs: [
      {
        question: 'L’épouse reçoit-elle le surplus s’il n’y a pas de fils ?',
        answer: 'Non. Dans l’école hanafite, le surplus va aux parents par le sang, comme les filles ou la mère, jamais au conjoint.',
      },
      {
        question: 'Pourquoi une fille reçoit-elle parfois plus de la moitié ?',
        answer: 'Lorsqu’il n’y a ni fils ni parent résiduaire du côté du père, le surplus restant après les parts fixes lui est rendu par le radd.',
      },
      {
        question: 'Qu’est-ce que le radd, en termes simples ?',
        answer:
          'Radd signifie retour. Lorsque les parts fixes laissent un surplus et que personne n’a droit au reliquat, le surplus est rendu aux parents par le sang en proportion de leurs parts.',
      },
      {
        question: 'Le radd a-t-il lieu si le défunt a un frère ?',
        answer: 'Non. Un frère est héritier résiduaire et prend le reliquat : il n’y a donc aucun surplus à rendre.',
      },
      {
        question: 'Comment le radd est-il partagé entre une mère et une fille ?',
        answer: 'En proportion de leurs parts, 1/6 pour 1/2, soit 1 pour 3. La mère reçoit finalement 1/4 de la succession et la fille 3/4.',
      },
    ],
    relatedGlossaryTerms: ['Radd'],
  },
  'worked-examples': {
    title: 'Comment calculer l’héritage en islam : cas pratiques',
    summary: 'Des cas résolus pas à pas pour consolider la compréhension et prendre de l’assurance.',
    metaTitle: 'Calculer l’héritage en islam : 8 cas pratiques',
    metaDescription:
      'Partager un héritage en islam pas à pas, avec huit cas pratiques chiffrés : enfants, parents, Umariyyatayn, \'awl, Minbariyya et radd.',
    difficulty: 'Par cas pratiques',
    quickAnswer:
      'Pour calculer l’héritage en islam, chaque cas suit les mêmes étapes : régler les dettes et les legs, dresser la liste des héritiers, retirer ceux qui sont exclus, attribuer les parts fixes, donner le reliquat à l’héritier résiduaire le plus proche, puis appliquer le \'awl ou le radd si les parts ne totalisent pas un.',
    sections: [
      {
        heading: 'Comment calculer l’héritage en islam, étape par étape',
        body:
          '1. Déterminez la succession à partager. Prenez tout ce que possédait le défunt, puis payez les frais funéraires, toutes les dettes (y compris le mahr, ou dot, impayé d’une épouse) et tout legs dans la limite d’un tiers. Seul ce qui reste est hérité.\n\n2. Dressez la liste de tous les parents vivants au moment du décès : conjoint, enfants, petits-enfants par les fils, parents, grands-parents, frères et sœurs, et ainsi de suite.\n\n3. Retirez toute personne [exclue](/learn/hajb) par un parent plus proche. Un fils, par exemple, exclut tous les frères et sœurs, et un père exclut le grand-père.\n\n4. Donnez à chaque héritier à part fixe sa fraction (1/2, 1/4, 1/8, 2/3, 1/3 ou 1/6). Écrivez-les sur un même dénominateur commun (asl al-mas’ala), par exemple 24, afin que chaque part devienne un nombre entier de parts.\n\n5. Donnez ce qui reste à l’héritier résiduaire le plus proche. Lorsque des fils et des filles le partagent, comptez deux parts pour chaque fils et une pour chaque fille ; la leçon sur [la façon dont héritent les enfants](/learn/children-and-grandchildren) explique cette règle.\n\n6. Vérifiez le total. Si les parts dépassent le dénominateur, portez le dénominateur à ce total ([\'awl](/learn/awl)). Si elles totalisent moins et qu’il n’existe aucun héritier résiduaire, partagez le surplus entre les parents par le sang en proportion de leurs parts ([radd](/learn/radd)).\n\nChaque exemple ci-dessous porte sur une succession à partager de PKR 12,000,000. Les fractions sont les mêmes dans toutes les monnaies : le même calcul s’applique donc à une succession en livres ou en dollars.',
      },
      {
        heading: 'Exemple 1 : épouse, deux fils, une fille, père, mère',
        body:
          'Parts fixes, toutes réduites parce qu’il y a des enfants : l’épouse 1/8, la mère 1/6, le père 1/6. Ensemble, elles font 11/24 et laissent 13/24 aux enfants [à raison de 2:1](/common-cases/wife-son-daughter) (5 unités).\n\nMontants : l’épouse 1,500,000 ; la mère 2,000,000 ; le père 2,000,000 ; les 6,500,000 restants donnent 1,300,000 par unité : chaque fils reçoit donc 2,600,000 et la fille 1,300,000.',
      },
      {
        heading: 'Exemple 2 : mari, mère, père (Umariyyatayn)',
        body:
          'Il n’y a pas d’enfant : le mari reçoit donc 1/2. La mère reçoit [1/3 de ce qui reste](/common-cases/wife-and-both-parents), et non de la totalité, et le père prend le reste.\n\nMontants : le mari 6,000,000 ; la mère 2,000,000 ; le père 4,000,000.',
      },
      {
        heading: 'Exemple 3 : épouse, fille, fille du fils, sœur germaine',
        body:
          'L’épouse 1/8 (il y a des descendants). La fille 1/2. La fille du fils reçoit 1/6 pour compléter les 2/3 dus aux filles en tant que catégorie. La sœur germaine [devient résiduaire par les filles](/common-cases/sister-with-a-daughter) et prend le reliquat : 1 - 1/8 - 1/2 - 1/6 = 5/24.\n\nMontants : l’épouse 1,500,000 ; la fille 6,000,000 ; la fille du fils 2,000,000 ; la sœur 2,500,000.',
      },
      {
        heading: 'Exemple 4 : mari, mère, deux sœurs germaines (\'awl)',
        body:
          'Le mari 1/2, la mère 1/6 (deux frères et sœurs), les sœurs 2/3. Sur 6 : 3 + 1 + 4 = 8 : le [dénominateur passe donc à 8](/common-cases/awl-example).\n\nMontants : le mari 4,500,000 ; la mère 1,500,000 ; les sœurs 3,000,000 chacune.',
      },
      {
        heading: 'Exemple 5 : épouse, deux filles, père, mère (Minbariyya)',
        body:
          'L’épouse 1/8, les filles 2/3, le père 1/6, la mère 1/6. Sur 24 : 3 + 16 + 4 + 4 = 27 : le dénominateur passe donc à 27.\n\nMontants : l’épouse 1,333,333 ; les filles 3,555,556 chacune ; le père 1,777,778 ; la mère 1,777,778 (arrondis à la roupie). Sans l’épouse, la même famille correspond au cas de [deux filles avec les parents](/common-cases/two-daughters-with-parents), où les parts s’additionnent exactement.',
      },
      {
        heading: 'Exemple 6 : la mère et une fille (radd)',
        body:
          'La mère 1/6, la fille 1/2. Elles totalisent 2/3, et il n’y a aucun héritier résiduaire. Le surplus est [rendu](/learn/radd) dans la proportion de 1 à 3.\n\nMontants : la mère 3,000,000 ; la fille 9,000,000. Si le père était aussi en vie, il prendrait le surplus en tant qu’héritier résiduaire et il n’y aurait pas de radd : voir [les parents et une fille](/common-cases/parents-one-daughter).',
      },
      {
        heading: 'Exemple 7 : épouse, père, mère et deux frères germains',
        body:
          'Il n’y a pas d’enfant : l’épouse reçoit donc 1/4. Le père exclut les deux frères, qui n’héritent donc de rien. Mais deux frères et sœurs ou plus réduisent quand même la mère de 1/3 à 1/6, bien qu’ils soient eux-mêmes exclus. À cause d’eux, ce n’est pas un cas d’Umariyyatayn. Le père prend le reliquat.\n\nMontants : l’épouse 3,000,000 ; la mère 2,000,000 ; le père 7,000,000 ; les frères rien. Les frères et sœurs n’héritent que lorsque le défunt n’a laissé ni fils, ni fils de fils, ni père, ni grand-père paternel ; le [guide sur les parts du frère et de la sœur](/guides/brother-and-sister-share-in-inheritance) explique le reste.',
      },
      {
        heading: 'Exemple 8 : épouse, une fille et un frère germain',
        body:
          'L’épouse 1/8 (il y a un enfant). La fille seule reçoit 1/2. Il n’y a pas de fils : le reliquat va donc au parent mâle le plus proche du côté du père, ici le frère du défunt, en tant qu’[héritier résiduaire](/common-cases/wife-daughter-and-brother).\n\nMontants : l’épouse 1,500,000 ; la fille 6,000,000 ; le frère 4,500,000. Si le frère était décédé, le reliquat passerait à un neveu, puis à un oncle paternel ; c’est seulement si aucun d’eux n’existait qu’il reviendrait à la fille par le radd.',
      },
      {
        heading: 'Erreurs fréquentes dans le calcul de l’héritage',
        body:
          'Partager à parts égales entre tout le monde. Les héritiers d’un même groupe se partagent leur portion à parts égales, par exemple deux épouses ou trois fils, mais la portion de chaque groupe découle des fractions fixes et, lorsque des hommes et des femmes partagent un reliquat, chaque homme reçoit le double. Les frères et sœurs utérins font exception : ils partagent à parts égales.\n\nOublier le conjoint. L’épouse ou le mari hérite toujours et doit recevoir sa part avant que quoi que ce soit ne revienne aux enfants ou aux autres parents.\n\nDonner un tiers à la mère dans tous les cas. Elle reçoit 1/6 chaque fois qu’il y a un enfant ou deux frères et sœurs ou plus, et 1/3 du reliquat dans les Umariyyatayn.\n\nDonner une part aux frères lorsqu’il y a un fils ou que le père est vivant. L’un comme l’autre les exclut complètement.\n\nCalculer sur la succession brute. Les dettes, y compris le mahr impayé, et tout legs sont déduits en premier.',
      },
      {
        heading: 'Comment partager une maison ou un terrain entre les héritiers',
        body:
          'Les fractions s’appliquent à la valeur de chaque bien, pas seulement aux liquidités. Une fois les parts connues, les héritiers choisissent comment régler le sort d’une maison ou d’une parcelle :\n\nLa diviser matériellement, si elle peut être partagée équitablement. Dans l’exemple 1, une parcelle de 24 marla donnerait 3 marla à l’épouse, 4 marla chacun à la mère et au père, 5.2 marla à chaque fils et 2.6 marla à la fille, parce que les parts sont 1/8, 1/6, 1/6, 13/60 et 13/120.\n\nLa vendre et partager l’argent selon les mêmes fractions, ou laisser un héritier racheter les parts des autres à une valeur convenue. Si le bien produit un loyer avant d’être partagé, le loyer est lui aussi partagé selon les mêmes fractions.\n\nQuelle que soit la voie choisie par la famille, convenez de l’évaluation, mettez-la par écrit et assurez-vous que chaque héritier, en particulier les femmes, a donné son accord librement.',
      },
      {
        heading: 'S’exercer avec le calculateur',
        body:
          'Essayez chacune de ces familles dans [le calculateur d’héritage islamique](/) et comparez le résultat avec le calcul ci-dessus. La vue détaillée montre chaque étape, y compris le changement de dénominateur dans le \'awl et les proportions dans le radd.',
      },
    ],
    faqs: [
      {
        question: 'Comment partager l’héritage entre fils et filles ?',
        answer:
          'Après les parts fixes des autres héritiers, comptez deux parts pour chaque fils et une pour chaque fille, et divisez le reliquat par le total. Avec 2 fils et 1 fille, il y a 5 parts : chaque fils reçoit 2/5 du reliquat et la fille 1/5.',
      },
      {
        question: 'L’héritage peut-il être partagé avant le décès ?',
        answer:
          'Non. L’héritage ne s’ouvre qu’au décès. Ce qu’un parent donne de son vivant est une donation (hiba), qui appartient au bénéficiaire dès qu’elle lui est remise, mais ce n’est pas un partage de l’héritage et cela ne réduit la part de personne par la suite.',
      },
      {
        question: 'Pourquoi utiliser un dénominateur commun ?',
        answer:
          'Il permet d’écrire chaque part comme un nombre entier de parts, ce qui simplifie le \'awl et le radd : additionnez les parts et prenez la somme comme nouveau dénominateur.',
      },
      {
        question: 'Comment arrondir les montants qui ne se divisent pas exactement ?',
        answer:
          'Arrondissez à la plus petite unité pratique et donnez la roupie restante à un héritier, d’un commun accord. Les fractions restent les véritables parts.',
      },
      {
        question: 'Quelle est la première étape de tout calcul d’héritage ?',
        answer: 'Régler la succession : payer les frais funéraires, les dettes et tout legs valable. Les parts ne s’appliquent qu’à ce qui reste.',
      },
      {
        question: 'Le calculateur gère-t-il le \'awl et le radd ?',
        answer: 'Oui. Il applique les deux automatiquement et montre le calcul dans le résultat détaillé.',
      },
      {
        question: 'Quel montant de succession dois-je saisir dans le calculateur ?',
        answer: 'La succession à partager : ce qui reste après les frais funéraires, les dettes et tout legs dans la limite d’un tiers.',
      },
    ],
    relatedGlossaryTerms: ["'Awl", 'Radd', 'Umariyyatayn', "Asabah ma'a al-ghayr"],
  },
};
