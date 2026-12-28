import { GuideText } from '../content-localization.util';

/** French text of the first four guides, keyed by slug. Numbers keep the English formatting exactly. */
export const FR_GUIDE_TEXT_PART1: Record<string, GuideText> = {
  'wife-share-in-inheritance': {
    title: 'La part de l’épouse dans les biens de son mari après son décès en islam',
    metaTitle: 'Part de l’épouse dans les biens du mari après décès en islam',
    metaDescription:
      'Ce qu’hérite l’épouse en islam : 1/8 avec enfants, 1/4 sans, le partage entre deux épouses, le mahr impayé, et des exemples en PKR et en £.',
    summary:
      'Quand l’épouse hérite de 1/8 et quand elle hérite de 1/4, comment les coépouses se le partagent, et ce qui le réduit ou le protège.',
    quickAnswer:
      'L’épouse hérite de 1/8 de la succession de son mari s’il laisse un enfant ou un enfant de fils, et de 1/4 s’il n’en laisse aucun. S’il laisse plus d’une épouse, elles se partagent à parts égales ce seul 1/8 ou 1/4. Aucun parent ne peut l’exclure de sa part, et son mahr (dot) impayé est réglé sur la succession comme une dette avant le calcul de toute part.',
    sections: [
      {
        heading: 'La règle coranique',
        body:
          "La part de l’épouse est fixée dans [la sourate An-Nisa, verset 12](https://quran.com/4/12) : « À elles le quart de ce que vous laissez, si vous n’avez pas d’enfant ; si vous avez un enfant, à elles le huitième de ce que vous laissez, après exécution du legs que vous avez fait, ou paiement d’une dette. »\n\nDeux éléments du verset déterminent tout le calcul. D’abord, la seule question qui compte est de savoir si le mari a laissé un enfant. Sa part ne change pas du fait que les parents, les frères ou les sœurs du mari sont en vie. Ensuite, la part est prélevée sur ce qui reste après les dettes et tout legs valable, et non sur la succession brute. Ces deux points découlent des [règles générales de l’héritage en islam](/learn/foundations-of-inheritance) : le Coran fixe la fraction, et chaque fraction se calcule sur l’actif net successoral.",
      },
      {
        heading: 'Quels enfants réduisent sa part à 1/8',
        body:
          'Ici, « enfant » désigne les propres fils et filles du mari, ainsi que les enfants de ses fils, à quelque degré que ce soit. Peu importe que ces enfants soient aussi les siens à elle ou qu’ils soient nés d’un autre mariage.\n\nLes enfants d’une fille (les petits-enfants du mari par une fille) ne réduisent pas sa part. Dans l’école hanafite, ce sont des parents éloignés (dhawil arham), et non des héritiers principaux : une veuve dont le mari n’a laissé qu’un fils de sa fille prend donc toujours 1/4.',
        table: {
          caption: 'La part de l’épouse en un coup d’œil',
          headers: ['Situation', 'Une épouse', 'Deux épouses', 'Trois épouses', 'Quatre épouses'],
          rows: [
            ['Le mari a laissé un enfant ou un enfant de fils', '1/8', '1/16 chacune', '1/24 chacune', '1/32 chacune'],
            ['Le mari n’a laissé ni enfant ni enfant de fils', '1/4', '1/8 chacune', '1/12 chacune', '1/16 chacune'],
          ],
        },
      },
      {
        heading: 'Exemples pratiques (succession de PKR 12,000,000)',
        body:
          'Chaque exemple suppose que les frais funéraires, les dettes (y compris tout mahr impayé) et les legs ont déjà été réglés, ce qui laisse PKR 12,000,000 à répartir. Les fractions sont les mêmes dans toutes les devises : sur une succession de £240,000, une épouse avec enfants reçoit £30,000 et une épouse sans enfants £60,000. D’autres familles, réunissant l’épouse aux côtés d’enfants et de parents, sont traitées dans [comment calculer l’héritage en islam](/learn/worked-examples).',
        table: {
          headers: ['Famille laissée', 'Part de l’épouse', 'Les autres héritiers'],
          rows: [
            ['Épouse, 2 fils, 1 fille', '1/8 = 1,500,000', 'Fils 4,200,000 chacun ; fille 2,100,000 (rapport 2:1)'],
            ['Épouse, père, mère (sans enfants)', '1/4 = 3,000,000', 'Mère 3,000,000 (1/3 du reste) ; père 6,000,000'],
            ['Épouse et un frère germain', '1/4 = 3,000,000', 'Frère 9,000,000 en tant qu’héritier résiduaire'],
            ['Deux épouses et un fils', '1/8 = 1,500,000 (750,000 chacune)', 'Fils 10,500,000'],
            ['Épouse, 2 filles, père, mère', '3/27 = 1,333,333', 'Filles 3,555,556 chacune ; père 1,777,778 ; mère 1,777,778 (’awl)'],
          ],
        },
      },
      {
        heading: 'La part de l’épouse en l’absence d’enfants',
        body:
          'Lorsque le mari ne laisse ni enfant ni enfant de fils, la part de l’épouse double et passe à 1/4. Le reste revient aux autres proches du mari, généralement ses parents, et s’ils sont décédés, ses frères et sœurs.\n\nPar exemple, un homme laisse son épouse, sa mère et deux frères germains, avec un actif net successoral de PKR 12,000,000 (ou £240,000). L’épouse prend 1/4 : PKR 3,000,000 (£60,000). La mère prend 1/6 au lieu de 1/3, car deux frères et sœurs ou plus réduisent sa part : PKR 2,000,000 (£40,000). Les frères se partagent à parts égales les 7/12 restants : PKR 3,500,000 (£70,000) chacun.\n\nSi le mari ne laisse aucun autre parent héritier, le calculateur attribue à l’épouse son 1/4 et affiche le reste comme non attribué, car le radd (retour du surplus aux héritiers) ne rend pas d’excédent au conjoint. Les savants hanafites le donnent d’abord à des parents plus éloignés (dhawu al-arham) : soumettez donc ce cas à un savant.',
      },
      {
        heading: 'Les droits de l’épouse sur les biens de son mari du vivant de celui-ci',
        body:
          'Le mariage seul ne donne pas à l’épouse une part de propriété dans les biens de son mari tant qu’il est en vie. Ses droits du vivant de son mari sont d’une autre nature :',
        bullets: [
          'L’entretien (nafaqah) : nourriture, vêtements et logement adaptés aux moyens du mari, quelle que soit la fortune personnelle de l’épouse.',
          'Son mahr, qui est une dette que le mari a envers elle tant qu’il n’est pas payé.',
          'La pleine propriété de ses propres biens, de ses revenus et des cadeaux qu’il lui a faits. Il n’y a aucune part.',
        ],
      },
      {
        heading: 'Quelque chose peut-il réduire ou annuler sa part ?',
        body:
          'Aucun parent ne peut exclure l’épouse. Sa part ne varie qu’entre les deux fractions coraniques.\n\nLe seul ajustement qui peut la réduire est le [’awl](/learn/awl) (réduction proportionnelle des parts). Lorsque les parts fixes dépassent ensemble la totalité de la succession, chaque part fixe est réduite dans la même proportion, y compris celle de l’épouse. Dans la dernière ligne du tableau des exemples pratiques (épouse, deux filles et les deux parents), les parts totalisent 27/24 de la succession : son 1/8 devient donc 3/27.\n\nL’ajustement inverse, le [radd](/learn/radd), n’augmente pas sa part. Lorsque les parts fixes laissent un surplus et qu’il n’y a aucun héritier résiduaire, ce surplus est rendu aux parents par le sang, et non au conjoint. Une épouse qui survit avec une fille seulement [conserve 1/8](/common-cases/radd-example), tandis que la fille prend les 7/8 restants.',
      },
      {
        heading: 'Mahr, donations et biens en copropriété',
        body:
          'Le mahr impayé est [une dette](/learn/estate-before-distribution) que le mari avait envers elle. Il est payé intégralement sur la succession avant le calcul de l’héritage, puis elle prend aussi sa part d’héritage sur ce qui reste. Ce sont deux droits distincts.\n\nTout ce que le mari lui a donné de son vivant, comme des bijoux ou une maison mise à son nom, est déjà sa propriété à elle et ne fait pas partie de la succession du mari. Les biens que le couple possédait en commun sont d’abord partagés : seule la portion du mari entre dans l’héritage.',
      },
      {
        heading: 'Comment une veuve reçoit sa part dans la pratique',
        body:
          'Sa part est une fraction de chaque bien, et non une somme fixée par la famille. Pour une maison, les héritiers choisissent généralement l’une de trois voies : la vendre et partager l’argent selon les fractions d’héritage, la garder en indivision, chaque héritier possédant sa fraction, ou laisser un héritier racheter la part des autres à une valeur convenue.\n\nSi la maison est louée avant d’être partagée, le loyer appartient aux héritiers selon les mêmes fractions. Une veuve avec enfants reçoit chaque mois 1/8 du loyer net, de même qu’elle possède 1/8 de la maison. Il en va de même pour une boutique, un terrain ou une entreprise qui continue de produire des revenus.\n\nQuelle que soit la voie choisie par la famille, convenez de la valeur, mettez l’arrangement par écrit et assurez-vous qu’elle a décidé librement. On ne peut pas demander à une veuve de renoncer à sa part en échange du droit de rester dans la maison familiale.',
      },
      {
        heading: 'Quand l’épouse n’hérite pas',
        body:
          'L’épouse n’hérite que si le mariage existait au moment du décès. Les cas qui nécessitent l’avis d’un savant sont les suivants :',
        bullets: [
          'Le divorce : après un divorce révocable (talaq raj’i), elle hérite encore s’il meurt pendant son délai de viduité (iddah). Après un divorce irrévocable, elle n’hérite normalement pas, sauf s’il a divorcé d’elle pendant sa dernière maladie pour la priver de l’héritage : dans ce cas, les savants hanafites lui permettent d’hériter s’il meurt pendant son iddah.',
          'La différence de religion : une épouse chrétienne ou juive n’hérite pas de son mari musulman. Il peut à la place lui laisser jusqu’à un tiers de la succession par legs.',
          'Un mariage invalide (nikah fasid) ne donne aucun droit à l’héritage.',
        ],
      },
      {
        heading: 'Calculez votre propre cas',
        body:
          'Si la famille est plus nombreuse que dans les exemples ci-dessus, [le calculateur d’héritage islamique](/) ne pose que les questions utiles et montre la règle qui fonde chaque part. Vous saisissez une seule fois le nombre d’épouses, et le 1/8 ou le 1/4 est automatiquement partagé entre elles.',
      },
    ],
    faqs: [
      {
        question: 'L’épouse a-t-elle droit à une part de la maison ?',
        answer:
          'Oui. Son 1/8 ou son 1/4 est une part de tout ce que le mari possédait à son décès, y compris sa part de toute maison, de tout terrain, de son épargne et de son entreprise. Les héritiers peuvent partager le bien lui-même ou convenir de lui verser la valeur de sa part.',
      },
      {
        question: 'Si le mari ne laisse que des filles, la part de l’épouse est-elle toujours de 1/8 ?',
        answer: 'Oui. Tout enfant, fils ou fille, réduit la part de l’épouse à 1/8.',
      },
      {
        question: 'Les parents du mari réduisent-ils la part de l’épouse ?',
        answer:
          'Non. Les parents, les frères et les sœurs n’ont aucun effet sur la part de l’épouse. Seul un enfant ou un enfant de fils a cet effet.',
      },
      {
        question: 'Comment deux épouses se partagent-elles l’héritage ?',
        answer:
          'Elles se partagent à parts égales un seul 1/8 (ou un seul 1/4). La part n’est pas multipliée par le nombre d’épouses. Avec des enfants, deux épouses reçoivent 1/16 chacune.',
      },
      {
        question: 'La veuve a-t-elle droit à quelque chose avant l’héritage ?',
        answer:
          'Son mahr impayé est d’abord réglé comme une dette. Ses propres biens, y compris les cadeaux qu’il lui a faits, n’ont jamais fait partie de la succession.',
      },
      {
        question: 'Quelle est la part du mari si l’épouse décède ?',
        answer:
          'Le mari hérite de 1/2 de la succession de son épouse si elle ne laisse ni enfant ni enfant de fils, et de 1/4 si elle en laisse.',
      },
      {
        question: 'Un mari peut-il laisser tous ses biens à son épouse ?',
        answer:
          'Pas par testament. Un legs à un héritier, ou un legs de plus d’un tiers, ne prend effet que si les autres héritiers adultes y consentent après son décès. Il peut lui donner des biens par donation de son vivant, qui lui appartiennent dès qu’elle en prend possession, mais les savants mettent en garde contre les donations faites pour priver les autres héritiers.',
      },
    ],
  },
  'daughter-share-in-inheritance': {
    title: 'La part de la fille dans les biens de son père en islam',
    metaTitle: 'Part de la fille dans les biens du père en islam | Miraath Guide',
    metaDescription:
      'L’héritage de la fille en islam : 1/2 seule, 2/3 à deux ou plus, la moitié de la part d’un fils avec des frères. Exemples, pourquoi la moitié, ses droits.',
    summary:
      'Combien une fille hérite de son père ou de sa mère, avec et sans frères, et pourquoi sa part est la moitié de celle d’un fils.',
    quickAnswer:
      'Une fille seule, sans frère, hérite de 1/2 de la succession de son père ou de sa mère. Deux filles ou plus, sans frère, se partagent 2/3 à parts égales. Si le défunt a aussi laissé un fils, fils et filles se partagent ce qui reste après les autres héritiers, chaque fille recevant la moitié de la part de chaque fils. Sa part est un droit fixe : ni un testament, ni une donation, ni la pression familiale ne peuvent la lui retirer.',
    sections: [
      {
        heading: 'La règle coranique',
        body:
          "[La sourate An-Nisa, verset 11](https://quran.com/4/11) ouvre les versets de l’héritage par les enfants : « Allah vous recommande, au sujet de vos enfants : au garçon, une part équivalente à celle de deux filles. S’il n’y a que des filles, deux ou plus, elles reçoivent les deux tiers de ce que le défunt laisse ; s’il n’y en a qu’une, elle reçoit la moitié. »\n\nLa même règle s’applique que le parent décédé soit le père ou la mère, et que la fille soit mariée ou non. Les filles font partie des héritiers à part fixe (ashab al-furud) que nomme le Coran ; la leçon sur [la manière dont les parts fixes et le reliquat s’articulent](/learn/foundations-of-inheritance) montre la place que cela leur donne parmi les autres héritiers.",
      },
      {
        heading: 'La part de la fille en un coup d’œil',
        body: 'Ce sont les autres survivants qui déterminent laquelle des trois règles s’applique.',
        table: {
          headers: ['Situation', 'Part des filles'],
          rows: [
            ['Une fille, pas de fils', '1/2 (part fixe)'],
            ['Deux filles ou plus, pas de fils', '2/3, partagés à parts égales (part fixe)'],
            ['Filles avec un ou plusieurs fils', 'Résiduaire : chaque fille reçoit la moitié de ce que reçoit chaque fils'],
          ],
        },
      },
      {
        heading: 'Exemples pratiques (succession de PKR 12,000,000)',
        body:
          'Dans chaque cas, le père est décédé et les dettes et legs sont déjà réglés. Les fractions sont les mêmes dans toutes les devises : sur une succession de £240,000, une fille seule reçoit £120,000 et deux filles £80,000 chacune. Pour d’autres familles traitées étape par étape, consultez [huit exemples d’héritage avec montants](/learn/worked-examples).',
        table: {
          headers: ['Famille laissée', 'Part des filles', 'Les autres héritiers'],
          rows: [
            ['Épouse, 1 fille, père du défunt', '1/2 = 6,000,000', 'Épouse 1,500,000 ; père 4,500,000 (1/6 plus le reliquat)'],
            ['2 filles, mère, père', '2/3 = 8,000,000 (4,000,000 chacune)', 'Mère 2,000,000 ; père 2,000,000'],
            ['1 fils, 2 filles', '3,000,000 chacune', 'Fils 6,000,000'],
            ['Épouse, 2 filles, frère germain du défunt', '2/3 = 8,000,000 (4,000,000 chacune)', 'Épouse 1,500,000 ; frère 2,500,000'],
            ['Épouse et 1 fille seulement', '7/8 = 10,500,000', 'Épouse 1,500,000 (le radd rend le surplus à la fille)'],
          ],
        },
      },
      {
        heading: 'Comment calculer la part de chaque enfant : la méthode de comptage 2:1',
        body:
          'Lorsque fils et filles héritent ensemble, donnez d’abord les parts fixes aux autres héritiers (comme l’épouse ou les parents). Comptez ensuite chaque fils pour 2 parts et chaque fille pour 1 part, puis divisez ce qui reste par le nombre total de parts.\n\nPar exemple, un père laisse 2 fils et 2 filles et aucun autre héritier, avec un actif net successoral de PKR 6,000,000. Les parts sont 2 + 2 + 1 + 1 = 6 : chaque part vaut donc PKR 1,000,000. Chaque fils reçoit PKR 2,000,000 et chaque fille PKR 1,000,000. Si son épouse était aussi en vie, elle prendrait d’abord 1/8 (PKR 750,000) et les mêmes six parts se partageraient les PKR 5,250,000 restants. La leçon sur [les enfants et les petits-enfants dans les Faraid](/learn/children-and-grandchildren) couvre chaque situation que peut occuper un fils, une fille ou un petit-enfant.',
      },
      {
        heading: 'L’héritage en islam lorsqu’il n’y a que des filles',
        body:
          "Le quatrième exemple surprend beaucoup de familles (voir le [cas de l’épouse, de la fille et du frère](/common-cases/wife-daughter-and-brother)) : lorsqu’un homme laisse des filles mais aucun fils, son frère reçoit ce qui reste après les parts fixes. Les filles prennent des parts fixes (1/2 ou 2/3), et le reliquat revient au parent mâle le plus proche en ligne paternelle, comme l’a dit le Prophète (paix et bénédictions sur lui) : « Donnez les parts de l’héritage à ceux qui y ont droit, et ce qui reste doit être donné au parent mâle le plus proche du défunt. » ([Sahih al-Bukhari 6732](https://sunnah.com/bukhari:6732)).\n\nSi le propre père du défunt est en vie, c’est lui qui prend ce reliquat à la place du frère. Lorsqu’il y a deux filles ou plus et que les deux parents du défunt sont en vie, les deux sixièmes des parents épuisent exactement le reliquat ; voir [deux filles avec les deux parents](/common-cases/two-daughters-with-parents). S’il n’y a pas de frère, le reliquat passe à un neveu, puis à un oncle paternel, et ainsi de suite. Ce n’est qu’en l’absence de tout parent de ce type que le surplus est rendu aux filles par le [radd](/learn/radd) (retour du surplus).\n\nLes parents qui souhaitent donner davantage à leurs filles peuvent le faire de leur vivant par des donations (hiba), qui prennent effet immédiatement et ne relèvent pas de l’héritage. Un legs ne peut pas servir à cela, car un testament en faveur d’un héritier exige le consentement des autres héritiers.",
      },
      {
        heading: 'La part de la fille dans les biens de sa mère',
        body:
          'Le même verset s’applique lorsque la mère décède : une fille seule prend 1/2, deux ou plus se partagent 2/3, et avec un fils chaque fille prend la moitié de la part de chaque fils. Ce qui change, c’est le conjoint. Le mari de la mère (le père de la fille) prend 1/4, car elle a laissé des enfants.\n\nPar exemple, une mère laisse son mari, un fils et une fille, et une succession de PKR 12,000,000. Le mari prend 1/4 : PKR 3,000,000. Les enfants se partagent les 9,000,000 restants dans un rapport de 2:1 : le fils PKR 6,000,000 et la fille PKR 3,000,000.\n\nLes bijoux de la mère, son mahr (dot), payé ou qui lui est encore dû, son épargne et tout autre bien à son nom forment sa succession. Son mari ne les reprend pas sous prétexte qu’ils venaient de lui.',
      },
      {
        heading: 'Le trousseau de mariage (jahez) ne réduit pas la part de la fille',
        body:
          'Une croyance répandue veut qu’une fille qui a reçu un trousseau à son mariage ait déjà eu sa part. Ce n’est pas le cas. Le jahez est un cadeau de ses parents, fait de leur vivant. Il lui appartient et n’est pas déduit de son héritage.\n\nLorsque son père ou sa mère décède, elle hérite de sa part entière de la succession exactement comme ses frères et sœurs, quoi qu’elle ait reçu à son mariage.',
      },
      {
        heading: 'Pourquoi la part d’une fille est la moitié de celle d’un fils',
        body:
          'Le rapport de 2:1 découle des obligations financières que le droit islamique impose aux hommes. Un fils doit payer le mahr lorsqu’il se marie et doit subvenir aux besoins de son épouse, de ses enfants et, lorsqu’ils en ont besoin, de ses parents et de ses sœurs non mariées. Une fille n’a aucune obligation de ce type : son mahr, son héritage et ses revenus lui appartiennent en propre, et son entretien lui est dû par son père ou son mari.\n\nCe rapport n’est pas non plus une règle valable pour toutes les femmes. Une mère reçoit généralement le même 1/6 qu’un père lorsque le défunt a des enfants, et les [frères et sœurs utérins](/learn/full-and-half-siblings) partagent toujours à parts égales. Le [guide sur la part du frère et de la sœur](/guides/brother-and-sister-share-in-inheritance) examine la même règle du côté de la sœur.',
      },
      {
        heading: 'Des droits souvent ignorés',
        body:
          'Dans beaucoup de familles, la part des filles est retardée ou discrètement accaparée par les frères. Les règles sont claires :',
        bullets: [
          'Le mariage n’annule pas la part d’une fille. Une fille mariée hérite exactement comme une fille non mariée.',
          'Un père ne peut pas déshériter sa fille par testament, et un legs ne peut pas réduire sa part.',
          'Demander à une sœur de « pardonner » sa part sous la pression n’est pas une renonciation valable. Elle doit d’abord recevoir sa part ; elle est ensuite libre d’en faire don si elle le souhaite vraiment.',
          'Le Coran (4:7) qualifie l’héritage des femmes de part obligatoire. Le retenir revient à détenir un bien qui appartient à quelqu’un d’autre.',
        ],
      },
      {
        heading: 'Une fille peut-elle refuser sa part ou y renoncer ?',
        body:
          'L’héritage passe automatiquement à chaque héritier au moment du décès. On ne peut pas obliger une fille à le refuser, et le simple fait de dire « je pardonne ma part » avant le partage de la succession ne transfère rien.\n\nCe qu’elle peut faire, librement et après le décès, c’est l’une de deux choses. Elle peut prendre sa part, puis en donner tout ou partie à un frère ou à quelqu’un d’autre. Ou bien les héritiers peuvent convenir d’un arrangement (takharuj) par lequel elle renonce à sa part en échange d’un paiement ou d’un bien déterminé. Dans les deux cas, elle doit d’abord savoir exactement ce que vaut sa part.',
      },
    ],
    faqs: [
      {
        question: 'Une fille mariée a-t-elle une part dans les biens de son père ?',
        answer:
          'Oui. Son mariage n’a aucun effet sur son héritage. Elle hérite exactement comme si elle n’était pas mariée.',
      },
      {
        question: 'Que reçoit une fille si elle n’a pas de frères ?',
        answer:
          'Une fille seule reçoit 1/2 et deux filles ou plus se partagent 2/3. Ce qui reste après les autres héritiers revient au parent mâle le plus proche du côté du père, ou retourne aux filles par le radd s’il n’y en a aucun.',
      },
      {
        question: 'Les enfants d’une fille héritent-ils de leur grand-père ?',
        answer:
          'Pas en tant qu’héritiers principaux. Dans l’école hanafite, les enfants d’une fille sont des parents éloignés (dhawil arham), qui n’héritent qu’en l’absence de tout héritier à part fixe ou résiduaire. Un grand-parent peut leur laisser jusqu’à un tiers de la succession par legs.',
      },
      {
        question: 'La part de la fille est-elle la même dans les biens de sa mère ?',
        answer: 'Oui. Les mêmes règles s’appliquent que le parent décédé soit le père ou la mère.',
      },
      {
        question: 'Le trousseau compte-t-il dans l’héritage d’une fille ?',
        answer:
          'Non. Le jahez donné à son mariage est un cadeau de ses parents, fait de leur vivant. Elle hérite tout de même de sa part entière à leur décès.',
      },
      {
        question: 'Un père peut-il donner sa maison à son fils seulement ?',
        answer:
          'Pas par testament, car un testament ne peut pas avantager un héritier. Une donation faite de son vivant transfère immédiatement la propriété, mais les savants mettent en garde contre le fait d’avantager un enfant, en s’appuyant sur le hadith d’al-Nu’man ibn Bashir, dans lequel le Prophète (paix et bénédictions sur lui) a refusé d’être témoin d’une donation faite à un seul enfant.',
      },
    ],
  },
  'inheritance-without-children': {
    title: 'L’héritage en islam en l’absence d’enfants : qui hérite ?',
    metaTitle: 'Héritage en islam sans enfants : qui hérite et combien',
    metaDescription:
      'Qui hérite en islam quand un mari ou une épouse meurt sans enfants : le conjoint, les parents, les frères et sœurs, la règle du kalalah et des exemples.',
    summary:
      'Qui hérite, et combien, lorsqu’une personne décède sans laisser d’enfants ni de petits-enfants par un fils.',
    quickAnswer:
      'En l’absence d’enfants, la part du conjoint augmente (le mari prend 1/2, l’épouse 1/4) et la mère prend 1/3, ou 1/6 si le défunt avait deux frères et sœurs ou plus. Un père en vie prend tout ce qui reste, et aucun frère ni aucune sœur n’hérite. S’il n’y a pas non plus de père ni de grand-père paternel, le cas devient un cas de kalalah (défunt sans enfant ni père) et ce sont les frères et sœurs qui héritent.',
    sections: [
      {
        heading: 'Ce que signifie « sans enfants »',
        body:
          'En matière d’héritage, « enfants » désigne les fils, les filles et les enfants des fils, à quelque degré que ce soit. Si l’un d’eux survit, les règles habituelles en présence de descendants s’appliquent. Les enfants d’une fille ne comptent pas : une personne qui ne laisse qu’un fils de sa fille est traitée comme n’ayant pas laissé d’enfants, et ce petit-fils est un parent éloigné plutôt qu’un héritier principal.',
      },
      {
        heading: 'Comment chaque part change',
        body: 'Chaque héritier dont la part dépend des enfants passe à la fraction la plus élevée :',
        table: {
          headers: ['Héritier', 'Avec enfants', 'Sans enfants'],
          rows: [
            ['Mari', '1/4', '1/2'],
            ['Épouse (ou épouses ensemble)', '1/8', '1/4'],
            ['Mère', '1/6', '1/3, ou 1/6 si le défunt avait deux frères et sœurs ou plus'],
            ['Père', '1/6 (plus l’éventuel reliquat s’il n’y a pas de fils)', 'Tout ce qui reste après les parts fixes'],
            ['Frères et sœurs', 'N’héritent jamais', 'N’héritent qu’en l’absence de père et de grand-père paternel'],
          ],
        },
      },
      {
        heading: 'Lorsqu’un parent est en vie',
        body:
          'Un père en vie hérite en tant qu’héritier résiduaire et prend tout ce qui reste après le conjoint et la mère. Tant qu’il est en vie, aucun frère ni aucune sœur du défunt n’hérite de quoi que ce soit. Dans l’école hanafite, le [grand-père paternel](/learn/parents-and-grandparents) fait de même lorsque le père est décédé.\n\nLa part de la mère comporte deux précisions. D’abord, si le défunt avait deux frères ou sœurs ou plus, de quelque type que ce soit, sa part est de 1/6 au lieu de 1/3, même si ces frères et sœurs n’héritent eux-mêmes de rien. Ensuite, lorsque les seuls héritiers sont un conjoint et les deux parents, la mère prend 1/3 de ce qui reste après le conjoint, et non 1/3 de toute la succession. C’est la décision dite des [deux cas d’Omar (Umariyyatayn)](/common-cases/wife-and-both-parents), rendue par Omar ibn al-Khattab, et elle maintient la part du père au double de celle de la mère.',
      },
      {
        heading: 'Si un mari décède sans enfants',
        body:
          'Son épouse prend 1/4. Si son père est en vie, sa mère prend 1/3 de ce qui reste après l’épouse (ou 1/6 s’il avait deux frères et sœurs ou plus), et son père prend le reste. Pour une succession de PKR 12,000,000 avec son épouse et ses deux parents : épouse 3,000,000, mère 3,000,000 et père 6,000,000.\n\nSi son père est décédé, ses frères et sœurs héritent aux côtés de sa mère. Avec son épouse, sa mère et deux frères germains : épouse 3,000,000, mère 2,000,000 et chaque frère 3,500,000. Les règles complètes concernant la veuve figurent dans le [guide sur la part de l’épouse](/guides/wife-share-in-inheritance).',
      },
      {
        heading: 'Si une épouse décède sans enfants',
        body:
          'Son mari prend 1/2. Avec son mari et ses deux parents, la mère prend 1/3 de la moitié restante et le père le reste : mari 6,000,000, mère 2,000,000 et père 4,000,000.\n\nSi son père est décédé et qu’elle laisse son mari, sa mère et deux sœurs germaines, les parts fixes sont 1/2, 1/6 et 2/3, dont la somme dépasse la totalité. Le [’awl](/common-cases/awl-example) (réduction proportionnelle des parts) les réduit en proportion à 3/8, 1/8 et 4/8 : mari 4,500,000, mère 1,500,000 et chaque sœur 3,000,000.\n\nSon mahr (dot), ses bijoux et tout ce qui est à son nom forment sa succession. Son mari en prend sa part comme n’importe quel autre héritier ; il ne les reprend pas en totalité.',
      },
      {
        heading: 'Lorsque ne survivent ni enfant ni père : le kalalah',
        body:
          'La sourate An-Nisa emploie le mot [kalalah](/learn/kalalah) pour une personne qui ne laisse ni enfant ni père, et les versets [12](https://quran.com/4/12) et [176](https://quran.com/4/176) donnent les parts des frères et sœurs dans ce cas :',
        bullets: [
          'Les frères et sœurs germains héritent en tant qu’héritiers résiduaires, un frère prenant le double d’une sœur. Une sœur germaine sans frère germain prend 1/2, et deux ou plus prennent 2/3.',
          'Les frères et sœurs consanguins (même père) héritent de la même manière, mais seulement lorsqu’aucun frère germain ne passe avant eux. Les sœurs consanguines ne reçoivent rien non plus lorsque deux sœurs germaines ou plus prennent 2/3, sauf si un frère consanguin est avec elles.',
          'Les frères et sœurs utérins (même mère) prennent 1/6 s’il n’y en a qu’un et se partagent 1/3 à parts égales s’ils sont deux ou plus, hommes et femmes de la même façon.',
        ],
      },
      {
        heading: 'Exemples pratiques (succession de PKR 12,000,000)',
        body:
          'Aucun de ces défunts n’a laissé d’enfant. Les fractions sont les mêmes dans toutes les devises : sur une succession de £240,000, la veuve d’un mari sans enfants prend £60,000 et le mari d’une épouse sans enfants £120,000.',
        table: {
          headers: ['Famille laissée', 'Parts'],
          rows: [
            ['Mari, père, mère', 'Mari 6,000,000 ; mère 2,000,000 (1/3 du reste) ; père 4,000,000'],
            ['Épouse, mère, 2 frères germains', 'Épouse 3,000,000 ; mère 2,000,000 (1/6 en raison des frères et sœurs) ; frères 3,500,000 chacun'],
            ['Mari et une sœur germaine', 'Mari 6,000,000 ; sœur 6,000,000'],
            ['Épouse, mère, 1 sœur utérine, 1 frère germain', 'Épouse 3,000,000 ; mère 2,000,000 ; sœur utérine 2,000,000 ; frère germain 5,000,000'],
            ['Épouse et mère seulement', 'Épouse 3,000,000 ; mère 9,000,000 (son 1/3 plus le surplus rendu par le radd)'],
          ],
        },
      },
      {
        heading: 'Lorsque seul un conjoint survit',
        body:
          'Si le seul proche est un mari ou une épouse, le conjoint prend 1/2 ou 1/4. Selon la doctrine classique, le reste passe aux parents éloignés, comme les enfants d’une fille ou un oncle maternel, et ce n’est qu’ensuite qu’il revient au trésor public. De nombreux savants hanafites ultérieurs admettent que le reliquat soit [rendu](/learn/radd) au conjoint (radd) lorsqu’il n’existe absolument aucun parent et qu’il n’y a pas de trésor public en fonctionnement. Cette situation dépasse le cadre du calculateur et doit être soumise à un savant.',
      },
    ],
    faqs: [
      {
        question: 'Les frères héritent-ils si les parents sont en vie ?',
        answer:
          'Pas si le père est en vie : il exclut tous les frères et sœurs. Si seule la mère est en vie, les frères et sœurs héritent bien, et s’ils sont deux ou plus, ils réduisent sa part de 1/3 à 1/6.',
      },
      {
        question: 'Qui reçoit les biens si un homme marié décède sans enfants ?',
        answer:
          'Son épouse prend 1/4. Si son père est en vie, sa mère prend sa part et le père prend le reste. Si son père est décédé, sa mère prend sa part et ses frères et sœurs se partagent le reliquat.',
      },
      {
        question: 'L’épouse reçoit-elle tout s’il n’y a pas d’enfants ?',
        answer:
          'Non. Elle prend 1/4. Le reste revient aux parents du mari ou, s’ils sont décédés, à ses frères, à ses sœurs ou à d’autres proches du côté de son père.',
      },
      {
        question: 'Les neveux héritent-ils ?',
        answer:
          'Le fils d’un frère n’hérite en tant qu’héritier résiduaire qu’en l’absence de fils, de père, de grand-père paternel et de frère. Les enfants des sœurs sont des parents éloignés et n’héritent pas tant qu’il existe des héritiers plus proches.',
      },
      {
        question: 'Un enfant adopté hérite-t-il s’il n’y a pas d’autres enfants ?',
        answer:
          'Non. L’adoption ne crée pas de lien d’héritage en islam (Coran 33:4-5) : un fils adoptif ou une fille adoptive ne sont donc pas héritiers, même en l’absence d’enfants biologiques. Le parent adoptif peut leur laisser jusqu’à un tiers de la succession par legs, ou leur faire des donations de son vivant.',
      },
      {
        question: 'Une personne sans enfants peut-elle léguer tous ses biens à des œuvres caritatives ?',
        answer:
          'Seul un tiers de la succession peut être légué, à des œuvres caritatives ou à des non-héritiers. Les deux tiers restants appartiennent de droit aux héritiers, sauf s’il n’existe absolument aucun héritier.',
      },
    ],
  },
  'brother-and-sister-share-in-inheritance': {
    title: 'La part de la sœur dans les biens en islam : comment héritent frères et sœurs',
    metaTitle: 'Part de la sœur dans les biens en islam : règles frère et sœur',
    metaDescription:
      'La part d’une sœur dans les biens de son père et de son frère en islam : la règle du 2:1, les parts des frères et sœurs sans enfants et des exemples.',
    summary:
      'Comment frères et sœurs se partagent la succession d’un parent, et quand ils héritent les uns des autres.',
    quickAnswer:
      'Lorsqu’un parent décède, fils et filles se partagent ce qui reste après le conjoint et les parents dans un rapport de 2:1 : chaque frère reçoit le double de ce que reçoit chaque sœur. Les frères et sœurs n’héritent les uns des autres que si le défunt n’a laissé ni enfant, ni père, ni grand-père paternel ; même dans ce cas, les demi-frères et demi-sœurs par la mère (utérins) partagent à parts égales.',
    sections: [
      {
        heading: 'Deux questions différentes',
        body:
          '« La part du frère et de la sœur » désigne généralement l’une de deux choses. Le plus souvent, il s’agit d’enfants qui se partagent la succession d’un parent. Parfois, il s’agit de frères et sœurs qui héritent [d’un frère décédé ou d’une sœur décédée](/guides/inheritance-without-children). Les règles sont différentes : ce guide les aborde donc l’une après l’autre.',
      },
      {
        heading: 'La part de la sœur dans les biens de son père : la règle du 2:1',
        body:
          "[Coran 4:11](https://quran.com/4/11) : « au garçon, une part équivalente à celle de deux filles. » Après les parts fixes du [conjoint survivant](/guides/wife-share-in-inheritance) et des [parents](/learn/parents-and-grandparents), le reliquat est divisé en unités : deux pour chaque fils, une pour chaque fille.\n\nPour trouver les montants, comptez les unités, divisez le reliquat par ce nombre, et donnez deux unités à chaque fils et une à chaque fille. S’il n’y a que des sœurs et aucun frère, la règle change : une seule sœur (en tant que fille) prend 1/2 et deux ou plus se partagent 2/3, comme l’explique le [guide sur la part de la fille](/guides/daughter-share-in-inheritance). Il en va de même pour les biens de sa mère. La leçon sur [la façon dont héritent fils et filles](/learn/children-and-grandchildren) présente chacune de ces situations.\n\nLes fractions sont les mêmes dans toutes les devises : sur une succession de £240,000 partagée entre 2 frères et 2 sœurs, chaque frère reçoit £80,000 et chaque sœur £40,000.",
        table: {
          caption: 'Succession de PKR 12,000,000',
          headers: ['Famille laissée', 'Unités', 'Parts'],
          rows: [
            ['2 fils, 2 filles', '2 + 2 + 1 + 1 = 6', 'Chaque fils 4,000,000 ; chaque fille 2,000,000'],
            ['Épouse, 2 fils, 2 filles', '6 unités se partagent les 10,500,000 restants après l’épouse', 'Épouse 1,500,000 ; chaque fils 3,500,000 ; chaque fille 1,750,000'],
            ['1 fils, 3 filles', '2 + 1 + 1 + 1 = 5', 'Fils 4,800,000 ; chaque fille 2,400,000'],
          ],
        },
      },
      {
        heading: 'Pourquoi la part du frère est double',
        body:
          'Un frère porte des obligations financières que sa sœur n’a pas : il paie le mahr (dot), il doit subvenir aux besoins de son épouse et de ses enfants, et il est responsable de ses parents et de ses sœurs non mariées lorsqu’ils sont dans le besoin. Les biens d’une sœur, y compris son héritage, lui appartiennent en propre. La part plus importante va de pair avec ces obligations.',
      },
      {
        heading: 'La part de la sœur dans les biens de son frère',
        body:
          'Un frère ou une sœur n’hérite d’un frère décédé ou d’une sœur décédée que si le défunt n’a laissé ni fils, ni fils de fils, ni père, ni grand-père paternel. [Une fille](/guides/daughter-share-in-inheritance) n’exclut pas les frères et sœurs germains ou consanguins, mais elle exclut les [frères et sœurs utérins](/learn/full-and-half-siblings). Lorsque le défunt n’a laissé ni enfant ni père, le cas est appelé [kalalah](/learn/kalalah).\n\nIl existe trois sortes de frères et sœurs, chacune avec sa propre règle :',
        bullets: [
          'Frères et sœurs germains (même mère et même père) : les frères prennent le double de ce que prennent les sœurs. Une sœur germaine seule prend 1/2 ; deux ou plus prennent 2/3.',
          'Frères et sœurs consanguins (même père) : ils suivent les germains, mais sont exclus par un frère germain. Une sœur germaine qui hérite de 1/2 laisse 1/6 à une sœur consanguine. Lorsque deux sœurs germaines ou plus prennent 2/3, les sœurs consanguines ne reçoivent rien, sauf si un frère consanguin est avec elles, ce qui les rend résiduaires.',
          'Frères et sœurs utérins (même mère) : un seul prend 1/6 ; deux ou plus se partagent 1/3 à parts égales, frères et sœurs de la même façon.',
        ],
      },
      {
        heading: 'Exemples pratiques : hériter d’un frère ou d’une sœur (succession de PKR 12,000,000)',
        body: 'Le défunt n’a laissé ni enfants, ni père, ni grand-père paternel.',
        table: {
          headers: ['Frères et sœurs laissés', 'Parts'],
          rows: [
            ['1 frère germain, 1 sœur germaine', 'Frère 8,000,000 ; sœur 4,000,000'],
            ['1 frère utérin, 1 sœur utérine, 1 frère germain', 'Frère utérin 2,000,000 ; sœur utérine 2,000,000 ; frère germain 8,000,000'],
            ['1 sœur germaine, 1 frère consanguin', 'Sœur germaine 6,000,000 (1/2) ; frère consanguin 6,000,000 (le reliquat)'],
            ['1 frère germain, 1 frère consanguin', 'Frère germain 12,000,000 ; le frère consanguin est exclu'],
          ],
        },
      },
      {
        heading: 'Lorsque le frère a aussi laissé une épouse ou une fille',
        body:
          'La part d’une sœur dans la succession de son frère dépend des autres personnes qu’il a laissées.\n\nAvec une épouse : un homme laisse son épouse et une sœur germaine, ainsi que PKR 12,000,000. L’épouse prend 1/4 (pas d’enfants) : 3,000,000. La sœur prend 1/2 : 6,000,000. Les 3,000,000 restants n’ont aucun héritier résiduaire : ils reviennent donc à la sœur par le [radd](/learn/radd) (retour du surplus), jamais à l’épouse. La sœur reçoit 9,000,000 au total.\n\nAvec une fille : un homme laisse une fille et une sœur germaine. La fille prend 1/2 : 6,000,000. La sœur ne prend pas de part fixe ici. Elle [devient héritière résiduaire aux côtés de la fille](/common-cases/sister-with-a-daughter) et prend les 6,000,000 restants. S’il avait aussi laissé un fils, ce fils aurait totalement exclu la sœur.',
      },
      {
        heading: 'La part du frère dans les biens de sa sœur',
        body:
          'Les mêmes conditions s’appliquent en sens inverse. Un frère n’hérite de sa sœur que si elle n’a laissé ni fils, ni fils de fils, ni père, ni grand-père paternel. Il n’a pas de part fixe : il prend tout ce qui reste après les héritiers à part fixe, et le partage selon le rapport de 2:1 avec les éventuelles sœurs germaines.\n\nPar exemple, une femme laisse son mari et un frère germain, ainsi que PKR 12,000,000. En l’absence d’enfants, le mari prend 1/2 : 6,000,000. Le frère prend les 6,000,000 restants. Si elle avait aussi laissé une fille, le mari prendrait 1/4 (3,000,000), la fille 1/2 (6,000,000) et le frère les 3,000,000 restants.\n\nLes quasi-frères et quasi-sœurs (enfants d’un beau-père ou d’une belle-mère), qui n’ont aucun parent en commun avec le défunt, n’héritent jamais les uns des autres. Ce ne sont pas des parents par le sang.',
      },
      {
        heading: 'La part d’une sœur dans la pratique',
        body:
          "Dans beaucoup de familles, la maison ou le terrain reste aux frères et l’on attend des sœurs qu’elles renoncent à leur part. Le droit islamique permet à une héritière de renoncer à sa part par accord (takharuj), mais seulement lorsque l’héritière le fait librement, qu’elle sait exactement à quoi elle renonce et qu’elle reçoit généralement quelque chose en échange. Une part cédée sous la pression familiale n’a pas été valablement donnée. La voie la plus sûre consiste à donner d’abord à chaque sœur sa part ; elle est ensuite libre d’en faire don.",
      },
    ],
    faqs: [
      {
        question: 'Les frères et sœurs reçoivent-ils des parts égales en islam ?',
        answer:
          'Pas lorsqu’ils héritent d’un parent : un frère prend le double de la part d’une sœur. Les frères et sœurs utérins qui héritent les uns des autres font exception et partagent toujours à parts égales.',
      },
      {
        question: 'Une sœur a-t-elle une part dans la maison de ses parents ?',
        answer:
          'Oui. La maison fait partie de la succession, et la part de chaque fille s’y applique comme à tout autre bien. Les héritiers peuvent partager la maison, la vendre, ou laisser les frères racheter la part des sœurs à sa pleine valeur.',
      },
      {
        question: 'Les frères héritent-ils si leur frère a une fille ?',
        answer:
          'Les frères germains et consanguins, oui : la fille prend sa part fixe et les frères prennent le reliquat s’il n’y a ni père, ni grand-père, ni fils. Les frères utérins, non, car tout enfant les exclut.',
      },
      {
        question: 'Quelle est la part d’une sœur si son frère décède sans enfants ?',
        answer:
          'S’il n’a laissé ni enfant, ni enfant de fils, ni père, ni grand-père paternel, une sœur germaine seule prend 1/2 et deux ou plus se partagent 2/3. Avec un frère germain, ils se partagent le reliquat selon le rapport de 2:1. Son épouse, si elle est en vie, prend d’abord 1/4.',
      },
      {
        question: 'Les parents peuvent-ils donner plus à un fils qu’à une fille de leur vivant ?',
        answer:
          "Les donations faites de leur vivant ne relèvent pas de l’héritage, mais les savants déconseillent d’avantager un enfant, en suivant le hadith d’al-Nu’man ibn Bashir. Un testament ne peut pas servir à donner davantage à un enfant.",
      },
    ],
  },
};
