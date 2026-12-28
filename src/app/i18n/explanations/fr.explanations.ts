import { ExplanationDictionaryEntry } from '../../features/calculator/engine/explanations/explanation-dictionary';

export const FR_EXPLANATIONS: Record<string, ExplanationDictionaryEntry> = {
  // Conjoint
  'husband.withDescendant': {
    simple: 'Le mari reçoit un quart, car la défunte a laissé des descendants.',
    detailed: 'Le Coran (4:12) fixe la part du mari à 1/4 lorsque l’épouse laisse des enfants ou des descendants par un fils, et à 1/2 dans le cas contraire.',
    sourceRefs: ['quran-4-12'],
  },
  'husband.noDescendant': {
    simple: 'Le mari reçoit la moitié, car la défunte n’a laissé aucun descendant.',
    detailed: 'Le Coran (4:12) fixe la part du mari à 1/2 lorsque l’épouse ne laisse ni enfants ni descendants par un fils.',
    sourceRefs: ['quran-4-12'],
  },
  'wife.withDescendant': {
    simple: 'L’épouse (ou les épouses, à parts égales) reçoit un huitième, car le défunt a laissé des descendants.',
    detailed: 'Le Coran (4:12) fixe la part commune de l’épouse ou des épouses à 1/8 lorsque le mari laisse des enfants ou des descendants par un fils, et à 1/4 dans le cas contraire. Jusqu’à quatre épouses se partagent cette part commune à égalité.',
    sourceRefs: ['quran-4-12'],
  },
  'wife.noDescendant': {
    simple: 'L’épouse (ou les épouses, à parts égales) reçoit un quart, car le défunt n’a laissé aucun descendant.',
    detailed: 'Le Coran (4:12) fixe la part commune de l’épouse ou des épouses à 1/4 lorsque le mari ne laisse ni enfants ni descendants par un fils. Jusqu’à quatre épouses se partagent cette part commune à égalité.',
    sourceRefs: ['quran-4-12'],
  },

  // Les deux cas d’Omar (Umariyyatayn)
  'mother.umariyyatayn': {
    simple: 'Il s’agit d’un des deux cas d’Omar (Umariyyatayn) : la mère reçoit un tiers de ce qui reste après la part du conjoint, et non un tiers de toute la succession.',
    detailed: 'Lorsqu’un conjoint et les deux parents sont présents, sans descendants et avec moins de deux frères et sœurs, la position hanafite (Umariyyatayn) donne à la mère 1/3 du reste après que le conjoint a pris sa part, afin que sa part ne dépasse pas celle du père.',
    sourceRefs: ['quran-4-11'],
  },
  'father.umariyyatayn': {
    simple: 'Le père reçoit le reste de la succession en tant qu’héritier résiduaire, après les parts du conjoint et de la mère.',
    detailed: 'Dans ce cas d’Umariyyatayn, le père prend tout ce qui reste une fois mises de côté la part du conjoint et la part recalculée de la mère (1/3 du reste).',
    sourceRefs: ['quran-4-11'],
  },

  // Mère / grand-mère
  'mother.reduced': {
    simple: 'La mère reçoit un sixième, car le défunt a laissé des descendants, ou deux frères et sœurs ou plus (même si ces frères et sœurs n’héritent pas eux-mêmes).',
    detailed: "Le Coran (4:11) réduit la part de la mère de 1/3 à 1/6 lorsque le défunt laisse un enfant, un enfant d’un fils, ou deux frères et sœurs ou plus, de quelque type que ce soit. Les frères et sœurs comptent pour cette règle même lorsque le père ou le grand-père paternel les exclut de l’héritage.",
    sourceRefs: ['quran-4-11'],
  },
  'mother.full': {
    simple: 'La mère reçoit un tiers, car le défunt n’a laissé aucun descendant et a laissé moins de deux frères et sœurs.',
    detailed: 'Le Coran (4:11) donne à la mère 1/3 lorsqu’il n’y a ni enfant ni enfant d’un fils, et qu’il y a moins de deux frères et sœurs, de quelque type que ce soit.',
    sourceRefs: ['quran-4-11'],
  },
  'grandmother.pool': {
    simple: 'La ou les grands-mères ayants droit se partagent un sixième à égalité, puisque la mère n’est plus en vie.',
    detailed: 'Une grand-mère prend 1/6 lorsque la mère est décédée, comme l’établit la Sunna et le confirme le consensus. Lorsque deux grands-mères ayants droit du même degré sont présentes, elles se partagent à égalité cette part commune de 1/6.',
    sourceRefs: ['tirmidhi-2101'],
  },

  // Père / grand-père
  'father.fixed': {
    simple: 'Le père reçoit un sixième, car le défunt a laissé un descendant mâle.',
    detailed: 'Le Coran (4:11) fixe la part du père à 1/6 chaque fois qu’un fils ou un fils du fils survit au défunt.',
    sourceRefs: ['quran-4-11'],
  },
  'grandfather.fixed': {
    simple: 'Le grand-père paternel reçoit un sixième ; il prend la place du père, car celui-ci est décédé.',
    detailed: 'Le grand-père paternel prend la part fixe de 1/6 du père chaque fois qu’un fils ou un fils du fils survit, puisque le père n’est plus en vie.',
    sourceRefs: ['quran-4-11'],
  },
  'father.residue': {
    simple: 'Le père reçoit le reste de la succession en tant qu’héritier résiduaire.',
    detailed: 'En l’absence de descendant mâle, le père prend ce qui reste après les autres héritiers à part fixe (sa part fixe de 1/6, le cas échéant, plus le reliquat) en tant que parent agnat le plus proche.',
    sourceRefs: ['bukhari-6732'],
  },
  'grandfather.residue': {
    simple: 'Le grand-père paternel reçoit le reste de la succession en tant qu’héritier résiduaire, à la place du père.',
    detailed: 'En l’absence de descendant mâle et le père étant décédé, le grand-père paternel prend ce qui reste en tant que parent agnat le plus proche.',
    sourceRefs: ['bukhari-6732'],
  },
  'father.fixedPlusResidue': {
    simple: 'Le père reçoit un sixième comme part fixe, plus le reste de la succession en tant qu’héritier résiduaire.',
    detailed: 'En présence d’une descendante mais sans descendant mâle, le père prend sa part fixe de 1/6 (Coran 4:11) et, faute d’héritier résiduaire plus proche, prend aussi tout le reliquat restant.',
    sourceRefs: ['quran-4-11', 'bukhari-6732'],
  },
  'paternalGrandfather.fixedPlusResidue': {
    simple: 'Le grand-père paternel reçoit un sixième comme part fixe, plus le reste de la succession en tant qu’héritier résiduaire, à la place du père.',
    detailed: 'En présence d’une descendante mais sans descendant mâle, et le père étant décédé, le grand-père paternel prend la part fixe de 1/6 du père ainsi que tout le reliquat restant.',
    sourceRefs: ['quran-4-11', 'bukhari-6732'],
  },

  // Filles / filles du fils
  'daughter.single': {
    simple: 'La fille unique reçoit la moitié, car il n’y a pas de fils.',
    detailed: 'Le Coran (4:11) donne à une fille unique 1/2 de la succession lorsqu’il n’y a pas de fils pour la rendre résiduaire.',
    sourceRefs: ['quran-4-11'],
  },
  'daughter.multiple': {
    simple: 'Les filles se partagent deux tiers à égalité, car il n’y a pas de fils.',
    detailed: 'Le Coran (4:11) donne à deux filles ou plus une part commune de 2/3 de la succession, partagée à égalité, lorsqu’il n’y a pas de fils.',
    sourceRefs: ['quran-4-11'],
  },
  'sonsDaughter.single': {
    simple: 'La fille du fils suit la règle de la fille et reçoit la moitié, puisqu’il n’y a ni fille, ni fils, ni fils du fils.',
    detailed: 'En l’absence de fille, une seule fille du fils prend la part fixe de 1/2 de la fille.',
    sourceRefs: ['quran-4-11'],
  },
  'sonsDaughter.multiple': {
    simple: 'Les filles du fils suivent la règle des filles et se partagent deux tiers, puisqu’il n’y a ni fille, ni fils, ni fils du fils.',
    detailed: 'En l’absence de fille, deux filles du fils ou plus prennent la part fixe commune de 2/3 des filles.',
    sourceRefs: ['quran-4-11'],
  },
  'sonsDaughter.completing': {
    simple: 'La ou les filles du fils reçoivent un sixième, qui complète les deux tiers avec la fille unique.',
    detailed: 'Une fille unique détient déjà 1/2. Comme il n’y a pas de fils du fils pour les rendre résiduaires, la ou les filles du fils prennent 1/6, ce qui complète la part coranique commune de 2/3 revenant aux filles en tant que catégorie.',
    sourceRefs: ['quran-4-11'],
  },

  // Sœurs germaines
  'fullSister.single': {
    simple: "La sœur germaine unique reçoit la moitié, puisqu’il n’y a ni père ni grand-père paternel, ni descendant, ni frère germain.",
    detailed: "Le Coran (4:176) donne à une sœur germaine unique 1/2 dans un cas de kalalah où il n’existe ni père ni grand-père paternel, ni descendant, ni frère germain.",
    sourceRefs: ['quran-4-176'],
  },
  'fullSister.multiple': {
    simple: "Les sœurs germaines se partagent deux tiers à égalité, puisqu’il n’y a ni père ni grand-père paternel, ni descendant, ni frère germain.",
    detailed: "Le Coran (4:176) donne à deux sœurs germaines ou plus une part commune de 2/3 dans un cas de kalalah où il n’existe ni père ni grand-père paternel, ni descendant, ni frère germain.",
    sourceRefs: ['quran-4-176'],
  },
  'fullSister.residuaryWithBrothers': {
    simple: 'La ou les sœurs germaines rejoignent leur(s) frère(s) germain(s) comme héritières résiduaires et reçoivent la moitié de ce que reçoit chaque frère.',
    detailed: 'Lorsqu’un frère germain est présent, les sœurs germaines ne prennent plus de part fixe ; elles deviennent résiduaires (asabah) à ses côtés, selon un rapport de 2:1 entre homme et femme.',
    sourceRefs: ['quran-4-176', 'bukhari-6732'],
  },
  'fullSister.asabahMaaGhayr': {
    simple: 'La ou les sœurs germaines deviennent héritières résiduaires avec autrui (asabah ma’a al-ghayr) du fait de la ou des filles ou filles du fils, et prennent le reste de la succession.',
    detailed: 'En présence d’une descendante, de la part fixe d’une descendante et en l’absence de frère germain, les sœurs germaines passent du statut d’héritières à part fixe à celui d’héritières résiduaires (asabah ma’a al-ghayr) et prennent tout ce qui reste après les parts fixes des descendantes. Cela exclut aussi tous les rangs résiduaires inférieurs, y compris les frères consanguins.',
    sourceRefs: ['bukhari-6736'],
  },

  // Sœurs consanguines
  'paternalHalfSister.single': {
    simple: 'La sœur consanguine unique reçoit la moitié ; elle suit la règle de la sœur germaine, puisqu’il n’y a pas de sœur germaine.',
    detailed: 'En l’absence de sœur germaine, une sœur consanguine unique prend la part fixe de 1/2 dans un cas de kalalah qui remplit les conditions.',
    sourceRefs: ['quran-4-176'],
  },
  'paternalHalfSister.multiple': {
    simple: 'Les sœurs consanguines se partagent deux tiers à égalité ; elles suivent la règle des sœurs germaines, puisqu’il n’y a pas de sœur germaine.',
    detailed: 'En l’absence de sœur germaine, deux sœurs consanguines ou plus se partagent une part fixe commune de 2/3 dans un cas de kalalah qui remplit les conditions.',
    sourceRefs: ['quran-4-176'],
  },
  'paternalHalfSister.completing': {
    simple: 'La ou les sœurs consanguines reçoivent un sixième, qui complète les deux tiers avec la sœur germaine unique.',
    detailed: 'Une sœur germaine unique détient déjà 1/2. Faute de frère consanguin pour les rendre résiduaires, la ou les sœurs consanguines prennent 1/6, ce qui complète la part commune de 2/3 revenant aux sœurs en tant que catégorie.',
    sourceRefs: ['quran-4-176'],
  },
  'paternalHalfSister.residuaryWithHalfBrothers': {
    simple: 'La ou les sœurs consanguines rejoignent leur(s) frère(s) consanguin(s) comme héritières résiduaires et reçoivent la moitié de ce que reçoit chaque frère consanguin.',
    detailed: 'Lorsqu’un frère consanguin est présent, les sœurs consanguines ne prennent plus de part fixe ; elles deviennent résiduaires à ses côtés, selon un rapport de 2:1 entre homme et femme.',
    sourceRefs: ['quran-4-176', 'bukhari-6732'],
  },

  // Frères et sœurs utérins
  'maternalSibling.single': {
    simple: "Le frère ou la sœur utérin(e) unique reçoit un sixième (cas de kalalah, sans descendant ni père ni grand-père paternel).",
    detailed: "Le Coran (4:12) donne à un frère ou une sœur utérin(e) unique 1/6 lorsque le défunt ne laisse ni descendant ni père ni grand-père paternel.",
    sourceRefs: ['quran-4-12'],
  },
  'maternalSibling.multiple': {
    simple: "Les frères et sœurs utérins se partagent un tiers à égalité, quel que soit leur sexe (cas de kalalah, sans descendant ni père ni grand-père paternel).",
    detailed: 'Le Coran (4:12) donne à deux frères et sœurs utérins ou plus une part commune de 1/3, partagée à égalité entre hommes et femmes : le rapport habituel de 2:1 ne s’applique jamais aux frères et sœurs utérins.',
    sourceRefs: ['quran-4-12'],
  },

  // Descendants résiduaires
  'son.residuary': {
    simple: 'Le ou les fils reçoivent le reliquat, avec les éventuelles filles selon un rapport de 2:1.',
    detailed: 'Les fils sont toujours héritiers résiduaires. Ils prennent tout le reliquat une fois les parts fixes versées, et le partagent avec les filles présentes selon un rapport de 2:1 entre homme et femme.',
    sourceRefs: ['quran-4-11', 'bukhari-6732'],
  },
  'daughter.residuaryWithSons': {
    simple: 'La ou les filles reçoivent la moitié de ce que reçoit chaque fils, comme héritières résiduaires aux côtés du ou des fils.',
    detailed: 'En présence d’un fils, les filles ne prennent plus de part fixe ; elles deviennent résiduaires à ses côtés, selon un rapport de 2:1 entre homme et femme.',
    sourceRefs: ['quran-4-11'],
  },
  'sonsSon.residuary': {
    simple: 'Le ou les fils du fils reçoivent le reliquat, avec les éventuelles filles du fils selon un rapport de 2:1.',
    detailed: 'En l’absence de fils, un fils du fils est résiduaire à la place du fils et partage le reliquat avec les filles du fils présentes selon un rapport de 2:1.',
    sourceRefs: ['quran-4-11', 'bukhari-6732'],
  },
  'sonsDaughter.residuaryWithSonsSons': {
    simple: 'La ou les filles du fils reçoivent la moitié de ce que reçoit chaque fils du fils, comme héritières résiduaires à leurs côtés.',
    detailed: 'En présence d’un fils du fils, les filles du fils ne prennent plus de part fixe ; elles deviennent résiduaires à ses côtés, selon un rapport de 2:1 entre homme et femme.',
    sourceRefs: ['quran-4-11', 'bukhari-6732'],
  },

  // Frères et sœurs résiduaires
  'fullBrother.residuary': {
    simple: 'Le ou les frères germains reçoivent le reliquat, avec les éventuelles sœurs germaines selon un rapport de 2:1.',
    detailed: "Les frères germains sont héritiers résiduaires dans un cas de kalalah où il n’existe ni père ni grand-père paternel ni descendant mâle ; ils partagent le reliquat avec les sœurs germaines présentes selon un rapport de 2:1.",
    sourceRefs: ['quran-4-176', 'bukhari-6732'],
  },
  'paternalHalfBrother.residuary': {
    simple: 'Le ou les frères consanguins reçoivent le reliquat, avec les éventuelles sœurs consanguines selon un rapport de 2:1.',
    detailed: 'En l’absence de frère germain, les frères consanguins sont résiduaires dans un cas de kalalah ; ils partagent le reliquat avec les sœurs consanguines présentes selon un rapport de 2:1.',
    sourceRefs: ['quran-4-176', 'bukhari-6732'],
  },
  'fullNephew.residuary': {
    simple: 'Le ou les fils du frère germain reçoivent la totalité du reliquat.',
    detailed: 'En l’absence d’héritier résiduaire plus proche, le ou les fils du frère germain prennent tout le reliquat en tant que rang agnatique suivant. Aucune femme n’hérite à ce degré.',
    sourceRefs: ['bukhari-6732'],
  },
  'halfNephew.residuary': {
    simple: 'Le ou les fils du frère consanguin reçoivent la totalité du reliquat.',
    detailed: 'En l’absence de fils du frère germain, le ou les fils du frère consanguin prennent tout le reliquat en tant que rang agnatique suivant.',
    sourceRefs: ['bukhari-6732'],
  },
  'fullNephewsSon.residuary': {
    simple: 'Le ou les fils du neveu germain reçoivent la totalité du reliquat.',
    detailed: 'En l’absence de neveu plus proche, le ou les fils du neveu germain prennent tout le reliquat en tant que rang agnatique suivant.',
    sourceRefs: ['bukhari-6732'],
  },
  'halfNephewsSon.residuary': {
    simple: 'Le ou les fils du neveu consanguin reçoivent la totalité du reliquat.',
    detailed: 'En l’absence de neveu plus proche, le ou les fils du neveu consanguin prennent tout le reliquat en tant que rang agnatique suivant ; ce degré passe avant le fils d’un neveu germain.',
    sourceRefs: ['bukhari-6732'],
  },
  'fullUncle.residuary': {
    simple: 'Le ou les oncles paternels germains reçoivent la totalité du reliquat.',
    detailed: 'En l’absence d’agnat plus proche, le ou les oncles paternels germains du défunt prennent tout le reliquat en tant que rang agnatique suivant.',
    sourceRefs: ['bukhari-6732'],
  },
  'halfUncle.residuary': {
    simple: 'Le ou les oncles paternels consanguins reçoivent la totalité du reliquat.',
    detailed: 'En l’absence d’oncle paternel germain, le ou les oncles paternels consanguins du défunt prennent tout le reliquat en tant que rang agnatique suivant.',
    sourceRefs: ['bukhari-6732'],
  },
  'fullCousin.residuary': {
    simple: 'Le ou les fils de l’oncle paternel germain reçoivent la totalité du reliquat.',
    detailed: 'En l’absence d’agnat plus proche, le ou les fils de l’oncle paternel germain prennent tout le reliquat en tant que dernier rang agnatique pris en compte par le calculateur.',
    sourceRefs: ['bukhari-6732'],
  },
  'halfCousin.residuary': {
    simple: 'Le ou les fils de l’oncle paternel consanguin reçoivent la totalité du reliquat.',
    detailed: 'En l’absence de fils de l’oncle paternel germain, le ou les fils de l’oncle paternel consanguin prennent tout le reliquat en tant que dernier rang agnatique pris en compte par le calculateur.',
    sourceRefs: ['bukhari-6732'],
  },

  // Exclusion (hajb) - par catégorie
  'blocked.grandfatherByFather': {
    simple: 'Le grand-père paternel n’hérite pas et la question n’a pas été posée, car le père est en vie.',
    detailed: 'Un père vivant est toujours plus proche qu’un grand-père paternel : le grand-père est donc entièrement exclu et l’assistant saute la question.',
    sourceRefs: ['quran-4-11'],
  },
  'blocked.grandmotherByMother': {
    simple: 'Les grands-mères n’héritent pas et la question n’a pas été posée, car la mère est en vie.',
    detailed: 'Une mère vivante exclut toutes les grands-mères de l’héritage : l’assistant saute donc entièrement la question sur la grand-mère.',
    sourceRefs: ['tirmidhi-2101'],
  },
  'blocked.siblingsByFatherFigure': {
    simple: 'Les frères et sœurs de tout type sont exclus de l’héritage par le père ou le grand-père paternel.',
    detailed: "Selon la position hanafite, un père vivant (ou, en son absence, le grand-père paternel vivant) exclut tous les frères et sœurs (germains, consanguins et utérins) ainsi que tous ceux qui viennent après eux dans la chaîne résiduaire.",
    sourceRefs: ['quran-4-12', 'quran-4-176'],
  },
  'blocked.siblingsByMaleDescendant': {
    simple: 'Les frères et sœurs de tout type sont exclus de l’héritage par un descendant mâle du défunt.',
    detailed: 'Un fils ou un fils du fils exclut de l’héritage tous les frères et sœurs (germains, consanguins et utérins).',
    sourceRefs: ['quran-4-12', 'quran-4-176'],
  },
  'blocked.extendedByCloserHeir': {
    simple: 'Les parents paternels plus éloignés n’ont pas fait l’objet de questions, car un héritier plus proche existe déjà dans ce cas.',
    detailed: "Les neveux, oncles et cousins n’entrent en compte qu’une fois confirmée l’absence de tout héritier résiduaire plus proche : descendants, père ou grand-père paternel et rangs des frères et sœurs.",
    sourceRefs: ['bukhari-6732'],
  },

  // Exclusion (hajb) - cas particuliers
  'blocked.sonsDaughterByDaughters': {
    simple: 'La ou les filles du fils n’héritent pas, car deux filles ou plus prennent déjà toute la part commune de 2/3.',
    detailed: 'Deux filles ou plus se partageant déjà les 2/3 coraniques, il ne reste rien à compléter pour une fille du fils, et aucun fils du fils n’est présent pour la rendre résiduaire.',
    sourceRefs: ['quran-4-11'],
  },
  'blocked.paternalHalfSisterByFullSisters': {
    simple: 'La ou les sœurs consanguines n’héritent pas, car deux sœurs germaines ou plus prennent déjà toute la part disponible pour les sœurs.',
    detailed: 'Deux sœurs germaines ou plus se partageant déjà la part commune de 2/3 (ou agissant comme asabah ma’a al-ghayr), il ne reste rien pour une sœur consanguine, et aucun frère consanguin n’est présent pour la rendre résiduaire.',
    sourceRefs: ['quran-4-176', 'bukhari-6736'],
  },
  'blocked.paternalHalfBrotherByFullBrothers': {
    simple: 'Le ou les frères consanguins n’héritent pas, car les frères germains, plus proches par le sang, prennent le reliquat à leur place.',
    detailed: 'Au sein d’un même degré résiduaire, les parents germains excluent toujours les parents consanguins : les frères germains excluent entièrement les frères consanguins.',
    sourceRefs: ['bukhari-6732'],
  },
  'blocked.paternalHalfSisterByFullBrothers': {
    simple: 'La ou les sœurs consanguines n’héritent pas, car les frères germains absorbent le reliquat avec les sœurs germaines.',
    detailed: 'Les frères germains, plus proches par le sang, excluent entièrement les frères et sœurs consanguins de la chaîne résiduaire.',
    sourceRefs: ['bukhari-6732'],
  },
  'blocked.paternalHalfBrotherByFullSisters': {
    simple: 'Le ou les frères consanguins n’héritent pas, car la ou les sœurs germaines absorbent déjà tout le reliquat en tant qu’asabah ma’a al-ghayr.',
    detailed: 'Lorsque les sœurs germaines deviennent héritières résiduaires aux côtés d’une descendante, elles prennent tout le reliquat restant et excluent tous les rangs résiduaires inférieurs, y compris les frères consanguins.',
    sourceRefs: ['bukhari-6736'],
  },
  'blocked.residueExhausted': {
    simple: 'Ce parent n’hérite pas, car les héritiers à part fixe absorbent déjà toute la succession et il ne reste aucun reliquat.',
    detailed: 'Dans ce cas hanafite (de type Mushtaraka), les héritiers à part fixe épuisent exactement la succession : il ne reste aucune part résiduaire et le rang de ce parent n’est jamais atteint.',
    sourceRefs: ['bukhari-6732'],
  },
  'blocked.chainByNearerDegree': {
    simple: 'Ce parent n’hérite pas, car un parent plus proche dans la même chaîne de la famille élargie prend déjà tout le reliquat.',
    detailed: 'La chaîne résiduaire suit un ordre strict : un degré plus proche exclut toujours un degré plus éloigné et, au sein d’un même degré, le lien germain exclut le lien consanguin.',
    sourceRefs: ['bukhari-6732'],
  },
};
