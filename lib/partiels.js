// PARTIELS BLANCS : même format que les vrais partiels (annales fournies par Saroush).
// Psycho du développement : chaque question = 2 propositions a) et b) ; 4 réponses possibles
// (A fausse et B vraie / A vraie et B fausse / A et B fausses / A et B vraies), pas de correction pendant l'épreuve.
// Items : { cid, s: énoncé (souvent un cas), a, b, va, vb (vrai/faux), x: explication, src: "annale" si question d'annale }
// Les questions d'annale n'ont pas de corrigé officiel : la correction est celle de Claude, d'après le cours.
export const AB_CHOICES = [
  { k: "fv", t: "A est fausse et B est vraie" },
  { k: "vf", t: "A est vraie et B est fausse" },
  { k: "ff", t: "A et B sont fausses" },
  { k: "vv", t: "A et B sont vraies" },
];
export const VF_CHOICES = [{ k: "v", t: "A · Vrai" }, { k: "f", t: "B · Faux" }];
export const abKey = (q) => (q.m ? q.ok.map((v, j) => (v ? "abcde"[j] : "")).join("") : q.o ? "abcd"[q.c] : q.v !== undefined ? (q.v ? "v" : "f") : (q.va ? "v" : "f") + (q.vb ? "v" : "f"));

