import { LessonText } from '../content-localization.util';

/** French text for the first five lessons. English source: lessons.data.ts (ALL_LESSONS). */
export const FR_LESSON_TEXT_PART1: Record<string, LessonText> = {
  'foundations-of-inheritance': {
    title: 'Les règles de l’héritage en islam : les fondements des Faraid',
    summary: 'Introduction aux Faraid, à leurs sources, à leurs principes et à leur terminologie essentielle.',
    metaTitle: 'Règles de l’héritage en islam : qui hérite et comment',
    metaDescription:
      'Les règles de l’héritage en islam : sources coraniques, qui peut hériter, ce qui l’empêche, les types d’héritiers et les étapes de chaque calcul.',
    difficulty: 'Débutant',
    quickAnswer:
      'Les règles de l’héritage en islam (Faraid) forment un système fixe de partage de la succession d’une personne décédée, tiré des versets 4:11, 4:12 et 4:176 du Coran et de la Sunna. Après les frais funéraires, les dettes et un éventuel legs ne dépassant pas un tiers, les proches parents reçoivent des fractions fixes et le parent mâle le plus proche prend ce qui reste.',
    sections: [
      {
        heading: 'Que sont les Faraid ?',
        body:
          'Les Faraid sont la science islamique de l’héritage : un système fixe de répartition de la succession d’une personne décédée entre ses proches survivants. Le mot est le pluriel de faridah, « part obligatoire », car la plupart des héritiers reçoivent une part fixée par Allah et non une part choisie par la famille.\n\nLes règles proviennent principalement de trois versets de la sourate An-Nisa (4:11, 4:12 et 4:176). La Sunna du Prophète (paix et bénédictions sur lui) explique comment le reliquat est transmis et ajoute des parts que les versets ne mentionnent pas, comme celle de la grand-mère. Les décisions des Compagnons ont tranché des questions apparues après son époque, comme les deux cas d’Omar ([Umariyyatayn](/common-cases/wife-and-both-parents)) et le \'awl (réduction proportionnelle des parts), et les écoles juridiques classiques ont organisé l’ensemble en un système complet. Miraath Guide suit l’école hanafite, celle que suivent la plupart des musulmans d’Asie du Sud.',
      },
      {
        heading: 'Pourquoi les parts sont fixes',
        body:
          'Une personne peut disposer d’un tiers au plus de sa succession par [legs (wasiyyah)](/learn/estate-before-distribution) en faveur de toute personne qui n’est pas héritière. Les deux autres tiers, et davantage si aucun legs n’est fait, reviennent de droit aux héritiers. Les versets se concluent en qualifiant ces parts de limites fixées par Allah (4:13-14), et un testament ne peut pas les modifier.\n\nFixer les parts protège les personnes les plus facilement oubliées : les filles, les veuves, les parents âgés et les jeunes enfants. Un père ne peut pas déshériter sa fille, et des frères ne peuvent pas convenir entre eux d’écarter leur sœur. L’héritage est traité comme un droit dû à l’héritier, et non comme un don que le défunt choisit de faire.',
      },
      {
        heading: 'Qui peut hériter en islam',
        body:
          'Trois conditions doivent être réunies : la personne dont la succession est partagée est décédée (ou a été déclarée morte par un tribunal) ; l’héritier était vivant à ce moment-là, ne serait-ce que brièvement ; et un lien reconnu existe entre eux.\n\nLes liens qui créent l’héritage sont la parenté par le sang (nasab) et un mariage valide (nikah). Un troisième lien, le patronage d’un esclave affranchi (wala), figure dans les ouvrages classiques mais n’a aucune application pratique aujourd’hui.\n\nUn enfant adopté, un enfant du conjoint, un enfant recueilli et une belle-fille (épouse d’un fils) ne sont pas héritiers, aussi proche que soit la relation. On peut pourvoir à leurs besoins par un legs d’un tiers au plus.',
      },
      {
        heading: 'Ce qui empêche d’hériter (empêchements)',
        body:
          'Certaines personnes qui remplissent ces conditions sont pourtant exclues en raison d’un empêchement (mani). Dans l’école hanafite, les principaux empêchements sont l’homicide et la différence de religion.\n\nL’homicide : l’héritier qui tue injustement la personne dont il devait hériter ne reçoit rien.\n\nLa différence de religion : un musulman n’hérite pas d’un non-musulman, ni un non-musulman d’un musulman (Sahih al-Bukhari et Sahih Muslim). Une épouse chrétienne, par exemple, n’hérite pas de son mari musulman, bien qu’il puisse lui laisser jusqu’à un tiers par legs.\n\nUne personne exclue par un empêchement est traitée comme si elle n’existait pas : elle n’exclut personne et ne réduit la part de personne. Le calculateur suppose que chaque proche que vous saisissez peut hériter ; un cas comportant un empêchement doit donc être soumis à un savant.',
      },
      {
        heading: 'Les types d’héritiers en islam',
        body:
          "Les héritiers à part fixe (Ashab al-Furud) reçoivent une fraction nommée dans le Coran ou la Sunna : 1/2, 1/4, 1/8, 2/3, 1/3 ou 1/6. Ils sont douze : quatre hommes (le mari, le père, le grand-père paternel et le frère utérin) et huit femmes (l’épouse, la mère, la grand-mère, la fille, la fille du fils, la sœur germaine, la sœur consanguine et la sœur utérine).\n\nLes héritiers résiduaires (Asabah) prennent ce qui reste après les parts fixes, conformément au hadith : « Donnez les parts de l’héritage à ceux qui y ont droit, et ce qui reste doit être donné au parent mâle le plus proche du défunt. » (Sahih al-Bukhari 6732). Ils sont classés dans cet ordre : les fils et leurs fils, puis le père et le grand-père, puis les frères et leurs fils, puis les oncles paternels et leurs fils.\n\nLes parents éloignés (Dhawil Arham), comme les enfants d’une fille ou un oncle maternel, n’héritent que s’il n’existe aucun héritier des deux premiers groupes.",
      },
      {
        heading: 'Six héritiers qui héritent toujours',
        body:
          'Six proches ne peuvent jamais être exclus par quelqu’un d’autre : le mari, l’épouse, le père, la mère, le fils et la fille. Un autre héritier peut réduire leur part, par exemple un enfant fait passer l’épouse de 1/4 à 1/8, mais aucun des six ne peut se retrouver sans rien, à condition de ne pas être écarté par un empêchement.\n\nTous les autres, y compris les grands-parents, les petits-enfants, les frères, les sœurs, les neveux et les oncles, n’héritent que si aucun parent plus proche ne les exclut. C’est pourquoi un même frère peut recevoir une part importante dans une famille et rien dans une autre.',
      },
      {
        heading: 'Idées reçues sur l’héritage en islam',
        body:
          '« Une fille mariée n’a pas de part. » Elle hérite exactement comme une fille non mariée, et le trousseau qu’elle a reçu à son mariage n’est pas déduit de sa part. Voir le [guide sur la part de la fille](/guides/daughter-share-in-inheritance).\n\n« Le fils aîné décide, ou prend la maison. » Chaque fils reçoit la même part, et la maison est partagée selon les mêmes fractions que tout le reste.\n\n« Une veuve n’a rien s’il y a des fils. » L’épouse hérite toujours : 1/8 avec des enfants et 1/4 sans enfants. Voir le [guide sur la part de l’épouse](/guides/wife-share-in-inheritance).\n\n« Les biens peuvent être partagés du vivant des parents. » Ce qu’un parent donne de son vivant est une donation (hiba), et non un héritage, et l’héritage ne commence qu’au décès.\n\n« Si une sœur dit renoncer à sa part, celle-ci revient à ses frères. » On ne peut pas renoncer à une part à l’avance ni sous la pression. Elle doit d’abord connaître et recevoir sa part ; elle est ensuite libre de la donner. Le [guide sur la part de la sœur dans les biens](/guides/brother-and-sister-share-in-inheritance) explique comment cela fonctionne dans la pratique.',
      },
      {
        heading: 'Comment fonctionne l’héritage en islam : les étapes de chaque calcul',
        body:
          'Chaque cas de Faraid, simple ou complexe, se résout dans le même ordre :\n\n1. Régler la succession : payer les frais funéraires, les dettes et tout legs valide.\n\n2. Dresser la liste des proches survivants.\n\n3. Écarter toute personne exclue par un parent plus proche ([Hajb](/learn/hajb)).\n\n4. Donner à chaque héritier à part fixe sa fraction.\n\n5. Donner le reliquat à l’héritier résiduaire le plus proche.\n\n6. Si les parts fixes dépassent la succession, les réduire toutes proportionnellement ([\'awl](/learn/awl)). Si elles laissent un excédent et qu’il n’existe aucun héritier résiduaire, le restituer aux parents par le sang ([radd](/learn/radd)).\n\nUn court exemple réunit ces étapes. Un homme laisse son épouse, un fils, deux filles et un frère germain, avec PKR 12,000,000 restant après ses funérailles, ses dettes et son legs. Le frère est exclu par le fils. L’épouse prend sa part fixe de 1/8 : PKR 1,500,000. Les PKR 10,500,000 restants vont aux enfants, en comptant le fils pour deux parts et chaque fille pour une : quatre parts de PKR 2,625,000, de sorte que le fils reçoit PKR 5,250,000 et chaque fille PKR 2,625,000.\n\nLes [huit cas pratiques d’héritage](/learn/worked-examples) appliquent les mêmes étapes à d’autres familles, y compris des cas de \'awl et de radd. Les leçons suivantes examinent chaque étape tour à tour, et [le calculateur](/) les applique toutes à votre propre famille.',
      },
    ],
    faqs: [
      {
        question: 'Quelles sont les principales règles de l’héritage en islam ?',
        answer:
          'Payez d’abord les frais funéraires, les dettes et tout legs ne dépassant pas un tiers. Donnez ensuite les parts coraniques fixes au conjoint, aux parents, aux filles et aux autres héritiers à part fixe, et le reliquat au parent mâle le plus proche, généralement un fils. Les parents plus proches excluent les plus éloignés, et un fils reçoit le double de la part d’une fille.',
      },
      {
        question: 'Est-il obligatoire de suivre les Faraid ?',
        answer:
          'Oui. Les parts sont prescrites dans le Coran, et les versets les qualifient de limites fixées par Allah. Partager une succession d’une manière qui prive un héritier de sa part est une faute grave.',
      },
      {
        question: 'La famille peut-elle convenir de partager la succession autrement ?',
        answer:
          'Les héritiers majeurs peuvent chacun renoncer à leur part ou l’échanger, par un accord libre et éclairé conclu après le décès. L’accord doit être volontaire : une part cédée sous la pression n’a pas été valablement donnée, et on ne peut jamais renoncer à la part d’un mineur.',
      },
      {
        question: 'Un enfant adopté hérite-t-il ?',
        answer:
          'Non. L’adoption ne crée pas de lien d’héritage, mais le parent adoptif peut laisser à l’enfant jusqu’à un tiers de la succession par legs.',
      },
      {
        question: 'Les femmes héritent-elles en islam ?',
        answer:
          'Oui. Le verset 4:7 du Coran qualifie l’héritage des femmes de part obligatoire. Les épouses, les filles, les mères, les sœurs et les grands-mères ont toutes des parts fixes, et dans certains cas une femme reçoit autant qu’un homme, voire davantage, comme la mère et le père qui prennent chacun 1/6.',
      },
      {
        question: 'Quelle école de droit islamique Miraath Guide suit-il ?',
        answer:
          'L’école hanafite. La plupart des résultats sont identiques dans les quatre écoles sunnites, mais elles divergent dans certains cas, comme celui du grand-père qui hérite avec des frères et sœurs.',
      },
    ],
    relatedGlossaryTerms: ['Faraid', 'Mirath', 'Ashab al-Furud', 'Asabah'],
  },
  'estate-before-distribution': {
    title: 'Ce qui est payé avant l’héritage : funérailles, dettes et wasiyyah',
    summary: 'Identifier les éléments de la succession, les dettes, la wasiyyah et les frais avant la répartition.',
    metaTitle: 'Dettes, frais funéraires et legs avant l’héritage en islam',
    metaDescription:
      'Ce qui est payé avant le partage d’un héritage islamique : frais funéraires, dettes dont le mahr impayé, legs d’un tiers au plus, et héritier décédé avant.',
    difficulty: 'Sujet central',
    quickAnswer:
      'Avant de calculer la moindre part d’héritage, payez les frais funéraires, puis toutes les dettes (y compris le mahr, ou dot, impayé de l’épouse), puis tout legs ne dépassant pas un tiers de ce qui reste. Seul le reliquat, l’actif net successoral, est partagé entre les héritiers.',
    sections: [
      {
        heading: 'Partir de ce que le défunt possédait réellement',
        body:
          'Avant de payer quoi que ce soit, séparez ce qui appartenait au défunt de ce qui ne lui appartenait pas. Les biens détenus en copropriété sont d’abord partagés, et seule la part du défunt entre dans la succession. Les biens qu’il détenait en dépôt (amanat) pour autrui sont rendus à leur propriétaire, même s’ils étaient rangés dans l’armoire du défunt. Les donations que le défunt a menées à terme de son vivant, comme une maison transférée à un enfant, appartiennent déjà à leur bénéficiaire.\n\nDeux situations sont fréquemment source de litiges. La maison familiale a souvent plusieurs contributeurs ; la contribution de chacun doit être établie avant d’identifier la part du défunt. Les comptes bancaires, les pensions de retraite et les contrats d’assurance désignent souvent un bénéficiaire ; de nombreux savants considèrent ce bénéficiaire désigné comme un dépositaire qui doit répartir l’argent selon les Faraid, et non comme son propriétaire. Vérifiez donc la position auprès d’un savant avant de traiter cet argent comme le bien d’une seule personne.\n\nLes revenus produits par la succession après le décès, comme le loyer d’une maison ou le bénéfice d’une boutique, appartiennent aux héritiers selon les mêmes fractions que le bien lui-même, jusqu’à son partage.',
      },
      {
        heading: 'Quatre éléments passent avant les Faraid',
        body:
          'Le Coran répète que les parts s’appliquent « après exécution du legs qu’il a fait, ou paiement d’une dette » (4:11-12). Sur les biens propres du défunt, on paie dans l’ordre :\n\n1. Les frais funéraires et d’inhumation, à un niveau raisonnable, ni excessif ni mesquin.\n\n2. Les dettes envers les personnes : prêts, factures et salaires impayés, et [le mahr impayé de l’épouse](/guides/wife-share-in-inheritance). Toutes les dettes sont intégralement payées avant tout legs.\n\n3. Un legs valide (wasiyyah) d’un tiers au plus de ce qui reste après les dettes.\n\n4. Le reliquat, l’actif net successoral, est partagé entre les héritiers selon les Faraid.',
      },
      {
        heading: 'Le mahr impayé est une dette, et non une partie de la part de l’épouse',
        body:
          'Si une partie du mahr de l’épouse restait due au décès de son mari, c’est une dette comme n’importe quel prêt, et elle lui est intégralement payée avant le calcul de l’héritage. Elle reçoit ensuite, en plus, sa part d’héritage sur ce qui reste.\n\nPar exemple, un homme laisse PKR 6,000,000, une épouse, un fils et une fille, et il ne lui a jamais payé son mahr de PKR 1,200,000. Le mahr est payé en premier, ce qui laisse 4,800,000 à hériter. L’épouse prend 1/8 de cette somme : 600,000. Le fils et la fille se partagent les 4,200,000 restants dans un rapport de 2:1 : 2,800,000 et 1,400,000. Au total, l’épouse reçoit PKR 1,800,000 : son mahr plus sa part.',
      },
      {
        heading: 'Les dettes envers Allah',
        body:
          'Dans l’école hanafite, la zakat impayée, un Hajj manqué ou une fidyah impayée ne sont pas prélevés automatiquement sur la succession. Si le défunt a laissé des instructions pour les acquitter, ils sont payés à titre de legs, dans la limite du tiers. Les héritiers peuvent bien sûr les acquitter volontairement sur leurs propres parts, ce qui est un grand bienfait envers le défunt.',
      },
      {
        heading: 'Les règles du legs',
        body:
          'Un legs ne peut pas dépasser un tiers de la succession après paiement des dettes. Le Prophète (paix et bénédictions sur lui) a dit à Sa’d ibn Abi Waqqas que le tiers est la limite, « et le tiers, c’est beaucoup » (Sahih al-Bukhari).\n\nUn legs ne peut pas être fait en faveur d’un héritier. Dans l’école hanafite, un legs qui dépasse le tiers, ou qui avantage un héritier, ne prend effet que si les héritiers majeurs y consentent après le décès.\n\nLes donations faites pendant la dernière maladie (marad al-mawt) sont traitées comme un legs : elles s’imputent sur le tiers et ne peuvent pas avantager un héritier.',
      },
      {
        heading: 'Un exemple pratique',
        body:
          'Un homme laisse des biens d’une valeur de PKR 10,000,000. Ses funérailles ont coûté 100,000. Il devait 900,000 sur un prêt, et le mahr de son épouse, de 500,000, n’a jamais été payé. Il a laissé un legs écrit de 1,000,000 à une mosquée.\n\nAprès les funérailles : 9,900,000. Après les dettes de 1,400,000 : 8,500,000. Le legs reste dans la limite du tiers de 8,500,000 (2,833,333) ; il est donc payé intégralement : il reste 7,500,000. Ces 7,500,000 constituent l’actif net successoral, et chaque [fraction des Faraid](/learn/foundations-of-inheritance) est une fraction de ce montant.\n\nSon épouse reçoit son mahr de 500,000 au titre d’une dette, puis aussi [sa part d’héritage](/learn/spouses-in-faraid) sur les 7,500,000. Ce sont deux droits distincts.',
      },
      {
        heading: 'Quand un héritier meurt avant le partage de la succession (munasakha)',
        body:
          'La part de chaque héritier lui appartient dès l’instant du décès, même si la succession n’est partagée que des années plus tard. Si cet héritier meurt ensuite avant de la recevoir, sa part fait partie de sa propre succession et passe à ses propres héritiers. Les savants appellent cela la munasakha (successions en chaîne). Chaque décès est calculé séparément, dans l’ordre où il est survenu.\n\nPar exemple, une grand-mère laisse de l’or d’une valeur de PKR 1,500,000 à deux fils et une fille (son mari est décédé avant elle). Chaque fils prend 600,000 et la fille 300,000. Avant le partage de l’or, la fille meurt, laissant elle-même un fils et une fille (son mari est décédé avant elle). Ses 300,000 constituent désormais sa succession : son fils prend 200,000 et sa fille 100,000. Ses frères ne les reprennent pas, car elle en était propriétaire dès le décès de sa mère.\n\nLe calculateur traite un décès à la fois ; saisissez donc chaque décès comme un cas distinct.',
      },
      {
        heading: 'Erreurs fréquentes',
        body:
          'Appliquer les fractions à la succession brute au lieu de l’actif net successoral. Oublier le mahr impayé de l’épouse. Traiter la totalité d’une maison détenue en copropriété comme appartenant au défunt. Retarder le partage pendant des années, période durant laquelle des héritiers décèdent et le cas devient bien plus complexe. [Le calculateur](/) demande directement l’actif net successoral ; réglez donc d’abord ces quatre étapes.',
      },
    ],
    faqs: [
      {
        question: 'Le mahr impayé est-il payé avant l’héritage ?',
        answer: 'Oui. C’est une dette du mari, payée intégralement sur la succession avant le calcul des parts d’héritage.',
      },
      {
        question: 'Que se passe-t-il si un héritier meurt avant le partage des biens ?',
        answer:
          'Sa part lui appartient toujours, car elle est devenue la sienne au premier décès. Elle passe à ses propres héritiers comme partie de sa succession. Chaque décès est calculé séparément, dans l’ordre.',
      },
      {
        question: 'Un testament peut-il léguer plus d’un tiers ?',
        answer: 'Seulement si les héritiers majeurs y consentent après le décès. Sinon, le legs est ramené à un tiers.',
      },
      {
        question: 'Que se passe-t-il si les dettes dépassent la succession ?',
        answer:
          'Il n’y a alors rien à hériter. Les créanciers sont payés au prorata sur ce qui existe, et les héritiers ne sont pas personnellement tenus du reste.',
      },
      {
        question: 'Les frais funéraires sont-ils payés sur la succession ?',
        answer:
          'Oui. Des frais funéraires et d’inhumation raisonnables sont la première chose payée sur les biens du défunt, avant les dettes et tout legs.',
      },
      {
        question: 'Une donation faite du vivant du défunt fait-elle partie de la succession ?',
        answer:
          'Non, si elle a été menée à terme avant le décès, c’est-à-dire si le bénéficiaire en a pris possession. Une donation faite pendant la dernière maladie est traitée comme un legs et s’impute sur la limite du tiers.',
      },
    ],
    relatedGlossaryTerms: ['Mirath', 'Wasiyyah'],
  },
  'spouses-in-faraid': {
    title: 'L’héritage entre mari et épouse en islam',
    summary: 'Les parts du mari et de l’épouse, avec et sans enfants.',
    metaTitle: 'Héritage entre époux en islam : les parts du mari et de l’épouse',
    metaDescription:
      'Comment mari et épouse héritent l’un de l’autre en islam : 1/2 ou 1/4 pour le mari, 1/4 ou 1/8 pour l’épouse, coépouses, divorce, séparation, exemples.',
    difficulty: 'Sujet central',
    quickAnswer:
      'Le mari hérite de 1/2 de la succession de son épouse, ou de 1/4 si elle laisse un enfant. L’épouse hérite de 1/4 de la succession de son mari, ou de 1/8 s’il laisse un enfant, et les coépouses se partagent cette portion. Un conjoint ne peut jamais être exclu et ne participe pas au radd (restitution de l’excédent).',
    sections: [
      {
        heading: 'Les parts des conjoints en un coup d’œil',
        body:
          'Le mari, lorsque l’épouse n’a laissé aucun enfant : 1/2. Le mari, lorsqu’elle a laissé un enfant ou un enfant de son fils : 1/4.\n\nL’épouse, lorsque le mari n’a laissé aucun enfant : 1/4. L’épouse, lorsqu’il a laissé un enfant ou un enfant de son fils : 1/8.\n\nLa part du mari est toujours le double de celle de l’épouse dans la même situation, selon le même rapport de 2:1 que pour les fils et les filles. Sur une succession de £240,000, cela représente £120,000 ou £60,000 pour un mari et £60,000 ou £30,000 pour une épouse.',
      },
      {
        heading: 'La part du mari',
        body:
          'Le verset 4:12 du Coran donne au mari 1/2 de la succession de son épouse si elle ne laisse pas d’enfant, et 1/4 si elle en laisse un. « Enfant » désigne ici ses fils et ses filles ainsi que les enfants de ses fils, qu’ils soient aussi les siens ou non.\n\nSur une succession de PKR 12,000,000 : une épouse qui laisse son mari et ses deux parents donne à son mari 6,000,000. Une épouse qui laisse son mari, un fils et une fille donne à son mari 3,000,000, et les enfants se partagent les 9,000,000 restants [selon le rapport de 2:1](/learn/children-and-grandchildren).',
      },
      {
        heading: 'La part de l’épouse',
        body:
          'Le même verset donne à l’épouse 1/4 de la succession de son mari s’il ne laisse pas d’enfant, et 1/8 s’il en laisse un. S’il laisse jusqu’à quatre épouses, cette part forme une masse unique partagée à égalité entre elles : avec des enfants, deux épouses reçoivent 1/16 chacune, et non 1/8 chacune.\n\nLes enfants d’une fille ne comptent pas comme enfants pour cette règle. Ce sont des parents éloignés dans l’école hanafite ; ils ne réduisent donc la part d’aucun des deux conjoints. Pour des montants calculés, voir le [guide sur la part de l’épouse](/guides/wife-share-in-inheritance).',
      },
      {
        heading: 'Les conjoints ne sont jamais exclus',
        body:
          'Un mari ou une épouse ne peut jamais être exclu par un autre proche. Sa part ne fait que passer de l’une à l’autre de ses deux fractions coraniques. Quatre autres héritiers bénéficient de cette protection : le père, la mère, le fils et la fille.\n\nDeux ajustements fonctionnent différemment pour les conjoints. Le [\'awl](/learn/awl), qui réduit toutes les parts fixes lorsque leur total dépasse la succession, réduit bien la part d’un conjoint. Le [radd](/learn/radd), qui restitue un excédent lorsqu’il n’y a aucun héritier résiduaire, n’augmente jamais la part d’un conjoint dans l’école hanafite, car il suit la parenté par le sang. Une veuve qui survit avec une fille [conserve 1/8](/common-cases/radd-example), et la fille prend les 7/8 restants.',
      },
      {
        heading: 'Quand un conjoint hérite',
        body:
          'Le mariage doit exister au moment du décès. Une épouse en période de viduité (iddah) après un divorce révocable hérite encore. Après un divorce irrévocable, elle n’hérite normalement pas ; toutefois, l’école hanafite lui permet d’hériter si son mari a divorcé d’elle pendant sa dernière maladie et est décédé pendant son iddah, car le divorce semble alors destiné à la priver de sa part.\n\nUn mariage invalide (fasid) ne crée aucun droit à l’héritage. Un conjoint non musulman n’hérite pas d’un musulman, mais peut recevoir jusqu’à un tiers par legs.',
      },
      {
        heading: 'Séparés mais non divorcés',
        body:
          'Deux époux qui ont vécu séparément pendant des années, ou qui étaient en plein conflit, héritent toujours l’un de l’autre si aucun divorce n’a eu lieu. L’héritage dépend de l’existence du mariage au moment du décès, et non du fait que le couple vivait ensemble. Il en va de même si le mariage n’a jamais été consommé : un nikah valide suffit à donner leurs parts aux deux conjoints.',
      },
      {
        heading: 'Quand mari et épouse meurent ensemble',
        body:
          'Si un mari et une épouse meurent dans le même accident et que personne ne sait qui est mort en premier, aucun n’hérite de l’autre. Chaque succession est partagée entre les autres héritiers de la personne concernée, comme si le conjoint était décédé avant elle. S’il est établi que l’un est mort ne serait-ce que quelques instants après l’autre, le survivant hérite du premier, et cette part passe ensuite aux propres héritiers du survivant.',
      },
      {
        heading: 'Le mahr est distinct de l’héritage',
        body:
          'Le mahr (dot) impayé de l’épouse est une dette payée sur la succession du mari avant le partage de l’héritage, et elle reçoit ensuite aussi sa part d’héritage. Si l’épouse meurt sans que son mahr ait été payé, le mahr fait partie de sa succession, et son mari en reçoit sa part avec ses autres héritiers.',
      },
    ],
    faqs: [
      {
        question: 'Les épouses héritent-elles en islam ?',
        answer:
          'Oui. L’épouse hérite toujours de son mari : 1/8 de sa succession s’il laisse des enfants et 1/4 s’il n’en laisse pas. Aucun proche ne peut lui retirer sa part.',
      },
      {
        question: 'Combien reçoit l’épouse s’il n’y a pas d’enfants ?',
        answer: 'Un quart de la succession de son mari. Avec un enfant ou un enfant du fils, quel qu’il soit, sa part est d’un huitième.',
      },
      {
        question: 'Quatre épouses reçoivent-elles chacune un huitième ?',
        answer: 'Non. Elles se partagent à égalité un seul huitième (ou un seul quart), de sorte que chacune reçoit 1/32 lorsqu’il y a des enfants.',
      },
      {
        question: 'Un mari peut-il augmenter la part de son épouse par testament ?',
        answer:
          'Pas sans le consentement des autres héritiers, car un legs ne peut pas avantager un héritier. Il peut lui donner des biens de son vivant, qui deviennent immédiatement les siens.',
      },
      {
        question: 'L’épouse divorcée hérite-t-elle ?',
        answer:
          'Après un divorce révocable, elle hérite s’il meurt pendant sa période de viduité (iddah). Après un divorce irrévocable, elle n’hérite normalement pas, sauf s’il a divorcé d’elle pendant sa dernière maladie et est décédé pendant son iddah.',
      },
      {
        question: 'Le mahr impayé de l’épouse fait-il partie de sa succession si elle meurt ?',
        answer: 'Oui. C’est une dette envers elle ; il fait donc partie de sa succession et est partagé entre ses héritiers, y compris son mari.',
      },
    ],
    relatedGlossaryTerms: ['Ashab al-Furud'],
  },
  'parents-and-grandparents': {
    title: 'La part de la mère et du père dans l’héritage en islam',
    summary: 'Parts et règles des parents et des ascendants dans l’héritage.',
    metaTitle: 'Part de la mère en héritage islamique : parents et grands-parents',
    metaDescription:
      'La part de la mère dans l’héritage en islam (1/6 ou 1/3), les trois cas du père, les deux cas d’Omar et les grands-parents, avec des exemples chiffrés.',
    difficulty: 'Sujet central',
    quickAnswer:
      'La mère prend 1/6 s’il y a un enfant ou deux frères et sœurs ou plus, sinon 1/3, ou 1/3 du reliquat dans les deux cas d’Omar (Umariyyatayn). Le père prend 1/6 avec un fils, 1/6 plus le reliquat avec seulement des filles, et tout ce qui reste en l’absence d’enfants. Les grands-parents n’interviennent que lorsque le parent au-dessus d’eux est décédé.',
    sections: [
      {
        heading: 'La part de la mère',
        body:
          'Les parts de la mère reposent sur le verset 4:11 du Coran et, dans les deux cas d’Omar (Umariyyatayn), sur la décision des Compagnons :\n\n1/6 si le défunt a laissé un enfant ou un enfant de son fils, ou deux frères ou sœurs ou plus, de quelque type que ce soit. Les frères et sœurs réduisent sa part même lorsqu’ils sont eux-mêmes exclus par le père et n’héritent de rien.\n\n1/3 de la succession entière lorsque aucun d’eux n’est présent.\n\n1/3 de ce qui reste après la part du conjoint dans les deux cas d’Omar ([Umariyyatayn](/common-cases/wife-and-both-parents)) : lorsque les seuls héritiers sont un mari ou une épouse avec les deux parents.',
      },
      {
        heading: 'La part de la mère : trois exemples chiffrés',
        body:
          'Chaque exemple porte sur un actif net successoral de PKR 12,000,000 laissé par un fils décédé.\n\nIl laisse son épouse, un fils et ses deux parents. La mère prend 1/6 : 2,000,000. Le père prend aussi 1/6 : 2,000,000. L’épouse prend 1/8 : 1,500,000, et son fils les 6,500,000 restants.\n\nIl ne laisse ni épouse, ni enfants, ni frères ou sœurs, seulement ses parents. La mère prend 1/3 : 4,000,000, et le père le reste : 8,000,000.\n\nIl laisse ses parents et trois frères. Le père exclut les frères, mais comme ils sont deux ou plus, la mère descend à 1/6 : 2,000,000. Le père prend les 10,000,000 restants et les frères n’héritent de rien.',
      },
      {
        heading: "Umariyyatayn",
        body:
          'Avec un mari et les deux parents, appliquer à la lettre 1/3 pour la mère lui donnerait 1/3 et au père seulement 1/6, ce qui inverserait la double part habituelle du père. Omar ibn al-Khattab a décidé qu’elle prend 1/3 de ce qui reste après la part du conjoint, et la majorité des Compagnons a été d’accord.\n\nSur PKR 12,000,000 avec un mari et les deux parents : mari 6,000,000 ; mère 2,000,000 (un tiers des 6,000,000 restants) ; père 4,000,000. Avec une épouse et les deux parents : épouse 3,000,000 ; mère 3,000,000 ; père 6,000,000.',
      },
      {
        heading: 'La part du père',
        body:
          'Le père hérite de l’une de trois manières, selon les descendants :\n\nAvec un fils ou un fils du fils : une part fixe de 1/6 seulement. Le fils prend le reliquat.\n\nAvec [seulement des filles](/common-cases/parents-one-daughter) ou des filles du fils : une part fixe de 1/6, plus tout ce qui reste après toutes les parts fixes, en tant que parent mâle le plus proche.\n\nSans descendants : aucune part fixe ; il prend tout ce qui reste après la part du conjoint et celle de la mère.\n\nUn père vivant exclut le grand-père paternel, la grand-mère paternelle et [tous les frères et sœurs](/learn/full-and-half-siblings) du défunt.',
      },
      {
        heading: 'Le grand-père paternel',
        body:
          'Lorsque le père est décédé, son propre père prend sa place dans chacune des règles ci-dessus. Dans l’école hanafite, il exclut aussi tous les frères et sœurs du défunt, exactement comme le père ; les autres écoles permettent aux frères et sœurs d’hériter avec lui.\n\nUne différence subsiste : les deux cas d’Omar ne s’appliquent qu’avec le père. Avec un conjoint, la mère et le grand-père, la mère prend 1/3 de la succession entière.',
      },
      {
        heading: 'Les parents prennent-ils tout lorsqu’un fils marié décède ?',
        body:
          'Dans de nombreuses familles, on croit couramment que lorsqu’un fils marié décède, ses parents prennent ses biens. Ce n’est pas le cas. Lorsqu’il laisse des enfants, chaque parent reçoit 1/6, et son épouse et ses enfants reçoivent le reste : dans le premier exemple ci-dessus, les parents prennent ensemble un tiers, et l’épouse et le fils deux tiers.\n\nL’inverse compte aussi : on ne peut pas demander à une veuve ou à ses enfants de quitter la maison ou de renoncer à leurs parts au motif que le bien a été acheté avec l’aide des parents. Tout ce qui était au nom du fils à son décès constitue sa succession, partagée selon ces fractions.',
      },
      {
        heading: 'Les grands-mères',
        body:
          'La part de la grand-mère vient de la Sunna : Abu Bakr a donné 1/6 à la grand-mère après qu’al-Mughirah ibn Shu’bah et Muhammad ibn Maslamah ont témoigné que le Prophète (paix et bénédictions sur lui) l’avait fait ([Sunan Abi Dawud et Jami’ al-Tirmidhi](/sources)).\n\nLa grand-mère maternelle et la grand-mère paternelle se partagent à égalité ce seul 1/6 si toutes deux y ont droit. La mère [exclut](/learn/hajb) toutes les grands-mères. Le père exclut sa propre mère, mais pas la mère de la mère. Une grand-mère plus proche exclut une grand-mère plus éloignée.\n\nPar exemple, si un homme laisse son fils et la mère de sa mère (sa propre mère et son père étant décédés), la grand-mère prend 1/6 : PKR 2,000,000 sur 12,000,000, et le fils le reste.',
      },
    ],
    faqs: [
      {
        question: 'Les parents héritent-ils en islam ?',
        answer:
          'Oui. Les deux parents héritent toujours d’un enfant qui décède avant eux, et aucun d’eux ne peut être exclu par un autre proche. Chacun prend normalement au moins 1/6 ; seul le \'awl, qui réduit proportionnellement toutes les parts fixes, peut faire descendre cette part plus bas.',
      },
      {
        question: 'Pourquoi la mère reçoit-elle 1/6 lorsqu’il y a des frères et sœurs mais pas d’enfants ?',
        answer:
          'Le verset 4:11 du Coran dit : « s’il a des frères et sœurs, sa mère reçoit le sixième ». Deux frères et sœurs ou plus, de quelque type que ce soit, réduisent sa part, même si le père les exclut.',
      },
      {
        question: 'Les grands-parents héritent-ils si les parents sont vivants ?',
        answer:
          'Le père exclut le grand-père paternel et sa propre mère ; la mère exclut les deux grands-mères. Le grand-père maternel est un parent éloigné et n’hérite que s’il n’existe aucun héritier principal.',
      },
      {
        question: 'Les parents héritent-ils d’un enfant qui a lui-même des enfants ?',
        answer: 'Oui. Chaque parent prend au moins 1/6. Les parents ne sont jamais exclus.',
      },
      {
        question: 'Que reçoit le père si le défunt avait un fils ?',
        answer: 'Une part fixe de 1/6 seulement. Le fils prend le reliquat.',
      },
      {
        question: 'La mère hérite-t-elle si le père est vivant ?',
        answer:
          'Oui. Aucun des deux parents n’exclut l’autre. En l’absence d’enfants, la mère prend 1/3 (ou 1/6 avec deux frères et sœurs ou plus) et le père prend le reste.',
      },
    ],
    relatedGlossaryTerms: ['Ashab al-Furud', 'Asabah', 'Umariyyatayn'],
  },
  'children-and-grandchildren': {
    title: 'La part des enfants et des petits-enfants dans l’héritage en islam',
    summary: 'Les parts des fils, des filles et de leurs enfants selon les cas.',
    metaTitle: 'Les petits-enfants héritent-ils des grands-parents en islam ?',
    metaDescription:
      'Quand les petits-enfants héritent en islam, les orphelins et la loi pakistanaise, et le partage entre fils et filles : la règle du 2:1, 1/2 et 2/3.',
    difficulty: 'Sujet central',
    quickAnswer:
      'Les petits-enfants par un fils n’héritent que si le défunt n’a laissé aucun fils ; les enfants d’une fille ne sont pas des héritiers principaux. Parmi les enfants, le fils prend le reliquat après les parts fixes, soit le double de la part de chaque fille, tandis qu’une fille seule sans fils prend 1/2 et deux filles ou plus se partagent 2/3.',
    sections: [
      {
        heading: 'Les fils',
        body:
          'Le fils n’a pas de part fixe. Il est le premier héritier résiduaire et prend tout ce qui reste après les parts fixes du conjoint et des parents. Comme il est toujours là pour prendre le reliquat, le [radd](/learn/radd) (restitution de l’excédent) n’a jamais lieu tant qu’un fils est en vie, et sa présence exclut tous les frères, sœurs, neveux et oncles du défunt.',
      },
      {
        heading: 'Les filles, avec et sans fils',
        body:
          'Le verset 4:11 du Coran donne aux filles trois situations possibles :\n\nUne fille sans fils : une part fixe de 1/2. Si les deux parents sont également en vie, voir le cas [des parents et d’une fille](/common-cases/parents-one-daughter).\n\nDeux filles ou plus sans fils : une part fixe de 2/3, partagée à égalité.\n\nDes filles avec un fils : aucune part fixe. Fils et filles prennent ensemble le reliquat, chaque fils recevant le double de ce que reçoit chaque fille.\n\nSur PKR 12,000,000 avec [un fils et deux filles](/guides/brother-and-sister-share-in-inheritance) et aucun autre héritier : la succession compte 4 unités (2 + 1 + 1) ; le fils prend donc 6,000,000 et chaque fille 3,000,000. Sur £240,000, la même famille reçoit £120,000 et £60,000 chacune.',
      },
      {
        heading: 'Lorsqu’il n’y a que des filles',
        body:
          'Comme les filles prennent des parts fixes, il peut rester quelque chose. Ce reste va au parent mâle le plus proche du côté du père : le père du défunt, puis son grand-père paternel, puis son frère, son neveu ou son oncle paternel. Ce n’est qu’en l’absence d’un tel parent qu’il est restitué aux filles par le radd.\n\nSur PKR 12,000,000 avec [une épouse, deux filles et le frère germain du défunt](/guides/daughter-share-in-inheritance) : épouse 1,500,000 ; filles 8,000,000 (4,000,000 chacune) ; frère 2,500,000.\n\nSi les deux parents survivent à la place, leurs deux sixièmes absorbent exactement le dernier tiers et il ne reste rien, comme le montre le cas de [deux filles avec les deux parents](/common-cases/two-daughters-with-parents).',
      },
      {
        heading: 'Les enfants du fils',
        body:
          'Le fils du fils et la fille du fils n’héritent que s’il n’y a pas de fils. Un fils exclut tous les enfants de son frère ainsi que les siens.\n\nEn l’absence de tout enfant, les enfants du fils prennent leur place : le fils du fils comme résiduaire, une seule fille du fils avec 1/2, deux ou plus avec 2/3.\n\nAvec exactement une fille et aucun fils du fils, la fille du fils (ou plusieurs ensemble) prend 1/6, ce qui complète les 2/3 que les filles peuvent recevoir en tant que catégorie. Cela repose sur le jugement du Prophète (paix et bénédictions sur lui) rapporté par Abdullah ibn Mas’ud dans Sahih al-Bukhari (6736).\n\nAvec deux filles ou plus, les 2/3 sont épuisés et la fille du fils est exclue, sauf si un fils du fils de son degré est présent. Il la rend alors résiduaire avec lui, selon le rapport de 2:1.\n\nPar exemple, un homme laisse une fille, une fille de son fils et son frère germain, avec PKR 12,000,000. La fille prend 1/2 : 6,000,000. La fille du fils prend 1/6 : 2,000,000. Le frère prend les 4,000,000 restants en tant qu’héritier résiduaire.',
      },
      {
        heading: 'Les petits-enfants peuvent-ils hériter de leurs grands-parents ?',
        body:
          'Oui, mais seulement dans deux situations. Les enfants d’un fils héritent lorsque le grand-parent ne laisse aucun fils, comme décrit ci-dessus. Les enfants d’une fille n’héritent, en tant que parents éloignés, que s’il n’existe aucun héritier à part fixe ni aucun héritier résiduaire.\n\nC’est pourquoi les petits-enfants orphelins sont si souvent écartés. Supposons qu’un grand-père ait eu deux fils. L’un d’eux est mort avant lui, laissant un garçon. Au décès du grand-père, son fils survivant est un héritier plus proche et exclut complètement le petit-fils ; selon les règles hanafites classiques, le petit-fils ne reçoit donc rien, alors que son père aurait reçu la moitié s’il avait vécu.\n\nLe grand-parent peut l’éviter de son vivant : par un legs d’un tiers au plus aux petits-enfants orphelins, valide puisqu’ils ne sont pas héritiers, ou par des donations de son vivant. Les oncles et tantes peuvent aussi céder volontairement une partie de leurs propres parts.',
      },
      {
        heading: 'Si la succession se trouve au Pakistan',
        body:
          "L’article 4 de la Muslim Family Laws Ordinance de 1961 (Pakistan) attribue aux enfants d’un fils décédé ou d’une fille décédée avant le grand-parent la part que leur parent aurait reçue. Dans l’exemple ci-dessus, le petit-fils orphelin prendrait la moitié dont son père aurait hérité.\n\nLes règles hanafites classiques, que suit le calculateur, ne prévoient pas cela. Si des petits-enfants orphelins sont concernés et qu’une action en justice est probable, consultez un avocat ainsi qu’un savant.",
      },
      {
        heading: 'Les enfants d’une fille',
        body:
          'Le fils ou la fille d’une fille n’est pas un héritier principal dans l’école hanafite. Ce sont des [parents éloignés (dhawil arham)](/glossary) qui n’héritent que s’il n’existe aucun héritier à part fixe ni aucun héritier résiduaire. Un grand-parent qui souhaite pourvoir à leurs besoins peut leur laisser jusqu’à un tiers par legs.',
      },
    ],
    faqs: [
      {
        question: 'Pourquoi le fils reçoit-il le double de la part de la fille ?',
        answer:
          'Le verset 4:11 du Coran fixe ce rapport. Les savants le rattachent aux obligations financières du fils : il paie le mahr (dot) et doit entretenir son épouse, ses enfants et les proches à sa charge, tandis que les biens d’une fille n’appartiennent qu’à elle.',
      },
      {
        question: 'Les petits-enfants héritent-ils si leur père est mort avant le grand-père ?',
        answer:
          'Selon les règles hanafites classiques, les enfants d’un fils n’héritent que si le grand-père ne laisse aucun fils. S’il en laisse un, ils sont exclus, mais il peut leur laisser jusqu’à un tiers par legs. Au Pakistan, l’article 4 de la Muslim Family Laws Ordinance de 1961 leur attribue de par la loi la part de leur parent.',
      },
      {
        question: 'L’enfant du conjoint (beau-fils ou belle-fille) hérite-t-il ?',
        answer: 'Non. Cet enfant n’hérite que de ses propres parents biologiques.',
      },
      {
        question: 'Combien reçoit une seule fille s’il n’y a pas de fils ?',
        answer: 'Une part fixe de 1/2. S’il n’existe aucun héritier résiduaire, l’excédent lui est aussi restitué par le radd.',
      },
      {
        question: 'Les fils héritent-ils encore si une épouse et les deux parents survivent ?',
        answer: 'Oui. L’épouse prend 1/8 et chaque parent 1/6, et les fils (avec les éventuelles filles) se partagent tout ce qui reste.',
      },
    ],
    relatedGlossaryTerms: ['Ashab al-Furud', 'Asabah'],
  },
};
