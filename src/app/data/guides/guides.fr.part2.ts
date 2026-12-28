import { GuideText } from '../content-localization.util';

export const FR_GUIDE_TEXT_PART2: Record<string, GuideText> = {
  'husband-share-in-wife-property': {
    title: "La part du mari dans les biens de son épouse en islam",
    metaTitle: "Part du mari dans les biens de son épouse en islam (1/2 ou 1/4)",
    metaDescription:
      "Ce que le mari hérite de son épouse en islam : 1/2 ou 1/4, son mahr et ses bijoux, ses droits pendant le mariage, le divorce, exemples en PKR et en £.",
    summary:
      "Quand le mari hérite de la moitié et quand du quart de la succession de son épouse, ce qui compte comme ses biens, et ce qu’il peut réclamer tant qu’elle est en vie.",
    quickAnswer:
      "Le mari hérite de 1/2 de la succession de son épouse si elle ne laisse ni enfant ni enfant d’un fils, et de 1/4 si elle en laisse, y compris des enfants d’un mariage précédent. Sa succession comprend son mahr (dot), ses bijoux, les biens de son trousseau et son épargne. Tant qu’elle est en vie, le mariage ne donne au mari aucune part de ses biens.",
    sections: [
      {
        heading: "La règle coranique",
        body:
          "[La sourate An-Nisa, verset 12](https://quran.com/4/12) commence par le mari : il reçoit « la moitié de ce que laissent vos épouses, si elles n’ont pas d’enfant », et le quart si elles en ont, après exécution d’un legs ou paiement d’une dette.\n\nDeux détails tranchent la plupart des cas. D’abord, « enfant » désigne tout fils ou toute fille de l’épouse, ou un enfant d’un fils, que le mari en soit le père ou non : ses enfants d’un mariage précédent réduisent donc eux aussi la part du mari à 1/4. Les enfants de sa fille, non. Ensuite, la fraction du mari est prélevée sur l’actif net successoral de l’épouse, après ses frais funéraires, ses dettes et tout legs valable.",
      },
      {
        heading: "La part du mari en un coup d’œil",
        body:
          "Sa part ne varie qu’entre deux fractions. Le ’awl (réduction proportionnelle des parts), dans les rares familles où les parts fixes dépassent la succession, est la seule chose qui puisse la faire descendre plus bas.",
        table: {
          caption: "Part du mari dans un actif net successoral",
          headers: ["Situation", "Part", "PKR 12,000,000", "£240,000"],
          rows: [
            ["L’épouse n’a laissé ni enfant ni enfant d’un fils", "1/2", "6,000,000", "£120,000"],
            ["L’épouse a laissé un enfant ou un enfant d’un fils", "1/4", "3,000,000", "£60,000"],
            ["Avec deux filles et la mère de l’épouse (’awl)", "3/13", "2,769,231", "£55,385"],
          ],
        },
      },
      {
        heading: "Exemples pratiques (succession de PKR 12,000,000)",
        body: "Chaque exemple suppose que les frais funéraires, les dettes et tout legs de l’épouse ont déjà été réglés.",
        table: {
          headers: ["Famille laissée par l’épouse", "Part du mari", "Tous les autres"],
          rows: [
            ["Mari, un fils, une fille", "1/4 = 3,000,000", "Fils 6,000,000 ; fille 3,000,000"],
            [
              "Mari, la mère de l’épouse, un frère germain",
              "1/2 = 6,000,000",
              "Mère 4,000,000 (1/3, car un seul frère ou une seule sœur ne réduit pas sa part) ; frère 2,000,000",
            ],
            ["Mari et le fils de l’épouse issu d’un mariage précédent", "1/4 = 3,000,000", "Fils 9,000,000"],
            [
              "Mari, deux filles, la mère de l’épouse",
              "3/13 = 2,769,231",
              "Filles 3,692,308 chacune ; mère 1,846,154 (’awl, arrondi)",
            ],
            [
              "Mari et une fille",
              "1/4 = 3,000,000",
              "Fille 9,000,000 (sa part de 1/2 plus l’excédent qui lui est restitué par le radd)",
            ],
          ],
        },
      },
      {
        heading: "Ce qui compte comme biens de l’épouse",
        body: "Tout ce qu’elle possédait à sa mort constitue sa succession, et le mari n’en prend que sa fraction :",
        bullets: [
          "Son mahr, une fois qu’il lui a été versé, y compris une maison ou un terrain donné comme mahr.",
          "Ses bijoux, quel qu’en soit le donateur, mari compris, dès lors qu’ils lui ont été donnés en propre.",
          "Son trousseau (jahez) et les cadeaux qu’elle a reçus à son mariage.",
          "Ses revenus, son épargne, ses placements et tout ce dont elle a hérité de ses propres parents.",
          "Sa part de tout bien que le couple possédait en commun.",
        ],
      },
      {
        heading: "Le mahr après le décès de l’épouse",
        body:
          "Une croyance répandue veut que le mahr revienne au mari au décès de son épouse. Il n’en est rien. Le mahr qui lui a été donné est devenu sa propriété : il est donc partagé entre tous ses héritiers. Si un terrain d’une valeur de PKR 1,200,000 était son mahr et qu’elle laisse son mari, un fils et une fille, le mari reçoit 300,000 de sa valeur, le fils 600,000 et la fille 300,000.\n\nS’il ne lui a jamais versé son mahr, c’est une dette qu’il doit à la succession de son épouse. Supposons qu’il lui ait dû PKR 1,000,000 et qu’elle ait laissé des enfants : le quart qui revient au mari sur cette somme est de 250,000, de sorte qu’en pratique il verse les 750,000 restants aux autres héritiers de celle-ci.",
      },
      {
        heading: "Le mari peut-il réclamer les biens de son épouse tant qu’elle est en vie ?",
        body:
          "Non. Le droit islamique maintient séparés les biens des époux. Son salaire, son épargne, ses bijoux et tout bien à son nom n’appartiennent qu’à elle, et elle n’a aucune obligation de les dépenser pour le foyer ; l’entretien de la famille est l’obligation du mari. Il ne peut ni vendre ni mettre en gage ses bijoux sans son libre consentement, et l’argent qu’elle lui prête est une dette qu’il doit rembourser.\n\nIl en va de même après un divorce : le mari n’a aucun droit sur les biens de son épouse, et tout mahr impayé reste dû à celle-ci.",
      },
      {
        heading: "Quand le mari n’hérite pas",
        body: "Il n’hérite que si le mariage existait encore au moment du décès de son épouse. Les exceptions à vérifier sont :",
        bullets: [
          "Un divorce révocable (talaq raj’i) : il hérite encore si elle meurt pendant son délai de viduité (iddah).",
          "Un divorce irrévocable, ou la fin de l’iddah après tout divorce : il n’hérite pas.",
          "Un mariage invalide (nikah fasid) : aucun héritage, dans un sens comme dans l’autre.",
          "Une différence de religion : un mari musulman n’hérite pas d’une épouse chrétienne ou juive, bien qu’elle puisse lui laisser jusqu’à un tiers par legs.",
          "S’il a causé illégalement sa mort, il est entièrement exclu.",
        ],
      },
      {
        heading: "Calculez votre propre cas",
        body:
          "Pour une famille plus nombreuse, [le calculateur d’héritage islamique](/) ne pose que les questions utiles et affiche chaque part avec sa justification. Choisissez « Femme » comme sexe de la personne décédée, et il traite la part du mari comme décrit ici.",
      },
    ],
    faqs: [
      {
        question: "Le mari reçoit-il la moitié des biens de son épouse ?",
        answer:
          "Seulement si elle ne laisse ni enfant ni enfant d’un fils. Avec un enfant, y compris un enfant d’un mariage précédent, il reçoit un quart.",
      },
      {
        question: "Le mari reçoit-il les bijoux de son épouse après sa mort ?",
        answer:
          "Pas tous. Ses bijoux font partie de sa succession, et il ne prend que sa part de 1/2 ou de 1/4 de leur valeur. Le reste revient à ses enfants, à ses parents ou à ses autres héritiers.",
      },
      {
        question: "Le mari peut-il reprendre le mahr après la mort de son épouse ?",
        answer:
          "Non. Le mahr versé était sa propriété et il est partagé entre ses héritiers. Le mari n’en reçoit que sa part, comme pour tout autre bien.",
      },
      {
        question: "Les enfants de l’épouse issus d’un mariage précédent réduisent-ils la part du mari ?",
        answer: "Oui. Tout enfant de l’épouse, de quelque mari qu’il soit, fait passer la part du mari de 1/2 à 1/4.",
      },
      {
        question: "Le mari a-t-il part à l’excédent si l’épouse ne laisse qu’une fille ?",
        answer:
          "Non. Il garde son 1/4. L’excédent restant après les parts fixes revient à la fille par le radd (restitution de l’excédent), jamais à un conjoint.",
      },
    ],
  },
  'islamic-inheritance-chart': {
    title: "Tableau de l’héritage islamique : la part de chaque héritier en un coup d’œil",
    metaTitle: "Tableau de l’héritage islamique : parts hanafites par héritier",
    metaDescription:
      "Tableau de l’héritage islamique (hanafite) : la part de chaque héritier avec ou sans enfants, qui exclut qui, l’ordre des résiduaires et sa lecture, à imprimer.",
    summary:
      "La part de chaque héritier dans une série de tableaux : conjoints, parents, enfants, petits-enfants, frères et sœurs, avec ceux qui les excluent.",
    quickAnswer:
      "Les tableaux ci-dessous donnent la part de chaque héritier selon les règles hanafites. Six fractions figurent dans le Coran : 1/2, 1/4, 1/8, 2/3, 1/3 et 1/6. Celle que reçoit un héritier dépend surtout de la présence d’enfants du défunt et des autres proches qui lui survivent.",
    sections: [
      {
        heading: "Tableau 1 : conjoints, parents et grands-parents",
        body: "Lisez la ligne à partir de l’héritier. « Enfant » désigne ici un fils, une fille ou un enfant d’un fils du défunt.",
        table: {
          caption: "Conjoints, parents et grands-parents (hanafite)",
          headers: ["Héritier", "Sans enfant", "Avec un enfant", "Remarques"],
          rows: [
            ["Mari", "1/2", "1/4", "Jamais exclu"],
            ["Épouse (ou jusqu’à quatre épouses ensemble)", "1/4", "1/8", "Jamais exclue ; les coépouses se partagent une seule portion"],
            [
              "Père",
              "Reliquat",
              "1/6 avec un fils ; 1/6 + reliquat avec seulement des filles",
              "Exclut le grand-père et tous les frères et sœurs",
            ],
            [
              "Mère",
              "1/3, ou 1/6 avec deux frères et sœurs ou plus",
              "1/6",
              "1/3 du restant dans les deux cas d’Omar (Umariyyatayn)",
            ],
            [
              "Père du père",
              "Place du père",
              "Place du père",
              "Seulement si le père est décédé ; les deux cas d’Omar ne s’appliquent pas",
            ],
            ["Grand-mère", "1/6", "1/6", "Seulement si la mère est décédée ; deux grands-mères se la partagent"],
          ],
        },
      },
      {
        heading: "Tableau 2 : enfants et petits-enfants",
        body:
          "Un fils ne reçoit jamais de fraction. Il prend le reliquat, et lorsqu’il y a des filles, chacune prend la moitié de la portion de chaque fils.",
        table: {
          caption: "Enfants et petits-enfants par un fils (hanafite)",
          headers: ["Héritier", "Un seul, sans frère", "Deux ou plus, sans frère", "Avec un frère du même degré", "Exclu par"],
          rows: [
            ["Fils", "Reliquat", "Reliquat, partagé à parts égales", "—", "Personne"],
            ["Fille", "1/2", "2/3 partagés", "Reliquat, 1 part contre 2 pour lui", "Personne"],
            ["Fils du fils", "Reliquat", "Reliquat", "—", "Un fils"],
            [
              "Fille du fils",
              "1/2 (1/6 à côté d’une fille)",
              "2/3 partagés",
              "Reliquat avec un fils du fils",
              "Un fils ; ou deux filles, sauf si un fils du fils est avec elle",
            ],
          ],
        },
      },
      {
        heading: "Tableau 3 : frères et sœurs",
        body:
          "Les frères et sœurs n’interviennent que si le défunt n’a laissé ni fils, ni fils du fils, ni père, ni grand-père paternel. Les frères et sœurs utérins sont en outre exclus par une fille.",
        table: {
          caption: "Frères et sœurs (hanafite)",
          headers: ["Héritier", "Un seul", "Deux ou plus", "Avec un frère", "Remarques"],
          rows: [
            ["Frère germain", "Reliquat", "Reliquat, partagé", "—", "Exclut les frères et sœurs consanguins et tous les neveux"],
            ["Sœur germaine", "1/2", "2/3 partagés", "Reliquat, la moitié de la part d’un frère", "Devient résiduaire à côté d’une fille"],
            [
              "Frère consanguin",
              "Reliquat",
              "Reliquat, partagé",
              "—",
              "Exclu par un frère germain, ou par une sœur germaine rendue résiduaire par une fille",
            ],
            [
              "Sœur consanguine",
              "1/2 (1/6 à côté d’une sœur germaine)",
              "2/3 partagés",
              "Reliquat avec son frère",
              "Exclue par un frère germain, ou par deux sœurs germaines sauf si son frère est présent",
            ],
            [
              "Frère ou sœur utérin(e)",
              "1/6",
              "1/3, hommes et femmes à égalité",
              "Parts égales",
              "Exclu(e) par tout enfant du défunt, même une fille",
            ],
          ],
        },
      },
      {
        heading: "Tableau 4 : qui prend le reliquat",
        body:
          "Lorsque les parts fixes laissent un excédent, il revient au premier proche vivant dans ce classement. Tous ceux qui sont plus bas sont exclus.",
        table: {
          headers: ["Rang", "Héritier résiduaire"],
          rows: [
            ["1", "Fils, puis fils du fils et plus bas en ligne masculine"],
            ["2", "Père, puis grand-père paternel"],
            ["3", "Frère germain, puis frère consanguin"],
            ["4", "Fils du frère germain, puis fils du frère consanguin"],
            ["5", "Oncle paternel germain, puis oncle paternel consanguin"],
            ["6", "Fils des oncles paternels (cousins)"],
          ],
        },
      },
      {
        heading: "Lire le tableau : un exemple",
        body:
          "Un homme meurt en laissant son épouse, sa mère, un fils et une fille, et PKR 12,000,000 après les dettes. Le tableau 1 donne à l’épouse 1/8 (il y a un enfant) : 1,500,000. Il donne à la mère 1/6 : 2,000,000. Le tableau 2 indique que le fils et la fille prennent ensemble le reliquat, le fils deux parts et la fille une : 8,500,000 partagés en 5,666,667 et 2,833,333 (arrondis). Le tableau 3 ne s’applique pas, car le fils exclut tous les frères et sœurs.\n\nLorsque les fractions relevées dépassent le tout, appliquez le [’awl](/learn/awl) (réduction proportionnelle des parts) ; lorsqu’elles n’atteignent pas le tout et que le tableau 4 ne trouve personne, appliquez le [radd](/learn/radd) (restitution de l’excédent). Dans ces cas, [le calculateur](/) fait les calculs pour vous.",
      },
      {
        heading: "Imprimer ou enregistrer le tableau",
        body:
          "Pour en garder une copie, utilisez l’option d’impression de votre navigateur et choisissez « Enregistrer au format PDF ». Pour des exemples familiaux détaillés sur papier, le [kit de démarrage familial](/inheritance-guide) gratuit est un PDF de 36 pages qui applique les mêmes règles.",
      },
    ],
    faqs: [
      {
        question: "Quelles sont les six parts fixes de l’héritage islamique ?",
        answer:
          "La moitié, le quart, le huitième, les deux tiers, le tiers et le sixième, toutes citées dans la sourate An-Nisa. Les deux cas d’Omar (Umariyyatayn) en ajoutent une septième : le tiers du restant.",
      },
      {
        question: "Quelle école juridique ce tableau suit-il ?",
        answer:
          "L’école hanafite. Les quatre écoles sunnites s’accordent sur l’essentiel ; la différence la plus nette est que l’école hanafite permet au grand-père paternel d’exclure les frères et sœurs.",
      },
      {
        question: "Puis-je résoudre un cas avec le tableau seul ?",
        answer:
          "Pour la plupart des familles, oui. Les cas où les parts dépassent la succession (’awl), ou lui restent inférieures en l’absence d’héritier résiduaire (radd), demandent une étape supplémentaire, que le calculateur applique automatiquement.",
      },
      {
        question: "Le tableau s’applique-t-il à l’héritage chiite ?",
        answer:
          "Non. Le droit jafarite (chiite) ordonne les héritiers différemment et n’utilise pas le ’awl : ce tableau ne doit donc pas être utilisé dans ce cas.",
      },
    ],
  },
  'islamic-will-wasiyyah': {
    title: "La wasiyyah en islam : le testament islamique et sa limite du tiers",
    metaTitle: "Wasiyyah en islam : règles du testament, limite du tiers, types",
    metaDescription:
      "La wasiyyah (testament islamique) : la limite du tiers, pourquoi elle ne peut favoriser un héritier, ses types, comment la rédiger, et un exemple chiffré.",
    summary:
      "Ce que le testament d’un musulman peut et ne peut pas faire, qui il peut aider, et comment en rédiger un qui fonctionne avec les parts du Faraid.",
    quickAnswer:
      "La wasiyyah est le testament d’un musulman. Elle peut transmettre jusqu’au tiers de la succession, après les dettes, à des personnes qui ne sont pas héritières ou à des œuvres caritatives. Les deux autres tiers suivent les parts fixes du Faraid, qu’un testament ne peut pas modifier. Un legs supérieur au tiers, ou fait à un héritier, ne prend effet que si les héritiers majeurs y consentent après le décès.",
    sections: [
      {
        heading: "Ce que signifie wasiyyah",
        body:
          "Wasiyyah désigne une instruction qu’une personne laisse pour qu’elle soit exécutée après sa mort. En matière d’héritage, il s’agit généralement d’un legs de biens, mais une wasiyyah peut aussi porter sur des volontés non financières : qui doit laver et enterrer le corps, qui doit s’occuper des jeunes enfants, ou quelles dettes et quels dépôts confiés doivent être réglés.\n\nAvant les versets de l’héritage, [le verset 2:180 du Coran](https://quran.com/2/180) imposait un legs en faveur des parents et des proches. Une fois que la sourate An-Nisa eut fixé la part de chaque héritier, les savants ont considéré que cette obligation ne s’applique plus aux héritiers ; ce qui demeure, c’est le legs en faveur d’autres personnes, que les versets de l’héritage mentionnent à plusieurs reprises : les parts s’appliquent « après exécution du legs ou paiement d’une dette ».",
      },
      {
        heading: "La limite du tiers",
        body:
          "Lorsque Sa’d ibn Abi Waqqas, gravement malade, demanda à donner la plus grande partie de ses biens, le Prophète (paix et bénédictions sur lui) lui permit d’en donner un tiers et ajouta qu’un tiers, c’est beaucoup, car laisser ses héritiers dans l’aisance vaut mieux que de les laisser dépendre des autres (Sahih al-Bukhari).\n\nLe tiers se calcule après les frais funéraires et les dettes, et non sur la succession brute. Un legs qui le dépasse est ramené au tiers, sauf si les héritiers majeurs acceptent, après le décès, de laisser subsister l’excédent. Un consentement donné du vivant de la personne ne les engage pas.",
      },
      {
        heading: "Un testament peut-il passer outre le Faraid ?",
        body:
          "Non. Le Prophète (paix et bénédictions sur lui) a dit qu’il n’y a pas de legs pour un héritier (Sunan Abi Dawud, Jami’ al-Tirmidhi). Un testament ne peut pas donner à un fils plus qu’à une fille, laisser la maison à un seul enfant, ni réduire la part d’une épouse. Dans l’école hanafite, un tel legs ne prend effet que si tous les autres héritiers majeurs y consentent après le décès, et seulement dans la limite de leurs propres parts.\n\nCe qu’un testament peut faire, c’est pourvoir aux besoins des personnes que les parts du Faraid laissent de côté, dans la limite du tiers.",
      },
      {
        heading: "Les types de wasiyyah",
        body: "Les savants qualifient un legs selon son statut juridique, en fonction de la situation :",
        bullets: [
          "Obligatoire (wajib) : pour régler ce que la personne doit et que d’autres ne peuvent pas prouver, comme un dépôt détenu pour quelqu’un, une dette non enregistrée, ou une zakat ou une fidyah impayée, ou un Hajj manqué, qu’elle souhaite voir acquittés sur la succession.",
          "Recommandé (mustahabb) : en faveur de proches qui n’héritent pas, comme des petits-enfants orphelins, ou d’œuvres caritatives, surtout lorsque les héritiers sont à l’aise.",
          "Permis (mubah) : en faveur d’un non-héritier qui n’est pas dans le besoin, comme un ami.",
          "Déconseillé (makruh) : un legs important lorsque la succession est modeste et que les héritiers sont pauvres.",
          "Interdit (haram) : un legs destiné à nuire aux héritiers ou à financer un péché. Le verset 4:12 du Coran subordonne les legs à l’absence de préjudice.",
        ],
      },
      {
        heading: "Qui peut bénéficier d’une wasiyyah",
        body:
          "Comme les héritiers ont déjà des parts fixes, le legs est l’outil pour toutes les autres personnes que l’on souhaite soutenir : des petits-enfants dont le parent est mort le premier, un enfant adopté, les enfants de son conjoint, une bru (épouse du fils) qui a pris soin de la personne, des proches non musulmans, un employé de maison, une mosquée, une école ou une œuvre caritative. Chacun d’eux peut recevoir une partie du tiers ; aucun n’hérite de droit.",
      },
      {
        heading: "Exemple pratique",
        body:
          "Un homme laisse une épouse, un fils et une fille, et PKR 9,000,000 après les frais funéraires et les dettes. Son testament lègue PKR 3,000,000 à une œuvre pour orphelins, soit exactement un tiers : le legs est donc versé intégralement. Les 6,000,000 restants sont partagés selon le Faraid : épouse 1/8 = 750,000 ; fils 3,500,000 ; fille 1,750,000.\n\nSi le testament avait laissé PKR 4,000,000 à l’œuvre, le legs aurait été ramené à 3,000,000, sauf si les trois héritiers avaient accepté, après son décès, de laisser verser les 1,000,000 supplémentaires.",
      },
      {
        heading: "Comment rédiger une wasiyyah",
        body: "Une wasiyyah claire épargne des litiges à la famille. Voici une structure simple :",
        bullets: [
          "Dressez la liste de ce que vous possédez et de ce que vous devez, y compris tout mahr (dot) impayé.",
          "Désignez un exécuteur testamentaire (wasi) de confiance pour la mettre en œuvre.",
          "Indiquez les legs éventuels à des non-héritiers ou à des œuvres caritatives, en maintenant le total dans la limite du tiers.",
          "Précisez que tout le reste doit être partagé entre vos héritiers selon les parts islamiques.",
          "Ajoutez vos volontés non financières : funérailles, inhumation et tutelle des jeunes enfants.",
          "Le verset 5:106 du Coran traite des témoins d’un legs. À titre de mesure pratique pour le testament écrit, signez-le et datez-le devant deux témoins adultes dignes de confiance, et relisez-le après chaque naissance, décès, mariage ou achat important.",
        ],
      },
      {
        heading: "Si vous vivez au Royaume-Uni, aux États-Unis ou au Canada",
        body:
          "Sans testament valable, une succession est partagée selon les règles locales de succession ab intestat (sans testament), et non selon le Faraid. Un musulman qui souhaite que les parts islamiques s’appliquent a généralement besoin d’un testament établi selon le droit local, qui laisse la succession dans ces proportions, tout legs restant dans la limite du tiers. Le résultat du [calculateur](/) indique les parts qu’un tel testament suivrait. Faites-le rédiger ou vérifier par un avocat ou un notaire local afin qu’il soit juridiquement valable.",
      },
    ],
    faqs: [
      {
        question: "Puis-je léguer ma maison à l’un de mes enfants par testament ?",
        answer:
          "Pas par testament, car un legs à un héritier exige le consentement des autres héritiers après votre décès. Chaque enfant reçoit à la place sa part du Faraid.",
      },
      {
        question: "Puis-je modifier ou annuler ma wasiyyah ?",
        answer:
          "Oui. Un legs ne prend effet qu’au décès : vous pouvez donc le révoquer ou le réécrire à tout moment de votre vivant.",
      },
      {
        question: "Est-il obligatoire de rédiger une wasiyyah ?",
        answer:
          "Elle est obligatoire lorsque vous détenez des dépôts ou avez des dettes ou des obligations religieuses que d’autres ignorent. Sinon, elle est recommandée, et pour les musulmans qui vivent là où le droit local ignore le Faraid, c’est le seul moyen de s’assurer que les parts seront respectées.",
      },
      {
        question: "Puis-je laisser de l’argent à mes petits-enfants si leur père est décédé ?",
        answer:
          "Oui. Ils ne sont pas héritiers tant que vous avez un fils vivant : ils peuvent donc recevoir par legs jusqu’au tiers de votre succession.",
      },
      {
        question: "Que se passe-t-il s’il n’y a pas de testament ?",
        answer:
          "En droit islamique, toute la succession, après les frais funéraires et les dettes, est partagée selon les parts du Faraid. Selon le droit civil des pays non musulmans, ce sont les règles locales de succession ab intestat qui s’appliquent.",
      },
    ],
  },
  'hiba-gift-vs-inheritance': {
    title: "La hiba en droit islamique : les donations du vivant et leur différence avec l’héritage",
    metaTitle: "Hiba en islam : conditions d’une donation valable et héritage",
    metaDescription:
      "La hiba en islam : conditions d’une donation valable, prise de possession, équité entre enfants, donations sur le lit de mort, différence avec l’héritage.",
    summary:
      "Ce qui rend une donation valable en droit islamique, comment répartir les donations entre enfants, et pourquoi une donation n’est pas la même chose qu’un héritage.",
    quickAnswer:
      "La hiba est la donation d’un bien du vivant du donateur, sans rien demander en retour. Elle est parfaite dès que le donateur l’offre, que le bénéficiaire l’accepte et en prend possession. Une donation parfaite appartient au bénéficiaire et ne fait pas partie de la succession du donateur, mais une donation faite pendant la dernière maladie est traitée comme un legs et limitée au tiers.",
    sections: [
      {
        heading: "Qu’est-ce que la hiba en islam ?",
        body:
          "La hiba est le transfert de la propriété d’une chose du vivant du donateur, immédiatement et sans contrepartie. L’islam encourage les cadeaux : le Prophète (paix et bénédictions sur lui) a encouragé à échanger des cadeaux afin que les gens s’aiment les uns les autres (al-Adab al-Mufrad 594). Une donation peut porter sur tout ce que possède le donateur, des bijoux ou de l’argent jusqu’à une maison ou une part dans une entreprise.\n\nLe point important pour les familles est le moment. L’héritage ne commence qu’au décès et suit les parts fixes du Faraid. Une donation prend effet du vivant du donateur, et c’est lui qui choisit le bénéficiaire, dans les limites exposées ci-dessous.",
      },
      {
        heading: "Les conditions d’une hiba valable",
        body: "Dans l’école hanafite, une donation n’est parfaite que lorsque tous ces éléments sont réunis :",
        bullets: [
          "Une offre (ijab) du donateur, en paroles ou par un comportement clair.",
          "L’acceptation (qabul) du bénéficiaire, ou du tuteur d’un mineur.",
          "La prise de possession (qabd) : le bénéficiaire, ou son tuteur, prend effectivement le contrôle du bien. Une maison est remise, clés comprises ; des bijoux sont confiés à la garde du bénéficiaire. Jusque-là, la donation n’est qu’une promesse.",
          "Un donateur adulte, sain d’esprit et propriétaire du bien.",
          "Un bien qui existe et qui est identifié. Une part d’une chose divisible, comme la moitié d’un terrain, doit être séparée avant d’être remise.",
        ],
      },
      {
        heading: "Les donations qui n’existent que sur le papier",
        body:
          "Un problème fréquent : un père transfère sa maison au nom de ses filles mais continue d’y vivre, d’en percevoir les loyers et de la traiter comme la sienne. Comme la possession n’a jamais été transmise, de nombreux savants considèrent une telle donation comme imparfaite, et la maison peut revenir dans sa succession à son décès, pour être partagée entre tous ses héritiers.\n\nSi un parent veut réellement donner un bien, le bénéficiaire doit en prendre le contrôle effectif : y habiter, le louer en son propre nom, ou en détenir les clés et les documents. Une donation faite uniquement pour priver d’autres héritiers est en outre un péché, même lorsqu’elle est juridiquement parfaite.",
      },
      {
        heading: "Donner des biens à ses enfants",
        body:
          "Le Prophète (paix et bénédictions sur lui) refusa d’être témoin d’une donation que le père d’al-Nu’man ibn Bashir avait faite à un seul de ses fils, et dit : « Craignez Allah et soyez équitables entre vos enfants » (Sahih al-Bukhari et Sahih Muslim). Les parents peuvent faire des donations, mais ne doivent pas favoriser un enfant sans bonne raison, comme une maladie ou un besoin.\n\nLes savants divergent sur ce que signifie l’équité. L’avis retenu pour la fatwa dans l’école hanafite, celui d’Abu Yusuf, est l’égalité des donations entre fils et filles ; l’imam Muhammad estimait que les donations peuvent suivre le rapport successoral de 2:1. Selon le premier avis, un père qui vend un terrain PKR 1,200,000 et en donne le produit à ses trois fils et à sa fille doit donner PKR 300,000 à chacun, et non 400,000 à chaque fils et rien à sa fille.",
      },
      {
        heading: "Hiba, héritage et wasiyyah comparés",
        body: "Les trois sont souvent confondus, mais ils obéissent à des règles différentes.",
        table: {
          headers: ["", "Hiba (donation)", "Héritage (mirath)", "Wasiyyah (legs)"],
          rows: [
            ["Prise d’effet", "Du vivant, à la prise de possession", "Au décès", "Au décès"],
            ["Montant", "Tout montant des propres biens du donateur", "Parts fixes du Faraid", "Jusqu’au tiers après les dettes"],
            [
              "Peut bénéficier à un héritier ?",
              "Oui, avec équité entre les enfants",
              "Seuls les héritiers le reçoivent",
              "Seulement avec le consentement des autres héritiers",
            ],
            ["Peut-on revenir dessus ?", "En général non, une fois parfaite (voir ci-dessous)", "Non", "Oui, à tout moment avant le décès"],
          ],
        },
      },
      {
        heading: "Les donations faites pendant la dernière maladie",
        body:
          "Une donation faite pendant la maladie dont le donateur meurt (marad al-mawt) est traitée comme un legs, et non comme une donation. Elle s’impute sur la limite du tiers et ne peut favoriser un héritier sans le consentement des autres héritiers. Une donation parfaite faite alors que le donateur était en bonne santé n’est pas concernée par cette règle, même s’il est mort peu après d’une cause sans rapport.",
      },
      {
        heading: "Une donation peut-elle être reprise ?",
        body:
          "Reprendre une donation est fortement réprouvé : le Prophète (paix et bénédictions sur lui) l’a comparé à un chien qui revient à son vomi (Sahih al-Bukhari). Dans l’école hanafite, une donation parfaite ne peut pas du tout être révoquée lorsqu’elle a été faite à un conjoint ou à un proche par le sang comme un enfant, un parent, un frère ou une sœur, lorsqu’une contrepartie a été donnée, ou une fois que le bien donné a été vendu, consommé ou substantiellement transformé.",
      },
      {
        heading: "Une donation reste à la personne qui l’a reçue",
        body:
          "Lorsque le bénéficiaire meurt par la suite, la donation fait partie de sa succession, et non de celle du donateur. Si un fils a donné des bijoux en or à sa mère et qu’elle meurt avant lui, les bijoux sont à elle et sont partagés entre ses héritiers ; il ne les reprend pas. Pour des bijoux d’une valeur de PKR 2,000,000, si elle laisse son mari, deux fils et une fille, le mari prend 500,000, chaque fils 600,000 (le donateur compris) et la fille 300,000.",
      },
    ],
    faqs: [
      {
        question: "Un père peut-il donner un bien à un seul de ses enfants en islam ?",
        answer:
          "Juridiquement, la donation peut être valable si la possession est transmise, mais favoriser un enfant sans bonne raison va à l’encontre de l’instruction d’être équitable entre ses enfants, et de nombreux savants considèrent cela comme un péché.",
      },
      {
        question: "La hiba peut-elle servir à contourner les parts du Faraid ?",
        answer:
          "Une véritable donation, rendue parfaite en bonne santé, se situe hors de l’héritage. Une donation faite seulement sur le papier, pendant la dernière maladie, ou dans le but de priver des héritiers n’y parvient pas et peut être traitée comme faisant partie de la succession ou comme un legs.",
      },
      {
        question: "Le trousseau (jahez) est-il une hiba ?",
        answer: "Oui. C’est un cadeau des parents à leur fille, et il ne réduit pas sa part d’héritage à leur décès.",
      },
      {
        question: "Une donation doit-elle être enregistrée ou mise par écrit ?",
        answer:
          "En droit islamique, l’offre, l’acceptation et la prise de possession suffisent à constituer la donation. Il reste prudent de la mettre par écrit et d’enregistrer les transferts de terrains, ce que le droit local exige d’ailleurs souvent pour les biens immobiliers.",
      },
      {
        question: "La hiba est-elle la même chose qu’un héritage de son vivant ?",
        answer:
          "Non. Le partage d’un héritage de son vivant n’existe pas. Tout ce qu’une personne donne de son vivant est une donation, et l’héritage ne commence qu’au décès.",
      },
    ],
  },
  'who-cannot-inherit-in-islam': {
    title: "Qui ne peut pas hériter en islam : empêchements et proches non héritiers",
    metaTitle: "Qui ne peut pas hériter en islam ? Empêchements et non-héritiers",
    metaDescription:
      "Qui ne peut pas hériter en islam : empêchements comme l’homicide et la différence de religion, enfants adoptés, beaux-enfants, alliés, et le recours au legs.",
    summary:
      "Les personnes que le droit islamique exclut de l’héritage, pourquoi, et comment une famille peut tout de même pourvoir à leurs besoins.",
    quickAnswer:
      "Deux empêchements à l’héritage (mawani’) privent totalement un proche de toute part : avoir tué illégalement le défunt, et une différence de religion. Par ailleurs, certaines personnes proches ne sont pas héritières faute de lien de sang ou de mariage, notamment les enfants adoptés, les enfants du conjoint, les parents de lait et la belle-famille. Toute personne qui ne peut pas hériter peut tout de même recevoir jusqu’au tiers de la succession par legs, ou des donations du vivant du défunt.",
    sections: [
      {
        heading: "Trois raisons différentes pour lesquelles une personne ne reçoit rien",
        body:
          "Lorsqu’un proche ne reçoit rien, c’est généralement pour l’une de trois raisons, qui fonctionnent différemment.\n\nUn empêchement (mani’) écarte une personne qui serait sinon héritière. Elle est traitée comme si elle était morte la première : elle ne réduit donc la part de personne.\n\nAucun lien successoral : la personne est proche de la famille mais n’est liée au défunt ni par le sang ni par le mariage ; elle n’a donc jamais été héritière.\n\nL’exclusion ([hajb](/learn/hajb)) : la personne est héritière, mais un parent plus proche passe avant elle, comme un frère lorsqu’il y a un fils. Un héritier exclu par le hajb peut tout de même réduire la part de quelqu’un d’autre, ce que ne peut pas faire une personne frappée d’un empêchement.",
      },
      {
        heading: "Empêchement 1 : tuer le défunt",
        body:
          "« Le meurtrier n’hérite pas » (Jami’ al-Tirmidhi 2109 ; sa chaîne de transmission est faible, mais la règle est appuyée par Sunan Abi Dawud 4564 et fait l’objet d’un consensus des savants). Un héritier qui tue la personne dont il devait hériter perd sa part, afin que nul ne tire profit d’une mort hâtée. Dans l’école hanafite, cela couvre l’homicide direct, y compris l’homicide accidentel, mais non une cause indirecte comme un accident survenu sur un bien appartenant à l’héritier, ni un homicide commis par un enfant ou par une personne atteinte de démence. Un homicide commis en légitime défense n’empêche pas d’hériter.",
      },
      {
        heading: "Empêchement 2 : la différence de religion",
        body:
          "« Le musulman n’hérite pas du mécréant, ni le mécréant du musulman » (Sahih al-Bukhari et Sahih Muslim). Cela vaut dans les deux sens :",
        bullets: [
          "Une épouse chrétienne ou juive n’hérite pas de son mari musulman, et il n’hérite pas d’elle.",
          "Des enfants qui ont embrassé l’islam n’héritent pas de leurs parents non musulmans, et les parents n’héritent pas d’eux.",
          "Un proche non musulman peut tout de même recevoir par legs jusqu’au tiers de la succession d’un musulman, ainsi que des donations à tout moment.",
        ],
      },
      {
        heading: "Les personnes qui ne sont pas du tout héritières",
        body: "Ces personnes peuvent être très proches du défunt, mais le droit islamique ne les compte pas parmi les héritiers :",
        bullets: [
          "Les enfants adoptés. Le Coran (33:4-5) indique que les enfants adoptés gardent le nom de leur propre père : l’adoption ne crée donc aucun héritage, dans un sens comme dans l’autre.",
          "Les beaux-enfants et les beaux-parents issus d’un remariage : les enfants du conjoint nés d’un autre mariage, ou le nouveau conjoint d’un parent.",
          "Les parents de lait. L’allaitement crée des interdictions de mariage, mais aucun héritage.",
          "La belle-famille : une bru, un gendre, ou les parents et les frères et sœurs du conjoint.",
          "Un ex-conjoint dont le divorce était devenu définitif avant le décès.",
          "Un enfant né hors mariage, à l’égard du père et de sa famille. L’enfant hérite de sa mère et des proches de celle-ci, et eux héritent de l’enfant.",
        ],
      },
      {
        heading: "Ceux qui héritent bel et bien, même si les familles pensent souvent le contraire",
        body:
          "Certains héritiers sont écartés à tort en raison d’une croyance et non d’une règle. Tous ceux-ci héritent de leur part entière : une fille mariée ; une fille ou une sœur qui vit à l’étranger ; un héritier handicapé ; un enfant encore mineur ; un héritier qui n’adresse plus la parole à la famille depuis des années ; et un enfant encore dans le ventre de sa mère au moment du décès, dont la part est mise de côté jusqu’à la naissance.",
      },
      {
        heading: "Exemple pratique : un fils adopté",
        body:
          "Un homme meurt en laissant son épouse, un frère, cinq sœurs et un fils adopté, avec PKR 20,000,000 après les dettes. Il n’avait pas d’enfants biologiques.\n\nLe fils adopté n’est pas héritier ; l’épouse prend donc 1/4 (pas d’enfant) : 5,000,000. Le frère et les sœurs se partagent les 15,000,000 restants comme héritiers résiduaires (asabah), le frère prenant deux parts et chaque sœur une. Cela fait sept parts : le frère reçoit environ 4,285,714 et chaque sœur environ 2,142,857.\n\nSi l’homme avait laissé un testament attribuant à son fils adopté jusqu’au tiers (PKR 6,666,667 au plus), ce legs aurait été versé en premier et les parts calculées sur le reste.",
      },
      {
        heading: "Comment pourvoir aux besoins de quelqu’un qui ne peut pas hériter",
        body:
          "Une [wasiyyah](/guides/islamic-will-wasiyyah) (legs par testament) allant jusqu’au tiers de la succession, rédigée pendant que vous êtes en bonne santé, est l’outil principal : elle peut désigner un enfant adopté, des beaux-enfants, un proche non musulman ou une personne dévouée qui a pris soin de vous. Les donations de votre vivant, rendues parfaites par la remise de la possession, sont l’autre outil. Les héritiers peuvent aussi choisir, une fois leurs parts reçues, d’en donner une partie à une telle personne.",
      },
    ],
    faqs: [
      {
        question: "Un enfant adopté peut-il hériter en islam ?",
        answer:
          "Non. L’adoption ne crée pas de lien successoral. Le parent adoptif peut laisser à l’enfant jusqu’au tiers de la succession par legs, ou lui faire des donations de son vivant.",
      },
      {
        question: "Un non-musulman peut-il hériter d’un musulman ?",
        answer:
          "Non, et un musulman n’hérite pas non plus d’un non-musulman. Un legs allant jusqu’au tiers, ou une donation, est permis dans les deux sens.",
      },
      {
        question: "Les enfants du conjoint peuvent-ils hériter de leur beau-père ou de leur belle-mère ?",
        answer:
          "Non. Ils n’héritent que de leurs propres parents. Le beau-parent peut leur laisser quelque chose par legs, dans la limite du tiers.",
      },
      {
        question: "Une bru hérite-t-elle de son beau-père ?",
        answer:
          "Non. Elle hérite de son propre mari et de sa propre famille, et non des parents de son mari, quels que soient les soins qu’elle leur a apportés.",
      },
      {
        question: "Un enfant encore dans le ventre de sa mère hérite-t-il ?",
        answer:
          "Oui, s’il naît vivant. Une part est réservée jusqu’à la naissance, et le partage définitif est fait une fois que l’on sait si l’enfant est un garçon ou une fille.",
      },
    ],
  },
};