export const PARTIELS = {
  "2sr2k7u": {
    title: "Psycho du développement · Petite enfance (N. Coulon)",
    fmt: "ab", n: 30, mins: 45, perChap: 20, chapMins: 30,
    items: [
      // ── Socio-émotionnel (M. Danet) ──
      {"cid": "se3", "a": "Le caregiving regroupe les comportements du parent qui visent à rassurer et consoler l'enfant.", "b": "Le caregiving ne s'active que lorsque l'enfant montre de la détresse.", "va": true, "vb": false, "x": "Il s'active aussi quand le parent perçoit un danger ou est séparé de l'enfant."},
      {"cid": "se3", "a": "Les bébés retiennent surtout ce qui revient souvent dans les interactions avec le parent.", "b": "Un parent ponctuellement moins disponible ne compromet pas l'attachement de l'enfant.", "va": true, "vb": true, "x": "Ce qui compte, c'est le schéma répété."},
      {"cid": "se3", "a": "La fonction réflexive consiste à mettre des mots sur l'état de l'enfant.", "b": "La mind-mindedness consiste à percevoir ses propres états mentaux et ceux de l'enfant.", "va": false, "vb": false, "x": "Définitions inversées : fonction réflexive = percevoir ; mind-mindedness = mettre en mots."},
      {"cid": "se3", "a": "La sensibilité maternelle suppose une réponse appropriée et rapide, mais la cohérence importe peu.", "b": "La cohérence des réponses rend l'environnement du bébé prévisible, donc rassurant.", "va": false, "vb": true, "x": "La cohérence compte beaucoup."},
      {"cid": "se3", "a": "Garçons et filles de 8 à 14 ans réagissent de la même façon aux pleurs de bébés sur le plan physiologique.", "b": "La sensibilité du père passe surtout par le réconfort, plutôt que par le jeu et l'exploration.", "va": true, "vb": false, "x": "Le père passe plutôt par le jeu et la prise de risque."},
      {"cid": "se3", "a": "La proximité renvoie à des contacts physiques chaleureux, fréquents et assez longs.", "b": "La réciprocité implique que le parent réponde à l'enfant mais aussi qu'il lance des échanges.", "va": true, "vb": true, "x": ""},
      {"cid": "se3", "a": "Dans les sous-catégories de la sensibilité parentale, répondre vient avant de reconnaître les signaux.", "b": "Une réponse trop tardive peut laisser l'enfant en détresse ou déjà passé à autre chose.", "va": false, "vb": true, "x": "D'abord reconnaître, puis interpréter, puis répondre de façon appropriée et à temps."},
      {"cid": "se3", "a": "Face à un parent qui rejette ses émotions négatives, l'enfant minimise ses besoins et maximise l'exploration.", "b": "Face à un parent inconstant, l'enfant maximise ses comportements d'attachement et minimise l'exploration.", "va": true, "vb": true, "x": "A = évitant, B = ambivalent."},
      {"cid": "se3", "a": "Une stratégie secondaire est mise en place quand les outils innés de l'enfant ont suffi à obtenir la proximité.", "b": "L'enfant évitant a moins de besoins d'attachement que les autres enfants.", "va": false, "vb": false, "x": "La stratégie primaire suffit dans ce cas ; l'évitant exprime moins ses besoins mais n'en a pas moins."},
      {"cid": "se3", "a": "La Situation Étrange permet d'observer l'enfant pendant la séparation et au retour du parent.", "b": "Le style d'attachement d'un enfant est toujours le même avec sa mère et avec son père.", "va": true, "vb": false, "x": "Le style varie selon la relation."},
      {"cid": "se3", "a": "Chez l'enfant évitant, le taux de cortisol reste bas pendant la Situation Étrange.", "b": "Ne pas exprimer son stress revient à ne pas le ressentir.", "va": false, "vb": false, "x": "Son cortisol est élevé et redescend lentement ; il ne l'exprime pas."},
      {"cid": "se3", "a": "Le style désorganisé repose sur une stratégie secondaire bien établie.", "b": "Un attachement insécure ne signifie pas pour autant un trouble de l'attachement.", "va": false, "vb": true, "x": "Le désorganisé n'a aucune stratégie."},
      {"cid": "se3", "s": "Un enfant de 2 ans explore un coin jeux à la crèche. Une inconnue entre : il s'arrête, regarde son éducatrice référente, se rapproche d'elle, puis repart jouer après son sourire.", "a": "Ce comportement traduit un attachement insécure, car l'enfant a arrêté de jouer.", "b": "L'éducatrice joue pour lui le rôle de base de sécurité.", "va": false, "vb": true, "x": "C'est un comportement typique de base de sécurité."},
      {"cid": "se3", "s": "Quand son bébé de 6 mois pleure, une mère vient parfois tout de suite, parfois dix minutes plus tard, parfois pas du tout.", "a": "L'enfant risque de maximiser l'expression de ses besoins d'attachement.", "b": "L'enfant risque de minimiser l'expression de ses besoins d'attachement et de maximiser l'exploration.", "va": true, "vb": false, "x": "B décrit l'enfant d'un parent rejetant (évitant)."},
      {"cid": "se3", "s": "La responsiveness", "a": "correspond à la capacité du parent de percevoir ses états mentaux et ceux de son enfant.", "b": "est liée à la notion de caregiving.", "va": false, "vb": true, "x": "A décrit la fonction réflexive."},
      {"cid": "se3", "s": "La mind-mindedness", "a": "consiste à commenter de façon appropriée l'état interne de l'enfant.", "b": "est la capacité de percevoir ses états mentaux et ceux de l'enfant.", "va": true, "vb": false, "x": "B décrit la fonction réflexive."},
      {"cid": "se2", "s": "Beebe et al. (2010), à 4 mois", "a": "Les bébés classés sécures à 12 mois peuvent anticiper les comportements de leur mère dans les interactions.", "b": "Les bébés classés insécures à 12 mois s'attendent à des échanges contingents.", "va": true, "vb": false, "x": "Les insécures n'anticipent pas."},
      {"cid": "se2", "s": "Les travaux dont s'inspire la théorie de l'attachement", "a": "Dans l'expérience de Harlow, le bébé singe passe plus de temps avec le substitut qui porte le biberon, qu'il soit en laine ou en fer.", "b": "Les travaux de Lorenz sur l'empreinte ont inspiré Bowlby.", "va": false, "vb": true, "x": "Il préfère la mère en laine."},
      {"cid": "se3", "s": "Dans la Situation Étrange", "a": "Les enfants classés évitants n'éprouvent pas de stress à la séparation.", "b": "On observe surtout le comportement de l'enfant au retour du parent.", "va": false, "vb": true, "x": "L'évitant est stressé (cortisol élevé), il ne le montre pas."},
      {"cid": "se3", "s": "Léa, 14 mois, est placée dans la Situation Étrange avec sa mère. Au retour de celle-ci, elle crie, s'accroche, reste difficile à consoler et n'explore presque plus.", "a": "Léa minimise l'expression de ses besoins d'attachement.", "b": "Ce profil est typique d'un attachement évitant.", "va": false, "vb": false, "x": "C'est un profil ambivalent : elle maximise."},
      {"cid": "se3", "s": "Yanis, 16 mois, est sécure avec sa mère. Dans la Situation Étrange avec son père, il l'ignore au retour.", "a": "La qualité de l'attachement peut varier d'un parent à l'autre.", "b": "Les observations faites avec le père ne définissent que la qualité du lien de Yanis avec son père.", "va": true, "vb": true, "x": ""},
      {"cid": "se3", "s": "Sensibilité parentale", "a": "Les 4 sous-catégories de Bell sont : reconnaître les signaux, leur donner une signification juste, répondre de façon appropriée, répondre dans un délai raisonnable.", "b": "La sensibilité du père passe davantage par le jeu et la prise de risque, donc par le versant exploratoire.", "va": true, "vb": true, "x": ""},
      {"cid": "se3", "s": "Stratégies d'attachement", "a": "Un enfant évitant a moins de besoins d'attachement que les autres enfants.", "b": "La stratégie primaire correspond aux moyens innés de l'enfant et suffit quand le parent répond de façon adéquate.", "va": false, "vb": true, "x": "L'évitant exprime moins ses besoins mais n'en a pas moins."},
      {"cid": "se3", "s": "Activation du système d'attachement", "a": "Une situation menaçante, comme un lieu inconnu ou une personne inconnue, active les comportements d'attachement.", "b": "Le rétablissement de la proximité et la prise en compte du besoin éteignent ces comportements.", "va": true, "vb": true, "x": ""},
      {"cid": "se3", "s": "Un père inquiet voit son fils rire aux éclats sur un toboggan et lui dit « tu t'amuses, toi ».", "a": "Il fait preuve de mind-mindedness.", "b": "Il fait preuve de fonction réflexive, car il perçoit que son état diffère de celui de l'enfant.", "va": true, "vb": true, "x": "Il met en mots et perçoit que son état diffère de celui de l'enfant."},
      {"cid": "se3", "s": "Le cercle de sécurité", "a": "Il illustre le va-et-vient entre l'exploration et la recherche de réconfort.", "b": "En grandissant, l'enfant n'a plus besoin de se fier à la disponibilité de son parent.", "va": true, "vb": false, "x": "La base de sécurité s'intériorise, mais la confiance en sa disponibilité reste."},
      {"cid": "se3", "s": "Insécurité et troubles", "a": "Un certain niveau d'insécurité dans certaines relations n'est pas pathologique.", "b": "Insécurité d'attachement et trouble de l'attachement désignent la même chose.", "va": true, "vb": false, "x": "Les troubles répondent à des critères diagnostiques précis."},
      // ── Questions d'annale (session 2024-2025, cours de N. Coulon) ──
      { cid: "n5", src: "annale", s: "Le film « Bébés » projeté en cours montre",
        a: "la plus grande pertinence des ethnothéories des parents des pays de culture occidentale quant à l'éveil des enfants de moins de un an.",
        b: "qu'avant de pouvoir se déplacer de façon autonome, les jeunes enfants sont incapables de saisir des affordances des objets ou êtres vivants présents dans leurs microsystèmes.",
        va: false, vb: false, x: "Le film montre la diversité des ethnothéories, sans en placer une au-dessus des autres ; et les bébés perçoivent des affordances bien avant de se déplacer seuls." },
      { cid: "n5", src: "annale", s: "Selon le modèle PPCT de Bronfenbrenner (1979, 2004),",
        a: "un résultat dans un domaine de développement peut influencer un processus proximal qui produira ultérieurement un résultat dans un autre domaine du développement.",
        b: "seules les caractéristiques innées de l'ontosystème sont à prendre en compte dans l'équation développementale.",
        va: true, vb: false, x: "La personne est des deux côtés de l'équation : un résultat devient une force pour la suite. Toutes ses caractéristiques comptent, pas seulement les innées." },
      { cid: "ch5", src: "annale", s: "",
        a: "On peut parler d'horloge sociale en référence aux séquences de rôles et d'expériences sociales qui jalonnent la vie d'un individu.",
        b: "Le concept de tâche développementale ne concerne que le développement de la petite enfance à la fin de l'adolescence.",
        va: true, vb: false, x: "Les tâches développementales (Havighurst) jalonnent toute la vie, pas seulement l'enfance et l'adolescence." },
      { cid: "n5", src: "annale", s: "Selon le modèle PPCT de Bronfenbrenner (1979, 2004),",
        a: "la combinaison des caractéristiques incitatrices et inhibitrices des microsystèmes constitue le moteur du développement.",
        b: "l'imprévisibilité des événements est une caractéristique incitatrice d'un microsystème.",
        va: false, vb: false, x: "Le moteur du développement, ce sont les processus proximaux. L'imprévisibilité est une caractéristique inhibitrice." },
      { cid: "ch6", src: "annale", s: "L'objectif de la commission européenne en matière d'accueil des jeunes enfants pour 2030 est",
        a: "de faire en sorte que 90 % des enfants de moins d'un an trouvent une place dans une crèche pour relancer la participation des femmes au marché du travail.",
        b: "d'offrir un système de garde à 90 % des enfants européens de moins de 3 ans vivant en dessous du seuil de pauvreté pour réduire le risque d'une sous-stimulation langagière.",
        va: false, vb: false, x: "Objectif 2030 : au moins 50 % des enfants de moins de 3 ans accueillis (33 % était l'objectif de Barcelone, 2002)." },
      { cid: "ch5", src: "annale", s: "Depuis ses 3 mois, Léo fréquente cinq jours par semaine une crèche. Grâce au télétravail, ses parents le déposent vers 9 h et le récupèrent vers 17 h. Sans cette possibilité offerte par leurs entreprises, sa journée de crèche aurait été allongée d'1 h 30.",
        a: "les interrelations entre le domicile de Léo et la crèche qu'il fréquente forment un exosystème.",
        b: "l'opportunité de quitter plus tôt la crèche relève du mésosystème formé par les entreprises employant ses deux parents.",
        va: false, vb: false, x: "Domicile + crèche (deux milieux que Léo fréquente) = mésosystème. Les entreprises des parents, que Léo ne fréquente pas = exosystème." },
      { cid: "ch5", src: "annale", s: "Ethan, 10 mois, est gardé depuis ses 6 mois tous les vendredis après-midi par sa tante pianiste qui lui propose chez elle des activités d'éveil musical. Du point de vue du contexte socio-écologique de développement d'Ethan,",
        a: "le domicile de sa tante est un microsystème.",
        b: "les activités d'éveil musical régulières et répétées proposées par sa tante peuvent être vues comme des processus proximaux car elles sont susceptibles de se complexifier du fait même de leur effet sur le développement d'Ethan.",
        va: true, vb: true, x: "Ethan fréquente directement ce lieu : microsystème. Activités régulières, sur la durée, qui se complexifient : processus proximaux." },
      { cid: "n5", src: "annale", s: "Depuis ses 3 mois, Julia fréquente une crèche cinq jours par semaine. À 20 mois, elle aime explorer les jouets et participe activement aux ateliers de jeux de construction proposés aux filles comme aux garçons. Ses parents la décrivent comme très éveillée, avec un tempérament difficile. Selon le modèle PPCT,",
        a: "les activités de jeu de construction proposées par l'équipe éducative pourraient, en se répétant et en se complexifiant, façonner la sensibilité et l'orientation de Julia envers son environnement sans restreindre son intérêt au pouponnage souvent proposé par ses parents.",
        b: "le tempérament difficile d'un enfant est une caractéristique de la personne qui produit un attachement insécurisant avec tous ses donneurs de soin.",
        va: true, vb: false, x: "Des processus proximaux réguliers façonnent les dispositions de l'enfant. Le tempérament ne « produit » pas à lui seul un attachement insécurisant : le résultat est une fonction conjointe, non additive." },
      { cid: "ch5", src: "annale", s: "Depuis ses 6 mois, Karim est gardé par un assistant maternel cinq jours par semaine. Celui-ci fréquente avec les enfants une ludothèque deux fois deux heures par semaine. Du point de vue du contexte socio-écologique de Karim,",
        a: "le domicile de ses parents et le domicile de l'assistant maternel constituent des microsystèmes et leurs interrelations forment un mésosystème.",
        b: "les jouets de la ludothèque peuvent susciter des affordances différentes selon le niveau de développement moteur des enfants.",
        va: true, vb: true, x: "Deux milieux fréquentés = deux microsystèmes, leurs liens = mésosystème. Une affordance dépend des capacités de celui qui perçoit." },

      // ── Questions écrites dans le même style, d'après ton cours ──
      { cid: "ch5", s: "Selon l'approche du développement en contexte,",
        a: "le développement résulte de transactions entre la personne et son environnement, qui se transforment mutuellement.",
        b: "l'enfant et son environnement sont considérés comme deux systèmes ouverts.",
        va: true, vb: true, x: "Deux systèmes ouverts en échanges réciproques ; l'environnement n'est pas une simple variable externe." },
      { cid: "ch5", s: "Au Mali, de nombreux bébés tiennent assis vers 4 mois.",
        a: "Cet exemple montre que le portage intensif retarde l'acquisition de la position assise.",
        b: "Cet exemple montre que les étapes du développement moteur sont universelles et apparaissent au même âge partout.",
        va: false, vb: false, x: "Au contraire, ces bébés très portés tiennent assis plus tôt : le contexte de vie modifie le rythme du développement moteur, les étapes ne sont pas fixes." },
      { cid: "ch5", s: "",
        a: "Selon L. Ris (2019), le développement est à 100 % inné et à 100 % acquis.",
        b: "À la naissance, environ 10 % des neurones sont connectés entre eux.",
        va: true, vb: true, x: "Inné et acquis sont indissociables. À la naissance, environ 10 % des neurones sont connectés ; 90 % des synapses apparaissent ensuite, jusqu'à 18-20 ans." },
      { cid: "ch5", s: "Inès, 2 ans, va chez sa grand-mère le mercredi et à la crèche les autres jours. Chaque soir, ses parents et l'équipe de la crèche échangent sur sa journée.",
        a: "Les échanges quotidiens entre les parents et la crèche relèvent du mésosystème d'Inès.",
        b: "Le domicile de sa grand-mère fait partie de l'exosystème d'Inès.",
        va: true, vb: false, x: "Inès fréquente directement le domicile de sa grand-mère : c'est un microsystème, pas un exosystème." },
      { cid: "ch5", s: "",
        a: "Le chronosystème intègre la dimension du temps dans le modèle de Bronfenbrenner.",
        b: "Le modèle PPCT apparaît dans la troisième phase de la théorie de Bronfenbrenner (1993-2006).",
        va: true, vb: true, x: "Le PPCT arrive dans la phase 3 (1993-2006), quand les processus proximaux deviennent centraux." },
      { cid: "ch5", s: "",
        a: "Selon Havighurst (1948), la réussite d'une tâche développementale n'a pas d'effet sur la réussite des tâches suivantes.",
        b: "Pour Vygotsky, la culture fournit des outils cognitifs qui structurent la pensée.",
        va: false, vb: true, x: "Pour Havighurst, la réussite d'une tâche favorise les suivantes ; l'échec entraîne insatisfaction, désapprobation sociale et difficultés pour la suite." },
      { cid: "ch5", s: "Dans leur quartier, des parents créent une association pour obtenir l'ouverture d'une crèche.",
        a: "Ces parents agissent au niveau du chronosystème.",
        b: "Il s'agit d'une influence de type bottom up.",
        va: false, vb: true, x: "Bottom up : les individus influencent leurs milieux et leur environnement plus large. Le chronosystème, c'est le temps." },
      { cid: "ch6", s: "La politique des 1000 premiers jours",
        a: "couvre la période qui va de la naissance aux 3 ans de l'enfant.",
        b: "s'appuie sur l'idée que l'environnement laisse des marques épigénétiques qui programment la santé future.",
        va: false, vb: true, x: "Elle va de la conception aux 2 ans de l'enfant." },
      { cid: "ch6", s: "",
        a: "L'initiative « Villes amies des enfants » de l'UNICEF agit surtout au niveau du microsystème de l'enfant.",
        b: "L'ONU a fixé 17 objectifs de développement durable à atteindre d'ici 2030.",
        va: false, vb: true, x: "Aménager la ville (parcs, trottoirs) : ce sont des dispositions extérieures à l'enfant, plutôt exosystémiques." },
      { cid: "ch6", s: "En France,",
        a: "l'instruction est obligatoire dès 2 ans depuis la rentrée 2019.",
        b: "environ 35 % des enfants de moins de 3 ans étaient inscrits dans une structure d'accueil formelle en 2019.",
        va: false, vb: true, x: "L'instruction est obligatoire de 3 à 16 ans depuis la rentrée 2019." },
      { cid: "ch6", s: "Concernant la qualité d'un établissement d'accueil du jeune enfant (EAJE),",
        a: "la qualification du personnel relève de la qualité des processus.",
        b: "les interactions entre les enfants relèvent de la qualité des processus.",
        va: false, vb: true, x: "Qualification, effectifs, locaux = qualité des structures. Interactions adultes-enfants et entre enfants = qualité des processus." },
      { cid: "ch6", s: "L'étude ELFE (Berger et al.) sur la fréquentation de l'école maternelle montre que",
        a: "ses effets positifs sont plus marqués chez les enfants issus de milieux défavorisés.",
        b: "elle fait disparaître les écarts liés à l'origine sociale.",
        va: true, vb: false, x: "Effets positifs pour tous, plus forts pour les défavorisés, mais les écarts ne disparaissent pas." },
      { cid: "ch6", s: "Selon le modèle de la niche développementale (Super & Harkness, 1997),",
        a: "les ethnothéories parentales sont des croyances implicites des parents sur l'enfant et son éducation.",
        b: "les ethnothéories parentales génèrent des pratiques éducatives.",
        va: true, vb: true, x: "Les ethnothéories génèrent les pratiques éducatives." },
      { cid: "ch6", s: "Le père de Nina, 18 mois, vit une période très stressante au travail ; le soir, il s'impatiente plus vite avec elle.",
        a: "Le travail du père exerce une influence exosystémique sur le développement de Nina.",
        b: "La relation entre Nina et son père forme une polyade.",
        va: true, vb: false, x: "Un milieu que Nina ne fréquente pas mais qui agit via son père = exosystème. Une relation à deux = dyade (polyade = 3 personnes ou plus)." },
      { cid: "n5", s: "Selon l'hypothèse des forces contraires,",
        a: "les caractéristiques incitatrices d'un microsystème ont plus d'impact en l'absence de caractéristiques inhibitrices.",
        b: "les caractéristiques incitatrices peuvent jouer un rôle de tampon face aux caractéristiques défavorables.",
        va: true, vb: true, x: "Les deux sont vraies : plus d'effet sans éléments défavorables, et un rôle d'amortisseur en leur présence." },
      { cid: "n5", s: "Après une matinée difficile à la crèche, Sami, 2 ans, est grognon et les échanges du soir avec ses parents sont tendus.",
        a: "Il s'agit d'un effet exosystémique.",
        b: "Il s'agit d'un effet tampon.",
        va: false, vb: false, x: "Sami fréquente les deux milieux : ce qui se passe dans l'un pèse sur l'autre, c'est un effet mésosystémique. L'effet tampon, c'est quand une protection compense un risque." },
      { cid: "n5", s: "Une transition écologique",
        a: "ne concerne que les changements de lieu de vie, comme un déménagement ou l'entrée à la crèche.",
        b: "ne concerne pas la naissance d'un petit frère, puisque le milieu de vie de l'enfant reste le même.",
        va: false, vb: false, x: "Une transition écologique = un changement de rôle, de milieu ou de personnes. La naissance d'un petit frère en est une : l'enfant devient l'aîné." },
      { cid: "n5", s: "À propos des travaux d'Elder (1999) sur la Grande Dépression,",
        a: "un même événement historique a des effets différents selon l'âge auquel il survient.",
        b: "Elder a comparé deux cohortes, nées en 1920 et en 1928.",
        va: true, vb: true, x: "Deux cohortes, nées en 1920 et en 1928, suivies jusqu'à 50 ans." },
      { cid: "n5", s: "Selon la théorie du parcours de vie,",
        a: "le développement suit des stades fixes et universels.",
        b: "le principe des vies liées signifie que les vies se déroulent en interdépendance les unes avec les autres.",
        va: false, vb: true, x: "Les 5 principes : vie entière, temps historique et lieux, temporalité, vies liées, agentivité. Pas de stades fixes." },
      { cid: "n5", s: "Selon le modèle PPCT,",
        a: "une activité occasionnelle et souvent interrompue peut constituer un processus proximal.",
        b: "pour être des moteurs du développement, les processus proximaux doivent être réguliers et se dérouler sur une période assez longue.",
        va: false, vb: true, x: "Les activités occasionnelles ou souvent interrompues ne comptent pas comme processus proximaux." },
      { cid: "n5", s: "Quand Lou, 4 mois, sourit, sa mère se met à lui parler avec une voix chantante.",
        a: "Lou agit ici comme un stimulus social.",
        b: "Selon le PPCT, le résultat développemental est une fonction additive des caractéristiques de la personne et du contexte.",
        va: true, vb: false, x: "La fonction est conjointe, non additive et non linéaire : les ingrédients interagissent." },
      // ── Ajouts pour travailler chaque chapitre en profondeur ──
      // Petite enfance 1/4
      { cid: "ch5", s: "Pour comprendre le développement d'une personne, selon le cours, il faut prendre en compte",
        a: "son organisation biologique, l'organisation de ses milieux de vie et ses activités propres dans ces milieux.",
        b: "avant tout la suite chronologique des étapes, c'est-à-dire ce que l'enfant sait faire à quel âge.",
        va: true, vb: false, x: "Se limiter aux étapes, c'est passer à côté de ce qui les explique : les processus entre l'enfant et son environnement." },
      { cid: "ch5", s: "",
        a: "Le macrosystème est le contexte le plus distal : il façonne les paliers environnementaux inférieurs.",
        b: "Le mésosystème correspond aux forces éloignées aux influences subtiles et à long terme, comme les valeurs et la culture.",
        va: true, vb: false, x: "Les forces éloignées (valeurs, culture, contexte historique) = macrosystème. Le mésosystème = les liens entre microsystèmes." },
      { cid: "ch5", s: "Selon Bronfenbrenner,",
        a: "l'environnement socio-écologique est composé de systèmes imbriqués comme des poupées russes, avec la personne au centre.",
        b: "le modèle PPCT est présenté dès The Ecology of Human Development (1979).",
        va: true, vb: false, x: "Le PPCT arrive avec la phase 3, à partir de 1998 (Making human beings human, 2004)." },
      { cid: "ch5", s: "À propos de la plasticité cérébrale,",
        a: "60 000 gènes interviennent dans la construction du cerveau, ce qui suffit à en contrôler tout le développement.",
        b: "le cerveau cesse d'être plastique à la fin de l'adolescence.",
        va: false, vb: false, x: "Seuls 6 000 gènes interviennent : pas assez pour tout contrôler, d'où l'importance de l'expérience. Le cerveau reste plastique à tout âge." },
      { cid: "ch5", s: "Selon les définitions de la culture vues en cours,",
        a: "une culture peut exister sans être transmise d'une génération à l'autre.",
        b: "pour Vygotsky, la culture est une variable externe au développement de la pensée.",
        va: false, vb: false, x: "Point commun des définitions : un groupe adhère au système et le transmet à la génération suivante. Pour Vygotsky, la culture structure la pensée." },
      { cid: "ch5", s: "Mila est née en 2021 ; elle n'a pas connu le monde d'avant le Covid, contrairement à son cousin né en 2011.",
        a: "Cette différence relève de l'horloge sociale.",
        b: "Cette différence relève du mésosystème de Mila.",
        va: false, vb: false, x: "Des influences d'époque partagées par un groupe du même âge = effet de cohorte (dimension temporelle, chronosystème)." },
      { cid: "ch5", s: "Selon Havighurst (1948),",
        a: "une tâche développementale peut émerger à n'importe quel moment, sans lien avec une période de la vie.",
        b: "la réussite d'une tâche développementale est source de satisfaction.",
        va: false, vb: true, x: "Une tâche développementale émerge à, ou vers, une certaine période de la vie." },
      { cid: "ch5", s: "",
        a: "L'horloge sociale désigne le rythme biologique propre à chaque enfant.",
        b: "Une cohorte est un groupe d'individus du même âge ayant vécu, au même moment de leur vie, des expériences similaires.",
        va: false, vb: true, x: "L'horloge sociale, ce sont les séquences de rôles et d'expériences attendues selon l'âge (scolarisation, majorité, retraite)." },
      { cid: "ch5", s: "Lucas, 3 ans, vit chez ses parents et va à l'école maternelle. La mairie vient de réduire les horaires de la cantine.",
        a: "La décision de la mairie fait partie du microsystème de Lucas.",
        b: "Cette décision est un exemple d'influence top down.",
        va: false, vb: true, x: "La mairie : un milieu que Lucas ne fréquente pas, qui agit sur son quotidien = exosystème, influence descendante (top down)." },
      // Petite enfance 2/4
      { cid: "ch6", s: "La politique des 1000 premiers jours",
        a: "est portée par le ministère de l'Éducation nationale.",
        b: "a pour objectif principal d'avancer l'âge de la scolarisation.",
        va: false, vb: false, x: "C'est une politique du Ministère de la Santé et des Solidarités : agir contre les inégalités de destin, soutenir les parents, décloisonner les ministères." },
      { cid: "ch6", s: "Selon le cours, en France,",
        a: "le taux de scolarisation des enfants de 2 ans n'a cessé d'augmenter depuis le début des années 2000.",
        b: "l'âge moyen des femmes à la naissance du premier enfant est d'environ 26,5 ans.",
        va: false, vb: false, x: "À 2 ans : 35 % au début des années 2000, autour de 9-10 % depuis 2020. Âge moyen au premier enfant : 31,2 ans (26,5 ans à la fin des années 1970)." },
      { cid: "ch6", s: "L'ONU",
        a: "compte 17 États membres.",
        b: "a fixé ses objectifs de développement durable à atteindre d'ici 2050.",
        va: false, vb: false, x: "193 États membres ; 17 ODD à atteindre d'ici 2030." },
      { cid: "ch6", s: "Concernant l'exosystème,",
        a: "l'enfant y est en contact direct et quotidien.",
        b: "l'action des psychologues ne peut jamais se situer à ce niveau.",
        va: false, vb: false, x: "L'enfant ne fréquente pas l'exosystème : ses influences sont indirectes. Les psychologues peuvent agir aux niveaux macro et exo, même si c'est moins habituel." },
      { cid: "ch6", s: "",
        a: "L'UNICEF considère que les ODD ne peuvent pas être atteints si les enfants ne jouissent pas de leurs droits.",
        b: "Le réseau français des « Villes amies des enfants » compte environ 3 000 villes et intercommunalités.",
        va: true, vb: false, x: "Le réseau compte environ 300 villes et intercommunalités (2020-2026)." },
      { cid: "ch6", s: "Données européennes de 2019 :",
        a: "le taux d'inscription des moins de 3 ans en structure formelle va de 6 % (Rép. tchèque) à 66 % (Danemark).",
        b: "la France atteint 35 % pour les enfants de plus de 3 ans.",
        va: true, vb: false, x: "35 %, c'est pour les moins de 3 ans. Pour les plus de 3 ans, la France atteint 95 %." },
      { cid: "ch6", s: "Selon Vygotsky,",
        a: "l'école est un lieu de construction des instruments du savoir et de transmission des significations sociales.",
        b: "la scolarité n'oriente pas le développement vers des modes de pensée plus complexes.",
        va: true, vb: false, x: "La scolarité oriente le développement vers des modes de pensée plus complexes (langage, lecture, calcul)." },
      { cid: "ch6", s: "Les bénéfices de l'accueil des jeunes enfants en structure",
        a: "concernent à la fois l'enfant (inclusion sociale) et les parents (conciliation vie professionnelle et vie privée).",
        b: "sont liés à l'intensité de la participation, c'est-à-dire au nombre d'heures de fréquentation par semaine.",
        va: true, vb: true, x: "Double intérêt (enfant et parents), et des bénéfices liés au nombre d'heures par semaine." },
      { cid: "ch6", s: "",
        a: "Les influences exosystémiques passent par les activités proposées à l'enfant ou par les personnes qui s'en occupent.",
        b: "La formation des professionnels de la petite enfance est un exemple d'influence exosystémique.",
        va: true, vb: true, x: "Exemples d'exosystème : politiques territoriales, lieu de travail des parents, centres de formation." },
      { cid: "ch6", s: "Selon le modèle de Super & Harkness,",
        a: "les ethnothéories parentales génèrent des pratiques qui créent « l'adulte culturel », qui socialise ensuite la génération suivante.",
        b: "l'enfant est influencé simultanément par les ethnothéories, les pratiques éducatives et les contextes physiques et sociaux.",
        va: true, vb: true, x: "Les deux sont vraies : c'est le modèle de la niche développementale." },
      { cid: "ch6", s: "Le microsystème",
        a: "est à la fois un milieu physique et un modèle d'activités, de rôles et de relations vécus en face à face.",
        b: "est arrangé selon les influences des niveaux supérieurs (macro et exosystèmes).",
        va: true, vb: true, x: "Le microsystème est le vecteur des niveaux supérieurs." },
      { cid: "ch6", s: "",
        a: "L'instruction obligatoire dès 3 ans a été décidée parce que les enfants non scolarisés venaient surtout de milieux favorisés.",
        b: "À l'entrée au CP, on observe un écart d'environ 1000 mots maîtrisés selon l'origine sociale.",
        va: false, vb: true, x: "Les 3 % d'enfants non scolarisés dès 3 ans venaient en grande majorité de milieux défavorisés." },
      // Petite enfance 3/4
      { cid: "n5", s: "Le microsystème",
        a: "exerce son influence indépendamment de la façon dont l'enfant perçoit et interprète ce qu'il vit.",
        b: "peut aussi être un milieu virtuel.",
        va: false, vb: true, x: "Son influence passe par la perception et l'interprétation de l'enfant (expérience phénoménologique). Les milieux virtuels comptent aussi." },
      { cid: "n5", s: "Le point de vue synchronique",
        a: "étudie la personne-en-contexte sur une longue durée.",
        b: "envisage l'organisation systémique à un temps t.",
        va: false, vb: true, x: "Synchronique = une photo à un instant t ; diachronique = un film sur la durée." },
      { cid: "n5", s: "Les travaux d'Elder (1999)",
        a: "ont comparé des familles qui avaient perdu plus de 35 % de leurs revenus pendant la Seconde Guerre mondiale.",
        b: "montrent qu'au sein d'une cohorte, les effets d'un même événement diffèrent selon le sexe des enfants.",
        va: false, vb: true, x: "Il s'agit de la Grande Dépression des années 1930, pas de la Seconde Guerre mondiale." },
      { cid: "n5", s: "À la crèche, Adam entend chaque jour la même comptine au moment du repas ; peu à peu, il anticipe les gestes, puis les fait lui-même.",
        a: "Cette routine peut être considérée comme un processus proximal.",
        b: "La régularité de cette activité facilite l'encodage et permet à Adam de prédire son déroulement.",
        va: true, vb: true, x: "Activité régulière, sur la durée, qui se complexifie : processus proximal. La fréquence aide la mémorisation et la prédiction." },
      { cid: "n5", s: "L'étude ELFE",
        a: "est une étude longitudinale qui suit des enfants nés en 2011 pendant 20 ans.",
        b: "est pilotée par l'Ined et l'Inserm.",
        va: true, vb: true, x: "Les deux sont vraies (en partenariat avec l'Établissement Français du Sang)." },
      { cid: "n5", s: "Un mésosystème",
        a: "comprend les liens et les processus entre deux ou plusieurs microsystèmes.",
        b: "peut transmettre des influences par des transferts d'information dans les communications entre milieux.",
        va: true, vb: true, x: "Les influences passent par les états physiques et mentaux, les transferts d'information et les représentations sur les milieux." },
      { cid: "n5", s: "Selon le modèle PPCT,",
        a: "un résultat développemental est à la fois l'issue d'une transaction précédente et une source d'influence pour les suivantes.",
        b: "un résultat dans un domaine ne peut pas infléchir la trajectoire dans un autre domaine.",
        va: true, vb: false, x: "La personne globale est impliquée : un résultat dans un domaine peut infléchir la trajectoire dans un autre." },
      { cid: "n5", s: "Les parents de Maël, 18 mois, n'ont pas les mêmes idées que la crèche sur l'heure de la sieste.",
        a: "Il s'agit d'une conception conflictuelle entre deux microsystèmes.",
        b: "C'est un exemple d'influence exosystémique.",
        va: true, vb: false, x: "Maël fréquente les deux milieux : c'est une influence mésosystémique (conceptions conflictuelles)." },
      { cid: "n5", s: "Concernant l'ontosystème,",
        a: "ses caractéristiques sont uniquement innées.",
        b: "la conceptualisation des expériences est la caractéristique la plus simple, celle qui apparaît en premier.",
        va: false, vb: false, x: "Ses caractéristiques sont des résultats du développement en contexte. Ordre de complexité croissante : réponse sélective, tendance à s'engager, puis conceptualisation des expériences." },
      // ── Socio-émotionnel · Cours 2 (M. Danet) : annales + questions au même format ──
      { cid: "se2", src: "annale", s: "Un enfant de 3 ans joue dans le parc avec sa grand-mère, qui est assise sur un banc. Il s'éloigne pour explorer un toboggan, mais retourne régulièrement vers sa grand-mère pour montrer ses découvertes ou la regarder. Lorsqu'un autre enfant se rapproche brusquement, il se met à pleurer et court vers sa grand-mère. Après être rassuré, il retourne au toboggan et reprend son jeu. Les comportements de l'enfant montrent que :",
        a: "l'enfant alterne entre des comportements d'attachement et d'exploration en fonction de son besoin de sécurité.",
        b: "ces comportements traduisent un attachement insécure, car l'enfant revient fréquemment vers sa grand-mère au lieu d'explorer librement.",
        va: true, vb: false, x: "Balance attachement / exploration : revenir se ressourcer auprès de la base de sécurité puis repartir est le signe d'un enfant en sécurité, pas d'insécurité." },
      { cid: "se2", src: "annale", s: "L'expérience de Beebe et al. (2010) :",
        a: "montre que le bébé s'appuie sur la référenciation sociale pour déterminer ses comportements.",
        b: "montre que le bébé forme des attentes interactionnelles dès l'âge de 4 mois.",
        va: false, vb: true, x: "Beebe : à 4 mois, le bébé a déjà des attentes sur les échanges. La référenciation sociale (regarder le visage de l'adulte pour savoir comment réagir) est une autre notion, vue avec le fossé visuel." },
      { cid: "se2", src: "annale", s: "L'expérience de Harlow montre que :",
        a: "le bébé singe passe plus de temps avec le substitut maternel portant le biberon de lait, qu'il soit recouvert de laine ou de fer.",
        b: "le substitut maternel en fer peut être un support d'exploration.",
        va: false, vb: false, x: "Même avec le biberon sur la mère en fer, le bébé singe retourne près de la mère en laine. C'est la mère en laine qui sert de base de sécurité pour explorer ; avec la mère en fer, il est apeuré et n'explore pas." },
      { cid: "se2", src: "annale", s: "Beebe et al. (2010)",
        a: "Lorsqu'ils ont 4 mois, les bébés classés insécures à 12 mois s'attendent à des échanges contingents.",
        b: "Lorsqu'ils ont 4 mois, les bébés classés sécures à 12 mois peuvent anticiper les comportements de leur mère dans leurs interactions.",
        va: false, vb: true, x: "Les bébés insécures à 12 mois n'arrivent pas à anticiper à 4 mois, ou s'attendent à de l'intrusion. Les sécures anticipent." },
      { cid: "se2", src: "annale", s: "Beebe et al. (2010)",
        a: "Lorsqu'ils ont 6 mois, les bébés classés insécures à 12 mois s'attendent à des échanges contingents.",
        b: "Lorsqu'ils ont 6 mois, les bébés classés sécures à 12 mois peuvent anticiper les comportements de leur mère dans leurs interactions.",
        va: false, vb: false, x: "Piège sur l'âge : l'étude observe les bébés à 4 mois (pas 6). Et les insécures n'anticipent pas ou s'attendent à de l'intrusion." },
      { cid: "se2", src: "annale", s: "À propos de Bowlby et de Lorenz :",
        a: "Bowlby s'est appuyé sur les travaux de Konrad Lorenz concernant la notion d'empreinte.",
        b: "les travaux sur la notion d'empreinte mettent l'accent sur le support à l'exploration de l'environnement.",
        va: true, vb: false, x: "L'empreinte montre qu'il existe un besoin d'attachement primaire, indépendant de la nourriture. Le support à l'exploration, c'est la base de sécurité." },
      { cid: "se2", src: "annale", s: "La théorie de l'attachement est",
        a: "une théorie développée par Lorenz à partir de son travail sur les oies cendrées.",
        b: "une théorie basée en partie sur l'adaptation de la personne aux réponses de son environnement.",
        va: false, vb: true, x: "La théorie est celle de Bowlby, qui s'inspire de Lorenz (empreinte), Harlow et Darwin. Elle repose en partie sur l'adaptation à l'environnement : contingence, modèles internes." },
      { cid: "se2", src: "annale", s: "La théorie de l'attachement",
        a: "est une théorie basée en partie sur l'adaptation de la personne aux réponses de son environnement.",
        b: "s'appuie notamment sur des travaux d'éthologie, tels que ceux de Harlow ou de Darwin.",
        va: true, vb: true, x: "Bowlby s'appuie sur Lorenz (empreinte), Harlow (mère en laine / mère en fer) et Darwin (survie de l'espèce)." },
      { cid: "se2", src: "annale", s: "Cercle de sécurité et base de sécurité :",
        a: "Le concept de « cercle de sécurité » est une bonne illustration de la dialectique de l'attachement et de l'exploration.",
        b: "L'intériorisation d'une bonne base de sécurité peut s'observer par les comportements d'exploration de l'enfant, même quand il n'a pas besoin d'être rassuré.",
        va: true, vb: true, x: "Le cercle de sécurité = explorer / vérifier l'adulte / revenir. En grandissant, la base de sécurité s'intériorise : confiance en la disponibilité de l'adulte." },
      { cid: "se2", s: "La contingence sociale désigne le fait que",
        a: "le bébé est sensible au fait que, lorsqu'il a un comportement, l'adulte lui répond par un autre comportement.",
        b: "le bébé ne repère les réponses de l'adulte qu'à partir de 12 mois.",
        va: true, vb: false, x: "Dès 3 à 5 mois, le bébé est sensible aux réponses de l'adulte et à l'accordage des échanges." },
      { cid: "se2", s: "Lors de jeux parent-bébé, le rythme de l'échange passe de lent à rapide devant un bébé de 4 mois.",
        a: "Le bébé adapte son comportement au nouveau rythme.",
        b: "Cette adaptation montre qu'il est sensible à l'accordage de l'échange.",
        va: true, vb: true, x: "Observé dès 3-5 mois : si le rythme change, le bébé s'adapte et réagit différemment." },
      { cid: "se2", s: "Dans l'étude de Beebe et al. (2010),",
        a: "les bébés sont observés une seule fois, à 12 mois, face à leur mère.",
        b: "les bébés sont observés à 4 mois en interaction face à face avec leur mère, puis revus à 12 mois dans la Situation Étrange.",
        va: false, vb: true, x: "132 dyades mère-bébé à 4 mois, revues à 12 mois (moins nombreuses : attrition normale en étude longitudinale)." },
      { cid: "se2", s: "Dans l'étude de Beebe et al. (2010), à 4 mois, le bébé s'attend à ce que sa mère",
        a: "réagisse positivement quand il exprime des affects positifs.",
        b: "réponde physiquement à ses vocalisations et à ses gestes, par exemple quand il bouge les bras.",
        va: true, vb: true, x: "Ses 3 attentes à 4 mois : réaction positive à ses affects positifs, réponse corporelle à ses sons et gestes, maintien de ses affects positifs par ces interactions." },
      { cid: "se2", s: "Dans l'étude de Beebe et al. (2010),",
        a: "les bébés qui s'attendent à des comportements intrusifs à 4 mois sont plus souvent sécures à 12 mois.",
        b: "les bébés qui anticipent la relation à 4 mois sont plus souvent sécures à 12 mois.",
        va: false, vb: true, x: "Anticiper (prévisibilité) → sécure. Ne pas pouvoir anticiper ou s'attendre à de l'intrusion → insécure." },
      { cid: "se2", s: "Dans l'étude de Beebe et al. (2010),",
        a: "les bébés sécures à 12 mois sont ceux qui, à 4 mois, s'attendent à des comportements intrusifs de leur mère.",
        b: "les bébés sont observés uniquement avec leur père.",
        va: false, vb: false, x: "Les bébés sécures anticipent les comportements de leur mère ; l'intrusion est du côté insécure. Et ce sont des dyades mère-bébé." },
      { cid: "se2", s: "Un bébé de 4 mois vit avec une mère dont les réactions sont stables et cohérentes. Quand il pleure on le prend dans les bras, quand il rit on rit avec lui.",
        a: "Ce bébé peut apprendre qu'il peut influencer son environnement, et c'est rassurant.",
        b: "Ce comportement du bébé est de la manipulation envers sa mère.",
        va: true, vb: false, x: "Le bébé sécure sait qu'il peut influencer son environnement : ce n'est pas de la manipulation, c'est de l'anticipation." },
      { cid: "se2", s: "Un bébé grandit dans un environnement peu stable, avec des réponses incohérentes.",
        a: "Il peut ne pas savoir si on va le prendre dans les bras quand il pleure.",
        b: "Cette incertitude le rassure car elle l'incite à explorer davantage.",
        va: true, vb: false, x: "Rien n'insécurise plus un enfant que de ne pas savoir ce qui va se passer." },
      { cid: "se2", s: "Les Modèles Internes Opérants (MIO), selon Bowlby :",
        a: "sont figés dès la petite enfance et n'évoluent plus ensuite.",
        b: "sont des représentations de la relation construites à partir d'échanges répétés.",
        va: false, vb: true, x: "Ces représentations évoluent toute la vie et guident les interactions sociales." },
      { cid: "se2", s: "Dans l'expression « Modèles Internes Opérants »,",
        a: "« opérants » indique que ces modèles influencent la façon dont on se comporte avec les autres.",
        b: "« opérants » indique que ces modèles ne concernent que les comportements du nourrisson.",
        va: true, vb: false, x: "Les MIO guident notre comportement avec les autres, y compris à l'âge adulte." },
      { cid: "se2", s: "À propos des âges donnés dans le cours sur l'attachement,",
        a: "ils valent pour tous les enfants, quelle que soit leur histoire.",
        b: "ce sont des repères, avec une grande variabilité interindividuelle dans la vitesse et l'ordre des acquisitions.",
        va: false, vb: true, x: "Les âges sont des repères : il faut rester prudent sur ce qu'on observe et ce qu'on en déduit." },
      { cid: "se2", s: "À propos de la contingence sociale,",
        a: "elle n'est observée qu'après l'apparition du langage.",
        b: "grâce aux échanges répétés, le bébé construit un modèle de la relation aux autres.",
        va: false, vb: true, x: "Dès 3-5 mois, bien avant le langage, le bébé construit un modèle de la relation." },
      { cid: "se2", s: "Après la Seconde Guerre mondiale,",
        a: "de nombreux enfants vivent des séparations brutales et précoces, avec une carence de soins maternels.",
        b: "les questions de la perte, de la séparation et du soin aux enfants émergent.",
        va: true, vb: true, x: "Pères au front, mères à l'usine : séparations et carences → naissance de la théorie de l'attachement." },
      { cid: "se2", s: "Avant la guerre, le point de vue dominant (Freud) est que l'attachement",
        a: "est secondaire, les soins portant surtout sur l'éducation, l'alimentation et le corps.",
        b: "est un besoin primaire, indépendant de la nourriture.",
        va: true, vb: false, x: "Avant : soins somatiques, peu d'intérêt pour le psychisme des bébés qui ne parlent pas. Bowlby défend le besoin primaire." },
      { cid: "se2", s: "À propos des organisateurs du Moi de Spitz :",
        a: "il y en a trois : le sourire social, l'angoisse du 8e mois et l'acquisition du « non ».",
        b: "ils reflètent le développement de la personnalité et permettent, selon lui, un dépistage précoce des troubles.",
        va: true, vb: true, x: "Les 3 organisateurs sont des repères du développement de la personnalité." },
      { cid: "se2", s: "À propos du sourire social :",
        a: "c'est le sourire « béat » observé après le repas.",
        b: "c'est un sourire adressé à une personne, souvent en réponse à son sourire.",
        va: false, vb: true, x: "Le sourire béat n'est adressé à personne. Le sourire social est adressé à quelqu'un : première reconnaissance sociale." },
      { cid: "se2", s: "Spitz situait le sourire social vers 3 mois.",
        a: "Aujourd'hui, on l'observe plutôt dès 1 mois à 1 mois et demi.",
        b: "Cet écart vient en partie du fait qu'on observe aujourd'hui plus tôt les bébés qui ne parlent pas.",
        va: true, vb: true, x: "À son époque, on portait peu d'attention aux bébés qui ne parlaient pas." },
      { cid: "se2", s: "Camille a 10 mois. Elle pleure quand un inconnu s'approche d'elle, mais reste calme avec ses parents.",
        a: "Elle distingue ses parents des personnes inconnues, ce que Spitz appelle l'angoisse du 8e mois.",
        b: "L'angoisse du 8e mois est systématique et d'intensité identique chez tous les bébés.",
        va: true, vb: false, x: "Aujourd'hui, on la situe entre 6 et 12 mois (voire plus), d'intensité variable, et elle n'est pas systématique." },
      { cid: "se2", s: "Selon Spitz, l'acquisition du « non »",
        a: "apparaît vers 15-18 mois.",
        b: "montre que l'enfant s'affirme et gagne en autonomie.",
        va: true, vb: true, x: "3e organisateur : il comprend et utilise le « non » pour s'affirmer." },
      { cid: "se2", s: "Les 3 organisateurs de Spitz, dans l'ordre d'apparition, sont :",
        a: "l'angoisse du 8e mois, le sourire social, puis l'acquisition du « non ».",
        b: "le sourire social, l'acquisition du « non », puis l'angoisse du 8e mois.",
        va: false, vb: false, x: "Dans l'ordre : sourire social (1), angoisse du 8e mois (2), « non » (3)." },
      { cid: "se2", s: "L'hospitalisme (Spitz) désigne",
        a: "des troubles dus à un manque de nourriture dans les institutions.",
        b: "des troubles physiques dus à une carence affective par privation de la mère chez de jeunes enfants placés en institution.",
        va: false, vb: true, x: "Les bébés sont nourris et soignés, mais sans affection : c'est le manque affectif qui les rend malades." },
      { cid: "se2", s: "Dans l'évolution de l'hospitalisme,",
        a: "l'enfant continue à rechercher le contact avec enthousiasme tant que la séparation dure.",
        b: "le stade le plus avancé associe retrait, visage figé, regard absent et stéréotypies.",
        va: false, vb: true, x: "Au fil du temps : recherche de contact sans enthousiasme, puis refus de contact, puis retrait total (dépression anaclitique)." },
      { cid: "se2", s: "À propos de l'hospitalisme aujourd'hui :",
        a: "il ne s'observe plus, sauf en cas de maltraitance sévère.",
        b: "il a encore existé récemment dans certains orphelinats des pays de l'Est.",
        va: true, vb: true, x: "Il existait encore récemment dans certains orphelinats des pays de l'Est." },
      { cid: "se2", s: "À propos de la dépression anaclitique :",
        a: "elle correspond au stade le plus avancé de l'hospitalisme.",
        b: "« anaclitique » renvoie à la perte de la personne sur laquelle l'enfant s'appuie.",
        va: true, vb: true, x: "Anaclitique = lié à la perte de la personne d'appui ; stéréotypies = mouvements répétitifs sans but." },
      { cid: "se2", s: "Concernant l'enfance de John Bowlby :",
        a: "il a été confié à une nourrice, qui est partie quand il avait 4 ans, puis envoyé en internat vers 7-8 ans.",
        b: "il explique sa sensibilité à la souffrance des enfants par ces deux ruptures.",
        va: true, vb: true, x: "Deux ruptures : la nourrice congédiée à 4 ans, l'internat à 7-8 ans." },
      { cid: "se2", s: "Bowlby s'éloigne de la psychanalyse de son époque parce que",
        a: "la psychanalyse se centre sur les fantasmes alors qu'il se centre sur ce qui se passe dans le réel.",
        b: "la psychanalyse accorde trop d'importance aux expériences précoces, qu'il juge secondaires.",
        va: true, vb: false, x: "Bowlby défend au contraire que les expériences précoces sont essentielles, idée très critiquée par les psychanalystes." },
      { cid: "se2", s: "L'article de Bowlby de 1958 est très controversé parce que",
        a: "il rejette l'idée de Freud selon laquelle l'attachement à la mère vient du besoin de se nourrir.",
        b: "il s'appuie sur des travaux sur les animaux, ce qui était très mal vu à l'époque.",
        va: true, vb: true, x: "Deux critiques : il va contre Freud, et il applique à l'humain des observations animales." },
      { cid: "se2", s: "À l'époque de Bowlby, on conseillait aux parents de limiter leurs visites à leurs enfants hospitalisés.",
        a: "Bowlby défend l'inverse : être présent au maximum pour rassurer l'enfant et éviter une rupture du lien.",
        b: "Cette idée n'est plus appliquée aujourd'hui, même en néonatologie.",
        va: true, vb: false, x: "Elle est toujours appliquée, notamment en néonatologie." },
      { cid: "se2", s: "Selon Bowlby et Robertson, lors d'une séparation prolongée :",
        a: "les trois phases sont, dans l'ordre, la protestation, le désespoir puis le détachement.",
        b: "le détachement est une amélioration réelle de l'état émotionnel de l'enfant.",
        va: true, vb: false, x: "Au détachement, l'enfant a l'air d'aller mieux, mais il s'est coupé de ses émotions." },
      { cid: "se2", s: "À propos des 3 phases de séparation de Bowlby et Robertson :",
        a: "la phase de désespoir correspond à des pleurs et des cris pour retrouver le parent.",
        b: "la phase de protestation correspond à un enfant inactif qui ne s'intéresse plus à rien.",
        va: false, vb: false, x: "Inversion : protestation = pleurs, cris, il fait tout pour retrouver son parent ; désespoir = il n'attend plus, il devient inactif." },
      { cid: "se2", s: "Lucas, 18 mois, est hospitalisé depuis plusieurs semaines et ses parents ne peuvent presque pas venir. Il ne crie plus, ne regarde plus la porte et reste inactif, sans s'intéresser à ce qui l'entoure.",
        a: "Lucas est dans la phase de désespoir.",
        b: "Lucas est dans la phase de détachement, puisqu'il ne proteste plus.",
        va: true, vb: false, x: "Inactif, il n'attend plus : désespoir. Le détachement, c'est l'illusion d'aller mieux avec un intérêt pour l'entourage." },
      { cid: "se2", s: "Inès, 2 ans, est hospitalisée depuis longtemps. Elle joue avec les soignantes et semble aller bien. Quand sa mère arrive, elle ne montre aucune joie et se détourne d'elle.",
        a: "Ce comportement est typique de la phase de détachement.",
        b: "Inès a perdu confiance et se détourne de sa mère comme si celle-ci pouvait repartir.",
        va: true, vb: true, x: "Au détachement : pas de joie aux retrouvailles, perte de confiance, l'enfant se détourne." },
      { cid: "se2", s: "Ces phases de séparation, décrites par Bowlby et Robertson, s'observent",
        a: "dans des lieux où les enfants sont bien nourris et soignés mais sans échanges affectifs.",
        b: "avec des troubles qui s'aggravent plus le séjour dure.",
        va: true, vb: true, x: "Plus la séparation dure, plus les troubles s'aggravent. Ces observations ont changé les conditions d'accueil à l'hôpital." },
      { cid: "se2", s: "Dans les travaux de Lorenz sur l'empreinte,",
        a: "cet attachement dépend du fait que l'objet les ait nourris.",
        b: "les oisillons s'attachent au premier objet qui bouge à leur sortie de l'œuf et le suivent partout.",
        va: false, vb: true, x: "Ils s'attachent sans avoir été nourris : l'attachement n'est pas lié à la nourriture." },
      { cid: "se2", s: "Ce que l'empreinte apporte à la théorie de l'attachement :",
        a: "elle montre qu'il existe un besoin d'attachement primaire qui ne découle pas d'un autre besoin.",
        b: "elle explique pourquoi on évite au maximum les séparations juste après la naissance.",
        va: true, vb: true, x: "Besoin primaire (contre Freud), d'où l'importance d'éviter les séparations à la naissance." },
      { cid: "se2", s: "Dans l'expérience de Harlow, le biberon est placé sur la mère en laine.",
        a: "Le bébé singe ignore presque la mère en fer.",
        b: "Quand un mobile effrayant apparaît, il se réfugie vers la mère en fer.",
        va: true, vb: false, x: "Face à la peur, il se précipite vers la mère en laine : une figure d'attachement." },
      { cid: "se2", s: "Dans l'expérience de Harlow, un bébé singe est placé dans un environnement nouveau.",
        a: "Avec la mère en fer, il explore autant qu'avec la mère en laine.",
        b: "Avec la mère en laine, il fait des allers-retours entre les objets et le mannequin.",
        va: false, vb: true, x: "La mère en laine sert de base de sécurité ; avec la mère en fer, il est apeuré et n'explore pas." },
      { cid: "se2", s: "Dans l'expérience de Harlow, un bébé singe est élevé avec la mère en fer seule.",
        a: "Il se replie sur lui-même, se balance et pousse des cris de détresse.",
        b: "Il se développe normalement tant qu'il est nourri.",
        va: true, vb: false, x: "Sans figure rassurante, troubles graves, même s'il est nourri." },
      { cid: "se2", s: "Concernant Harlow et Lorenz :",
        a: "Harlow montre que les bébés singes s'attachent à la mère qui les nourrit.",
        b: "Lorenz montre que les oisillons ne s'attachent qu'à leur véritable mère.",
        va: false, vb: false, x: "Harlow : ils préfèrent la mère douce, pas celle qui nourrit. Lorenz : ils s'attachent au premier objet qui bouge (souvent leur mère, parfois Lorenz lui-même)." },
      { cid: "se2", s: "Pour Bowlby, avec l'apport de Darwin,",
        a: "l'attachement participe à la survie de l'espèce.",
        b: "la recherche de proximité et les compétences sociales précoces assurent la protection de l'enfant.",
        va: true, vb: true, x: "Les gènes favorables à la survie se transmettent : un bébé qui cherche la proximité de l'adulte est mieux protégé." },
      { cid: "se2", s: "À propos du besoin d'attachement :",
        a: "il disparaît à l'âge adulte, où l'on n'a plus besoin de réconfort.",
        b: "il est un besoin primaire, comme boire, manger ou dormir.",
        va: false, vb: true, x: "Ce besoin dure toute la vie : malade ou fatigué, on a besoin de réconfort et de sécurité." },
      { cid: "se2", s: "En cas de carence affective très grave,",
        a: "le développement physique peut être touché, avec par exemple un nanisme psychogène.",
        b: "le nanisme psychogène a toujours une cause médicale identifiée.",
        va: true, vb: false, x: "Nanisme psychogène = retard de croissance causé par une carence affective, sans cause médicale." },
      { cid: "se2", s: "À propos de l'attachement et du développement :",
        a: "l'attachement est un besoin secondaire qui vient du besoin d'être nourri.",
        b: "le besoin d'attachement doit être satisfait pour le développement social, émotionnel et cognitif.",
        va: false, vb: true, x: "Pour Bowlby, c'est un besoin primaire, indispensable au développement." },
      { cid: "se2", s: "À propos des pères et de la théorie de l'attachement :",
        a: "les pères ne peuvent pas être des figures d'attachement.",
        b: "aujourd'hui, les études portent de plus en plus sur les pères.",
        va: false, vb: true, x: "On parle surtout de la mère pour des raisons historiques ; les pères sont des figures d'attachement à part entière." },
      { cid: "se2", s: "À propos de Mary Ainsworth :",
        a: "elle est à l'origine du concept de base de sécurité.",
        b: "elle a apporté la validation expérimentale de la théorie, que Bowlby avait surtout théorisée.",
        va: true, vb: true, x: "Bowlby a beaucoup théorisé ; Ainsworth a apporté la validation expérimentale et le concept de base de sécurité." },
      { cid: "se2", s: "À propos de la base de sécurité :",
        a: "elle se limite toujours à la proximité physique de l'adulte, même chez le grand enfant.",
        b: "c'est le sentiment de confiance envers sa figure d'attachement, perçue comme disponible et rassurante.",
        va: false, vb: true, x: "Petit enfant : proximité physique. En grandissant : elle s'intériorise en confiance dans la disponibilité de l'adulte." },
      { cid: "se2", s: "À propos de l'autonomie de l'enfant :",
        a: "être autonome, c'est savoir tout faire seul sans jamais demander d'aide.",
        b: "un enfant ne peut s'autonomiser que s'il se sent sécurisé.",
        va: false, vb: true, x: "Autonome ≠ indépendant : c'est savoir ce qu'on peut faire seul et quand demander de l'aide." },
      { cid: "se2", s: "Hugo, 2 ans, joue dans un parc. Il s'éloigne de sa mère pour explorer, puis revient vers elle quand un chien aboie, se fait rassurer et repart jouer.",
        a: "Ce comportement illustre la balance entre le besoin d'attachement et l'exploration.",
        b: "Si sa mère l'encourage du regard, il explorera plus que si elle exprime de la peur.",
        va: true, vb: true, x: "Selon la réaction du parent (encourage ou fait comprendre que c'est dangereux), l'enfant continue ou non : lien avec la référenciation sociale." },
      { cid: "se2", s: "À propos du cercle de sécurité :",
        a: "l'enfant part explorer, vérifie que l'adulte veille sur lui, puis revient vers lui quand il a besoin d'être rassuré.",
        b: "au retour, l'adulte apporte réconfort, protection, et aide l'enfant à organiser ses émotions.",
        va: true, vb: true, x: "Trois temps : explorer, vérifier que l'adulte veille, revenir se ressourcer." },
      { cid: "se2", s: "Dans le cercle de sécurité, l'adulte",
        a: "est comparé à un porte-avions : on y revient se ressourcer avant de repartir.",
        b: "doit empêcher l'enfant de s'éloigner pour qu'il reste en sécurité.",
        va: true, vb: false, x: "Il encourage, aide, joue avec l'enfant pendant l'exploration, puis le rassure à son retour." },
      { cid: "se2", s: "À propos de la balance attachement / exploration :",
        a: "un enfant sécurisé ose explorer car il sait qu'un adulte bienveillant est là.",
        b: "plus l'enfant explore, moins il a besoin d'une figure d'attachement.",
        va: true, vb: false, x: "La base de sécurité protège et stimule l'exploration : les deux se soutiennent." },
      { cid: "se2", s: "Un enfant de 4 ans joue seul au fond du jardin. Sa mère est à la fenêtre et lui fait un signe d'encouragement. Il tombe, pleure, court vers elle, puis retourne jouer après un câlin.",
        a: "La mère joue ici le rôle de base de sécurité.",
        b: "Le fait qu'il revienne se faire consoler montre un manque d'autonomie.",
        va: true, vb: false, x: "Revenir se ressourcer fait partie du cercle de sécurité. L'autonomie, c'est aussi savoir quand demander de l'aide." },
    ],
  },
  "p5nm4a9": {
    title: "Psychologie cognitive · Langage (Mme Brunellière)",
    fmt: "vf", n: 60, mins: 30, perChap: 2, chapMins: 1,
    items: [
      {
      "cid": "ch7",
      "s": "Le langage est défini comme une aptitude innée à communiquer, propre à l'être humain.",
      "v": true,
      "x": "C'est la définition du cours."
      },
      {
      "cid": "ch7",
      "s": "Le langage est défini comme une aptitude acquise à communiquer, propre à l'être humain.",
      "v": false,
      "x": "Inné, pas acquis."
      },
      {
      "cid": "ch7",
      "s": "Le langage est une faculté que l'humain partage avec les grands singes.",
      "v": false,
      "x": "Il est propre à l'être humain."
      },
      {
      "cid": "ch7",
      "s": "Pour exprimer ses idées et ses sentiments, l'individu passe par un code : la langue.",
      "v": true,
      "x": "Langage = faculté ; langue = code."
      },
      {
      "cid": "ch7",
      "s": "Le langage est le code partagé par un groupe, et la langue est la faculté de communiquer.",
      "v": false,
      "x": "Inversé : le langage est la faculté, la langue est le code."
      },
      {
      "cid": "ch7",
      "s": "Le langage est une activité sociale qui permet un partage de connaissances et d'idées.",
      "v": true,
      "x": "Définition du cours."
      },
      {
      "cid": "ch7",
      "s": "La communication animale passe par les odeurs, le toucher, les sons, le visuel et les postures.",
      "v": true,
      "x": "Ce sont les canaux cités en cours."
      },
      {
      "cid": "ch7",
      "s": "Le message de la communication animale concerne principalement les émotions et les relations sociales.",
      "v": false,
      "x": "Il concerne principalement les fonctions vitales : alimentation, reproduction."
      },
      {
      "cid": "ch7",
      "s": "Dans le modèle de Shannon et Weaver, le canal est la voie qu'emprunte le message (l'ouïe, la vue…).",
      "v": true,
      "x": "Canal = voie."
      },
      {
      "cid": "ch7",
      "s": "Dans le modèle de Shannon et Weaver, le canal est le système de signes partagé par les partenaires de la communication.",
      "v": false,
      "x": "Ça, c'est le code. Le canal, c'est la voie (ouïe, vue)."
      },
      {
      "cid": "ch7",
      "s": "Le code est la voie qu'emprunte le message, par exemple l'ouïe ou la vue.",
      "v": false,
      "x": "Ça, c'est le canal. Le code est le système de signes partagé."
      },
      {
      "cid": "ch7",
      "s": "Le code est un système de signes qui doit en principe être partagé par les partenaires de la communication.",
      "v": true,
      "x": "Code = système de signes partagé."
      },
      {
      "cid": "ch7",
      "s": "Le message est l'ensemble des signes qu'adresse l'émetteur au récepteur.",
      "v": true,
      "x": "Message = ensemble des signes envoyés."
      },
      {
      "cid": "ch7",
      "s": "Le message est le système de signes que partagent l'émetteur et le récepteur.",
      "v": false,
      "x": "Ça, c'est le code."
      },
      {
      "cid": "ch7",
      "s": "Le modèle de Shannon et Weaver décrit une communication réduite à une simple transmission d'information.",
      "v": true,
      "x": "C'est sa limite pour le langage humain."
      },
      {
      "cid": "ch7",
      "s": "Le modèle de Shannon et Weaver explique pourquoi un même message peut prendre plusieurs sens selon le contexte.",
      "v": false,
      "x": "C'est justement ce qu'il ne capture pas."
      },
      {
      "cid": "ch7",
      "s": "« Les vieux avocats sont les meilleurs » montre qu'un même message change de sens selon le contexte.",
      "v": true,
      "x": "Fruits en cuisine, métier en droit."
      },
      {
      "cid": "ch7",
      "s": "Chez les autres animaux, une même information peut changer de sens selon le contexte, comme chez l'humain.",
      "v": false,
      "x": "Chez eux, une information est toujours la même."
      },
      {
      "cid": "ch7",
      "s": "Le modèle de Jakobson ajoute le référent, c'est-à-dire le contexte, qui relie émetteur et récepteur.",
      "v": true,
      "x": "Référent = contexte."
      },
      {
      "cid": "ch7",
      "s": "Le modèle de Jakobson ajoute le canal au modèle de Shannon et Weaver.",
      "v": false,
      "x": "Il ajoute le référent (le contexte)."
      },
      {
      "cid": "ch7",
      "s": "Dans le modèle de Jakobson, le référent désigne la voie par laquelle passe le message.",
      "v": false,
      "x": "Le référent est la situation dont il est question ; la voie, c'est le canal."
      },
      {
      "cid": "ch7",
      "s": "Selon le référent, on peut interpréter un même message différemment.",
      "v": true,
      "x": "C'est ce qui distingue la communication humaine."
      },
      {
      "cid": "ch7",
      "s": "La complexité du code est une autre limite des modèles de communication pour expliquer le langage humain.",
      "v": true,
      "x": "Le référent et la complexité du code sont les deux limites citées."
      },
      {
      "cid": "ch7",
      "s": "La connexion cortico-laryngale est spécifique à l'humain.",
      "v": true,
      "x": "Elle coordonne les mouvements de la mâchoire, des lèvres et de la langue."
      },
      {
      "cid": "ch7",
      "s": "La connexion cortico-laryngale est partagée avec les autres primates.",
      "v": false,
      "x": "Elle est spécifique à l'humain."
      },
      {
      "cid": "ch7",
      "s": "Insérer des mots dans des structures de phrases complexes est spécifique à l'humain.",
      "v": true,
      "x": "La syntaxe permet des combinaisons quasi infinies."
      },
      {
      "cid": "ch7",
      "s": "La prise en compte de la dimension contextuelle (sémantique, pragmatique) est spécifique à l'humain.",
      "v": true,
      "x": "C'est l'un des 3 éléments spécifiques à l'humain."
      },
      {
      "cid": "ch7",
      "s": "Les capacités perceptives auditives sont spécifiques à l'humain.",
      "v": false,
      "x": "Elles sont partagées : humains et chiens perçoivent des sons de façon similaire."
      },
      {
      "cid": "ch7",
      "s": "La production au niveau facial et pulmonaire est spécifique à l'humain.",
      "v": false,
      "x": "Ce fonctionnement est partagé avec les animaux."
      },
      {
      "cid": "ch7",
      "s": "Les capacités de catégorisation et de planification sont spécifiques à l'espèce humaine.",
      "v": false,
      "x": "Elles existent aussi chez d'autres espèces."
      },
      {
      "cid": "ch7",
      "s": "La physiologie de l'oreille est fortement partagée avec d'autres espèces.",
      "v": true,
      "x": "Pas de spécificité perceptive."
      },
      {
      "cid": "ch7",
      "s": "Les capacités de mémorisation sont l'une des spécificités humaines utiles au langage.",
      "v": false,
      "x": "Mémorisation, catégorisation, planification : partagées avec d'autres espèces."
      },
      {
      "cid": "ch7",
      "s": "Le langage humain se distingue de la communication animale surtout par des capacités perceptives supérieures.",
      "v": false,
      "x": "Il se distingue surtout par le contexte (référent) et la complexité du code."
      },
      {
      "cid": "ch7",
      "s": "Selon la théorie gestuelle, le langage serait apparu à partir de l'utilisation des objets, du geste de pointage et de l'imitation.",
      "v": true,
      "x": "Imitation = théorie gestuelle."
      },
      {
      "cid": "ch7",
      "s": "Selon la théorie sociale, le langage serait apparu grâce à l'imitation et au geste de pointage.",
      "v": false,
      "x": "Imitation et pointage, c'est la théorie gestuelle."
      },
      {
      "cid": "ch7",
      "s": "Selon la théorie physiologique, l'abaissement de l'appareil phonatoire a permis de produire une plus grande variété de sons.",
      "v": true,
      "x": "Le larynx descendu laisse plus de place pour moduler l'air."
      },
      {
      "cid": "ch7",
      "s": "Selon la théorie gestuelle, l'abaissement du larynx a permis l'apparition du langage.",
      "v": false,
      "x": "C'est la théorie physiologique."
      },
      {
      "cid": "ch7",
      "s": "Selon la théorie sociale, communiquer donnait un avantage pour organiser la chasse et les activités humaines.",
      "v": true,
      "x": "Organisation = théorie sociale (l'humain, « animal politique »)."
      },
      {
      "cid": "ch7",
      "s": "Selon la théorie physiologique, le langage est apparu parce qu'il aidait à organiser la chasse.",
      "v": false,
      "x": "Organiser la chasse, c'est la théorie sociale."
      },
      {
      "cid": "ch7",
      "s": "Selon la théorie sociale, le langage s'explique par la libération des mains liée à la bipédie.",
      "v": false,
      "x": "Libération des mains = théorie gestuelle (Corballis)."
      },
      {
      "cid": "ch7",
      "s": "La théorie gestuelle (Corballis) s'appuie sur la libération des mains liée au passage à la bipédie.",
      "v": true,
      "x": "Bon lien auteur ↔ théorie."
      },
      {
      "cid": "ch7",
      "s": "La théorie gestuelle est associée à Bickerton.",
      "v": false,
      "x": "Théorie gestuelle = Corballis ; Bickerton = proto-langage."
      },
      {
      "cid": "ch7",
      "s": "Corballis est l'auteur de la notion de proto-langage.",
      "v": false,
      "x": "Proto-langage = Bickerton ; Corballis = théorie gestuelle."
      },
      {
      "cid": "ch7",
      "s": "Le proto-langage (Bickerton) serait un système de communication de style télégraphique qui aurait précédé le langage humain.",
      "v": true,
      "x": "Télégraphique et AVANT le langage."
      },
      {
      "cid": "ch7",
      "s": "Le proto-langage (Bickerton) serait apparu après le langage humain, comme une forme simplifiée.",
      "v": false,
      "x": "Il l'aurait précédé."
      },
      {
      "cid": "ch7",
      "s": "Le proto-langage serait apparu avec Homo sapiens.",
      "v": false,
      "x": "Avec Homo erectus."
      },
      {
      "cid": "ch7",
      "s": "Le proto-langage est associé à Homo erectus.",
      "v": true,
      "x": "Environ deux millions d'années avant nous."
      },
      {
      "cid": "ch7",
      "s": "Le proto-langage aurait eu une syntaxe complexe, proche de celle du langage actuel.",
      "v": false,
      "x": "Il est de style télégraphique."
      },
      {
      "cid": "ch7",
      "s": "Selon la théorie gestuelle, la communication gestuelle a augmenté les répertoires moteurs et les interactions sociales.",
      "v": true,
      "x": "Point du zoom sur Corballis."
      },
      {
      "cid": "ch7",
      "s": "L'enfant imite dès son plus jeune âge et utilise des objets pour communiquer.",
      "v": true,
      "x": "Argument en faveur de la théorie gestuelle."
      },
      {
      "cid": "ch7",
      "s": "La primauté phylogénétique de l'oral signifie que, dans l'histoire de l'espèce humaine, l'oral a précédé l'écrit.",
      "v": true,
      "x": "Phylogénétique = l'espèce."
      },
      {
      "cid": "ch7",
      "s": "La primauté ontogénétique de l'oral signifie que, dans l'histoire de l'espèce humaine, l'oral a précédé l'écrit.",
      "v": false,
      "x": "Ontogénétique = l'individu (l'enfant) ; l'espèce, c'est phylogénétique."
      },
      {
      "cid": "ch7",
      "s": "La primauté ontogénétique de l'oral signifie que chez l'enfant, l'oral précède l'écrit.",
      "v": true,
      "x": "Ontogénétique = développement de l'individu."
      },
      {
      "cid": "ch7",
      "s": "La primauté phylogénétique de l'oral signifie que l'enfant apprend à parler avant d'apprendre à écrire.",
      "v": false,
      "x": "Ça, c'est la primauté ontogénétique."
      },
      {
      "cid": "ch7",
      "s": "L'écrit est une invention humaine.",
      "v": true,
      "x": "D'où la primauté phylogénétique de l'oral."
      },
      {
      "cid": "ch7",
      "s": "Le langage oral est continu et variable.",
      "v": true,
      "x": "Oral = continu et variable."
      },
      {
      "cid": "ch7",
      "s": "Le langage écrit est continu et variable.",
      "v": false,
      "x": "L'écrit est discret et constant."
      },
      {
      "cid": "ch7",
      "s": "Le langage écrit est discret et constant.",
      "v": true,
      "x": "Mais la frontière n'est pas si nette."
      },
      {
      "cid": "ch7",
      "s": "Le traitement de l'écrit est plus lent que celui de la parole orale.",
      "v": false,
      "x": "Écrit : 250-600 mots/min ; oral : 125-175 mots/min."
      },
      {
      "cid": "ch7",
      "s": "Il existe plus de langues parlées que de langues écrites.",
      "v": true,
      "x": "Environ 7 159 parlées contre 4 153 écrites."
      },
      {
      "cid": "ch7",
      "s": "Les langues des signes sont un langage à part entière, de modalité gestuelle.",
      "v": true,
      "x": "Pas juste des gestes qui accompagnent la parole."
      },
      {
      "cid": "ch7",
      "s": "Le braille relève de la modalité gestuelle.",
      "v": false,
      "x": "Il relève de la modalité tactile."
      },
      {
      "cid": "ch7",
      "s": "Un graphème est une lettre ou un groupe de lettres pouvant être lu comme un seul phonème.",
      "v": true,
      "x": "Définition du cours (digramme, trigramme)."
      },
      {
      "cid": "ch7",
      "s": "Un phonème est une lettre ou un groupe de lettres pouvant être lu comme un seul graphème.",
      "v": false,
      "x": "Inversé : c'est le graphème qui se lit comme un seul phonème."
      },
      {
      "cid": "ch7",
      "s": "La notion de graphème est en lien avec la dyslexie.",
      "v": true,
      "x": "Question posée en cours."
      },
      {
      "cid": "ch7",
      "s": "La langue est un système de signes partagé par un groupe, constitué de règles communes à ce groupe.",
      "v": true,
      "x": "Définition de la langue."
      },
      {
      "cid": "ch7",
      "s": "On compte environ 1 000 grandes familles de langues.",
      "v": false,
      "x": "Environ 100."
      },
      {
      "cid": "ch7",
      "s": "Le multilinguisme désigne la capacité d'une personne ou d'une communauté à s'exprimer dans plusieurs langues.",
      "v": true,
      "x": "Acquisition et utilisation de plusieurs langues."
      },
      {
      "cid": "ch7",
      "s": "La phonétique étudie les sons de la langue d'un point de vue acoustique et articulatoire.",
      "v": true,
      "x": "Fréquence, durée, intensité ; configurations du conduit vocal."
      },
      {
      "cid": "ch7",
      "s": "La phonologie étudie les sons d'un point de vue acoustique (fréquence, durée, intensité).",
      "v": false,
      "x": "Ça, c'est la phonétique. La phonologie étudie les unités pertinentes d'une langue."
      },
      {
      "cid": "ch7",
      "s": "La phonologie étudie les unités pertinentes dans une langue.",
      "v": true,
      "x": "Pour les langues orales, des unités sonores."
      },
      {
      "cid": "ch7",
      "s": "Le français compte 37 phonèmes.",
      "v": true,
      "x": "Inventaire des phonèmes = composante de la phonologie."
      },
      {
      "cid": "ch7",
      "s": "Les règles phonotactiques relèvent de la morphologie.",
      "v": false,
      "x": "Elles relèvent de la phonologie."
      },
      {
      "cid": "ch7",
      "s": "Les structures syllabiques et prosodiques font partie de la phonologie.",
      "v": true,
      "x": "Avec l'inventaire des phonèmes et les règles phonotactiques."
      },
      {
      "cid": "ch7",
      "s": "La morphologie étudie les propriétés formelles des mots.",
      "v": true,
      "x": "Définition du cours."
      },
      {
      "cid": "ch7",
      "s": "« chat / chats » et « marche / marchait » relèvent de la morphologie flexionnelle.",
      "v": true,
      "x": "Contrastes grammaticaux : pluriel, temps."
      },
      {
      "cid": "ch7",
      "s": "« croire → croyable » relève de la morphologie flexionnelle.",
      "v": false,
      "x": "Construire un nouveau mot = morphologie dérivationnelle."
      },
      {
      "cid": "ch7",
      "s": "Les morphèmes dérivationnels permettent de construire de nouveaux mots.",
      "v": true,
      "x": "Ex. : infecter → désinfecter."
      },
      {
      "cid": "ch7",
      "s": "Les morphèmes flexionnels permettent de construire de nouveaux mots, comme « infecter → désinfecter ».",
      "v": false,
      "x": "C'est la morphologie dérivationnelle."
      },
      {
      "cid": "ch7",
      "s": "La sémantique lexicale porte sur le sens d'un mot.",
      "v": true,
      "x": "Lexicale = le mot."
      },
      {
      "cid": "ch7",
      "s": "La sémantique lexicale porte sur les relations de sens entre les mots et les phrases.",
      "v": false,
      "x": "Ça, c'est la sémantique contextuelle."
      },
      {
      "cid": "ch7",
      "s": "La sémantique contextuelle porte sur les relations sémantiques entre les mots et les phrases.",
      "v": true,
      "x": "Contextuelle = relations entre mots et phrases."
      },
      {
      "cid": "ch7",
      "s": "La sémantique contextuelle porte sur le sens d'un mot isolé.",
      "v": false,
      "x": "C'est la sémantique lexicale."
      },
      {
      "cid": "ch7",
      "s": "« La pièce d'un euro / la pièce de théâtre » est un exemple qui relève de la syntaxe.",
      "v": false,
      "x": "Il relève de la sémantique (le sens change selon le contexte)."
      },
      {
      "cid": "ch7",
      "s": "La syntaxe concerne l'ordre et les restrictions sur la combinaison des mots.",
      "v": true,
      "x": "Définition du cours."
      },
      {
      "cid": "ch7",
      "s": "Dans « Jean frappe Pierre », Pierre est le nom objet.",
      "v": true,
      "x": "Jean = nom sujet, frappe = verbe."
      },
      {
      "cid": "ch7",
      "s": "La pragmatique permet d'interpréter l'ironie ou les propos implicites.",
      "v": true,
      "x": "Elle tient compte du locuteur et de la situation."
      },
      {
      "cid": "ch7",
      "s": "La pragmatique concerne l'ordre des mots dans la phrase.",
      "v": false,
      "x": "Ça, c'est la syntaxe."
      },
      {
      "cid": "ch7",
      "s": "La pragmatique ne tient pas compte de l'identité du locuteur.",
      "v": false,
      "x": "Elle tient compte de son identité et de ses connaissances."
      },
      {
      "cid": "ch9",
      "s": "Plus de 100 muscles sont impliqués dans la production de la parole.",
      "v": true,
      "x": "Langue, velum, lèvres, mandibule, larynx, pharynx."
      },
      {
      "cid": "ch9",
      "s": "Les lèvres comptent 12 muscles.",
      "v": true,
      "x": "Chiffre du cours."
      },
      {
      "cid": "ch9",
      "s": "Les lèvres comptent plus de 100 muscles.",
      "v": false,
      "x": "12 pour les lèvres ; plus de 100 pour l'ensemble des organes."
      },
      {
      "cid": "ch9",
      "s": "Les organes de la parole sont, à la base, spécialisés pour parler.",
      "v": false,
      "x": "Ils servent d'abord à respirer et à manger : c'est un usage détourné."
      },
      {
      "cid": "ch9",
      "s": "Il existe 3 systèmes de production de la parole : sous-glottique, phonatoire et supra-glottique.",
      "v": true,
      "x": "Pas de 4e système."
      },
      {
      "cid": "ch9",
      "s": "Il existe 4 systèmes de production : sous-glottique, phonatoire, supra-glottique et nasal.",
      "v": false,
      "x": "Il n'y en a que 3 ; les cavités nasales font partie du supra-glottique."
      },
      {
      "cid": "ch9",
      "s": "Les cavités nasales forment un système de production à part, le système nasal.",
      "v": false,
      "x": "Elles appartiennent au système supra-glottique."
      },
      {
      "cid": "ch9",
      "s": "Les cavités nasales font partie du système supra-glottique.",
      "v": true,
      "x": "Avec la cavité buccale."
      },
      {
      "cid": "ch9",
      "s": "Le système sous-glottique joue le rôle de soufflerie : il fournit l'air.",
      "v": true,
      "x": "Soufflerie = sous-glottique."
      },
      {
      "cid": "ch9",
      "s": "Le système sous-glottique comprend les poumons, la trachée et le diaphragme.",
      "v": true,
      "x": "Ce sont ses organes."
      },
      {
      "cid": "ch9",
      "s": "Le système sous-glottique comprend le larynx et les cordes vocales.",
      "v": false,
      "x": "Larynx et cordes vocales = système phonatoire."
      },
      {
      "cid": "ch9",
      "s": "Le système phonatoire produit le son.",
      "v": true,
      "x": "C'est la source vocale."
      },
      {
      "cid": "ch9",
      "s": "Le système phonatoire module le son, et le système supra-glottique le produit.",
      "v": false,
      "x": "Inversé : le phonatoire PRODUIT, le supra-glottique MODULE."
      },
      {
      "cid": "ch9",
      "s": "Le système supra-glottique articule et module le son, comme des résonateurs.",
      "v": true,
      "x": "Supra-glottique = résonateurs."
      },
      {
      "cid": "ch9",
      "s": "Le système supra-glottique fournit l'air nécessaire à la parole.",
      "v": false,
      "x": "La soufflerie, c'est le sous-glottique."
      },
      {
      "cid": "ch9",
      "s": "Le larynx et les cordes vocales forment le système phonatoire.",
      "v": true,
      "x": "Source vocale."
      },
      {
      "cid": "ch9",
      "s": "La cavité buccale fait partie du système phonatoire.",
      "v": false,
      "x": "Elle fait partie du système supra-glottique."
      },
      {
      "cid": "ch9",
      "s": "La trachée fait partie du système phonatoire.",
      "v": false,
      "x": "Elle fait partie du sous-glottique (soufflerie)."
      },
      {
      "cid": "ch9",
      "s": "L'élévation du diaphragme et la compression des muscles intercostaux expulsent l'air dans la trachée.",
      "v": true,
      "x": "C'est la soufflerie du sous-glottique."
      },
      {
      "cid": "ch9",
      "s": "La glotte change de position selon qu'on respire, qu'on parle ou qu'on chuchote.",
      "v": true,
      "x": "D'après Pernkopf."
      },
      {
      "cid": "ch9",
      "s": "Le voisement se manifeste par la vibration des cordes vocales.",
      "v": true,
      "x": "Voisées = sonores ; non voisées = sourdes."
      },
      {
      "cid": "ch9",
      "s": "Le voisement correspond au passage de l'air par les fosses nasales.",
      "v": false,
      "x": "Ça, c'est la nasalité."
      },
      {
      "cid": "ch9",
      "s": "Le voisement est un trait distinctif des consonnes.",
      "v": true,
      "x": "Avec le mode, le lieu et la nasalité."
      },
      {
      "cid": "ch9",
      "s": "Le voisement fait partie des traits distinctifs des voyelles.",
      "v": false,
      "x": "Voyelles : aperture, lieu, arrondissement, nasalité."
      },
      {
      "cid": "ch9",
      "s": "Les consonnes non voisées sont aussi appelées sourdes.",
      "v": true,
      "x": "Voisées = sonores."
      },
      {
      "cid": "ch9",
      "s": "Les consonnes voisées sont aussi appelées sourdes.",
      "v": false,
      "x": "Voisées = sonores ; non voisées = sourdes."
      },
      {
      "cid": "ch9",
      "s": "Le mode d'articulation correspond à la forme et à la façon dont la constriction est produite.",
      "v": true,
      "x": "Comment l'air est bloqué."
      },
      {
      "cid": "ch9",
      "s": "Le mode d'articulation correspond à la position de l'obstruction dans le conduit vocal.",
      "v": false,
      "x": "Ça, c'est le lieu d'articulation."
      },
      {
      "cid": "ch9",
      "s": "Le lieu d'articulation d'une consonne correspond à la position de l'obstruction dans le conduit vocal.",
      "v": true,
      "x": "Où, dans la bouche."
      },
      {
      "cid": "ch9",
      "s": "La nasalité est un trait distinctif à la fois des consonnes et des voyelles.",
      "v": true,
      "x": "On la retrouve dans les deux listes."
      },
      {
      "cid": "ch9",
      "s": "La nasalité est un trait distinctif des voyelles seulement.",
      "v": false,
      "x": "Elle caractérise aussi les consonnes."
      },
      {
      "cid": "ch9",
      "s": "La nasalité est un trait distinctif des consonnes seulement.",
      "v": false,
      "x": "Elle distingue aussi les voyelles nasales des orales."
      },
      {
      "cid": "ch9",
      "s": "Dans les occlusives, les articulateurs bloquent complètement l'air, qui s'échappe au relâchement.",
      "v": true,
      "x": "Ex. : /p/, /b/."
      },
      {
      "cid": "ch9",
      "s": "Dans les fricatives, les articulateurs bloquent complètement l'air.",
      "v": false,
      "x": "Ils se rapprochent sans bloquer : turbulence (friction)."
      },
      {
      "cid": "ch9",
      "s": "/p/ et /b/ sont des occlusives.",
      "v": true,
      "x": "Blocage complet puis relâchement."
      },
      {
      "cid": "ch9",
      "s": "/f/, /s/ et /ʃ/ sont des fricatives.",
      "v": true,
      "x": "Turbulence sans blocage complet."
      },
      {
      "cid": "ch9",
      "s": "/l/ est une fricative.",
      "v": false,
      "x": "C'est une latérale."
      },
      {
      "cid": "ch9",
      "s": "Dans une consonne latérale, l'air passe sur le ou les côtés de la langue.",
      "v": true,
      "x": "Ex. : /l/ de « loup »."
      },
      {
      "cid": "ch9",
      "s": "« pou » et « boue » commencent par une occlusive orale.",
      "v": true,
      "x": "/p/ et /b/."
      },
      {
      "cid": "ch9",
      "s": "« mou » et « nous » commencent par une occlusive orale.",
      "v": false,
      "x": "Ce sont des occlusives nasales."
      },
      {
      "cid": "ch9",
      "s": "« mou », « nous » et « agneau » contiennent une occlusive nasale.",
      "v": true,
      "x": "L'air passe par le nez."
      },
      {
      "cid": "ch9",
      "s": "« pou » commence par une occlusive nasale.",
      "v": false,
      "x": "/p/ est une occlusive orale."
      },
      {
      "cid": "ch9",
      "s": "« fou », « vous », « zoo » et « joue » commencent par une fricative.",
      "v": true,
      "x": "Exemples du tableau."
      },
      {
      "cid": "ch9",
      "s": "« loup » commence par une occlusive.",
      "v": false,
      "x": "/l/ est une latérale."
      },
      {
      "cid": "ch9",
      "s": "Le français compte 18 consonnes.",
      "v": true,
      "x": "Chacune définie par une combinaison unique de traits."
      },
      {
      "cid": "ch9",
      "s": "Le français compte 18 voyelles et 16 consonnes.",
      "v": false,
      "x": "Inversé : 18 consonnes et 16 voyelles."
      },
      {
      "cid": "ch9",
      "s": "Le français compte 16 voyelles.",
      "v": true,
      "x": "Réparties selon 4 critères."
      },
      {
      "cid": "ch9",
      "s": "L'aperture correspond à l'ouverture ou à la fermeture du conduit buccal.",
      "v": true,
      "x": "Position haute ou basse de la langue et de la mandibule."
      },
      {
      "cid": "ch9",
      "s": "L'arrondissement correspond à l'ouverture ou à la fermeture du conduit buccal.",
      "v": false,
      "x": "Ça, c'est l'aperture ; l'arrondissement concerne les lèvres."
      },
      {
      "cid": "ch9",
      "s": "L'arrondissement correspond à la projection des lèvres en avant.",
      "v": true,
      "x": "Il rétrécit l'orifice labial."
      },
      {
      "cid": "ch9",
      "s": "Pour les voyelles, le lieu d'articulation correspond à la projection des lèvres en avant.",
      "v": false,
      "x": "C'est l'arrondissement ; le lieu = position avant/arrière de la langue."
      },
      {
      "cid": "ch9",
      "s": "Pour les voyelles, le lieu d'articulation correspond à la position antérieure ou postérieure de la langue.",
      "v": true,
      "x": "Langue en avant ou en arrière."
      },
      {
      "cid": "ch9",
      "s": "Les voyelles de « si », « su » et « sous » sont fermées.",
      "v": true,
      "x": "Aperture fermée."
      },
      {
      "cid": "ch9",
      "s": "Les voyelles de « si », « su » et « sous » sont ouvertes.",
      "v": false,
      "x": "Elles sont fermées."
      },
      {
      "cid": "ch9",
      "s": "La voyelle de « sa » est fermée.",
      "v": false,
      "x": "Elle est ouverte."
      },
      {
      "cid": "ch9",
      "s": "Les voyelles de « son » et « sans » sont nasales.",
      "v": true,
      "x": "L'air passe par le nez."
      },
      {
      "cid": "ch9",
      "s": "La coarticulation : les gestes articulatoires s'anticipent ou persistent d'un son à l'autre.",
      "v": true,
      "x": "Ex. : /su/ vs /si/."
      },
      {
      "cid": "ch9",
      "s": "La coarticulation signifie que chaque son est produit indépendamment des sons voisins.",
      "v": false,
      "x": "C'est l'inverse."
      },
      {
      "cid": "ch9",
      "s": "Plus le débit de parole augmente, moins les cibles articulatoires sont atteintes.",
      "v": true,
      "x": "On articule moins précisément quand on parle vite."
      },
      {
      "cid": "ch9",
      "s": "Plus le débit de parole augmente, mieux les cibles articulatoires sont atteintes.",
      "v": false,
      "x": "Moins bien."
      },
      {
      "cid": "ch9",
      "s": "Le locuteur (son âge, son sexe) influence les sons produits.",
      "v": true,
      "x": "Source de variabilité."
      },
      {
      "cid": "ch9",
      "s": "La fonction démarcative de la prosodie aide à délimiter les frontières lexicales, sémantiques et syntaxiques.",
      "v": true,
      "x": "Elle aide à reconstruire la structure de la phrase."
      },
      {
      "cid": "ch9",
      "s": "La fonction de mise en relief de la prosodie indique l'état psychologique et l'intention du locuteur.",
      "v": false,
      "x": "Ça, c'est la fonction paralinguistique."
      },
      {
      "cid": "ch9",
      "s": "La fonction de mise en relief sert à souligner l'information importante du discours.",
      "v": true,
      "x": "Mise en relief = information importante."
      },
      {
      "cid": "ch9",
      "s": "La fonction paralinguistique indique l'état psychologique et l'intention de communication du locuteur.",
      "v": true,
      "x": "Aussi appelée extralinguistique."
      },
      {
      "cid": "ch9",
      "s": "La fonction paralinguistique sert à mettre en relief l'information importante du discours.",
      "v": false,
      "x": "Ça, c'est la mise en relief."
      },
      {
      "cid": "ch9",
      "s": "La fonction paralinguistique sert à délimiter les frontières des mots.",
      "v": false,
      "x": "Ça, c'est la fonction démarcative."
      },
      {
      "cid": "ch9",
      "s": "La fonction démarcative sert à mettre en relief l'information importante.",
      "v": false,
      "x": "C'est la fonction de mise en relief."
      },
      {
      "cid": "ch9",
      "s": "Dans la segmentation lexicale, c'est la reconnaissance du mot dans le signal qui permet de poser la frontière du mot.",
      "v": true,
      "x": "Frontière du MOT."
      },
      {
      "cid": "ch9",
      "s": "Dans la segmentation lexicale, c'est la reconnaissance du mot qui permet de poser la frontière de la phrase.",
      "v": false,
      "x": "Il s'agit de la frontière du mot."
      },
      {
      "cid": "ch9",
      "s": "Dans la segmentation infra-lexicale, les frontières de mots sont posées avant même de reconnaître le mot.",
      "v": true,
      "x": "À partir d'indices phonétiques, phonotactiques, prosodiques."
      },
      {
      "cid": "ch9",
      "s": "La segmentation infra-lexicale s'appuie sur la reconnaissance du mot dans le signal.",
      "v": false,
      "x": "Ça, c'est la segmentation lexicale."
      },
      {
      "cid": "ch9",
      "s": "La segmentation infra-lexicale s'appuie sur des informations phonétiques, phonotactiques et prosodiques.",
      "v": true,
      "x": "Avant la reconnaissance du mot."
      },
      {
      "cid": "ch9",
      "s": "La perception de la parole consiste à reconnaître les sons de parole et à les utiliser pour comprendre le message.",
      "v": true,
      "x": "Définition du cours."
      },
      {
      "cid": "ch9",
      "s": "Le signal acoustique de la parole est variable et continu.",
      "v": true,
      "x": "Le cerveau le transforme en unités stables."
      },
      {
      "cid": "ch9",
      "s": "Les unités infralexicales sont variables et continues.",
      "v": false,
      "x": "Elles sont abstraites et discrètes."
      },
      {
      "cid": "ch9",
      "s": "Le signal acoustique est transformé en unités infralexicales avant l'accès au lexique.",
      "v": true,
      "x": "Puis identification lexicale."
      },
      {
      "cid": "ch9",
      "s": "L'accès au lexique a lieu avant la transformation du signal en unités infralexicales.",
      "v": false,
      "x": "Ordre inverse."
      },
      {
      "cid": "ch9",
      "s": "L'approche computationnelle de Marr, proposée pour la vision, peut être transposée à la perception de la parole.",
      "v": true,
      "x": "Traitement en étapes, de plus en plus abstrait."
      },
      {
      "cid": "ch9",
      "s": "L'approche computationnelle de la perception a été proposée par Mehler.",
      "v": false,
      "x": "Par Marr, pour la vision."
      },
      {
      "cid": "ch9",
      "s": "Dans la tâche de détection de cible, la cible est le phonème ou la syllabe à détecter.",
      "v": true,
      "x": "On mesure son temps de détection."
      },
      {
      "cid": "ch9",
      "s": "Dans la tâche de détection de cible, la séquence porteuse est le phonème à détecter.",
      "v": false,
      "x": "La séquence porteuse est le mot qui contient la cible."
      },
      {
      "cid": "ch9",
      "s": "Dans la tâche de détection de cible, la séquence porteuse est le mot qui contient la cible.",
      "v": true,
      "x": "Ex. : « palace » pour la cible « pa »."
      },
      {
      "cid": "ch9",
      "s": "Les distracteurs sont des séquences qui ne contiennent pas la cible.",
      "v": true,
      "x": "Ils servent à éviter les réponses automatiques."
      },
      {
      "cid": "ch9",
      "s": "Les distracteurs contiennent la cible, mais à une autre position dans le mot.",
      "v": false,
      "x": "Ils ne la contiennent pas."
      },
      {
      "cid": "ch9",
      "s": "Dans la tâche de détection de cible, on mesure le temps de détection.",
      "v": true,
      "x": "TD."
      },
      {
      "cid": "ch9",
      "s": "Dans la tâche de détection de cible, on mesure le nombre de mots retenus.",
      "v": false,
      "x": "On mesure le temps de détection."
      },
      {
      "cid": "ch9",
      "s": "Dans « palmier », la première syllabe est CVC (pal).",
      "v": true,
      "x": "pal.mier."
      },
      {
      "cid": "ch9",
      "s": "Dans « palmier », la première syllabe est CV (pa).",
      "v": false,
      "x": "C'est « pal » (CVC)."
      },
      {
      "cid": "ch9",
      "s": "Dans « palace », la première syllabe est CV (pa).",
      "v": true,
      "x": "pa.lace."
      },
      {
      "cid": "ch9",
      "s": "Selon l'hypothèse phonémique, la cible courte « pa » est toujours détectée plus vite, dans « palace » comme dans « palmier ».",
      "v": true,
      "x": "Peu importe la syllabe."
      },
      {
      "cid": "ch9",
      "s": "Selon l'hypothèse phonémique, « pa » est détecté plus vite dans « palace » et « pal » plus vite dans « palmier ».",
      "v": false,
      "x": "Ça, c'est la prédiction de l'hypothèse syllabique."
      },
      {
      "cid": "ch9",
      "s": "Selon l'hypothèse syllabique, la détection est plus rapide quand la cible correspond exactement à la première syllabe du mot.",
      "v": true,
      "x": "D'où l'inversion entre palace et palmier."
      },
      {
      "cid": "ch9",
      "s": "Selon l'hypothèse syllabique, une cible courte est toujours détectée plus vite qu'une cible longue.",
      "v": false,
      "x": "Ça, c'est l'hypothèse phonémique."
      },
      {
      "cid": "ch9",
      "s": "Mehler et al. ont observé un effet d'inversion des cibles CV/CVC selon le mot porteur.",
      "v": true,
      "x": "En faveur de l'hypothèse syllabique."
      },
      {
      "cid": "ch9",
      "s": "Les résultats de Mehler et al. vont dans le sens de l'hypothèse phonémique.",
      "v": false,
      "x": "Ils vont dans le sens de l'hypothèse syllabique."
      },
      {
      "cid": "ch9",
      "s": "Cutler, Mehler, Norris et Segui ont croisé la langue maternelle des participants et la langue des mots (français / anglais).",
      "v": true,
      "x": "Comparaison interlangues."
      },
      {
      "cid": "ch9",
      "s": "L'étude palace / palmier est celle de Cutler et al. sur la comparaison des langues.",
      "v": false,
      "x": "Palace / palmier = Mehler et al. ; Cutler et al. = comparaison interlangues."
      },
      {
      "cid": "ch9",
      "s": "Mehler, Dommergues, Frauenfelder et Segui ont comparé des participants francophones et anglophones.",
      "v": false,
      "x": "Ça, c'est l'étude de Cutler et al."
      },
      {
      "cid": "ch9",
      "s": "L'étude de Cutler et al. teste si le découpage en syllabes est universel ou spécifique à la langue.",
      "v": true,
      "x": "Elle dépend de la langue maternelle."
      },
      {
      "cid": "ch9",
      "s": "Les représentations phonémiques sont spécifiques à la langue maternelle, et même à la région où vit la personne.",
      "v": true,
      "x": "Les « cases » de sons stockées."
      },
      {
      "cid": "ch9",
      "s": "Les représentations phonémiques sont universelles : elles sont identiques quelle que soit la langue maternelle.",
      "v": false,
      "x": "Elles sont spécifiques à la langue maternelle."
      },
      {
      "cid": "ch9",
      "s": "Les représentations phonémiques aident à stocker les mots mais peuvent créer des illusions perceptives.",
      "v": true,
      "x": "Voire des surdités phonologiques."
      },
      {
      "cid": "ch9",
      "s": "Les représentations phonologiques sont les « cases » de sons stockées par le cerveau, selon le cours.",
      "v": false,
      "x": "Le cours parle de représentations PHONÉMIQUES (la surdité, elle, est phonologique)."
      },
      {
      "cid": "ch9",
      "s": "La surdité phonologique, c'est ne pas entendre une différence de sons qui n'existe pas dans sa langue maternelle.",
      "v": true,
      "x": "Face à une langue étrangère."
      },
      {
      "cid": "ch9",
      "s": "La surdité phonémique, selon le cours, désigne l'incapacité à entendre une différence de sons absente de sa langue maternelle.",
      "v": false,
      "x": "Le cours parle de surdité PHONOLOGIQUE."
      },
      {
      "cid": "ch9",
      "s": "La perception catégorielle, c'est ne pas entendre une différence de sons qui n'existe pas dans sa langue maternelle.",
      "v": false,
      "x": "Ça, c'est la surdité phonologique."
      },
      {
      "cid": "ch9",
      "s": "La perception catégorielle consiste à percevoir les sons selon nos catégories de phonèmes, indépendamment des petites variations acoustiques.",
      "v": true,
      "x": "On range les sons dans des « cases »."
      },
      {
      "cid": "ch9",
      "s": "La perception catégorielle permet de percevoir finement chaque petite variation acoustique.",
      "v": false,
      "x": "C'est l'inverse : on ignore les petites variations."
      },
      {
      "cid": "ch9",
      "s": "Le feedback perceptif : on s'écoute parler pour ajuster sa production en temps réel.",
      "v": true,
      "x": "Perception → contrôle de la production."
      },
      {
      "cid": "ch9",
      "s": "Le feedback perceptif désigne l'activation du système moteur quand on écoute quelqu'un parler.",
      "v": false,
      "x": "Ça, c'est l'effet modulateur du système moteur (sens inverse)."
      },
      {
      "cid": "ch9",
      "s": "L'effet modulateur du système moteur apparaît notamment quand le signal auditif est dégradé.",
      "v": true,
      "x": "Ou lors d'écoutes attentives."
      },
      {
      "cid": "ch9",
      "s": "L'effet modulateur du système moteur, c'est s'écouter parler pour corriger sa propre production.",
      "v": false,
      "x": "Ça, c'est le feedback perceptif."
      },
      {
      "cid": "ch9",
      "s": "L'effet modulateur du système moteur passe par l'activation des codes articulatoires moteurs au niveau phonémique.",
      "v": true,
      "x": "Production → aide à la perception."
      },
      {
      "cid": "ch9",
      "s": "L'effet modulateur du système moteur intervient lors de tâches à forte charge attentionnelle et en mémoire de travail.",
      "v": true,
      "x": "Transformations mentales de l'information phonologique."
      },
      {
      "cid": "ch9",
      "s": "Production et perception de la parole s'influencent mutuellement.",
      "v": true,
      "x": "Via des boucles de feedback moteur."
      },
      {
      "cid": "ch9",
      "s": "Production et perception de la parole sont deux systèmes totalement indépendants.",
      "v": false,
      "x": "Ils s'influencent mutuellement."
      },
      {"cid": "n7", "s": "La reconnaissance des mots parlés consiste à reconnaître les mots à partir des unités infralexicales.", "v": true, "x": "Définition du cours."},
      {"cid": "n7", "s": "La reconnaissance des mots parlés consiste à passer du signal acoustique aux unités infralexicales.", "v": false, "x": "Ça, c'est la perception de la parole (CM3)."},
      {"cid": "n7", "s": "La perception de la parole va du signal acoustique aux unités infralexicales ; l'identification lexicale va des unités infralexicales au lexique.", "v": true, "x": "Deux étapes successives."},
      {"cid": "n7", "s": "L'identification lexicale précède la perception de la parole.", "v": false, "x": "Ordre inverse : perception, puis identification lexicale."},
      {"cid": "n7", "s": "La première étape de la reconnaissance des mots est l'activation des candidats lexicaux (initial contact).", "v": true, "x": "Étape 1."},
      {"cid": "n7", "s": "La première étape de la reconnaissance des mots est la sélection d'un candidat unique.", "v": false, "x": "La sélection est l'étape 2 ; l'étape 1 est l'activation."},
      {"cid": "n7", "s": "Un candidat lexical est un mot qui pourrait avoir été prononcé par la personne.", "v": true, "x": "Ce n'est qu'un candidat : on n'est pas encore sûr."},
      {"cid": "n7", "s": "La sélection lexicale correspond au moment où il ne reste qu'un seul candidat activé.", "v": true, "x": "C'est le point d'unicité."},
      {"cid": "n7", "s": "La sélection lexicale correspond au moment où l'on accède au sens du mot.", "v": false, "x": "Ça, c'est l'accès lexical, après la reconnaissance."},
      {"cid": "n7", "s": "Le point d'unicité est associé à l'étape de sélection lexicale.", "v": true, "x": "Il marque le candidat unique."},
      {"cid": "n7", "s": "Le point d'unicité est associé à l'étape de reconnaissance du mot (word recognition).", "v": false, "x": "Il est associé à la sélection ; la reconnaissance a les points d'isolation et de reconnaissance."},
      {"cid": "n7", "s": "Les points d'isolation et de reconnaissance sont associés à l'étape de reconnaissance du mot.", "v": true, "x": "Étape 3, mesurée par le gating."},
      {"cid": "n7", "s": "L'expérience de gating permet de repérer le point d'isolation et le point de reconnaissance.", "v": true, "x": "Méthode citée en cours."},
      {"cid": "n7", "s": "L'expérience de gating sert à mesurer le point d'unicité.", "v": false, "x": "Elle sert à repérer les points d'isolation et de reconnaissance."},
      {"cid": "n7", "s": "Le point de reconnaissance arrive avant le point d'isolation.", "v": false, "x": "Isolation ≈ 80 % de certitude, reconnaissance = plus de 80 %."},
      {"cid": "n7", "s": "Lors de la reconnaissance du mot, on est sûr que c'est ce mot-là et pas un autre.", "v": true, "x": "C'est ce qui la distingue de la sélection."},
      {"cid": "n7", "s": "L'accès lexical a lieu après la reconnaissance du mot.", "v": true, "x": "Il vient en dernier."},
      {"cid": "n7", "s": "L'accès lexical donne accès aux informations phonologiques, sémantiques, syntaxiques et pragmatiques du mot.", "v": true, "x": "Toutes les infos du mot."},
      {"cid": "n7", "s": "L'accès lexical donne seulement accès au sens du mot.", "v": false, "x": "À toutes ses informations, pas seulement au sens."},
      {"cid": "n7", "s": "Savoir qu'un mot est masculin ou féminin fait partie des informations disponibles lors de l'accès lexical.", "v": true, "x": "Information syntaxique."},
      {"cid": "n7", "s": "L'activation et la sélection des candidats lexicaux sont des processus inconscients.", "v": true, "x": "On ne peut pas les verbaliser."},
      {"cid": "n7", "s": "On a conscience des candidats lexicaux dès leur activation.", "v": false, "x": "La conscience n'arrive qu'au passage reconnaissance → accès lexical."},
      {"cid": "n7", "s": "L'identification d'un mot implique deux processus fondamentaux : l'activation et la sélection.", "v": true, "x": "Activation de multiples candidats, sélection du meilleur."},
      {"cid": "n7", "s": "L'identification d'un mot implique deux processus fondamentaux : l'appariement et l'alignement.", "v": false, "x": "Ceux-là sont les deux processus dont dépend l'activation."},
      {"cid": "n7", "s": "L'activation des candidats lexicaux dépend de deux processus : l'appariement et l'alignement.", "v": true, "x": "Les deux sous-processus de l'activation."},
      {"cid": "n7", "s": "La sélection des candidats dépend de l'appariement et de l'alignement.", "v": false, "x": "C'est l'activation qui en dépend."},
      {"cid": "n7", "s": "L'appariement consiste à apparier les représentations infralexicales aux représentations lexicales.", "v": true, "x": "Phonèmes ↔ mots du lexique mental."},
      {"cid": "n7", "s": "L'appariement se fait séquentiellement, du début à la fin du mot.", "v": true, "x": "Les sons arrivent un par un."},
      {"cid": "n7", "s": "L'appariement se fait en même temps sur tous les phonèmes du mot.", "v": false, "x": "Il est séquentiel."},
      {"cid": "n7", "s": "L'appariement se fait de la fin vers le début du mot.", "v": false, "x": "Du début à la fin."},
      {"cid": "n7", "s": "Dans l'alignement positionnel, on active les mots appariés avec le début des mots (premiers phonèmes ou première syllabe).", "v": true, "x": "Position initiale."},
      {"cid": "n7", "s": "Dans l'alignement positionnel, on active tous les mots qui contiennent le phonème, quelle que soit sa position.", "v": false, "x": "Ça, c'est l'alignement exhaustif."},
      {"cid": "n7", "s": "Dans l'alignement exhaustif, en entendant /a/, on active tous les mots qui contiennent /a/, quelle que soit sa position.", "v": true, "x": "Toutes les positions."},
      {"cid": "n7", "s": "Dans l'alignement exhaustif, en entendant /a/, on active seulement les mots qui commencent par /a/.", "v": false, "x": "Ça, c'est l'alignement positionnel."},
      {"cid": "n7", "s": "L'alignement exhaustif active plus de candidats que l'alignement positionnel.", "v": true, "x": "Toutes les positions → beaucoup plus de mots."},
      {"cid": "n7", "s": "L'alignement positionnel active plus de candidats que l'alignement exhaustif.", "v": false, "x": "C'est l'inverse."},
      {"cid": "n7", "s": "Alignement positionnel et alignement initial sont des synonymes.", "v": true, "x": "Deux termes pour la même chose."},
      {"cid": "n7", "s": "L'alignement initial est un synonyme de l'alignement exhaustif.", "v": false, "x": "C'est un synonyme de l'alignement positionnel."},
      {"cid": "n7", "s": "Pour « car », après /k/ /a/ /R/, « cap » et « cam » voient leur activation diminuer.", "v": true, "x": "Ils ne s'apparient plus avec /R/."},
      {"cid": "n7", "s": "Pour « car », « carte » est sélectionné car il contient les trois phonèmes /k/ /a/ /R/.", "v": false, "x": "« car » est sélectionné : aucun son n'arrive après /R/."},
      {"cid": "n7", "s": "La désactivation est une baisse passive de l'activation, sans coût supplémentaire.", "v": true, "x": "Elle se produit quand l'appariement s'arrête."},
      {"cid": "n7", "s": "La désactivation est un processus actif et coûteux cognitivement.", "v": false, "x": "Ça, c'est l'inhibition."},
      {"cid": "n7", "s": "L'inhibition est un processus actif, coûteux cognitivement.", "v": true, "x": "Elle demande une énergie supplémentaire."},
      {"cid": "n7", "s": "L'inhibition est une simple diminution passive de l'activation.", "v": false, "x": "Ça, c'est la désactivation."},
      {"cid": "n7", "s": "Dans le modèle de la Cohorte, la cohorte désigne l'ensemble des candidats lexicaux activés.", "v": true, "x": "D'où le nom du modèle."},
      {"cid": "n7", "s": "Dans le modèle de la Cohorte, la cohorte désigne le mot finalement reconnu.", "v": false, "x": "C'est l'ensemble des candidats activés."},
      {"cid": "n7", "s": "Le modèle de la Cohorte est le premier modèle proposé pour la reconnaissance des mots parlés.", "v": true, "x": "TRACE vient après."},
      {"cid": "n7", "s": "Le modèle TRACE est antérieur au modèle de la Cohorte.", "v": false, "x": "La Cohorte est le premier ; TRACE a été proposé pour corriger sa limite."},
      {"cid": "n7", "s": "Le modèle de la Cohorte comporte deux phases : activation des candidats, puis désactivation des candidats incompatibles.", "v": true, "x": "Établissement puis réduction de la cohorte."},
      {"cid": "n7", "s": "Le modèle de la Cohorte comporte deux phases : activation, puis inhibition latérale des candidats.", "v": false, "x": "Dans la Cohorte, c'est de la désactivation ; l'inhibition latérale, c'est TRACE."},
      {"cid": "n7", "s": "Dans le modèle de la Cohorte, les candidats sont activés très tôt, dès les premières millisecondes du mot.", "v": true, "x": "Activation très précoce."},
      {"cid": "n7", "s": "Dans le modèle de la Cohorte, le système active le moins de candidats possible pour réduire le coût cognitif.", "v": false, "x": "Il active le plus possible, pour avoir plus de chances d'avoir le bon mot."},
      {"cid": "n7", "s": "Le modèle de la Cohorte repose sur un alignement positionnel.", "v": true, "x": "Seuls les mots qui commencent pareil sont activés."},
      {"cid": "n7", "s": "Le modèle de la Cohorte repose sur un alignement exhaustif.", "v": false, "x": "C'est TRACE ; la Cohorte est positionnelle."},
      {"cid": "n7", "s": "Le point d'unicité est le phonème à partir duquel il ne reste qu'un seul candidat.", "v": true, "x": "Définition."},
      {"cid": "n7", "s": "Pour « éléphant », le point d'unicité est le /f/.", "v": true, "x": "4e phonème : il ne reste plus qu'éléphant."},
      {"cid": "n7", "s": "Pour « éléphant », le point d'unicité est le premier /e/.", "v": false, "x": "Avec /e/, environ 170 mots sont encore activés."},
      {"cid": "n7", "s": "Plus le point d'unicité arrive tôt dans le mot, plus le mot est reconnu rapidement.", "v": true, "x": "Moins de phonèmes à attendre."},
      {"cid": "n7", "s": "Plus le point d'unicité arrive tard dans le mot, plus le mot est reconnu rapidement.", "v": false, "x": "C'est l'inverse."},
      {"cid": "n7", "s": "Les mots peu fréquents sont souvent longs et ont un point d'unicité tardif.", "v": true, "x": "Dit en cours."},
      {"cid": "n7", "s": "La notion de point d'unicité a été proposée par le modèle de la Cohorte.", "v": true, "x": "C'est un de ses apports."},
      {"cid": "n7", "s": "La notion de point d'unicité a été proposée par le modèle TRACE.", "v": false, "x": "Par le modèle de la Cohorte."},
      {"cid": "n7", "s": "Le calcul du point d'unicité suppose de connaître le mot : il dépend du vocabulaire de la personne.", "v": true, "x": "On le calcule à partir d'un vocabulaire moyen."},
      {"cid": "n7", "s": "Dans le modèle de la Cohorte, la fréquence des mots influence la phase d'activation.", "v": true, "x": "Un mot fréquent est plus activé."},
      {"cid": "n7", "s": "Dans le modèle de la Cohorte, la fréquence influence surtout la sélection du candidat.", "v": false, "x": "Elle joue sur l'activation ; c'est le contexte qui joue sur la sélection."},
      {"cid": "n7", "s": "Dans le modèle de la Cohorte, le contexte peut influencer la sélection du candidat.", "v": true, "x": "Le sens général aide à choisir."},
      {"cid": "n7", "s": "Dans le modèle de la Cohorte, le contexte influence l'activation des candidats.", "v": false, "x": "Il influence la sélection."},
      {"cid": "n7", "s": "Un mot familier est activé plus fortement qu'un mot rare.", "v": true, "x": "Effet de fréquence."},
      {"cid": "n7", "s": "Un mot rare est reconnu plus vite qu'un mot fréquent.", "v": false, "x": "Il est reconnu plus lentement."},
      {"cid": "n7", "s": "Plus un mot a de voisins phonologiques, plus il est difficile à isoler.", "v": true, "x": "Densité des voisins phonologiques."},
      {"cid": "n7", "s": "Plus un mot a de voisins phonologiques, plus il est reconnu rapidement.", "v": false, "x": "Plus lentement : il est plus dur à isoler."},
      {"cid": "n7", "s": "Un mot est encore plus long à reconnaître si un de ses voisins phonologiques est plus fréquent que lui.", "v": true, "x": "La fréquence des voisins compte aussi."},
      {"cid": "n7", "s": "Les voisins phonologiques sont des mots qui partagent des phonèmes avec le mot entendu.", "v": true, "x": "Similarité phonologique."},
      {"cid": "n7", "s": "Les voisins phonologiques sont des mots qui ont un sens proche du mot entendu.", "v": false, "x": "Ils partagent des phonèmes, pas le sens."},
      {"cid": "n7", "s": "L'étude bench / bed / bell / lobster mesure les mouvements oculaires.", "v": true, "x": "Pas de réponse sur une touche."},
      {"cid": "n7", "s": "Mesurer les mouvements oculaires permet d'observer le traitement avant toute prise de décision du participant.", "v": true, "x": "Mesure plus fine dans le temps."},
      {"cid": "n7", "s": "Dans l'étude bench / bed / bell / lobster, on mesure le temps de réponse sur une touche.", "v": false, "x": "On mesure les fixations du regard."},
      {"cid": "n7", "s": "Dans cette étude, « bench » est la cible.", "v": true, "x": "Le mot entendu."},
      {"cid": "n7", "s": "Dans cette étude, « bed » est le compétiteur de basse fréquence.", "v": false, "x": "« bed » est le compétiteur de HAUTE fréquence ; « bell » est celui de basse fréquence."},
      {"cid": "n7", "s": "Dans cette étude, « bell » est le compétiteur de basse fréquence.", "v": true, "x": "Même début, mot plus rare."},
      {"cid": "n7", "s": "Dans cette étude, « lobster » est un compétiteur.", "v": false, "x": "C'est le distracteur."},
      {"cid": "n7", "s": "« lobster » contient /b/, mais pas en début de mot.", "v": true, "x": "C'est pour ça qu'il sert de distracteur."},
      {"cid": "n7", "s": "Au début du mot, les participants regardent autant la cible que les compétiteurs.", "v": true, "x": "Ils sont tous activés."},
      {"cid": "n7", "s": "Le compétiteur de haute fréquence est plus regardé que le compétiteur de basse fréquence.", "v": true, "x": "Effet de fréquence sur l'activation."},
      {"cid": "n7", "s": "Le compétiteur de basse fréquence est plus regardé que celui de haute fréquence.", "v": false, "x": "C'est l'inverse."},
      {"cid": "n7", "s": "Le distracteur est très peu regardé, ce qui va dans le sens de l'alignement positionnel.", "v": true, "x": "Son /b/ n'est pas au début : il n'est pas activé."},
      {"cid": "n7", "s": "Le distracteur est autant regardé que les compétiteurs, ce qui montre un alignement exhaustif.", "v": false, "x": "Il est très peu regardé → alignement positionnel."},
      {"cid": "n7", "s": "Les résultats de cette étude sont en faveur du modèle de la Cohorte.", "v": true, "x": "Fréquence + alignement positionnel."},
      {"cid": "n7", "s": "Les résultats de cette étude sont en faveur du modèle TRACE.", "v": false, "x": "Ils sont en faveur de la Cohorte (alignement positionnel)."},
      {"cid": "n7", "s": "Un avantage du modèle de la Cohorte : il est le premier à tenir compte de la temporalité du signal de parole.", "v": true, "x": "Avantage n°1."},
      {"cid": "n7", "s": "Un avantage du modèle de la Cohorte : il permet des prédictions précises du temps de reconnaissance d'un mot.", "v": true, "x": "Avantage n°2."},
      {"cid": "n7", "s": "Dans le modèle de la Cohorte, un mot est reconnu quand il reste l'unique candidat de la cohorte.", "v": true, "x": "D'où les prédictions de temps."},
      {"cid": "n7", "s": "Le modèle de la Cohorte est peu adapté à la parole continue.", "v": true, "x": "C'est son inconvénient."},
      {"cid": "n7", "s": "Le modèle de la Cohorte est particulièrement adapté à la parole continue.", "v": false, "x": "C'est justement sa limite."},
      {"cid": "n7", "s": "Dans la parole continue, les frontières entre les mots ne sont pas évidentes à entendre.", "v": true, "x": "D'où la difficulté pour la Cohorte."},
      {"cid": "n7", "s": "Le modèle TRACE a été proposé pour rendre compte de la reconnaissance des mots dans la parole continue.", "v": true, "x": "Réponse à la limite de la Cohorte."},
      {"cid": "n7", "s": "TRACE est un modèle interactif et connexionniste, implémenté dans un programme informatique.", "v": true, "x": "Ses trois caractéristiques."},
      {"cid": "n7", "s": "TRACE est un modèle purement ascendant (bottom-up).", "v": false, "x": "Il est interactif : ascendant ET descendant."},
      {"cid": "n7", "s": "TRACE comporte trois niveaux de représentation : traits, phonèmes et mots.", "v": true, "x": "Un niveau de plus que la Cohorte : les traits."},
      {"cid": "n7", "s": "TRACE comporte deux niveaux de représentation : phonèmes et mots.", "v": false, "x": "Trois : traits, phonèmes, mots."},
      {"cid": "n7", "s": "Dans TRACE, les niveaux de représentation sont : phonèmes, syllabes et mots.", "v": false, "x": "Traits, phonèmes et mots."},
      {"cid": "n7", "s": "Un traitement bottom-up va des traits vers les mots.", "v": true, "x": "De bas en haut = ascendant."},
      {"cid": "n7", "s": "Un traitement top-down va des traits vers les mots.", "v": false, "x": "Ça, c'est bottom-up ; top-down va des mots vers les traits."},
      {"cid": "n7", "s": "Un traitement top-down va des mots vers les niveaux inférieurs.", "v": true, "x": "De haut en bas = descendant."},
      {"cid": "n7", "s": "Un modèle qui combine traitement bottom-up et top-down est dit interactif.", "v": true, "x": "Définition donnée en cours."},
      {"cid": "n7", "s": "Dans TRACE, les connexions excitatrices relient des niveaux de représentation différents.", "v": true, "x": "Entre niveaux."},
      {"cid": "n7", "s": "Dans TRACE, les connexions excitatrices relient des unités d'un même niveau.", "v": false, "x": "À l'intérieur d'un même niveau, ce sont des connexions inhibitrices."},
      {"cid": "n7", "s": "Dans TRACE, les connexions inhibitrices se font à l'intérieur d'un même niveau de représentation.", "v": true, "x": "Inhibition latérale."},
      {"cid": "n7", "s": "Dans TRACE, les connexions inhibitrices se font entre niveaux différents.", "v": false, "x": "Elles restent à l'intérieur d'un même niveau."},
      {"cid": "n7", "s": "Dans TRACE, un mot activé peut inhiber d'autres mots.", "v": true, "x": "Inhibition au même niveau."},
      {"cid": "n7", "s": "Dans TRACE, un trait activé peut inhiber des mots.", "v": false, "x": "L'inhibition reste au même niveau : un trait n'inhibe que des traits."},
      {"cid": "n7", "s": "Dans TRACE, le flux latéral correspond à de l'inhibition, pas à de l'activation.", "v": true, "x": "Latéral = inhibition."},
      {"cid": "n7", "s": "Dans TRACE, le flux latéral correspond à de l'activation entre mots.", "v": false, "x": "C'est de l'inhibition."},
      {"cid": "n7", "s": "Les connexions excitatrices accroissent l'activation ; les connexions inhibitrices la diminuent.", "v": true, "x": "Définitions."},
      {"cid": "n7", "s": "TRACE repose sur un alignement exhaustif.", "v": true, "x": "Toutes les positions."},
      {"cid": "n7", "s": "TRACE repose sur un alignement positionnel.", "v": false, "x": "C'est la Cohorte ; TRACE est exhaustif."},
      {"cid": "n7", "s": "Dans TRACE, c'est l'inhibition qui permet de réduire le très grand nombre de candidats activés.", "v": true, "x": "Nécessaire à cause de l'alignement exhaustif."},
      {"cid": "n7", "s": "Dans TRACE, les candidats sont réduits par simple désactivation.", "v": false, "x": "Par inhibition (latérale)."},
      {"cid": "n7", "s": "Activer beaucoup de candidats augmente les chances d'activer le bon mot.", "v": true, "x": "Avantage malgré le coût."},
      {"cid": "n7", "s": "Réactiver de nombreux mots permet de renforcer les connaissances déjà en mémoire.", "v": true, "x": "Une forme de réapprentissage régulier."},
      {"cid": "n7", "s": "Cohorte et TRACE sont tous deux des modèles d'activation interactive.", "v": true, "x": "Similarité."},
      {"cid": "n7", "s": "Dans la Cohorte comme dans TRACE, un ensemble de candidats est activé en parallèle.", "v": true, "x": "Similarité."},
      {"cid": "n7", "s": "La Cohorte et TRACE divergent sur l'activation en parallèle des candidats.", "v": false, "x": "C'est une similarité, pas une divergence."},
      {"cid": "n7", "s": "Les inhibitions latérales à chaque niveau sont une divergence entre TRACE et la Cohorte.", "v": true, "x": "Propres à TRACE."},
      {"cid": "n7", "s": "Les connexions excitatrices ascendantes et descendantes sont une spécificité de TRACE par rapport à la Cohorte.", "v": true, "x": "Divergence citée."},
      {"cid": "n7", "s": "Quand le signal est clair et le début du mot facile à repérer, le fonctionnement ressemble au modèle de la Cohorte.", "v": true, "x": "Les deux modèles rendent compte de situations différentes."},
      {"cid": "n7", "s": "En parole continue, le système fonctionne plutôt selon le modèle de la Cohorte.", "v": false, "x": "En parole continue, on bascule vers TRACE."},
      {"cid": "n7", "s": "Selon le cours, le modèle de la Cohorte est faux et doit être remplacé par TRACE.", "v": false, "x": "Les deux décrivent des situations différentes."},
      {"cid": "n7", "s": "La compréhension du langage consiste à combiner les analyses sémantique, syntaxique et pragmatique pour interpréter l'énoncé.", "v": true, "x": "Définition."},
      {"cid": "n7", "s": "La compréhension du langage repose uniquement sur l'analyse sémantique des mots.", "v": false, "x": "Sémantique + syntaxique + pragmatique."},
      {"cid": "n7", "s": "La compréhension du langage intervient après la reconnaissance des mots.", "v": true, "x": "On combine ensuite les informations des mots."},
      {"cid": "n7", "s": "La compréhension du langage consiste à reconnaître les mots à partir des phonèmes.", "v": false, "x": "Ça, c'est la reconnaissance des mots."},
      {"cid": "ch9", "s": "Chez des participants francophones, l'effet syllabique apparaît aussi avec des mots anglais.", "v": true, "x": "Même pattern en français et en anglais."},
      {"cid": "ch9", "s": "Chez des participants anglophones, on retrouve l'effet syllabique avec des mots français.", "v": false, "x": "Aucun effet syllabique chez les anglophones, ni en anglais ni en français."},
      {"cid": "ch9", "s": "Les représentations phonémiques sont utilisées dans toutes les langues ; la syllabe n'est utilisée qu'en plus, dans certaines langues comme le français.", "v": true, "x": "Résumé de fin du CM3."},
      {"cid": "ch9", "s": "En français, on utilise toujours la syllabe pour segmenter la parole.", "v": false, "x": "Même en français, on utilise surtout les phonèmes ; la syllabe seulement pour certains mots."}
      ],
  },
  "jys3ygz": {
    title: "Neurosciences fonctionnelles",
    fmt: "neuro", n: 32, mins: 120, perChap: 8, chapMins: 30,
    items: [
      {"cid": "n2", "s": "Concernant les photorécepteurs, laquelle des propositions suivantes est vraie ?", "o": ["Les bâtonnets contiennent trois formes de photopigment.", "Les cônes sont concentrés au centre de la rétine.", "Les bâtonnets assurent une vision précise et colorée.", "Les cônes sont plus nombreux que les bâtonnets."], "c": 1, "t": 0, "x": "Bâtonnets : un seul photopigment (rhodopsine) ; cônes concentrés au centre."},
      {"cid": "n2", "s": "Complétez la phrase suivante : en vision scotopique…", "o": ["seuls les cônes sont actifs.", "les cônes et les bâtonnets sont actifs.", "seuls les bâtonnets sont actifs.", "les bâtonnets sont saturés."], "c": 2, "t": 0, "x": "Scotopique = faible éclairage = bâtonnets seuls."},
      {"cid": "n2", "s": "Soit les deux propositions suivantes :\n1) À l'obscurité, le photorécepteur est dépolarisé et libère du glutamate en continu.\n2) À la lumière, la chute du GMPc ouvre les canaux cationiques.", "o": ["si les deux propositions sont fausses.", "si seule 2 est vraie.", "si seule 1 est vraie.", "si les deux propositions sont vraies."], "c": 2, "t": 3, "x": "1 vraie ; 2 fausse : la chute du GMPc FERME les canaux → hyperpolarisation.", "fix": true},
      {"cid": "n2", "s": "Concernant la rétine, laquelle des propositions suivantes est fausse ?", "o": ["Les cellules bipolaires produisent des potentiels gradués.", "Les cellules horizontales relient photorécepteurs et bipolaires.", "Les cellules amacrines relient bipolaires et ganglionnaires.", "Les photorécepteurs produisent des potentiels d'action."], "c": 3, "t": 0, "x": "Seules les cellules ganglionnaires produisent des potentiels d'action."},
      {"cid": "n2", "s": "Soit l'énoncé suivant : « Au centre de la rétine, la convergence est forte, / ce qui donne une sensibilité maximale à la lumière, / grâce aux nombreux bâtonnets de la fovéa. »", "o": ["si l'énoncé comporte deux erreurs.", "si l'énoncé ne comporte aucune erreur.", "si l'énoncé comporte une erreur.", "si l'énoncé comporte trois erreurs."], "c": 3, "t": 2, "x": "Au centre : convergence faible, résolution maximale, surtout des cônes. Trois erreurs.", "fix": true},
      {"cid": "n2", "s": "Complétez la phrase suivante : lors de l'adaptation à l'obscurité, la phase lente de 20 à 30 minutes est due…", "o": ["aux bâtonnets.", "aux cônes.", "aux cellules ganglionnaires.", "au cristallin."], "c": 0, "t": 1, "x": "Phase rapide = cônes ; phase lente = bâtonnets."},
      {"cid": "n2", "s": "Concernant les voies parvocellulaire et magnocellulaire, laquelle des propositions suivantes est vraie ?", "o": ["La voie P détecte surtout les mouvements rapides.", "La voie M est sensible à la couleur et aux contours fins.", "La voie P prédomine en vision centrale.", "La voie M code les hautes fréquences spatiales."], "c": 2, "t": 0, "x": "P = détails, couleur, vision centrale ; M = mouvement, variations de lumière."},
      {"cid": "n2", "s": "Soit les propositions suivantes :\n1) Un carré gris paraît plus foncé sur fond blanc\nCAR\n2) un pourtour très stimulé produit une forte inhibition latérale.", "o": ["si les deux sont vraies, sans relation de cause à effet.", "si seule 2 est vraie.", "si les deux sont vraies, avec une relation de cause à effet.", "si seule 1 est vraie."], "c": 2, "t": 0, "x": "Les deux sont vraies et la 2 explique la 1.", "fix": true},
      {"cid": "n2", "s": "Concernant le champ récepteur centre-pourtour des cellules bipolaires, laquelle des propositions suivantes est vraie ?", "o": ["Le pourtour reçoit l'information directement des photorécepteurs.", "Ce qui stimule le centre stimule aussi le pourtour.", "La distinction ON/OFF dépend de l'organisation centre-pourtour.", "Le pourtour reçoit l'information via les cellules horizontales."], "c": 3, "t": 0, "x": "Centre : directement ; pourtour : via les cellules horizontales. ON/OFF et centre-pourtour sont indépendants."},
      {"cid": "n2", "s": "Complétez la phrase suivante : la rétinotopie correspond au codage…", "o": ["de la localisation.", "de la couleur.", "de l'intensité lumineuse.", "du mouvement."], "c": 0, "t": 1, "x": "Couleur = trichromatie ; intensité = nombre de PA."},
      {"cid": "n2", "s": "Concernant la phototransduction, laquelle des propositions suivantes est fausse ?", "o": ["Le chromophore absorbe la lumière.", "L'opsine règle l'absorption sur une zone du spectre.", "La transducine active la phosphodiestérase.", "La lumière augmente la libération de glutamate."], "c": 3, "t": 1, "x": "La lumière DIMINUE la libération de glutamate (hyperpolarisation)."},
      {"cid": "n2", "s": "Soit les deux propositions suivantes :\n1) Les cellules à opposition jaune/bleu reçoivent l'information des trois types de cônes.\n2) Les cellules ganglionnaires transmettent l'intensité absolue de chaque point.", "o": ["si les deux propositions sont fausses.", "si seule 2 est vraie.", "si seule 1 est vraie.", "si les deux propositions sont vraies."], "c": 2, "t": 3, "x": "1 vraie ; 2 fausse : elles font ressortir contrastes et changements.", "fix": true},
      {"cid": "nv2", "s": "Concernant le chiasma optique, laquelle des propositions suivantes est vraie ?", "o": ["Les fibres de l'hémirétine temporale se croisent.", "Toutes les fibres du nerf optique se croisent.", "Les fibres de l'hémirétine nasale se croisent.", "Aucune fibre ne se croise chez l'humain."], "c": 2, "t": 0, "x": "Seules les fibres nasales décussent."},
      {"cid": "nv2", "s": "Complétez la phrase suivante : une lésion du nerf optique gauche entraîne…", "o": ["la perte de tout le champ visuel gauche.", "une cécité monoculaire de l'œil gauche.", "la perte de tout le champ visuel droit.", "une agnosie visuelle."], "c": 1, "t": 0, "x": "Le champ gauche reste vu par l'œil droit : seul le croissant temporal gauche est perdu."},
      {"cid": "nv2", "s": "Concernant le corps genouillé latéral, laquelle des propositions suivantes est fausse ?", "o": ["Il appartient à la partie dorsale du thalamus.", "Il est organisé en six couches.", "Il respecte la rétinotopie.", "C'est un relais purement passif."], "c": 3, "t": 1, "x": "Il reçoit des rétroactions de V1 : il sélectionne et met en forme l'info."},
      {"cid": "nv2", "s": "Complétez la phrase suivante : les couches 1 et 2 du CGL sont…", "o": ["parvocellulaires.", "koniocellulaires.", "magnocellulaires.", "interlaminaires."], "c": 2, "t": 0, "x": "1-2 magno ; 3-6 parvo ; konio entre les couches."},
      {"cid": "nv2", "s": "Soit l'énoncé suivant : « La voie koniocellulaire part des cellules ganglionnaires gamma, / transite par les zones interlaminaires du CGL / et se termine dans les couches II et III de V1. »", "o": ["si l'énoncé comporte deux erreurs.", "si l'énoncé ne comporte aucune erreur.", "si l'énoncé comporte une erreur.", "si l'énoncé comporte trois erreurs."], "c": 1, "t": 2, "x": "Énoncé exact : aucune erreur (la diapo erronée disait couches 1 à 4).", "fix": true},
      {"cid": "nv2", "s": "Concernant les voies visuelles secondaires, laquelle des propositions suivantes est vraie ?", "o": ["La voie rétino-tectale règle le diamètre de la pupille.", "La voie rétino-hypothalamique gère les rythmes circadiens.", "La voie rétino-prétectale oriente les yeux et la tête vers le stimulus.", "La voie rétino-tectale passe par le CGL."], "c": 1, "t": 0, "x": "Tectale = orientation ; prétectale = réflexe pupillaire ; hypothalamique = rythmes."},
      {"cid": "nv2", "s": "Soit les propositions suivantes :\n1) Une personne avec une cécité corticale peut esquiver une gifle\nCAR\n2) le colliculus supérieur détecte encore les stimuli en mouvement.", "o": ["si les deux sont vraies, sans relation de cause à effet.", "si seule 2 est vraie.", "si les deux sont vraies, avec une relation de cause à effet.", "si seule 1 est vraie."], "c": 2, "t": 0, "x": "Les deux sont vraies et la 2 explique la 1.", "fix": true},
      {"cid": "nv2", "s": "Concernant V1, laquelle des propositions suivantes est fausse ?", "o": ["V1 correspond à l'aire 17 de Brodmann.", "V1 se situe le long de la scissure calcarine.", "La couche IV de V1 est la couche réceptrice.", "V1 se situe dans le lobe pariétal."], "c": 3, "t": 0, "x": "V1 est dans le lobe occipital."},
      {"cid": "nv2", "s": "Complétez la phrase suivante : dans l'expérience de Hubel et Wiesel, le neurone enregistré décharge au maximum pour une barre…", "o": ["horizontale.", "verticale.", "oblique.", "de n'importe quelle orientation."], "c": 1, "t": 0, "x": "Sélectivité à l'orientation : décharge maximale pour sa préférence (ici verticale)."},
      {"cid": "nv2", "s": "Soit les deux propositions suivantes :\n1) Une lésion de la voie magnocellulaire altère surtout la perception du mouvement.\n2) Une lésion de la voie parvocellulaire altère surtout l'acuité et la couleur.", "o": ["si les deux propositions sont fausses.", "si seule 2 est vraie.", "si seule 1 est vraie.", "si les deux propositions sont vraies."], "c": 3, "t": 2, "x": "Les deux sont vraies (tendances, pas des dissociations parfaites).", "fix": true},
      {"cid": "nv2", "s": "Concernant les voies extrastriées, laquelle des propositions suivantes est vraie ?", "o": ["La voie dorsale passe par V4 vers le lobe temporal.", "La voie ventrale passe par MT vers le lobe pariétal.", "La voie ventrale traite surtout les formes et les objets.", "La voie dorsale reçoit surtout les afférences parvocellulaires."], "c": 2, "t": 0, "x": "Ventrale : V4, temporal, formes ; dorsale : MT, pariétal, mouvement, surtout magno."},
      {"cid": "nv2", "s": "Complétez la phrase suivante : une lésion de la voie ventrale entraîne…", "o": ["une ataxie optique.", "une cécité monoculaire.", "une agnosie visuelle.", "une perte du réflexe pupillaire."], "c": 2, "t": 0, "x": "Ventrale → agnosie ; dorsale → ataxie optique."},
      {"cid": "nv2", "s": "Concernant l'aire MT, laquelle des propositions suivantes est fausse ?", "o": ["Ses neurones sont sélectifs à la direction du déplacement.", "Elle appartient à la voie dorsale.", "Sa lésion gêne pour verser le thé dans une tasse.", "Ses neurones ignorent exclusivement la couleur."], "c": 3, "t": 1, "x": "Le prof : se méfier de « exclusivement », c'est toujours « préférentiellement »."},
      {"cid": "ch1", "s": "Concernant les types de muscles, laquelle des propositions suivantes est vraie ?", "o": ["Les muscles lisses sont sous contrôle volontaire.", "Le myocarde se contracte grâce à des cellules pacemakers.", "Les muscles squelettiques sont contrôlés par le système nerveux autonome.", "Les muscles lisses se contractent rapidement."], "c": 1, "t": 0, "x": "Lisses et cardiaque : involontaires (SNA) ; squelettiques : volontaires."},
      {"cid": "ch1", "s": "Complétez la phrase suivante : les fibres musculaires rapides sont aussi appelées…", "o": ["toniques, rouges ou lentes.", "tonico-phasiques ou FR.", "phasiques, blanches ou FF.", "lentes et résistantes."], "c": 2, "t": 0, "x": "Rapides = phasiques, blanches, FF."},
      {"cid": "ch1", "s": "Soit les deux propositions suivantes :\n1) Dans une contraction isométrique, la longueur du muscle reste constante.\n2) Dans une contraction excentrique, le muscle se raccourcit.", "o": ["si les deux propositions sont fausses.", "si seule 2 est vraie.", "si seule 1 est vraie.", "si les deux propositions sont vraies."], "c": 2, "t": 3, "x": "1 vraie ; 2 fausse : excentrique = étirement ; concentrique = raccourcissement.", "fix": true},
      {"cid": "ch1", "s": "Concernant les muscles agonistes et antagonistes, laquelle des propositions suivantes est fausse ?", "o": ["Lors de la flexion du coude, le biceps est agoniste.", "L'allongement d'un muscle résulte d'un ordre moteur spécifique.", "Les rôles s'inversent quand le mouvement s'inverse.", "Seuls deux ordres moteurs existent : contracter le muscle ou l'inhiber."], "c": 1, "t": 0, "x": "Aucun ordre moteur n'induit l'allongement : c'est la contraction de l'antagoniste qui l'étire."},
      {"cid": "ch1", "s": "Complétez la phrase suivante : au cours des mouvements rapides, les muscles antagonistes…", "o": ["restent totalement inactifs.", "jouent un rôle modérateur sur les agonistes.", "se contractent toujours avant les muscles agonistes.", "empêchent tout mouvement."], "c": 1, "t": 0, "x": "Ils contrôlent vitesse, amplitude et précision."},
      {"cid": "ch1", "s": "Soit l'énoncé suivant : « La taille de l'unité motrice est proportionnelle à la précision du mouvement : / les muscles de l'œil ont près de 2000 fibres par motoneurone, / et le quadriceps seulement 3 à 4. »", "o": ["si l'énoncé comporte deux erreurs.", "si l'énoncé ne comporte aucune erreur.", "si l'énoncé comporte une erreur.", "si l'énoncé comporte trois erreurs."], "c": 3, "t": 2, "x": "Inversement proportionnelle ; œil = 3-4 fibres ; quadriceps ≈ 2000. Trois erreurs.", "fix": true},
      {"cid": "ch1", "s": "Concernant la jonction neuromusculaire, laquelle des propositions suivantes est vraie ?", "o": ["Le neurotransmetteur libéré est la dopamine.", "L'ACh se fixe sur des récepteurs muscariniques.", "L'ACh se fixe sur des récepteurs nicotiniques.", "Le potentiel de plaque motrice est inhibiteur."], "c": 2, "t": 1, "x": "ACh → récepteurs nicotiniques → PPM (dépolarisation)."},
      {"cid": "ch1", "s": "Soit les propositions suivantes :\n1) Le curare provoque une paralysie\nCAR\n2) le curare empêche l'ACh d'agir sur ses récepteurs.", "o": ["si les deux sont vraies, sans relation de cause à effet.", "si seule 2 est vraie.", "si les deux sont vraies, avec une relation de cause à effet.", "si seule 1 est vraie."], "c": 2, "t": 0, "x": "Les deux sont vraies et la 2 explique la 1.", "fix": true},
      {"cid": "ch1", "s": "Concernant la contraction, laquelle des propositions suivantes est fausse ?", "o": ["Le Ca²⁺ est stocké dans le réticulum sarcoplasmique.", "Les tubules transverses amènent le signal au cœur de la fibre.", "Les têtes de myosine tirent l'actine vers le centre du sarcomère.", "Pendant la contraction, la bande A rétrécit."], "c": 3, "t": 0, "x": "Les bandes H et I rétrécissent ; la bande A reste identique."},
      {"cid": "ch1", "s": "Complétez la phrase suivante : la relaxation musculaire survient lorsque…", "o": ["le Ca²⁺ est recapté dans le réticulum sarcoplasmique.", "le Ca²⁺ est libéré dans le sarcoplasme.", "l'acétylcholine se fixe sur la plaque motrice de la fibre.", "les ponts actine-myosine se multiplient."], "c": 0, "t": 1, "x": "Fin de l'excitation → Ca²⁺ recapté → relaxation."},
      {"cid": "ch1", "s": "Soit les deux propositions suivantes :\n1) Une fibre musculaire contient de nombreux noyaux.\n2) Un sarcomère s'étend d'une strie Z à une autre.", "o": ["si les deux propositions sont fausses.", "si seule 2 est vraie.", "si seule 1 est vraie.", "si les deux propositions sont vraies."], "c": 3, "t": 2, "x": "Les deux sont vraies (fusion de myoblastes ; définition du sarcomère).", "fix": true},
      {"cid": "ch1", "s": "Complétez la phrase suivante : quand le 2e PA arrive pendant la contraction maximale liée au 1er, on obtient…", "o": ["une secousse isolée.", "un tétanos incomplet.", "un tétanos complet.", "une relaxation."], "c": 2, "t": 1, "x": "Fréquence de fusion → tétanos complet ; avant la fin de la secousse → incomplet."},
      {"cid": "ch2", "s": "Concernant les récepteurs proprioceptifs, laquelle des propositions suivantes est vraie ?", "o": ["L'organe tendineux de Golgi détecte les changements de longueur.", "Le fuseau neuromusculaire détecte les changements de longueur.", "Le fuseau neuromusculaire est situé dans le tendon.", "L'organe tendineux de Golgi est en parallèle des fibres."], "c": 1, "t": 0, "x": "FNM = longueur (dans le muscle, en parallèle) ; OTG = tension (tendon, en série)."},
      {"cid": "ch2", "s": "Complétez la phrase suivante : les fibres intrafusales sont commandées par…", "o": ["les motoneurones α.", "les fibres Ia.", "les motoneurones γ.", "les cellules de Renshaw."], "c": 2, "t": 0, "x": "γ = fibres intrafusales ; α = fibres extrafusales."},
      {"cid": "ch2", "s": "Soit les deux propositions suivantes :\n1) Le réflexe myotatique est monosynaptique.\n2) Le réflexe myotatique fait contracter le muscle antagoniste.", "o": ["si les deux propositions sont fausses.", "si seule 2 est vraie.", "si seule 1 est vraie.", "si les deux propositions sont vraies."], "c": 2, "t": 3, "x": "1 vraie ; 2 fausse : c'est le muscle étiré lui-même qui se contracte.", "fix": true},
      {"cid": "ch2", "s": "Concernant la cellule de Renshaw, laquelle des propositions suivantes est fausse ?", "o": ["Elle se situe dans la corne antérieure de la moelle.", "Elle limite la fréquence de décharge des motoneurones.", "Elle reçoit une collatérale du motoneurone α.", "Elle relâche le muscle antagoniste."], "c": 3, "t": 0, "x": "Relâcher l'antagoniste = innervation réciproque (interneurone inhibiteur Ia)."},
      {"cid": "ch2", "s": "Soit les propositions suivantes :\n1) Le réflexe myotatique inverse relâche le muscle sous tension\nCAR\n2) l'organe tendineux de Golgi active, via la fibre Ib, un interneurone inhibiteur.", "o": ["si les deux sont vraies, sans relation de cause à effet.", "si seule 2 est vraie.", "si les deux sont vraies, avec une relation de cause à effet.", "si seule 1 est vraie."], "c": 2, "t": 0, "x": "Les deux sont vraies et la 2 explique la 1.", "fix": true},
      {"cid": "ch2", "s": "Complétez la phrase suivante : le réflexe de retrait est…", "o": ["monosynaptique et d'origine fusoriale.", "polysynaptique et d'origine cutanée.", "monosynaptique et d'origine cutanée.", "polysynaptique et d'origine tendineuse."], "c": 1, "t": 0, "x": "Polysynaptique, nocicepteurs et récepteurs cutanés."},
      {"cid": "ch2", "s": "Soit l'énoncé suivant : « Dans le réflexe de flexion-extension croisée, / la jambe stimulée se tend / pendant que l'autre jambe se plie. »", "o": ["si l'énoncé comporte deux erreurs.", "si l'énoncé ne comporte aucune erreur.", "si l'énoncé comporte une erreur.", "si l'énoncé comporte trois erreurs."], "c": 0, "t": 2, "x": "La jambe stimulée se PLIE (retrait) et l'autre se TEND. Deux erreurs.", "fix": true},
      {"cid": "ch2", "s": "Concernant la co-activation alpha-gamma, laquelle des propositions suivantes est vraie ?", "o": ["Elle relâche complètement le fuseau pendant toute la contraction.", "Elle maintient la sensibilité du fuseau pendant la contraction.", "Elle n'active que les motoneurones γ.", "Elle protège le tendon contre une tension excessive du muscle."], "c": 1, "t": 0, "x": "α contracte le muscle, γ garde le fuseau tendu et sensible."},
      {"cid": "ch2", "s": "Concernant les inhibitions spinales, laquelle des propositions suivantes est fausse ?", "o": ["L'inhibition réciproque cible l'antagoniste.", "L'inhibition récurrente passe par la cellule de Renshaw.", "L'inhibition autogène protège les tendons.", "L'inhibition réciproque passe par la fibre Ib."], "c": 3, "t": 1, "x": "Réciproque = fibre Ia ; autogène (inverse) = Ib."},
      {"cid": "ch2", "s": "Soit les deux propositions suivantes :\n1) Dans le réflexe de retrait, le cerveau peut moduler l'amplitude du réflexe.\n2) Dans le réflexe de retrait, la douleur devient consciente avant le retrait.", "o": ["si les deux propositions sont fausses.", "si seule 2 est vraie.", "si seule 1 est vraie.", "si les deux propositions sont vraies."], "c": 2, "t": 3, "x": "1 vraie ; 2 fausse : la douleur devient consciente APRÈS le retrait.", "fix": true},
      {"cid": "ch2", "s": "Complétez la phrase suivante : chez des malades dont les fuseaux dégénèrent…", "o": ["le réflexe achilléen disparaît mais la motricité volontaire reste.", "la motricité volontaire du pied disparaît, mais les réflexes restent.", "le réflexe achilléen est exagéré et la marche devient impossible.", "la sensibilité douloureuse du pied disparaît complètement."], "c": 0, "t": 1, "x": "Les fuseaux servent au réflexe, pas au mouvement volontaire."},
      {"cid": "ch2", "s": "Concernant les chats à moelle sectionnée sur tapis roulant, laquelle des propositions suivantes est vraie ?", "o": ["Ils ne pouvaient plus produire aucun mouvement.", "Ils continuaient à marcher sans le cortex moteur.", "Ils marchaient seulement grâce aux informations visuelles.", "Ils perdaient le réflexe myotatique."], "c": 1, "t": 0, "x": "La marche est en partie organisée au niveau spinal."},
      {"cid": "n3", "s": "Concernant les neurones récepteurs olfactifs, laquelle des propositions suivantes est vraie ?", "o": ["Ce sont des cellules épithéliales.", "Ce sont des neurones bipolaires.", "Leur axone est entouré de myéline.", "Ils ont une durée de vie de deux semaines."], "c": 1, "t": 0, "x": "Neurones bipolaires, axone sans myéline, vie ≈ 2 mois (2 semaines = cellules gustatives)."},
      {"cid": "n3", "s": "Complétez la phrase suivante : le renouvellement des cellules réceptrices olfactives est assuré par…", "o": ["les cellules de soutien.", "les glandes de Bowman.", "les cellules basales.", "les cellules mitrales."], "c": 2, "t": 0, "x": "Les cellules basales (cellules souches)."},
      {"cid": "n3", "s": "Soit les deux propositions suivantes :\n1) Une même odeur peut stimuler plusieurs cellules réceptrices différentes.\n2) Chaque cellule réceptrice ne répond qu'à une seule odeur.", "o": ["si les deux propositions sont fausses.", "si seule 2 est vraie.", "si seule 1 est vraie.", "si les deux propositions sont vraies."], "c": 2, "t": 3, "x": "1 vraie ; 2 fausse : faible sélectivité mais sensibilité préférentielle.", "fix": true},
      {"cid": "n3", "s": "Concernant la transduction olfactive, laquelle des propositions suivantes est fausse ?", "o": ["Le récepteur est couplé à une protéine G.", "L'AMPc ouvre des canaux Na⁺/Ca²⁺.", "La cellule réceptrice peut produire un potentiel d'action.", "Le récepteur olfactif est ionotropique."], "c": 3, "t": 0, "x": "Il est métabotropique (voie de l'AMPc)."},
      {"cid": "n3", "s": "Soit l'énoncé suivant : « Chaque glomérule reçoit l'information d'un seul type de cellule réceptrice : / c'est la chimiotopie. / Les cellules mitrales forment ensuite le tractus olfactif. »", "o": ["si l'énoncé comporte deux erreurs.", "si l'énoncé ne comporte aucune erreur.", "si l'énoncé comporte une erreur.", "si l'énoncé comporte trois erreurs."], "c": 1, "t": 2, "x": "Énoncé exact : aucune erreur.", "fix": true},
      {"cid": "n3", "s": "Concernant les projections olfactives, laquelle des propositions suivantes est vraie ?", "o": ["Elles passent par le thalamus avant le cortex.", "Le bulbe projette directement vers le cortex piriforme.", "Elles sont surtout controlatérales, comme en vision.", "Elles n'atteignent jamais le thalamus, à aucun moment du trajet."], "c": 1, "t": 0, "x": "Pas de thalamus AVANT le cortex (il est atteint après) ; projections surtout ipsilatérales."},
      {"cid": "n3", "s": "Soit les propositions suivantes :\n1) On ne sait pas d'où vient une odeur dans le nez\nCAR\n2) environ 25 000 axones convergent sur une centaine de cellules mitrales.", "o": ["si les deux sont vraies, sans relation de cause à effet.", "si seule 2 est vraie.", "si les deux sont vraies, avec une relation de cause à effet.", "si seule 1 est vraie."], "c": 2, "t": 0, "x": "Les deux sont vraies et la convergence explique la 1.", "fix": true},
      {"cid": "n3", "s": "Complétez la phrase suivante : le cortex olfactif primaire est…", "o": ["le cortex entorhinal.", "le cortex orbitofrontal.", "le cortex piriforme.", "l'insula."], "c": 2, "t": 0, "x": "Piriforme = primaire ; entorhinal = secondaire."},
      {"cid": "n3", "s": "Concernant le codage de l'odeur, laquelle des propositions suivantes est fausse ?", "o": ["La quantité est codée par le nombre de potentiels d'action.", "La qualité est codée par un profil d'activité de plusieurs récepteurs.", "À très forte concentration, le système peut saturer.", "Il existe un récepteur spécifique pour chaque odeur."], "c": 3, "t": 1, "x": "Codage combinatoire : pas de « récepteur à la fraise »."},
      {"cid": "n3", "s": "Soit les deux propositions suivantes :\n1) La rétro-olfaction amène des molécules depuis la bouche à l'expiration.\n2) Les axones olfactifs traversent la lame criblée pour rejoindre le bulbe.", "o": ["si les deux propositions sont fausses.", "si seule 2 est vraie.", "si seule 1 est vraie.", "si les deux propositions sont vraies."], "c": 3, "t": 2, "x": "Les deux sont vraies.", "fix": true},
      {"cid": "n3", "s": "Complétez la phrase suivante : les glandes de Bowman…", "o": ["sécrètent le mucus qui dissout les molécules odorantes.", "renouvellent les cellules réceptrices.", "forment le premier relais de l'information dans le bulbe.", "produisent l'AMPc."], "c": 0, "t": 1, "x": "Elles humidifient l'épithélium et dissolvent les odorants."},
      {"cid": "n3", "s": "Concernant les cibles de l'olfaction, laquelle des propositions suivantes est vraie ?", "o": ["L'hippocampe est lié aux émotions olfactives.", "L'amygdale est surtout liée à la mémoire des odeurs et des lieux.", "L'hypothalamus est lié au métabolisme et à la prise alimentaire.", "L'insula est le cortex olfactif primaire chez l'humain."], "c": 2, "t": 1, "x": "Hippocampe = mémoire ; amygdale = émotions ; hypothalamus = métabolisme."}
    ],
  },
  "39womm4": {
    title: "Psychopathologie",
    fmt: "multi", n: 48, mins: 96, perChap: 1, chapMins: 2,
    items: [
      {"cid": "ch16", "s": "Concernant la notion de système, quelles propositions sont exactes ?", "m": ["Un système est un ensemble d'éléments en interaction qui évolue au cours du temps.", "Un système correspond à la somme de ses parties, que l'on étudie chacune isolément.", "Si un élément du système change, l'effet se propage à tout le système.", "Des règles déterminent qui appartient au groupe familial.", "Une famille, une fois organisée, ne peut plus changer de fonctionnement au cours du temps."], "ok": [true, false, true, true, false], "x": "Un système est un tout en interaction, pas une somme ; il est dynamique et peut rester bloqué, mais il évolue."},
      {"cid": "ch16", "s": "Concernant la cybernétique et la rétroaction, quelles propositions sont exactes ?", "m": ["La cybernétique a été formalisée par Wiener.", "La rétroaction négative ramène le système vers son équilibre antérieur.", "La rétroaction positive amplifie l'écart et pousse vers un nouvel état.", "La rétroaction négative est forcément pathologique, car elle bloque toute évolution de la famille.", "La rétroaction positive correspond à l'homéostasie familiale décrite par Don Jackson."], "ok": [true, true, true, false, false], "x": "Négative = retour à l'équilibre (homéostasie) ; positive = amplification, changement. « Négative » ne veut pas dire mauvaise."},
      {"cid": "ch16", "s": "Plus Marie se replie, plus Paul s'irrite, et plus Paul s'irrite, plus Marie se replie. Quelles propositions sont exactes ?", "m": ["Il s'agit d'une rétroaction positive.", "Il s'agit d'une escalade qui amplifie l'écart.", "La causalité est linéaire : Marie est la cause du problème.", "Un compromis entre eux correspondrait à une rétroaction négative.", "Il s'agit d'un exemple de multifinalité, car leurs trajectoires de départ diffèrent."], "ok": [true, true, false, true, false], "x": "Boucle qui s'amplifie = rétroaction positive ; un compromis ramène au calme = rétroaction négative."},
      {"cid": "ch16", "s": "Concernant l'équifinalité, quelles propositions sont exactes ?", "m": ["Des trajectoires différentes peuvent aboutir à un état similaire.", "Ce qui explique le mieux le fonctionnement actuel, c'est l'histoire passée.", "Le fonctionnement ici et maintenant prime sur la trajectoire.", "Des conditions initiales identiques mènent toujours au même devenir familial.", "Le principe inverse s'appelle la multifinalité."], "ok": [true, false, true, false, true], "x": "Équifinalité : le présent l'emporte sur l'histoire ; multifinalité : mêmes conditions, devenirs différents."},
      {"cid": "ch16", "s": "Deux adolescents, l'un élevé par des parents très stricts, l'autre par des parents très permissifs, développent le même trouble. Ce cas illustre :", "m": ["l'équifinalité.", "la multifinalité.", "l'homéostasie familiale.", "le triangle pervers.", "le double lien."], "ok": [true, false, false, false, false], "x": "Deux trajectoires différentes convergent vers un état similaire : équifinalité."},
      {"cid": "ch16", "s": "Concernant la circularité, quelles propositions sont exactes ?", "m": ["Chaque comportement entretient l'autre, sans point de départ objectif.", "Elle s'oppose à la causalité linéaire.", "Elle permet d'identifier objectivement lequel des membres a commencé le conflit.", "Elle explique les disputes des parents par la seule consommation du frère.", "Elle décrit un lien réciproque entre les comportements."], "ok": [true, true, false, false, true], "x": "Causalité circulaire : lien réciproque, pas de cause première."},
      {"cid": "ch16", "s": "Concernant l'homéostasie familiale, quelles propositions sont exactes ?", "m": ["Elle a été décrite par Don Jackson.", "C'est la capacité du système à préserver son équilibre relationnel.", "Elle peut passer par l'apparition d'un nouveau symptôme.", "Elle favorise toujours le changement de la famille vers un nouvel état stable.", "Elle a été décrite par Jay Haley."], "ok": [true, true, true, false, false], "x": "Don Jackson (1957) ; la famille cherche son équilibre antérieur, même au prix d'un symptôme. Haley = triangle pervers."},
      {"cid": "ch16", "s": "Léa sort d'une anorexie ; peu après, son frère commence à avoir des crises d'angoisse. Quelles notions peuvent éclairer cette situation ?", "m": ["L'homéostasie familiale.", "Le patient désigné.", "La recherche par le système de son équilibre antérieur.", "Le langage digital et l'erreur de traduction.", "La multifinalité."], "ok": [true, true, true, false, false], "x": "Quand un membre change, un autre peut développer un symptôme : le système cherche son équilibre antérieur."},
      {"cid": "ch16", "s": "Concernant les sous-systèmes familiaux, quelles propositions sont exactes ?", "m": ["Le sous-système parental concerne l'autorité et la protection des enfants.", "Le sous-système conjugal concerne la relation intime du couple.", "Les frontières doivent être semi-perméables.", "Des frontières trop diffuses entraînent un isolement des membres de la famille.", "Des frontières trop rigides entraînent une confusion des rôles entre parents et enfants."], "ok": [true, true, true, false, false], "x": "Trop rigides → isolement ; trop diffuses → confusion des rôles."},
      {"cid": "ch16", "s": "Concernant les rôles familiaux, quelles propositions sont exactes ?", "m": ["Le rôle instrumental assure les fonctions pratiques et organisationnelles.", "Le rôle affectif porte le soutien émotionnel.", "Un rôle doit rester identique tout au long du cycle de vie pour protéger l'équilibre familial.", "Un rôle rigide peut favoriser l'apparition de symptômes.", "Les rôles déterminent les émotions qu'un membre peut exprimer."], "ok": [true, true, false, true, true], "x": "Les rôles doivent évoluer ; figés, ils deviennent source de dysfonctionnement."},
      {"cid": "ch16", "s": "Le père est absent ; l'aînée est très tôt investie du rôle de « parent de substitution ». À l'adolescence, elle n'arrive pas à se différencier. Quelles propositions sont exactes ?", "m": ["Ce rôle a pu être adapté pendant l'enfance.", "Le problème vient de la rigidité du rôle malgré l'évolution de la famille.", "Il s'agit d'une coalition intergénérationnelle de l'aînée avec la mère contre le père.", "Il s'agit d'une alliance parentale.", "Le rôle aurait dû évoluer avec le cycle de vie familial."], "ok": [true, true, false, false, true], "x": "Exemple du cours : rôle adapté dans l'enfance, problématique s'il reste figé."},
      {"cid": "ch16", "s": "Concernant les alliances et les coalitions, quelles propositions sont exactes ?", "m": ["Une alliance est une coopération librement consentie autour d'un objectif commun.", "Une coalition est l'union de deux membres contre un troisième.", "Une coalition désorganise la hiérarchie familiale.", "L'alliance parentale correspond à la cohérence éducative.", "Une coalition peut se former entre un parent et un enfant."], "ok": [true, true, true, true, true], "x": "La coalition désorganise la hiérarchie ; l'alliance parentale = cohérence éducative."},
      {"cid": "ch16", "s": "Concernant le « triangle pervers », quelles propositions sont exactes ?", "m": ["Il a été décrit par Jay Haley.", "C'est une coalition intergénérationnelle durable.", "Elle est niée verbalement mais active dans les comportements.", "Elle renforce la hiérarchie parentale.", "Elle a été décrite par Bateson."], "ok": [true, true, true, false, false], "x": "Haley ; un parent et un enfant contre l'autre parent ; Bateson = double lien."},
      {"cid": "ch16", "s": "Concernant le cycle de vie familial, quelles propositions sont exactes ?", "m": ["Chaque transition exige une réorganisation des règles, rôles et frontières.", "La famille passe d'un état stable à un autre via une crise.", "L'adolescence impose de renégocier les limites familiales.", "Seules les naissances imposent une réorganisation des règles et des rôles familiaux.", "Un échec de réorganisation peut se traduire par des symptômes."], "ok": [true, true, true, false, true], "x": "Les événements de vie (maladie, décès, chômage) imposent aussi des réorganisations."},
      {"cid": "ch16", "s": "Concernant le patient désigné, quelles propositions sont exactes ?", "m": ["Il est la cause du problème familial, et c'est lui qu'il faut soigner en priorité.", "Son symptôme a une fonction dans l'organisation relationnelle.", "Son symptôme peut contribuer temporairement à l'équilibre familial.", "Il apparaît quand la réorganisation nécessaire se bloque.", "Il doit être traité seul, en dehors de sa famille."], "ok": [false, true, true, true, false], "x": "Le patient désigné porte le symptôme, il n'est pas la cause."},
      {"cid": "ch16", "s": "Concernant la théorie de la communication, quelles propositions sont exactes ?", "m": ["On ne peut pas ne pas communiquer.", "Le silence d'un adolescent au dîner est un message.", "Les axiomes de la communication sont de Watzlawick, Beavin et Jackson.", "Toute communication a un contenu et une relation.", "Le contenu englobe la relation, qui n'en est qu'un aspect secondaire."], "ok": [true, true, true, true, false], "x": "C'est la relation qui englobe le contenu."},
      {"cid": "ch16", "s": "Concernant les langages digital et analogique, quelles propositions sont exactes ?", "m": ["Le langage digital est verbal et porté par une syntaxe logique.", "Le langage analogique porte la relation.", "Le langage analogique a un équivalent simple de la négation.", "Le ton et la posture relèvent du langage digital, porté par une syntaxe.", "Le langage digital transmet l'information."], "ok": [true, true, false, false, true], "x": "Analogique : comportemental, ambigu, sans équivalent simple de la négation."},
      {"cid": "ch16", "s": "Concernant les relations symétriques et complémentaires, quelles propositions sont exactes ?", "m": ["Une relation symétrique repose sur des comportements similaires.", "Une relation symétrique comporte un risque d'escalade.", "Une relation complémentaire repose sur des comportements identiques chez les deux partenaires.", "Une relation complémentaire implique une position hiérarchique.", "Les rituels ne concernent que les relations symétriques."], "ok": [true, true, false, true, false], "x": "Les rituels confirment la relation quel que soit le mode."},
      {"cid": "ch16", "s": "Dans une dispute, chacun crie un peu plus fort que l'autre. Quelles propositions sont exactes ?", "m": ["Il s'agit d'une escalade symétrique.", "C'est le modèle relationnel qui entretient la violence.", "Il s'agit d'une relation complémentaire.", "Le comportement de l'un agit directement sur celui de l'autre.", "Il s'agit d'une rétroaction qui amplifie l'écart entre les deux."], "ok": [true, true, false, true, true], "x": "Escalade symétrique = rétroaction positive ; pas un individu isolé mais un modèle relationnel."},
      {"cid": "ch16", "s": "Une femme reproche, son mari se replie ; elle pense réagir au repli, lui à ses reproches. Quels troubles de la communication sont illustrés ?", "m": ["Des ponctuations discordantes.", "Une causalité vécue comme linéaire par chacun.", "Une erreur de traduction.", "Une méconnaissance du contexte.", "Un double lien."], "ok": [true, true, false, false, false], "x": "Chacun découpe différemment la séquence : ponctuations discordantes."},
      {"cid": "ch16", "s": "Un couple se dispute des heures sur un détail, alors que l'enjeu réel est d'avoir le dernier mot. Il s'agit :", "m": ["d'une confusion de niveaux.", "d'une erreur de traduction.", "d'un trouble de la confirmation.", "d'un paradoxe.", "d'une méconnaissance du contexte."], "ok": [true, false, false, false, false], "x": "Échange bloqué sur le contenu alors que l'enjeu est relationnel."},
      {"cid": "ch16", "s": "Concernant l'impossibilité de méta-communiquer, quelles propositions sont exactes ?", "m": ["C'est l'impossibilité de parler de la façon dont on se parle.", "Le symptôme peut alors servir de langage de substitution.", "Elle concerne des familles qui évitent d'aborder les tensions.", "Elle correspond à une erreur de traduction.", "Elle a été identifiée par l'école de Palo Alto."], "ok": [true, true, true, false, true], "x": "Le symptôme vient occuper la fonction d'une méta-communication impossible."},
      {"cid": "ch16", "s": "Concernant le double lien, quelles propositions sont exactes ?", "m": ["Il a été décrit par Bateson.", "Il nécessite une expérience répétée.", "Il comporte une injonction tertiaire qui interdit de fuir ou de commenter.", "Un épisode isolé, s'il est très marquant, suffit à le définir.", "L'injonction secondaire contredit la primaire à un niveau plus abstrait."], "ok": [true, true, true, false, true], "x": "5 éléments : deux personnes, répétition, injonction primaire, secondaire, tertiaire."},
      {"cid": "ch16", "s": "Une mère dit « viens m'embrasser » mais se raidit dès que l'enfant s'approche. Quelles propositions sont exactes ?", "m": ["Il s'agit d'un exemple de double lien.", "L'injonction secondaire est souvent non verbale.", "L'enfant peut facilement signaler la contradiction à sa mère pour en sortir.", "« Sois spontané ! » relève du même type de message.", "Il s'agit d'une coalition intergénérationnelle."], "ok": [true, true, false, true, false], "x": "Exemple du cours ; « Sois spontané ! » est un paradoxe du même ordre."}
    ],
  },
  "v7bujfw": {
    title: "Psychologie sociale",
    fmt: "vf", pen: 0.5, n: 100, mins: 120, perChap: 5, chapMins: 6,
    items: [
      {"cid": "n9", "s": "Dans l'expérience de Heider et Simmel (1944), presque tous les participants racontent une histoire avec des intentions et des émotions à partir de formes géométriques.", "v": true, "x": "Sur 34 participants, un seul décrit des mouvements géométriques."},
      {"cid": "n9", "s": "Dans l'expérience de Heider et Simmel (1944), les mouvements des formes géométriques étaient générés de façon totalement aléatoire.", "v": false, "x": "Ils suivaient un scénario imaginé par Heider (un couple et une brute)."},
      {"cid": "n9", "s": "Expliquer son propre comportement relève de l'auto-attribution, expliquer celui d'autrui relève de l'hétéro-attribution.", "v": true, "x": "Définitions du cours."},
      {"cid": "n9", "s": "Pour Heider, la psychologie du sens commun ne peut pas être un objet d'étude scientifique, à l'inverse du comportement observable.", "v": false, "x": "Pour Heider, c'est un objet scientifique à part entière, à l'opposé du béhaviorisme."},
      {"cid": "n9", "s": "Pour Heider, la présence ou non d'une intention organise d'abord la façon dont on explique un événement.", "v": true, "x": "Avec intention : causalité personnelle ; sans : impersonnelle."},
      {"cid": "n9", "s": "Pour Heider, « le canoë a chaviré à cause du vent » est un exemple de causalité personnelle.", "v": false, "x": "Aucune intention : causalité impersonnelle."},
      {"cid": "n9", "s": "Pour Heider, la force personnelle effective est le produit de l'aptitude (can) et de la motivation (try).", "v": true, "x": "Si l'un des deux est nul, la force interne est nulle."},
      {"cid": "n9", "s": "Pour Heider, la force personnelle effective est la somme de l'aptitude (can) et de la motivation (try).", "v": false, "x": "C'est un produit, pas une somme."},
      {"cid": "n9", "s": "Chez Heider, le try (essayer) combine l'intention et l'effort.", "v": true, "x": "Intention + effort = motivation."},
      {"cid": "n9", "s": "Chez Heider, la chance fait partie des forces internes à la personne, au même titre que la motivation.", "v": false, "x": "La chance et l'environnement sont des forces externes."},
      {"cid": "n9", "s": "Pour Heider, on ne peut parler de réussite ou d'échec que pour un comportement intentionnel.", "v": true, "x": "Le canoë qui chavire n'est ni une réussite ni un échec."},
      {"cid": "n9", "s": "Chez Heider, la distinction interne / externe s'applique à tous les comportements, y compris au try.", "v": false, "x": "Elle ne s'applique qu'à la réussite et à l'échec."},
      {"cid": "n9", "s": "Pour Heider, une réussite obtenue malgré des obstacles importants est une réussite avec mérite.", "v": true, "x": "Forces internes plus fortes que les obstacles."},
      {"cid": "n9", "s": "Chez Malle, une force qui rend possible une action voulue s'appelle une cause.", "v": false, "x": "En mode personnel, c'est un facteur permissif ; « cause » = mode impersonnel."},
      {"cid": "n9", "s": "Pour Heider, les dispositions les plus centrales pour expliquer une action sont les motifs et les intentions.", "v": true, "x": "Traits et habiletés restent au second plan."},
      {"cid": "n9", "s": "Chez Jones et Davis, le mot « disposition » désigne surtout les désirs et les croyances de l'acteur.", "v": false, "x": "Il se réduit aux traits et attitudes stables ; les raisons sortent de la recherche."},
      {"cid": "n9", "s": "Une inférence est dite correspondante quand le même terme décrit l'acte et la disposition de l'acteur.", "v": true, "x": "Ex : acte hostile → personne hostile."},
      {"cid": "n9", "s": "Selon Jones et Davis, l'inférence correspondante suppose la connaissance des effets, la liberté de choix et la capacité.", "v": true, "x": "Ce sont les 3 conditions (et les 3 excuses possibles)."},
      {"cid": "n9", "s": "D'après le modèle des inférences correspondantes, inférer un trait reste possible si l'acteur n'avait pas conscience des conséquences de son acte.", "v": false, "x": "La connaissance des effets est une condition nécessaire (item d'annale)."},
      {"cid": "n9", "s": "Un acte a une pertinence hédonique forte s'il a des effets positifs ou négatifs importants pour l'observateur.", "v": true, "x": "Plus la pertinence hédonique est forte, plus on infère un trait."},
      {"cid": "n9", "s": "Un acte a une pertinence hédonique forte s'il a des effets positifs ou négatifs importants pour l'acteur.", "v": false, "x": "C'est pour l'OBSERVATEUR (piège d'annale)."},
      {"cid": "n9", "s": "On parle de personnalisme quand l'observateur pense que l'acte le visait personnellement.", "v": true, "x": "Fait pour lui ou contre lui."},
      {"cid": "n9", "s": "Dans l'étude de Jones et Harris (1967), un auteur contraint d'écrire un texte pro-Castro se voit quand même attribuer une attitude pro-Castro.", "v": true, "x": "L'effet est atténué mais présent : biais de correspondance."},
      {"cid": "n9", "s": "Dans l'étude de Jones et Harris (1967), la contrainte supprime totalement l'attribution d'une attitude à l'auteur du texte.", "v": false, "x": "L'attribution persiste, atténuée."},
      {"cid": "n9", "s": "Snyder et Jones (1974) montrent que le biais persiste même quand les participants ont vécu eux-mêmes la contrainte.", "v": true, "x": "« Pas de fumée sans feu »."},
      {"cid": "n9", "s": "L'erreur fondamentale d'attribution (Ross, 1977) consiste à surestimer le rôle de la personne et à sous-estimer la situation.", "v": true, "x": "Aussi appelée biais de correspondance."},
      {"cid": "n9", "s": "L'erreur fondamentale d'attribution consiste à surestimer le rôle de la situation et à sous-estimer celui de la personne.", "v": false, "x": "C'est l'inverse."},
      {"cid": "n9", "s": "Dans l'approche classique de l'attribution, l'équation C = f(P) rend compte du biais d'internalité.", "v": true, "x": "Lewin : C = f(P, S) ; les gens raisonnent comme si C = f(P) (item d'annale)."},
      {"cid": "n9", "s": "Selon l'équation de Lewin, le comportement est fonction de la personne uniquement.", "v": false, "x": "C = f(P, S) : personne ET situation."},
      {"cid": "n9", "s": "Dire « j'avais pas le choix » revient à nier la liberté de choix, l'une des conditions de l'inférence correspondante.", "v": true, "x": "Grammaire des excuses."},
      {"cid": "n9", "s": "Dire « je ne savais pas » revient à nier la capacité de l'acteur, l'une des conditions de l'inférence correspondante.", "v": false, "x": "Ça nie la connaissance des effets ; « j'étais pas moi-même » nie la capacité."},
      {"cid": "n9", "s": "Se créer un obstacle avant une épreuve pour disposer d'une excuse en cas d'échec s'appelle le self-handicapping.", "v": true, "x": "Ex : boire la veille d'un examen."},
      {"cid": "n9", "s": "Dans le modèle de Kelley, l'information de consensus renseigne sur le rôle causal de la personne.", "v": true, "x": "Distinctivité → stimulus ; consistance → circonstances."},
      {"cid": "n9", "s": "Dans le modèle de Kelley, l'information de distinctivité renseigne sur le rôle causal des circonstances.", "v": false, "x": "Distinctivité → stimulus ; consistance → circonstances."},
      {"cid": "n9", "s": "Pour l'événement « Pierre apprécie Marie », l'information « Pierre apprécie peu de gens » porte sur le consensus.", "v": false, "x": "Elle porte sur la distinctivité (item d'annale)."},
      {"cid": "n9", "s": "Un consensus faible augmente le poids causal attribué à la personne.", "v": true, "x": "Si personne d'autre ne réagit ainsi, c'est que ça vient de lui."},
      {"cid": "n9", "s": "Un consensus fort, une distinctivité forte et une consistance forte conduisent à attribuer la cause à la personne.", "v": false, "x": "Ils conduisent à attribuer la cause au stimulus."},
      {"cid": "n9", "s": "Le modèle de la covariation de Kelley repose sur la méthode des différences de Mill.", "v": true, "x": "Une ANOVA naïve représentée par un cube."},
      {"cid": "n9", "s": "McArthur (1972) observe que le choix d'une cause interne reste élevé même quand le consensus est fort.", "v": true, "x": "Biais d'internalité."},
      {"cid": "n9", "s": "Selon le schéma causal de Kelley, face à un événement rare, on utilise le schème des causes multiples suffisantes.", "v": false, "x": "Événement rare → causes multiples NÉCESSAIRES ; banal → suffisantes."},
      {"cid": "n9", "s": "Le modèle de la covariation est dit « data-driven », alors que le schéma causal est dit « theory-driven ».", "v": true, "x": "On part d'une théorie déjà en tête."},
      {"cid": "n9", "s": "Le principal intérêt du modèle de Kelley est qu'il décrit fidèlement les attributions rapides de la vie quotidienne.", "v": false, "x": "Sa limite : il est normatif et trop coûteux pour la vie quotidienne."},
      {"cid": "ch10", "s": "Dans l'étude de LaPiere (1934), un seul établissement sur environ 250 refuse de servir le couple d'origine chinoise.", "v": true, "x": "Alors que 90 % déclaraient ensuite refuser ces clients."},
      {"cid": "ch10", "s": "L'étude de LaPiere (1934) montre que les attitudes déclarées prédisent fidèlement les comportements observés.", "v": false, "x": "Elle montre un décalage et questionne la mesure de l'attitude."},
      {"cid": "ch10", "s": "Selon Fishbein, l'attitude correspond à la somme des croyances pondérées par leur évaluation.", "v": true, "x": "Attitude = Σ (croyance × évaluation)."},
      {"cid": "ch10", "s": "Dans la théorie de l'action raisonnée, l'intention est le déterminant le plus proche du comportement.", "v": true, "x": "Croyances → attitude → intention → comportement."},
      {"cid": "ch10", "s": "Plus que l'intention, c'est l'attitude initialement générée qui est la cause première du changement de comportement.", "v": false, "x": "Dans ces modèles, l'intention est le déterminant le plus proche (cf. item d'annale)."},
      {"cid": "ch10", "s": "La norme subjective correspond à ce que la majorité des gens fait réellement dans une situation donnée.", "v": false, "x": "C'est ce que je pense que les personnes importantes attendent de moi."},
      {"cid": "ch10", "s": "La théorie du comportement planifié ajoute le contrôle comportemental perçu à la théorie de l'action raisonnée.", "v": true, "x": "« Est-ce que je me sens capable de le faire ? »"},
      {"cid": "ch10", "s": "En amont de l'intention, Ajzen place les normes subjectives, le contrôle perçu et les croyances relatives aux attitudes d'autrui.", "v": false, "x": "Le 3e facteur est l'attitude envers le comportement (item d'annale)."},
      {"cid": "ch10", "s": "Dans la théorie du comportement planifié, le contrôle comportemental perçu peut agir directement sur le comportement.", "v": true, "x": "Il n'agit pas seulement via l'intention."},
      {"cid": "ch10", "s": "Armitage et Conner (1999) montrent que l'auto-efficacité se distingue du contrôle comportemental perçu et prédit mieux l'intention.", "v": true, "x": "Étude longitudinale sur un régime pauvre en graisses."},
      {"cid": "ch10", "s": "Selon Armitage et Conner (1999), l'identité de soi est le meilleur prédicteur du comportement alimentaire.", "v": false, "x": "Le rôle de l'identité de soi ne se confirme pas vraiment."},
      {"cid": "ch10", "s": "Le modèle transthéorique décrit cinq stades, et une rechute est possible à chacun d'eux.", "v": true, "x": "Indétermination, intention, préparation, action, consolidation."},
      {"cid": "ch10", "s": "Selon Cialdini, la norme injonctive correspond à ce que la majorité des gens font dans une situation.", "v": false, "x": "Ça, c'est la norme descriptive ; injonctive = ce qui est approuvé."},
      {"cid": "ch10", "s": "Les factures qui comparent votre consommation à celle de vos voisins utilisent une norme descriptive.", "v": true, "x": "Exemple Opower."},
      {"cid": "ch10", "s": "Selon Stok et al. (2012), une norme descriptive minoritaire est plus efficace qu'une norme majoritaire.", "v": false, "x": "« Peu de gens le font » a un effet délétère."},
      {"cid": "ch10", "s": "Près d'un mur tagué, davantage de cyclistes jettent leur prospectus par terre : c'est l'effet des normes croisées.", "v": true, "x": "Keizer : transgresser une norme pousse à en transgresser une autre."},
      {"cid": "ch10", "s": "Selon Göckeritz et al. (2010), l'effet des normes descriptives est plus faible quand l'implication personnelle est faible.", "v": true, "x": "Moins on est impliqué, moins l'influence agit."},
      {"cid": "ch10", "s": "Chekroun et Brauer montrent que plus les observateurs d'une transgression sont nombreux, moins ils interviennent.", "v": false, "x": "C'est l'inverse dans leur étude : plus d'intervention."},
      {"cid": "ch10", "s": "Le modèle de Yale distingue la source, le récepteur, le message et le canal.", "v": true, "x": "Qui, à qui, quoi, par quel moyen."},
      {"cid": "ch10", "s": "La prévention secondaire cible les individus à risque.", "v": true, "x": "Primaire = tous ; tertiaire = personnes déjà concernées."},
      {"cid": "ch10", "s": "Selon l'effet dormant, avec le temps on oublie le contenu du message mais on se souvient de sa source.", "v": false, "x": "C'est l'inverse : on oublie la source et on garde le message."},
      {"cid": "ch10", "s": "Des sources crédibles ne sont pas forcément plus efficaces à long terme que des sources peu crédibles.", "v": true, "x": "Effet dormant (item d'annale)."},
      {"cid": "ch10", "s": "Petty et al. (1981) montrent qu'en forte implication, c'est surtout la qualité des arguments qui persuade.", "v": true, "x": "En faible implication : la crédibilité de la source."},
      {"cid": "ch10", "s": "Selon Priester et Petty (1995), les personnes à faible besoin de cognition sont surtout sensibles à la qualité des arguments.", "v": false, "x": "Elles sont surtout sensibles à l'honnêteté de la source."},
      {"cid": "ch10", "s": "Chaiken, Liberman et Eagly (1989) sont à l'origine du modèle de probabilité d'élaboration.", "v": false, "x": "L'ELM est de Petty et Cacioppo (item d'annale)."},
      {"cid": "ch10", "s": "Selon l'ELM, la voie centrale produit un changement d'attitude durable et résistant.", "v": true, "x": "La voie périphérique : changement fragile."},
      {"cid": "ch10", "s": "Le besoin de cognition est la tendance à s'engager dans des activités cognitives exigeantes et à y prendre plaisir.", "v": true, "x": "Cacioppo et Petty."},
      {"cid": "ch10", "s": "Le modèle de la motivation à la protection de Rogers repose uniquement sur l'évaluation de la menace.", "v": false, "x": "Il combine évaluation de la menace et du coping."},
      {"cid": "ch10", "s": "L'inoculation psychosociale consiste à exposer à un contre-argument faible et réfuté pour mieux résister ensuite.", "v": true, "x": "McGuire : comme un vaccin."},
      {"cid": "ch10", "s": "Selon la méta-analyse de Walter et al. (2018), plus l'humour est intense, plus le message persuade.", "v": false, "x": "Un humour d'intensité modérée persuade mieux."},
      {"cid": "ch10", "s": "Dans le paradigme de l'hypocrisie, on fait défendre une valeur puis rappeler ses propres transgressions passées.", "v": true, "x": "Aronson et al. (1991)."},
      {"cid": "ch10", "s": "Selon la théorie radicale de la dissonance (Beauvois et Joule), il faut des conséquences aversives dont on se sent responsable.", "v": false, "x": "Ça, c'est le New Look (Cooper et Fazio) ; pour la radicale, un acte problématique suffit."},
      {"cid": "ch10", "s": "Le taux de dissonance se calcule en rapportant les cognitions inconsistantes à l'ensemble des cognitions.", "v": true, "x": "Inconsistance / (inconsistance + consistance)."},
      {"cid": "ch10", "s": "Selon Festinger, s'engager librement contre ses convictions en étant fortement récompensé crée une forte dissonance.", "v": false, "x": "Une forte récompense est une justification externe : elle RÉDUIT la dissonance (piège d'annale)."},
      {"cid": "ch10", "s": "Dans l'étude de Lewin (1947), la discussion de groupe avec un engagement libre et public est la plus efficace.", "v": true, "x": "Plus qu'une conférence d'expert."},
      {"cid": "ch10", "s": "Le pied-dans-la-porte consiste à obtenir une petite demande avant de formuler la requête plus coûteuse.", "v": true, "x": "Freedman et Fraser (1966)."},
      {"cid": "ch10", "s": "La porte-au-nez consiste à obtenir une petite demande avant de formuler la requête plus coûteuse.", "v": false, "x": "Porte-au-nez : une demande énorme refusée, puis la requête cible."},
      {"cid": "ch10", "s": "Une récompense importante pour un acte augmente l'engagement de la personne dans cet acte.", "v": false, "x": "Les raisons externes diminuent l'engagement."},
      {"cid": "ch10", "s": "La communication engageante associe un acte préparatoire à un message persuasif.", "v": true, "x": "Elle ajoute « en faisant faire quoi ? »."},
      {"cid": "ch10", "s": "Dans l'étude de Deschamps et al. (2005), l'acte préparatoire modifie les intentions de vote mais pas le vote effectif.", "v": false, "x": "C'est l'inverse : le comportement change, pas les intentions déclarées."},
      {"cid": "n10", "s": "Le biais d'autocomplaisance consiste à attribuer ses succès à des causes internes et ses échecs à des causes externes.", "v": true, "x": "Définition de Miller et Ross (1975)."},
      {"cid": "n10", "s": "Le biais d'autocomplaisance consiste à attribuer ses succès à des causes externes et ses échecs à des causes internes.", "v": false, "x": "C'est l'inverse : succès → interne, échec → externe."},
      {"cid": "n10", "s": "Dans l'étude de Lau et Russell (1980), l'écart entre victoires et défaites est plus marqué chez les joueurs et entraîneurs que chez les journalistes.", "v": true, "x": "Écart de 27,5 points chez les acteurs contre 11,4 chez les journalistes."},
      {"cid": "n10", "s": "Dans l'étude de Lau et Russell (1980), l'écart entre victoires et défaites est plus marqué chez les journalistes que chez les joueurs.", "v": false, "x": "L'écart est plus marqué chez les acteurs (joueurs, entraîneurs)."},
      {"cid": "n10", "s": "La méta-analyse de Mezulis et al. (2004) montre que le biais d'autocomplaisance est un effet de très grande taille.", "v": true, "x": "d = 0,96 sur 266 études : effet très fort."},
      {"cid": "n10", "s": "La méta-analyse de Mezulis et al. (2004) montre que le biais d'autocomplaisance est un effet de petite taille.", "v": false, "x": "d = 0,96 : c'est un effet très fort (0,8 et plus)."},
      {"cid": "n10", "s": "Selon Campbell et Sedikides (1999), le biais d'autocomplaisance est plus fort quand la menace pour le soi est forte.", "v": true, "x": "Tous les modérateurs se résument à la menace pour le soi."},
      {"cid": "n10", "s": "Chez les personnes déprimées, le biais d'autocomplaisance est renforcé.", "v": false, "x": "Il disparaît, voire s'inverse : elles s'attribuent autant leurs échecs que leurs réussites."},
      {"cid": "n10", "s": "Selon Shepperd, Malone et Sweeny (2008), les interprétations motivationnelle et cognitive de l'autocomplaisance se complètent.", "v": true, "x": "La motivation intervient d'abord, puis la cognition."},
      {"cid": "n10", "s": "L'erreur fondamentale d'attribution consiste à surestimer le rôle des dispositions et à sous-estimer celui de la situation.", "v": true, "x": "Définition de Ross (1977)."},
      {"cid": "n10", "s": "L'erreur fondamentale d'attribution consiste à surestimer le rôle de la situation et à sous-estimer celui des dispositions.", "v": false, "x": "C'est l'inverse : on surestime les dispositions."},
      {"cid": "n10", "s": "Dans ce cours, biais de correspondance, erreur fondamentale d'attribution et biais d'internalité sont traités comme des synonymes.", "v": true, "x": "Trois noms selon les auteurs, même phénomène."},
      {"cid": "n10", "s": "Dans le quiz game de Ross, Amabile et Steinmetz (1977), le questionné juge le questionneur plus cultivé que lui-même.", "v": true, "x": "Il note son partenaire 66,8 et se note 41,5."},
      {"cid": "n10", "s": "Dans le quiz game, les rôles de questionneur et de questionné étaient attribués selon le niveau de culture générale.", "v": false, "x": "Les rôles étaient tirés au hasard."},
      {"cid": "n10", "s": "Dans le quiz game, l'observateur qui assiste au tirage des rôles juge pourtant la questionneuse plus cultivée.", "v": true, "x": "82,1 contre 48,9 : il sous-estime la situation."},
      {"cid": "n10", "s": "Selon Ross, le quiz game s'explique par la saillance du comportement créée par le rôle.", "v": true, "x": "C'est l'interprétation cognitive de Ross."},
      {"cid": "n10", "s": "L'illusion de contrôle (Langer, 1975) consiste à croire qu'on peut maîtriser des événements dus au hasard.", "v": true, "x": "Exemple du ticket de loterie choisi soi-même."},
      {"cid": "n10", "s": "Dans l'étude de Langer, les participants qui ont choisi leur billet demandent un prix de revente plus bas.", "v": false, "x": "Ils demandent plus cher (8,9 $ contre 1,9 $) et refusent plus souvent de le vendre."},
      {"cid": "n10", "s": "Croire que rien ne dépend de soi peut mener à l'impuissance acquise décrite par Seligman.", "v": true, "x": "Résignation, pouvant aller jusqu'à la dépression."},
      {"cid": "n10", "s": "La réplication Many Labs 2 (Klein et al., 2018) retrouve un effet très fort pour l'expérience de Jones et Harris.", "v": true, "x": "Un des effets les plus importants de la psychologie sociale."},
      {"cid": "n10", "s": "Selon le biais acteur / observateur, on explique son propre comportement par ses dispositions et celui des autres par la situation.", "v": false, "x": "C'est l'inverse : soi → situation, autrui → dispositions."},
      {"cid": "n10", "s": "Selon Jones et Nisbett, une raison de l'asymétrie acteur / observateur est que l'acteur a accès à ses intentions et à son passé.", "v": true, "x": "L'observateur n'a pas accès à ces informations."},
      {"cid": "n10", "s": "Selon Jones et Nisbett, pour l'acteur, c'est la situation qui est saillante.", "v": true, "x": "Pour l'observateur, c'est le comportement de l'acteur."},
      {"cid": "n10", "s": "Dans l'étude de Storms (1973), changer de point de vue grâce à la vidéo inverse complètement le biais acteur / observateur.", "v": false, "x": "Le biais est seulement atténué, pas inversé."},
      {"cid": "n10", "s": "Dans l'étude de Storms (1973), le changement de perspective joue surtout sur les attributions externes.", "v": true, "x": "Les attributions internes, fortes partout, ne bougent pas."},
      {"cid": "n10", "s": "La méta-analyse de Malle (2006) conclut que le biais acteur / observateur est un effet quasi nul.", "v": true, "x": "d = 0,095 sur 173 études."},
      {"cid": "n10", "s": "La méta-analyse de Malle (2006) confirme que le biais acteur / observateur est un effet très robuste.", "v": false, "x": "L'effet est quasi nul (d = 0,095)."},
      {"cid": "n10", "s": "Dans le modèle 3C de Gilbert, l'étape de correction est un processus contrôlé qui demande des ressources cognitives.", "v": true, "x": "Catégorisation et caractérisation sont automatiques."},
      {"cid": "n10", "s": "Dans le modèle 3C, la caractérisation est l'étape qui demande le plus d'effort cognitif.", "v": false, "x": "C'est la correction (3e étape) qui est coûteuse."},
      {"cid": "n10", "s": "Dans l'étude de Gilbert sur la femme anxieuse, les participants affairés ne corrigent pas leur jugement par le contexte.", "v": true, "x": "Surchargés, ils jugent sur le seul comportement."},
      {"cid": "n10", "s": "Dans l'étude de Gilbert, les participants affairés n'avaient pas accès aux thèmes de la conversation.", "v": false, "x": "Ils devaient justement mémoriser les thèmes, mais n'ont pas pu s'en servir."},
      {"cid": "n10", "s": "Selon Krull, la question qu'on se pose (la personne ou la situation) détermine le type d'inférence produite en premier.", "v": true, "x": "But dispositionnel → trait ; but situationnel → situation."},
      {"cid": "n10", "s": "Selon Krull, il est possible de produire un biais d'inférence situationnelle.", "v": true, "x": "Avec un but situationnel et une surcharge cognitive."},
      {"cid": "n10", "s": "Les inférences spontanées de traits (Winter et Uleman, 1984) se font seulement quand on demande aux participants de juger la personne.", "v": false, "x": "Elles se font sans consigne, pendant la simple lecture."},
      {"cid": "n10", "s": "Chez Winter et Uleman, un trait de personnalité est un meilleur indice de rappel qu'un mot sémantiquement relié.", "v": true, "x": "40 % de rappel avec le trait contre 35 % avec le mot relié."},
      {"cid": "n10", "s": "Selon Brown et Fish (1983), les verbes d'action portent une causalité implicite interne.", "v": true, "x": "« Ted agresse Paul » : la cause est chez Ted."},
      {"cid": "n10", "s": "Selon Brown et Fish (1983), les verbes d'état portent une causalité implicite interne.", "v": false, "x": "Ils portent une causalité externe : « Ted déteste Paul » → la cause est chez Paul."},
      {"cid": "n10", "s": "Dans les cultures collectivistes, on explique davantage les comportements par la situation et les relations sociales.", "v": true, "x": "Vue interdépendante du soi (Markus et Kitayama, 1991)."},
      {"cid": "n10", "s": "Selon Morris, Nisbett et Peng (1995), la perception de la causalité physique diffère entre Américains et Chinois.", "v": false, "x": "La causalité physique est perçue pareil ; c'est la causalité sociale qui diffère."},
      {"cid": "n10", "s": "Dans l'étude des poissons, les participants chinois expliquent plus souvent le mouvement du poisson par le groupe.", "v": true, "x": "Biais situationnel chez les collectivistes."},
      {"cid": "n10", "s": "Selon Duff et Newman (1993), plus on est individualiste, plus le rappel penche vers l'acteur.", "v": true, "x": "Corrélation de 0,35, significative."},
      {"cid": "n10", "s": "Selon la norme sociale d'internalité, les explications internes dominent parce qu'elles sont valorisées socialement.", "v": true, "x": "Beauvois et Dubois : valeur sociale, pas vérité."},
      {"cid": "n10", "s": "Pour être une norme sociale selon Dubois, une tendance doit correspondre à ce qui est vrai.", "v": false, "x": "Un des critères est justement d'être indépendante du critère de vérité."},
      {"cid": "n10", "s": "La norme d'internalité relève d'un apprentissage social, notamment à l'école.", "v": true, "x": "C'est l'un des 4 critères de Dubois (1994)."},
      {"cid": "n10", "s": "Dans le paradigme d'autoprésentation, une personne clairvoyante choisit plus d'explications internes pour se faire bien voir.", "v": true, "x": "Et moins pour se faire mal voir."},
      {"cid": "n10", "s": "Dans la typologie de Fiske et Taylor, l'avare cognitif est une explication motivationnelle des biais.", "v": false, "x": "C'est une explication cognitive ; la motivationnelle est le tacticien motivé."},
      {"cid": "n14", "src": "annale", "s": "Dans les modèles interlocutoires, la notion de contrat de communication apparaît.", "v": true, "x": "Jacques : les interlocuteurs sont associés dans un seul discours, avec un contrat (réciprocité, contractualisation, influence)."},
      {"cid": "n14", "src": "annale", "s": "La notion de contrat de communication apparaît avec les modèles linguistiques.", "v": false, "x": "Elle apparaît avec les modèles interlocutoires (Jacques). Les linguistiques (Hymes, Jakobson) restent idéaux."},
      {"cid": "n14", "src": "annale", "s": "Les modèles linguistiques (Jakobson) distinguent un niveau intra-individuel et un niveau inter-individuel.", "v": false, "x": "Ces deux niveaux viennent du modèle psychosociologique (Anzieu et Martin)."},
      {"cid": "n14", "src": "annale", "s": "Les communications sociales peuvent être vues comme des lieux de régulation d'une dynamique relationnelle et de transmission d'informations sociales.", "v": true, "x": "Elles servent à transmettre des attentes sociales et à réguler la relation."},
      {"cid": "n14", "src": "annale", "s": "Shannon et Weaver (1949) proposent un modèle dit « technique ».", "v": true, "x": "Un émetteur envoie un message à un récepteur : E → R."},
      {"cid": "n14", "src": "annale", "s": "Parmi les modèles de la communication sociale, on distingue les modèles techniques et les modèles intercommunicatoires.", "v": false, "x": "Les 4 familles : technique, linguistique, psychosociologique, interlocutoire."},
      {"cid": "n14", "s": "Le modèle technique suppose un système idéal, sans parasites.", "v": true, "x": "C'est sa limite : distractions et erreurs de mots ne sont pas prises en compte."},
      {"cid": "n14", "s": "Le contrat de communication repose sur la réciprocité, la contractualisation et l'influence interpersonnelle.", "v": true, "x": "Les 3 principes du modèle interlocutoire."},
      {"cid": "n14", "s": "Dans le contrat de communication, la contractualisation signifie qu'on est librement tenu de respecter les règles.", "v": true, "x": "Ex : dans un conflit, chacun parle à son tour."},
      {"cid": "n14", "s": "Une information exacte mais sans enjeu entre deux personnes suffit à faire une communication sociale.", "v": false, "x": "Il faut un enjeu relationnel : élaboration, sens partagé, guide pour les conduites."},
      {"cid": "n14", "s": "Une rumeur est un message non vérifiable et non vérifié.", "v": true, "x": "Ce n'est pas une communication sociale au sens du cours."},
      {"cid": "n14", "s": "Pour Abric, la co-construction signifie que l'émission et la réception sont simultanées.", "v": true, "x": "Chacun est à la fois émetteur et récepteur."},
      {"cid": "n14", "s": "Pour Abric, dans la co-construction, l'émetteur parle d'abord puis le récepteur répond.", "v": false, "x": "Émission et réception sont simultanées."},
      {"cid": "n14", "s": "Dans la typologie de Moles, le réseau « en arrosoir » correspond à un individu qui s'adresse à plusieurs individus.", "v": true, "x": "C'est la logique collective (mass médias)."},
      {"cid": "n14", "s": "Dans la typologie de Moles, le réseau « en tuyau » correspond à la logique collective.", "v": false, "x": "Le tuyau est interpersonnel (A → B) ; l'arrosoir est collectif."},
      {"cid": "n14", "s": "La dimension informative d'un échange permet notamment de renforcer son identité sociale.", "v": true, "x": "On apprend sur l'environnement, on se situe, on s'auto-évalue."},
      {"cid": "n14", "s": "Selon la dimension de comparaison sociale, il est plus facile de changer un individu isolé qu'un groupe.", "v": false, "x": "C'est l'inverse : plus facile de changer un groupe qu'un individu isolé."},
      {"cid": "n14", "s": "Plus on investit dans une relation, plus on veut la faire durer : c'est l'implication.", "v": true, "x": "Dimension d'interaction sociale."},
      {"cid": "n14", "s": "La seule transmission d'informations suffit à faire une communication sociale.", "v": false, "x": "Il faut une élaboration, un partage de significations et un guide pour les conduites."},
      {"cid": "n14", "s": "Dans le schéma Source → Cible, la cible renvoie des feedbacks, souvent non verbaux.", "v": true, "x": "La source ajuste son message en fonction."},
      {"cid": "n14", "s": "Dans le modèle de Lasswell, la dernière question est « avec quels effets ? ».", "v": true, "x": "Qui, dit quoi, dans quel canal, à qui, avec quels effets."},
      {"cid": "n14", "s": "Dans le modèle de Lasswell, la dernière question est « pourquoi ? ».", "v": false, "x": "C'est « avec quels effets ? »."},
      {"cid": "n14", "s": "Après un effort physique (vélo), les participants jugent une personne moins attirante.", "v": false, "x": "Ils la jugent plus attirante : ils attribuent par erreur leur cœur qui bat à l'attirance."},
      {"cid": "n14", "s": "Rappeler à quelqu'un qu'il est libre de refuser augmente l'acceptation d'une demande de don et le montant donné.", "v": true, "x": "Évocation de la liberté."},
      {"cid": "n14", "s": "Dans l'étude des gestes, un geste de rejet pendant une dégustation fait juger le yaourt moins bon.", "v": true, "x": "Exprimer une émotion peut amener à la ressentir."},
      {"cid": "n14", "s": "Dans l'étude de Smith et al. (1982), toucher l'avant-bras des clients fait juger la pizza meilleure.", "v": false, "x": "Plus de gens goûtent et achètent, mais le jugement sur la pizza ne change pas."},
      {"cid": "n14", "s": "Dans l'étude de Smith et al. (1982), le contact augmente la dégustation et les achats.", "v": true, "x": "La personne touchée rationalise le contact."},
      {"cid": "n14", "s": "Les deux grandes fonctions de la communication sont transformer, et établir ou renforcer des liens.", "v": true, "x": "Elles mènent au changement social et/ou à l'ordre social."},
      {"cid": "n14", "s": "Le modèle interlocutoire associe les interlocuteurs dans un seul et même discours.", "v": true, "x": "Modèle de Jacques."},
      {"cid": "n14", "s": "Le modèle psychosociologique d'Anzieu et Martin distingue un niveau intra-individuel et un niveau inter-individuel.", "v": true, "x": "Intra : mêmes codes ; inter : influence mutuelle."},
    ],
  },
};
