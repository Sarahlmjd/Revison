// Entraînement à la partie rédigée (méthodo). Chaque question : 3 propositions correctes + ce qui rapporte les points.
export const REDAC = {
  "2k4cj4o": [
    {
      title: "Exercice 1 · Masque et reconnaissance des émotions (session 2, 2022-2023)",
      ctx: "Des enfants de 3 ans et de 5 ans (276 au total, 138 par âge) voient 60 photos : 15 personnes posent la joie et la tristesse, avec et sans masque. Toutes les photos sont mélangées, l'enfant dit l'émotion. On mesure le % de réponses correctes. Résultats : joie avec masque 82 et 91 %, joie sans masque 90 et 99 %, tristesse avec masque 45 et 50 %, tristesse sans masque 50 et 55 % (une valeur par âge).",
      qs: [
        { q: "Quelles sont les VI ? Précisez leur statut, le statut des groupes de mesures et justifiez.",
          p: [
            "Âge : A₂ (3 ans : a3 ; 5 ans : a5). VI invoquée, car c'est une caractéristique de l'enfant. Groupes de mesures nécessairement indépendants, car la VI est invoquée : un enfant a soit 3 ans, soit 5 ans.",
            "Émotion : E₂ (joie : j ; tristesse : t). VI provoquée, car c'est une caractéristique des photos créées pour l'étude. Groupes de mesures répétés, pour éviter les problèmes d'interprétation dus à la variabilité interindividuelle et réduire le nombre de participants.",
            "Masque : M₂ (avec masque : am ; sans masque : sm). VI provoquée (caractéristique des stimuli). Groupes de mesures répétés : chaque enfant voit les deux conditions, ce qui évite les biais liés aux différences entre les enfants et demande moins de participants.",
          ],
          pts: "0,25 pt par élément, donc 1 pt par VI : formalisme, statut, GM, justification. Jamais « VI indépendante » : ce sont les groupes de mesures qui sont indépendants ou répétés." },
        { q: "Quelle est la VD ? Quelle autre VD aurait pu être ajoutée ?",
          p: [
            "VD : pourcentage de réponses correctes, noté P (de 0 à 100). On aurait pu ajouter le temps de réponse.",
            "La VD est le % d'émotions correctement reconnues (P). Autre VD possible : le type d'erreur commise (quelle émotion est donnée à la place de la bonne).",
            "VD = P, % de bonnes reconnaissances. Une autre VD pertinente serait le mimétisme facial de l'enfant face aux photos.",
          ],
          pts: "Nommer la VD avec un symbole et son étendue, puis proposer une VD pertinente pour le phénomène étudié." },
        { q: "Nom du plan, justification, représentation classique, formalisme A<G>*T, nombre de GM et de sujets.",
          p: [
            "Plan factoriel 2 × 2 × 2, car il permet d'étudier toute la décomposition canonique : toutes les combinaisons des degrés des VI sont représentées. Formalisme : S138<A₂>*E₂*M₂. Il y a 2 × 2 × 2 = 8 groupes de mesures et 2 groupes de sujets (276 enfants).",
            "C'est un plan factoriel complet (A₂ × E₂ × M₂) : on croise toutes les VI, ce qui permet de tester les effets principaux et toutes les interactions. Tableau : a3 et a5 en lignes ; j-am, j-sm, t-am, t-sm en colonnes, soit GM1 à GM8. S138<A₂>*E₂*M₂ : 8 GM, 2 groupes de 138 sujets.",
            "Plan factoriel 2*2*2, seul plan qui couvre toute la décomposition canonique. S est emboîté dans A₂ (S138<A₂>) et croisé avec E₂ et M₂ (*E₂*M₂), d'où S138<A₂>*E₂*M₂. Total : 8 groupes de mesures, 2 groupes de sujets, n = 276.",
          ],
          pts: "Le nom du plan, la justification « toute la décomposition canonique », un tableau avec chaque GM numéroté, le formalisme, puis le nombre de GM et de sujets." },
        { q: "Précautions concernant la sélection des participants ?",
          p: [
            "Caractéristiques générales : même niveau de scolarisation, équilibre filles/garçons, milieux socio-économiques variés. Au regard de la tâche : vue correcte ou corrigée, pas de difficulté d'élocution. Au regard du phénomène : absence de trouble neurodéveloppemental ou de trouble pouvant affecter les émotions ou l'attention.",
            "Il faudra des groupes de 3 et 5 ans comparables (sexe, milieu socio-culturel, mode de garde, scolarisation). Les enfants doivent bien voir les photos et pouvoir répondre oralement. On exclut ceux qui ont un trouble du développement ou un trouble émotionnel.",
            "Trois niveaux de précaution. 1) Profil général : âge précis, genre, milieu familial. 2) La tâche : vision normale ou corrigée, niveau de langage suffisant pour nommer joie et tristesse. 3) Le phénomène : pas de TND ni de trouble de l'attention ou des émotions.",
          ],
          pts: "Penser aux 3 catégories : caractéristiques générales, au regard de la tâche, au regard du phénomène étudié." },
        { q: "Précautions concernant l'élaboration du matériel ?",
          p: [
            "Choisir des personnes photographiées variées (genre, âge, couleur de peau). Standardiser les photos : même cadrage, même fond, même taille. Faire un pré-test pour vérifier que chaque expression est bien reconnue.",
            "Les 60 photos doivent être identiques en format (mêmes parties du visage, fond uni, même luminosité) ; seul le masque et l'émotion changent. Un pré-test auprès d'adultes vérifie que la joie et la tristesse sont bien identifiées sans masque.",
            "Pour que seule la VI varie, les photos sont prises dans les mêmes conditions (fond, taille, éclairage) et le même masque est utilisé pour tous. Les 15 personnes sont diversifiées, et un pré-test valide la reconnaissance de chaque expression.",
          ],
          pts: "Diversité des stimuli, standardisation (seule la VI varie), pré-test du matériel." },
        { q: "Précautions concernant la procédure ?",
          p: [
            "Contrebalancer l'ordre de présentation des 60 photos (ordre pseudo-aléatoire différent pour chaque enfant), pour éviter les effets d'ordre comme la fatigue. Standardiser les consignes, le moment de passation et l'expérimentateur.",
            "Pour éviter les effets séquentiels (fatigue, apprentissage), chaque enfant voit les photos dans un ordre différent (contrebalancement). Même consigne, même heure de la journée, même expérimentateur avec la même attitude pour tous.",
            "Les mesures étant répétées, on met en place un contrebalancement de l'ordre des photos. On standardise la passation : consignes identiques, même lieu, même moment de la journée, même personne. Consentement des parents recueilli.",
          ],
          pts: "Le mot « contrebalancement » est attendu dès qu'il y a des GM répétés. Puis la standardisation." },
        { q: "Traitez H1 : la joie devrait être mieux reconnue que la tristesse.",
          p: [
            "HT : la joie serait mieux reconnue que la tristesse. Caractérisation : effet principal de E₂ sur P. HO : le % de réponses correctes devrait être plus grand pour la joie que pour la tristesse. PE : Pj > Pt. Vérification : Pj = 90,5 ; Pt = 50. Conclusion PE : 90,5 est numériquement plus grand que 50, ce qui va dans le sens de la PE. Conclusion opérationnelle : P semble plus grand pour la joie. Il semble exister un effet principal de E₂ sur P, sous réserve de vérification statistique. Conclusion théorique : la joie semble mieux reconnue.",
            "Effet principal de la VI E₂ sur la VD P. HO : P devrait être supérieur pour j que pour t. PE : Pj > Pt. Moyennes : Pj = (82+90+91+99)/4 = 90,5 ; Pt = (45+50+50+55)/4 = 50. La PE semble vérifiée (90,5 > 50). Il semble donc exister un effet principal de E₂, sous réserve de vérification statistique : la joie semble mieux reconnue que la tristesse.",
            "On attend un effet principal de E₂ sur P (HO : plus de bonnes réponses pour la joie ; PE : Pj > Pt). Avec Pj = 90,5 et Pt = 50, les résultats vont numériquement dans le sens de la PE. Au niveau descriptif, il semble exister un effet principal de l'émotion, à confirmer par des statistiques inférentielles.",
          ],
          pts: "Les 8 étapes : HT, caractérisation, HO, PE, puis conclusions PE, opérationnelle, existence de l'effet (« sous réserve de vérification statistique »), théorique." },
        { q: "Traitez H2 : le masque devrait altérer la reconnaissance des émotions.",
          p: [
            "Caractérisation : effet principal de M₂ sur P. HO : P devrait être plus grand sans masque qu'avec masque. PE : Psm > Pam. Psm = 73,5 ; Pam = 67. 73,5 est numériquement plus grand que 67, ce qui va dans le sens de la PE. Il semble exister un effet principal de M₂ sur P, sous réserve de vérification statistique : le masque semble altérer la reconnaissance des émotions.",
            "Effet principal de M₂. PE : Psm > Pam. Pam = (82+91+45+50)/4 = 67 ; Psm = (90+99+50+55)/4 = 73,5. Les données vont dans le sens de la PE : P semble plus élevé pour les visages sans masque. Il semble que le port du masque diminue la reconnaissance, sous réserve de vérification statistique.",
            "H2 porte sur un effet principal de la VI M₂ sur la VD P (PE : Psm > Pam). Résultats : 73,5 contre 67, donc la PE semble vérifiée. Conclusion théorique prudente : le masque semble gêner la reconnaissance des émotions chez l'enfant.",
          ],
          pts: "Même démarche que H1. Toujours une formulation prudente : « il semble », « sous réserve de vérification statistique »." },
        { q: "Traitez H3 : l'effet du masque devrait être différent selon l'émotion.",
          p: [
            "Caractérisation : effet d'interaction du 1er ordre entre M₂ et E₂ sur P. HO : P devrait être plus grand sans masque qu'avec masque, et cet écart devrait être différent pour la joie et la tristesse. PE : (Psm − Pam)j ≠ (Psm − Pam)t. Joie : 94,5 − 86,5 = 8 ; tristesse : 52,5 − 47,5 = 5. 8 ≠ 5, ce qui va dans le sens de la PE. Il semble exister un effet d'interaction du 1er ordre, sous réserve de vérification statistique.",
            "Interaction du 1er ordre M₂ × E₂. PE : (Psm − Pam)j ≠ (Psm − Pam)t. Moyennes : j-am 86,5 ; j-sm 94,5 ; t-am 47,5 ; t-sm 52,5. L'écart dû au masque est de 8 pour la joie et de 5 pour la tristesse : la PE semble vérifiée. L'impact du masque semble légèrement plus fort pour la joie.",
            "On teste un effet d'interaction entre le masque et l'émotion. Écart sm − am : 8 points pour la joie, 5 pour la tristesse. Ces écarts sont numériquement différents, ce qui va dans le sens de la PE. On représente les résultats par un graphique (deux courbes j et t). L'effet du masque semble varier selon l'émotion, sous réserve de vérification statistique.",
          ],
          pts: "La PE d'interaction compare deux écarts. Dès qu'il y a une interaction : faire un graphique." },
        {"q": "Caractérisez l'hypothèse H4 et représentez les résultats. (H4 : l'effet testé en H3 pourrait varier selon l'âge.)", "p": ["H4 porte sur un effet d'interaction du 2nd ordre entre A₂, M₂ et E₂ sur P. On fait deux graphiques côte à côte avec la même échelle, un pour les 3 ans et un pour les 5 ans. Sur chacun, sm et am en abscisse, une ligne pour la joie et une ligne pour la tristesse.", "Effet d'interaction du 2nd ordre A₂ × M₂ × E₂ : on se demande si l'interaction de H3 change selon l'âge. À 3 ans, l'écart dû au masque est de 8 pour la joie et 5 pour la tristesse. À 5 ans, c'est aussi 8 et 5. Les deux graphiques ont la même forme : il ne semble pas y avoir d'interaction du 2nd ordre, sous réserve de vérification statistique."], "pts": "H3 met en jeu 2 VI, H4 en ajoute une 3e : c'est le 2nd ordre. Un graphique par âge."},
        { q: "Y a-t-il un motif qui limite la généralisation des résultats ?",
          p: [
            "Oui, un effet plafond : les scores pour la joie sont très élevés (jusqu'à 99 %) car la tâche est facile, on ne distingue plus finement les enfants. Cela limite la généralisation.",
            "Les scores de joie approchent 100 %, ce qui évoque un effet plafond : la VD discrimine mal les participants. De plus, on ne sait pas dans quelle culture l'étude a été menée, les résultats ne seraient peut-être pas les mêmes ailleurs.",
            "La validité externe est limitée par un effet plafond (tâche trop facile pour la joie) et par un possible biais culturel : l'expression et la lecture des émotions peuvent varier selon les pays.",
          ],
          pts: "Repérer dans les résultats un effet plafond ou plancher, et l'expliquer." },
      ],
    },
    {
     "title": "Exercice 2 · Amorçage et cookies (session 2, 2023-2024)",
     "ctx": "168 enfants (la moitié a 6 ans, l'autre 10 ans) viennent pour une fausse tâche de « dégustation ». Ils regardent d'abord 15 secondes un personnage de dessin animé (l'amorce) : en surpoids pour une moitié, de poids normal pour l'autre. Juste avant, la moitié des enfants a fait une activité sur la santé (choisir la meilleure option parmi 5 paires de cartes), l'autre moitié non. Ils reçoivent un bol de 8 cookies, doivent en goûter au moins un et le noter de 1 à 5. On relève le nombre de cookies mangés.",
     "tab": [
      [
       "Cookies mangés",
       "Santé activée, surpoids",
       "Santé activée, normal",
       "Non activée, surpoids",
       "Non activée, normal"
      ],
      [
       "6 ans",
       "3",
       "3,1",
       "5,10",
       "4,10"
      ],
      [
       "10 ans",
       "2,90",
       "2,95",
       "5,23",
       "4,23"
      ]
     ],
     "hyp": [
      "H1 : la consommation diffère selon l'âge.",
      "H2 : les enfants qui voient l'amorce en surpoids mangent plus de cookies.",
      "H3 : l'activité sur la santé diminue la consommation.",
      "H4 : l'effet de l'amorce (H2) est modulé par la présence ou non de l'activité santé."
     ],
     "qs": [
      {
       "q": "Faites l'inventaire des VI, précisez leur statut, le statut des groupes de mesures et justifiez.",
       "p": [
        "Âge : A₂ (6 ans : a6 ; 10 ans : a10). VI invoquée, GM nécessairement indépendants car la VI est invoquée. Amorce : P₂ (surpoids : ps ; poids normal : pn). VI provoquée, GM indépendants, certainement pour diminuer les problèmes dus à la variabilité intra-individuelle. Action santé : AS₂ (activée : as1 ; non activée : as0). VI provoquée, GM indépendants, pour la même raison.",
        "Trois VI. A₂ (a6, a10) est invoquée : un enfant a soit 6 ans, soit 10 ans, donc GM indépendants. P₂ (ps, pn) est provoquée, avec des GM indépendants : un enfant qui verrait les deux personnages et mangerait deux fois n'aurait plus la même faim. AS₂ (as1, as0) est provoquée, GM indépendants : une fois les idées sur la santé activées, on ne peut pas les effacer."
       ],
       "pts": "Ici les 3 VI sont en GM indépendants. Provoquée ne veut pas dire répétée : cherche dans l'énoncé si « la moitié des enfants » passe chaque condition."
      },
      {
       "q": "Quelle est la VD de l'étude ?",
       "p": [
        "VD : nombre de cookies mangés par les enfants, notée N, de 1 à 8 (un cookie minimum obligatoire).",
        "La VD est N, le nombre de cookies réellement mangés, avec une étendue de 1 à 8. On aurait pu aussi demander combien de cookies l'enfant aimerait manger."
       ],
       "pts": "Le piège est l'étendue : de 1 à 8, pas de 0 à 8. La note de dégustation n'est pas la VD."
      },
      {
       "q": "Précisez le plan, justifiez-le, représentez-le de manière classique puis avec A<G>*T. Nombre de GM et de groupes de sujets.",
       "p": [
        "Plan factoriel 2 × 2 × 2 : c'est le seul qui permet d'étudier toute la décomposition canonique, car toutes les combinaisons entre les degrés des VI sont représentées. Tableau : a6 et a10 croisés avec as1 et as0 en lignes, ps et pn en colonnes, soit GM1 à GM8. Formalisme : S21<A₂*P₂*AS₂>. 8 groupes de mesures et 8 groupes de sujets (168 / 8 = 21).",
        "C'est un plan factoriel A₂ × P₂ × AS₂. S21<A₂*P₂*AS₂> : le facteur sujet est emboîté dans les trois VI car elles sont toutes en GM indépendants. Vérification : 21 × 2 × 2 × 2 = 168 enfants. 8 GM et 8 groupes de sujets."
       ],
       "pts": "Pour vérifier : le nombre à côté de S multiplié par les VI entre < > doit donner l'effectif total. Rien après *, car aucune VI n'est répétée."
      },
      {
       "q": "Quelles précautions prendriez-vous concernant la sélection des sujets ?",
       "p": [
        "Caractéristiques générales : genre, niveau scolaire (redoublant ou non), milieu socio-économique de la famille. Au regard de la tâche : vision correcte, pas de handicap qui gêne les activités, allergies et diabète. Au regard du phénomène : habitudes alimentaires, troubles alimentaires, maladie digestive ou traitement qui modifie l'appétit.",
        "On équilibre les groupes sur le genre et le milieu familial. On vérifie la vue et la compréhension des consignes. On contrôle surtout ce qui joue sur la faim : habitudes de goûter, maladies digestives, humeur, traitements, et si l'enfant a déjà reçu une sensibilisation à la santé à l'école."
       ],
       "pts": "Donne au moins 4 éléments, et pense aux 3 catégories. Ici le phénomène, c'est l'alimentation : allergies et appétit sont attendus."
      },
      {
       "q": "Quelles précautions prendriez-vous concernant l'élaboration du matériel ?",
       "p": [
        "Personnages : mêmes détails (yeux, bouche, position des bras), couleur neutre, non sexués, et qui ne ressemblent pas à un dessin animé connu. Seule la corpulence change. Cartes santé : même taille, 5 thèmes liés à la santé, une bonne et une mauvaise option par thème, plutôt en images pour les 6 ans. Cookies : 8 par enfant, tous identiques, dans le même bol.",
        "Les deux amorces ne diffèrent que par la masse corporelle. Pour les cartes, on utilise surtout des images car à 6 ans les enfants apprennent encore à lire. L'échelle de dégustation va de 1 à 5, avec « dégoutant » et « délicieux » aux extrêmes. Les cookies ont la même taille, la même forme et le même goût."
       ],
       "pts": "Passe en revue chaque matériel de l'énoncé : personnages, cartes, échelle, cookies. Seule la VI doit varier."
      },
      {
       "q": "Quelles précautions prendriez-vous concernant la procédure ?",
       "p": [
        "Consentement, consignes et expérimentateur identiques pour tous. Moment de la journée contrôlé : on vérifie quand l'enfant a mangé pour la dernière fois. Passation dans des box individuels, pour éviter l'influence des autres enfants.",
        "On standardise la consigne, le lieu et la durée. Tous les enfants passent à la même distance d'un repas, sinon la faim devient une variable parasite. Ils sont seuls pendant la dégustation. On peut faire varier l'ordre des 5 thèmes de l'activité santé."
       ],
       "pts": "Pas de contrebalancement des conditions ici, car aucune VI n'est en GM répétés. L'élément clé, c'est le moment du dernier repas."
      },
      {
       "q": "Traitez l'hypothèse H1.",
       "p": [
        "HT : on s'attend à ce que la consommation diffère selon l'âge des enfants. Caractérisation : effet principal de la VI A₂ sur la VD N. HO : le nombre de cookies mangés sera différent selon que les enfants ont 6 ans ou 10 ans. PE : Na6 ≠ Na10. Vérification : Na6 = 3,825 ; Na10 = 3,828. Conclusion PE : 3,825 est légèrement différent de 3,828, ce qui va dans le sens de la PE. Conclusion opérationnelle : N semble différer selon l'âge. Il semble exister un effet principal de A₂ sur N, sous réserve de vérification statistique. Conclusion théorique : la différence selon l'âge semble très faible.",
        "Effet principal de A₂ sur N. PE : Na6 ≠ Na10. Moyennes : (3+3,1+5,10+4,10)/4 = 3,825 et (2,90+2,95+5,23+4,23)/4 = 3,828. Les deux valeurs sont numériquement différentes, donc cela va dans le sens de la PE, mais l'écart est minuscule. Il semble exister un effet principal de l'âge, sous réserve de vérification statistique, et il est probable que cet écart ne soit pas significatif."
       ],
       "pts": "Barème du corrigé : 0,25 pt pour chaque étape (caractérisation, HO, PE, conclusion PE, conclusion opérationnelle, existence de l'effet, conclusion théorique). L'hypothèse théorique ne rapporte rien. Ne jamais oublier « sous réserve de vérification statistique ». Ici 0,25 pt de bonus si tu dis que l'écart est tellement faible qu'il faut vérifier la significativité."
      },
      {
       "q": "Traitez l'hypothèse H2.",
       "p": [
        "HT : les enfants qui voient un personnage en surpoids consommeraient davantage d'aliments « malsains ». Caractérisation : effet principal de P₂ sur N. HO : N devrait être plus grand pour l'amorce en surpoids que pour l'amorce de poids normal. PE : Nps > Npn. Nps = 4,06 ; Npn = 3,60. 4,06 est numériquement plus grand que 3,60, ce qui va dans le sens de la PE. N semble supérieur avec l'amorce en surpoids. Il semble exister un effet principal de P₂ sur N, sous réserve de vérification statistique. Il semble y avoir une plus grande consommation de cookies quand le personnage est en surpoids.",
        "On attend un effet principal de la VI P₂ sur la VD N (PE : Nps > Npn). Nps = (3+5,10+2,90+5,23)/4 = 4,06 et Npn = (3,1+4,10+2,95+4,23)/4 = 3,60. La PE semble vérifiée. Il semble exister un effet principal du type d'amorce, sous réserve de vérification statistique."
       ],
       "pts": "Barème du corrigé : 0,25 pt pour chaque étape (caractérisation, HO, PE, conclusion PE, conclusion opérationnelle, existence de l'effet, conclusion théorique). L'hypothèse théorique ne rapporte rien. Ne jamais oublier « sous réserve de vérification statistique »."
      },
      {
       "q": "Traitez l'hypothèse H3.",
       "p": [
        "HT : une activité santé au préalable amènerait globalement moins de consommation. Caractérisation : effet principal de AS₂ sur N. HO : N devrait être inférieur si l'action santé est activée. PE : Nas1 < Nas0. Nas1 = 2,99 ; Nas0 = 4,67. 2,99 est numériquement plus petit que 4,67, ce qui va dans le sens de la PE. N semble inférieur quand la santé est activée. Il semble exister un effet principal de AS₂ sur N, sous réserve de vérification statistique. Activer des informations sur la santé semble réduire la consommation de cookies.",
        "Effet principal de AS₂ sur N. PE : Nas1 < Nas0. Moyennes : (3+3,1+2,90+2,95)/4 = 2,99 contre (5,10+4,10+5,23+4,23)/4 = 4,67. Les résultats vont dans le sens de la PE : il semble exister un effet principal de l'activité santé, sous réserve de vérification statistique."
       ],
       "pts": "Le mot « globalement » dans l'énoncé annonce un effet principal : on mélange toutes les autres conditions."
      },
      {
       "q": "Traitez l'hypothèse H4.",
       "p": [
        "HT : l'effet de l'amorce supposé en H2 devrait être modulé par l'activité santé. Caractérisation : effet d'interaction du 1er ordre entre P₂ et AS₂ sur N. HO : N devrait être supérieur avec le personnage en surpoids plutôt qu'en poids normal, et l'écart entre les deux devrait différer selon que l'action santé est activée ou non. PE : (Nps − Npn)as1 ≠ (Nps − Npn)as0. as1 : 2,95 − 3,025 = −0,08. as0 : 5,165 − 4,165 = 1. −0,08 est différent de 1, ce qui va dans le sens de la PE. Il semble exister un effet d'interaction du 1er ordre entre P₂ et AS₂ sur N, sous réserve de vérification statistique. L'effet de l'amorce semble différent selon que l'activité santé a eu lieu ou non.",
        "Interaction du 1er ordre P₂ × AS₂. PE : (Nps − Npn)as1 ≠ (Nps − Npn)as0. Sans activité santé, l'amorce en surpoids fait manger 1 cookie de plus. Avec l'activité santé, l'écart disparaît presque (−0,08). Graphique : ps et pn en abscisse, une ligne pour as1, une ligne pour as0. Les lignes ne sont pas parallèles et ne se croisent pas. Il semble exister une interaction, sous réserve de vérification statistique."
       ],
       "pts": "Pour une interaction, l'HO et la PE valent 0,5 pt chacune : l'HO s'écrit en 2 morceaux (l'effet de départ, puis l'écart qui change). Le graphique est obligatoire, prends des crayons de couleur."
      },
      {
       "q": "Les auteurs demandent de coter la dégustation. Quel en est l'intérêt d'un point de vue méthodologique ?",
       "p": [
        "La dégustation n'est pas analysée, car aucune hypothèse ne porte dessus. La consigne sert de prétexte à la participation et amène l'enfant à goûter au moins un cookie.",
        "C'est un prétexte : les enfants ne savent pas qu'on compte les cookies mangés, donc ils se comportent plus naturellement. La note donnée n'est reliée à aucune hypothèse."
       ],
       "pts": "0,5 pt : dire que c'est un prétexte, et que cela oblige à goûter au moins un cookie."
      },
      {
       "q": "Pour l'activité santé, les auteurs « espèrent qu'ils vont choisir les bonnes options ». Quel est l'intérêt de cette vérification ?",
       "p": [
        "C'est une vérification de la validité interne : de bonnes réponses montrent que les enfants ont été actifs et que les connaissances sur la santé ont bien été activées.",
        "Si les enfants choisissent les bonnes options, on peut penser que la condition « santé activée » a vraiment fonctionné. Sinon, on ne pourrait pas attribuer les résultats à cette VI. Cela touche donc à la validité interne de l'étude."
       ],
       "pts": "Le mot attendu : validité interne."
      }
     ]
    },
    {
     "title": "Exercice 3 · Cognition incarnée (session 1, 2023-2024)",
     "ctx": "92 enfants de 4 ans (autant de filles que de garçons), venant de 8 centres Petite Enfance, apprennent le nom de 6 continents et d'un animal par continent, sur un grand tapis avec des peluches. Trois séances de 10 minutes sur trois jours. La moitié est en condition « intégrée » (aller sur chaque continent, nommer, imiter l'animal), l'autre en condition « non intégrée » (tourner autour du tapis entre deux peluches, sans lien avec le contenu). Chaque enfant est évalué tout de suite, puis 5 semaines après. Score de rappel sur 24.",
     "tab": [
      [
       "Score de rappel",
       "Intégrée, immédiat",
       "Intégrée, différé",
       "Non intégrée, immédiat",
       "Non intégrée, différé"
      ],
      [
       "Filles",
       "17,07",
       "15,14",
       "15,38",
       "13,62"
      ],
      [
       "Garçons",
       "17",
       "15",
       "15,01",
       "12,98"
      ]
     ],
     "hyp": [
      "H1 : la performance se dégrade avec le temps.",
      "H2 : la performance globale est meilleure quand l'activité physique est intégrée.",
      "H3 : l'effet supposé en H2 diffère selon le moment du rappel.",
      "H4 : l'effet supposé en H3 diffère selon le sexe."
     ],
     "note": "Le sujet est un vrai sujet d'examen, mais tu n'avais pas le corrigé. Les propositions sont écrites par Claude, sur le modèle des corrigés des exercices 1, 2 et 5.",
     "qs": [
      {
       "q": "Faites l'inventaire des VI, précisez leur statut, le statut des groupes de mesures et justifiez.",
       "p": [
        "Condition d'apprentissage : C₂ (intégrée : i ; non intégrée : ni). VI provoquée, GM indépendants, certainement pour diminuer les problèmes dus à la variabilité intra-individuelle. Moment du rappel : R₂ (immédiat : im ; différé : di). VI provoquée, GM répétés, pour diminuer les problèmes dus à la variabilité interindividuelle et réduire le nombre de participants. Sexe : X₂ (filles : f ; garçons : g). VI invoquée, GM nécessairement indépendants.",
        "Trois VI. C₂ (i, ni), provoquée, GM indépendants : un enfant qui a déjà appris les continents avec une méthode ne peut pas les réapprendre avec l'autre. R₂ (im, di), provoquée, GM répétés : on compare chaque enfant à lui-même, 5 semaines après. X₂ (f, g), invoquée, donc GM indépendants."
       ],
       "pts": "N'oublie pas le sexe : il est dans le tableau et dans H4. Le tableau de résultats montre toujours toutes les VI."
      },
      {
       "q": "Quelle est la VD de l'étude ? Quelle autre VD pourriez-vous proposer ?",
       "p": [
        "VD : score de rappel, noté S, de 0 à 24. Autre VD possible : le temps mis pour répondre.",
        "La VD est le score de rappel S, étendue 0 à 24. On pourrait ajouter le nombre d'erreurs de confusion entre deux continents, ou le plaisir ressenti pendant l'activité."
       ],
       "pts": "Un symbole, une étendue, puis une VD pertinente pour l'apprentissage."
      },
      {
       "q": "Précisez le plan, justifiez-le, représentez-le de manière classique puis avec A<G>*T. Nombre de GM et de groupes de sujets.",
       "p": [
        "Plan factoriel 2 × 2 × 2, seul plan qui permet d'étudier toute la décomposition canonique. Formalisme : S23<C₂*X₂>*R₂. 8 groupes de mesures et 4 groupes de sujets (92 / 4 = 23).",
        "Plan factoriel C₂ × X₂ × R₂ : toutes les combinaisons sont représentées. Tableau : f et g en lignes, i-im, i-di, ni-im, ni-di en colonnes, soit GM1 à GM8. S est emboîté dans C et X (GM indépendants) et croisé avec R (GM répétés), d'où S23<C₂*X₂>*R₂. 23 × 2 × 2 = 92 enfants, 4 groupes de sujets."
       ],
       "pts": "Ne divise que par les VI en GM indépendants : 2 × 2 = 4 groupes, et 92 / 4 = 23."
      },
      {
       "q": "Quelles précautions prendriez-vous concernant la sélection des sujets ?",
       "p": [
        "Caractéristiques générales : âge précis (à 4 ans, quelques mois comptent), milieu socio-culturel, langue parlée à la maison. Au regard de la tâche : pas de trouble moteur, vue et audition correctes, langage suffisant pour nommer. Au regard du phénomène : pas de trouble du développement ou de la mémoire, et pas de connaissances déjà acquises sur les continents.",
        "Les groupes doivent être équivalents en âge, en niveau de langage et en milieu familial. Les enfants doivent pouvoir bouger et parler sans difficulté. On vérifie avant l'étude qu'ils ne connaissent pas déjà les continents et les animaux."
       ],
       "pts": "Les 3 catégories. Ici, pense aux capacités motrices et aux connaissances préalables."
      },
      {
       "q": "Quelles précautions prendriez-vous concernant l'élaboration du matériel ?",
       "p": [
        "Même tapis et mêmes peluches dans les 8 centres. Les animaux doivent être faciles à reconnaître et à imiter, avec des peluches de même taille et de même attrait. Les continents sont bien distincts (couleurs, contours). Pré-test pour vérifier que les noms peuvent être appris à 4 ans.",
        "Un tapis assez grand pour se déplacer et non glissant. Des peluches de taille comparable, faciles à nommer. Les questions du rappel sont les mêmes pour tous, avec des mots simples. On teste le matériel sur quelques enfants avant."
       ],
       "pts": "Tapis, peluches, questions de rappel : passe chaque matériel en revue, et pense au pré-test."
      },
      {
       "q": "Quelles précautions concernant la procédure ? Que proposeriez-vous pour rendre l'étude plus valide ?",
       "p": [
        "Consignes identiques, même adulte, même moment de la journée, consentement des parents. On fait varier l'ordre des continents et des questions. Pour affiner : ajouter un groupe contrôle qui apprend assis, sans activité physique, et un pré-test des connaissances avant l'apprentissage.",
        "On standardise la durée des séances et la quantité d'activité physique dans les deux conditions, pour que seul le lien avec le contenu change. Pour une étude plus valide, on ajouterait une condition sans mouvement et on demanderait aux familles de ne pas retravailler les continents pendant les 5 semaines."
       ],
       "pts": "Deux parties dans la question, donc deux parties dans la réponse. Le groupe contrôle sans mouvement est une bonne idée à citer."
      },
      {
       "q": "Pourquoi une passation individuelle, dans un espace séparé, dans leur centre habituel ? Et pourquoi trois séances de 10 minutes sur trois jours ?",
       "p": [
        "Individuel et espace séparé : pour éviter les distractions et l'influence des autres enfants. Dans leur centre habituel : l'enfant est dans un lieu familier, donc moins stressé et plus naturel. Séances courtes : à 4 ans l'attention est limitée, on évite la fatigue. Réparties sur trois jours : l'apprentissage est mieux consolidé.",
        "Le lieu familier rassure l'enfant et rapproche l'étude de la vraie vie, ce qui est bon pour la validité externe. Seul avec l'adulte, il ne peut pas copier les réponses, ce qui protège la validité interne. Les séances courtes et espacées évitent la fatigue et aident à retenir."
       ],
       "pts": "Relie chaque choix à une raison : attention, fatigue, influence des autres, lieu rassurant."
      },
      {
       "q": "Traitez l'hypothèse H1.",
       "p": [
        "HT : la performance des enfants se dégraderait avec le temps. Caractérisation : effet principal de R₂ sur S. HO : S devrait être plus grand au rappel immédiat qu'au rappel différé. PE : Sim > Sdi. Sim = (17,07+17+15,38+15,01)/4 = 16,12 ; Sdi = (15,14+15+13,62+12,98)/4 = 14,19. 16,12 est numériquement plus grand que 14,19, ce qui va dans le sens de la PE. S semble plus élevé en rappel immédiat. Il semble exister un effet principal de R₂ sur S, sous réserve de vérification statistique. La performance semble se dégrader avec le temps.",
        "Effet principal de R₂ sur S (PE : Sim > Sdi). Moyennes : 16,12 contre 14,19. La PE semble vérifiée : les enfants semblent perdre environ 2 points en 5 semaines, sous réserve de vérification statistique."
       ],
       "pts": "Barème du corrigé : 0,25 pt pour chaque étape (caractérisation, HO, PE, conclusion PE, conclusion opérationnelle, existence de l'effet, conclusion théorique). L'hypothèse théorique ne rapporte rien. Ne jamais oublier « sous réserve de vérification statistique »."
      },
      {
       "q": "Traitez l'hypothèse H2.",
       "p": [
        "HT : l'apprentissage serait meilleur quand l'activité physique est en lien avec le contenu. Caractérisation : effet principal de C₂ sur S. HO : S devrait être plus grand en condition intégrée qu'en condition non intégrée. PE : Si > Sni. Si = (17,07+15,14+17+15)/4 = 16,05 ; Sni = (15,38+13,62+15,01+12,98)/4 = 14,25. 16,05 est numériquement plus grand que 14,25, ce qui va dans le sens de la PE. Il semble exister un effet principal de C₂ sur S, sous réserve de vérification statistique. L'activité physique intégrée semble améliorer l'apprentissage.",
        "Effet principal de C₂ sur S (PE : Si > Sni). Avec 16,05 contre 14,25, les résultats vont dans le sens de la PE. Il semble exister un effet principal de la condition d'apprentissage, sous réserve de vérification statistique."
       ],
       "pts": "Barème du corrigé : 0,25 pt pour chaque étape (caractérisation, HO, PE, conclusion PE, conclusion opérationnelle, existence de l'effet, conclusion théorique). L'hypothèse théorique ne rapporte rien. Ne jamais oublier « sous réserve de vérification statistique »."
      },
      {
       "q": "Traitez l'hypothèse H3.",
       "p": [
        "Caractérisation : effet d'interaction du 1er ordre entre C₂ et R₂ sur S. HO : S devrait être plus grand en condition intégrée qu'en condition non intégrée, et cet écart devrait être différent selon que le rappel est immédiat ou différé. PE : (Si − Sni)im ≠ (Si − Sni)di. Immédiat : 17,04 − 15,20 = 1,84. Différé : 15,07 − 13,30 = 1,77. 1,84 est numériquement différent de 1,77, ce qui va dans le sens de la PE, mais l'écart est très faible. Il semble exister un effet d'interaction du 1er ordre, sous réserve de vérification statistique. L'avantage de l'activité intégrée semble presque le même aux deux moments.",
        "Interaction du 1er ordre C₂ × R₂. PE : (Si − Sni)im ≠ (Si − Sni)di, soit 1,84 ≠ 1,77. La PE est vérifiée numériquement, mais de très peu. Sur le graphique (im et di en abscisse, une ligne par condition), les lignes sont presque parallèles. L'interaction devra donc être confirmée par des statistiques."
       ],
       "pts": "Pour une interaction, l'HO et la PE valent 0,5 pt chacune : l'HO s'écrit en 2 morceaux (l'effet de départ, puis l'écart qui change). Le graphique est obligatoire, prends des crayons de couleur. Quand l'écart est minuscule, dis-le : c'est ce qui donne le bonus."
      },
      {
       "q": "Nommez l'effet testé en H4 et représentez les résultats en lien avec cette hypothèse.",
       "p": [
        "H4 teste un effet d'interaction du 2nd ordre entre C₂, R₂ et X₂ sur S. On fait deux graphiques côte à côte avec la même échelle : un pour les filles, un pour les garçons. Sur chacun, im et di en abscisse, une ligne pour i et une ligne pour ni.",
        "Effet d'interaction du 2nd ordre C₂ × R₂ × X₂ : on se demande si l'interaction de H3 change selon le sexe. Filles : l'écart i − ni passe de 1,69 à 1,52. Garçons : il passe de 1,99 à 2,02. Les deux graphiques se ressemblent beaucoup, les lignes sont presque parallèles dans les deux cas."
       ],
       "pts": "3 VI en jeu, donc 2nd ordre. On ne demande pas de traiter l'hypothèse : nommer l'effet et faire les deux graphiques suffit."
      }
     ]
    },
    {
     "title": "Exercice 5 · Autisme et Lego thérapie (session 2, 2023-2024)",
     "ctx": "30 enfants autistes d'environ 8 ans : 15 suivent des ateliers Lego pendant 18 semaines (par petits groupes de 3, avec 3 rôles : ingénieur, fournisseur, constructeur), 15 sont dans un groupe contrôle. On mesure avant (pré-test) et après (post-test) deux scores. Le score Vineland (noté SV) évalue la communication : plus il est haut, mieux c'est. Le score GARS-2 (noté SG, de 1 à 20) évalue les difficultés de comportement liées à l'autisme : plus il est bas, mieux c'est.",
     "tab": [
      [
       "Moyennes",
       "SV pré",
       "SV post",
       "SG pré",
       "SG post"
      ],
      [
       "Lego",
       "87,25",
       "91,88",
       "7,94",
       "7,44"
      ],
      [
       "Contrôle",
       "82,5",
       "76,06",
       "8,75",
       "9,75"
      ]
     ],
     "hyp": [
      "H1 : quelle que soit la condition, la communication s'améliore au bout de 18 semaines.",
      "H2 : quelle que soit la condition, les difficultés de comportement diminuent.",
      "H3 : l'amélioration de la communication est plus forte avec les ateliers Lego.",
      "H4 : l'amélioration du comportement est plus forte avec les ateliers Lego."
     ],
     "note": "L'énoncé est reconstitué à partir du corrigé, car tu n'avais pas le sujet. Dans H1, H2 et H4, Claude a remis dans le bon sens des comparaisons inversées dans le corrigé. Les conclusions sont les mêmes.",
     "qs": [
      {
       "q": "Faites l'inventaire des VI, précisez leur statut, le statut des groupes de mesures et justifiez.",
       "p": [
        "Condition : C₂ (Lego : l ; contrôle : c). VI provoquée, GM indépendants, pour diminuer les biais dus à la variabilité intra-individuelle. Temps : T₂ (pré-test : pré ; post-test : post). VI provoquée, GM répétés, pour diminuer les biais dus à la variabilité interindividuelle.",
        "Deux VI. C₂ (l, c), provoquée, GM indépendants : un enfant qui a suivi les ateliers ne peut pas redevenir un enfant sans atelier. T₂ (pré, post), provoquée, GM répétés : les mêmes enfants sont mesurés deux fois, donc chacun est comparé à lui-même."
       ],
       "pts": "Avant et après chez les mêmes enfants : toujours des GM répétés."
      },
      {
       "q": "Quelle est (ou quelles sont) la ou les VD de l'étude ?",
       "p": [
        "VD1 : score GARS-2, noté SG, de 1 à 20, qui mesure les difficultés comportementales liées à l'autisme. VD2 : score de communication Vineland, noté SV. Les deux sont mesurées au pré-test et au post-test.",
        "Il y a deux VD : SV (communication, plus c'est haut mieux c'est) et SG (difficultés de comportement, plus c'est bas mieux c'est)."
       ],
       "pts": "Le piège : les deux scores ne vont pas dans le même sens. Note-le tout de suite au brouillon."
      },
      {
       "q": "Précisez le plan, justifiez-le, représentez-le de manière classique puis avec A<G>*T. Nombre de GM et de groupes de sujets.",
       "p": [
        "Plan factoriel 2 × 2, soit 4 groupes de mesures. C'est le seul plan qui permet d'étudier toute la décomposition canonique. Formalisme : S15<C₂>*T₂. 30 sujets répartis en 2 groupes de 15.",
        "Plan factoriel C₂ × T₂ : il combine tous les degrés de toutes les VI et permet de tester l'interaction. Tableau : l et c en lignes, pré et post en colonnes, soit GM1 à GM4. S15<C₂>*T₂, 4 GM, 2 groupes de sujets."
       ],
       "pts": "C est entre < > (GM indépendants), T est après * (GM répétés)."
      },
      {
       "q": "Quelles précautions concernant la sélection des sujets et la constitution des groupes ?",
       "p": [
        "Sexe, âge réel et âge développemental, QI. Diagnostic d'autisme sans autre trouble associé (TDA-H, dys). Capacités verbales, vue correcte, distinction des couleurs, pas de trouble moteur. Autres prises en charge et traitements. Pour les groupes : méthode par pairage (yoked control) afin d'avoir deux groupes équivalents.",
        "Au regard de la tâche : savoir parler, voir les couleurs, manipuler les briques et connaître ou non les Lego. Au regard du phénomène : même profil diagnostique, mêmes suivis (orthophonie, médicaments). On apparie les enfants deux par deux, puis on met un enfant de chaque paire dans chaque groupe."
       ],
       "pts": "La question ajoute « constitution des groupes » : le mot attendu est pairage ou yoked control."
      },
      {
       "q": "Quelles précautions concernant l'élaboration du matériel ?",
       "p": [
        "Des documents faciles à lire et à comprendre (FALC). Assez de notices pour les 18 semaines, donc au moins 18. Des constructions qui ont du sens pour les enfants (animaux, maisons). Une taille de briques adaptée, des couleurs et des formes variées.",
        "On prévoit 18 modèles différents, de difficulté comparable, avec des notices imagées. Les constructions demandent d'utiliser des mots comme devant, derrière, dessus, dessous, pour faire parler les enfants. Chaque rôle a son matériel."
       ],
       "pts": "Pense au nombre de séances : 18 semaines, donc 18 notices."
      },
      {
       "q": "Quelles précautions concernant la procédure ?",
       "p": [
        "Standardisation : consignes, heure de la journée, consentement. Mêmes adultes à chaque séance, avec la même attitude. Contrebalancement des rôles : 18 séances et 3 rôles, donc chaque enfant est 6 fois ingénieur, 6 fois constructeur, 6 fois fournisseur. Pièce aménagée pour éviter les distractions.",
        "On fait tourner les rôles dans un ordre pseudo-aléatoire, pour que chaque enfant fasse chaque rôle autant de fois. On réfléchit à la composition des 5 petits groupes de 3 (sexe, enfants qui se connaissent ou non). Un adulte rassurant peut être présent."
       ],
       "pts": "Le contrebalancement porte ici sur les rôles : 18 / 3 = 6 fois chacun."
      },
      {
       "q": "Traitez l'hypothèse H1.",
       "p": [
        "Caractérisation : effet principal de T₂ sur SV. HO : quelle que soit la condition, le score Vineland devrait être plus grand au post-test qu'au pré-test. PE : SVpost > SVpré. SVpost = (91,88+76,06)/2 = 83,97 ; SVpré = (87,25+82,5)/2 = 84,875. 83,97 est numériquement plus petit que 84,875, ce qui ne va pas dans le sens de la PE. Les enfants ne semblent pas avoir un meilleur score au post-test. Il ne semble pas exister d'effet principal de T₂ sur SV dans le sens attendu, sous réserve de vérification statistique. La communication ne semble globalement pas s'améliorer en 18 semaines.",
        "Effet principal de T₂ sur SV (PE : SVpost > SVpré). Avec 83,97 contre 84,875, la PE ne semble pas vérifiée. Globalement, les capacités de communication ne semblent pas s'améliorer, sous réserve de vérification statistique."
       ],
       "pts": "Une PE peut ne pas être vérifiée, et c'est fréquent. Garde les 9 étapes et écris clairement « ne va pas dans le sens de la PE »."
      },
      {
       "q": "Traitez l'hypothèse H2.",
       "p": [
        "Caractérisation : effet principal de T₂ sur SG. HO : quelle que soit la condition, le score GARS devrait être plus bas au post-test qu'au pré-test. PE : SGpost < SGpré. SGpost = (7,44+9,75)/2 = 8,595 ; SGpré = (7,94+8,75)/2 = 8,345. 8,595 est numériquement plus grand que 8,345, ce qui ne va pas dans le sens de la PE. Il ne semble pas exister d'effet principal de T₂ sur SG dans le sens attendu, sous réserve de vérification statistique. Les difficultés de comportement ne semblent globalement pas diminuer.",
        "Effet principal de T₂ sur SG (PE : SGpost < SGpré, car une amélioration fait baisser le score). Avec 8,595 contre 8,345, la PE ne semble pas vérifiée, sous réserve de vérification statistique."
       ],
       "pts": "S'améliorer veut dire un score GARS plus bas. Le signe de la PE est donc <."
      },
      {
       "q": "Traitez l'hypothèse H3.",
       "p": [
        "Caractérisation : effet d'interaction du 1er ordre entre C₂ et T₂ sur SV. HO : le score Vineland devrait être supérieur au post-test par rapport au pré-test, et cet écart devrait être plus grand en condition Lego qu'en condition contrôle. PE : (SVpost − SVpré)l > (SVpost − SVpré)c. Lego : 91,88 − 87,25 = 4,63. Contrôle : 76,06 − 82,5 = −6,44. 4,63 est numériquement plus grand que −6,44, ce qui va dans le sens de la PE. Il semble exister un effet d'interaction du 1er ordre entre C₂ et T₂ sur SV, sous réserve de vérification statistique. L'amélioration de la communication semble plus forte avec les ateliers Lego.",
        "Interaction du 1er ordre C₂ × T₂. PE : (SVpost − SVpré)l > (SVpost − SVpré)c, soit 4,63 > −6,44. Graphique : pré et post en abscisse, la ligne Lego monte, la ligne contrôle descend. La PE semble vérifiée : la communication semble progresser avec les Lego et reculer sans."
       ],
       "pts": "Pour une interaction, l'HO et la PE valent 0,5 pt chacune : l'HO s'écrit en 2 morceaux (l'effet de départ, puis l'écart qui change). Le graphique est obligatoire, prends des crayons de couleur. Même si H1 n'est pas vérifiée, l'HO de H3 part de l'effet supposé, pas des résultats."
      },
      {
       "q": "Traitez l'hypothèse H4.",
       "p": [
        "Caractérisation : effet d'interaction du 1er ordre entre C₂ et T₂ sur SG. HO : le score GARS devrait être plus bas au post-test qu'au pré-test, et cette baisse devrait être plus grande en condition Lego. PE : (SGpré − SGpost)l > (SGpré − SGpost)c. Lego : 7,94 − 7,44 = 0,5. Contrôle : 8,75 − 9,75 = −1. 0,5 est numériquement plus grand que −1, ce qui va dans le sens de la PE. Il semble exister un effet d'interaction du 1er ordre entre C₂ et T₂ sur SG, sous réserve de vérification statistique. L'amélioration du comportement semble plus forte avec les ateliers.",
        "Interaction du 1er ordre C₂ × T₂ sur SG. On calcule la baisse du score : 0,5 point en Lego, et −1 en contrôle, c'est-à-dire que le score a augmenté. 0,5 > −1, donc la PE semble vérifiée. Sur le graphique, la ligne Lego descend un peu et la ligne contrôle monte."
       ],
       "pts": "Écris l'écart comme une baisse (pré − post), et le signe devient >. Fais bien attention aux nombres négatifs : 0,5 est plus grand que −1."
      },
      {
       "q": "Les auteurs notent la durée des interactions sociales pendant les ateliers. À quoi peut servir cette démarche ?",
       "p": [
        "C'est une vérification de la validité interne : on suppose que les ateliers créent des occasions d'interactions sociales, et on vérifie qu'elles ont bien lieu.",
        "Si les enfants interagissent vraiment pendant les ateliers, on peut penser que c'est ce qui explique les progrès. Cela renforce la validité interne de l'étude."
       ],
       "pts": "Même idée que pour l'activité santé de l'exercice 2 : vérifier que la VI fonctionne, donc validité interne."
      }
     ]
    },
  ],
};
