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
     "title": "Exercice 2 · Bruit et mémoire selon l'âge (inventé sur le modèle des annales)",
     "ctx": "80 participants (40 de 25 ans et 40 de 70 ans) apprennent deux listes de 20 mots : une dans le silence, une avec un bruit de conversation. Après chaque liste, ils rappellent le plus de mots possible. On mesure le nombre de mots rappelés. Résultats : 25 ans, silence 15 et bruit 13 ; 70 ans, silence 12 et bruit 6. H1 : les jeunes devraient mieux se souvenir que les personnes âgées. H2 : le bruit devrait gêner la mémorisation. H3 : le bruit devrait gêner davantage les personnes âgées.",
     "qs": [
      {
       "q": "Quelles sont les VI ? Précisez leur statut, le statut des groupes de mesures et justifiez.",
       "p": [
        "Âge : A₂ (25 ans : a25 ; 70 ans : a70). VI invoquée, car on ne peut pas manipuler l'âge. Groupes de mesures nécessairement indépendants : une personne a soit 25 ans, soit 70 ans.",
        "Ambiance sonore : B₂ (silence : si ; bruit : br). VI provoquée, car le chercheur crée les deux ambiances. Groupes de mesures répétés : chaque participant apprend une liste dans chaque ambiance, ce qui évite les problèmes dus à la variabilité interindividuelle et réduit le nombre de participants.",
        "Deux VI. A₂ (a25, a70), invoquée, GM indépendants car c'est une caractéristique de la personne. B₂ (si, br), provoquée, GM répétés pour que chaque participant soit comparé à lui-même."
       ],
       "pts": "Pour chaque VI : le formalisme, le statut, les GM, la justification. Une VI invoquée comme l'âge donne toujours des GM indépendants."
      },
      {
       "q": "Quelle est la VD ? Quelle autre VD aurait pu être ajoutée ?",
       "p": [
        "VD : nombre de mots rappelés, noté N (de 0 à 20). On aurait pu ajouter le nombre d'intrusions, c'est-à-dire les mots donnés qui n'étaient pas dans la liste.",
        "La VD est N, le nombre de mots correctement rappelés sur 20. Autre VD possible : le temps mis pour rappeler les mots.",
        "VD = N, étendue 0 à 20. On pourrait aussi demander au participant d'évaluer la gêne ressentie à cause du bruit, sur une échelle de 0 à 10."
       ],
       "pts": "Un symbole et une étendue pour la VD, puis une autre VD en lien avec la mémoire ou le bruit."
      },
      {
       "q": "Nom du plan, justification, représentation classique, formalisme A<G>*T, nombre de GM et de sujets.",
       "p": [
        "Plan factoriel 2 × 2, car il permet d'étudier toute la décomposition canonique (2 effets principaux et 1 interaction). Formalisme : S40<A₂>*B₂. Il y a 2 × 2 = 4 groupes de mesures et 2 groupes de sujets, soit 80 participants.",
        "Plan factoriel A₂ × B₂ : toutes les combinaisons des degrés sont représentées. Tableau : a25 et a70 en lignes, si et br en colonnes, soit GM1 à GM4. S40<A₂>*B₂ : S est emboîté dans A et croisé avec B. 2 groupes de 40 sujets.",
        "C'est un plan factoriel 2*2, seul plan qui donne accès à tous les effets, dont l'interaction demandée en H3. S40<A₂>*B₂, 4 GM, n = 80."
       ],
       "pts": "Le chiffre à côté de S est le nombre de sujets par groupe indépendant (40), pas le total (80)."
      },
      {
       "q": "Précautions concernant la sélection des participants ?",
       "p": [
        "Caractéristiques générales : même niveau d'études et même proportion d'hommes et de femmes dans les deux groupes. Au regard de la tâche : bonne audition, vue correcte ou corrigée, français maîtrisé. Au regard du phénomène : pas de trouble de la mémoire ou de l'attention.",
        "Les deux groupes doivent être comparables en dehors de l'âge (sexe, niveau d'études, milieu). On vérifie l'audition, surtout à 70 ans, sinon le bruit n'aura pas le même effet. On exclut les personnes avec une maladie qui touche la mémoire.",
        "1) Profil : sexe et niveau d'études équilibrés. 2) Tâche : savoir lire et écrire en français, bien entendre. 3) Phénomène : pas de trouble neurologique, ni de traitement qui agit sur la mémoire."
       ],
       "pts": "Les 3 catégories : caractéristiques générales, au regard de la tâche, au regard du phénomène."
      },
      {
       "q": "Précautions concernant l'élaboration du matériel ?",
       "p": [
        "Les deux listes doivent être équivalentes : même longueur de mots, même fréquence dans la langue, même proportion de mots concrets. On fait un pré-test pour vérifier qu'elles sont aussi faciles l'une que l'autre.",
        "On construit deux listes de difficulté comparable, sinon on ne saurait pas si l'effet vient du bruit ou de la liste. Le bruit de conversation est un enregistrement unique, au même volume pour tous.",
        "Mots de même longueur et aussi courants dans les deux listes. Enregistrement sonore standardisé (même durée, même volume). Pré-test des listes sur un petit groupe."
       ],
       "pts": "Seule la VI doit changer : listes équivalentes, bruit identique pour tous, pré-test."
      },
      {
       "q": "Précautions concernant la procédure ?",
       "p": [
        "Contrebalancer l'ordre des ambiances : la moitié des participants commence par le silence, l'autre moitié par le bruit, pour éviter les effets de fatigue ou d'apprentissage. On contrebalance aussi la liste associée à chaque ambiance. Consignes et temps d'apprentissage identiques pour tous.",
        "Comme les mesures sont répétées, on met en place un contrebalancement de l'ordre silence et bruit. On standardise la passation : même salle, même moment de la journée, même durée, même expérimentateur.",
        "Contrebalancement de l'ordre des deux ambiances et des deux listes. Pause entre les deux listes. Consignes standardisées et consentement des participants."
       ],
       "pts": "GM répétés, donc « contrebalancement » est attendu. Puis la standardisation."
      },
      {
       "q": "Traitez H1 : les jeunes devraient mieux se souvenir que les personnes âgées.",
       "p": [
        "HT : les jeunes auraient une meilleure mémoire que les personnes âgées. Caractérisation : effet principal de A₂ sur N. HO : N devrait être plus grand à 25 ans qu'à 70 ans. PE : Na25 > Na70. Na25 = (15+13)/2 = 14 ; Na70 = (12+6)/2 = 9. 14 est numériquement plus grand que 9, ce qui va dans le sens de la PE. N semble plus grand chez les jeunes. Il semble exister un effet principal de A₂ sur N, sous réserve de vérification statistique. Les jeunes semblent mieux se souvenir.",
        "Effet principal de la VI A₂ sur la VD N. PE : Na25 > Na70. Moyennes : 14 contre 9. Les résultats vont dans le sens de la PE. Il semble donc exister un effet principal de l'âge, sous réserve de vérification statistique : la mémorisation semble meilleure à 25 ans."
       ],
       "pts": "Toujours dans le même ordre : HT, caractérisation, HO, PE, vérification, puis les conclusions (PE, opérationnelle, existence de l'effet, théorique). Et la formule « sous réserve de vérification statistique »."
      },
      {
       "q": "Traitez H2 : le bruit devrait gêner la mémorisation.",
       "p": [
        "HT : le bruit gênerait la mémorisation. Caractérisation : effet principal de B₂ sur N. HO : N devrait être plus grand dans le silence que dans le bruit. PE : Nsi > Nbr. Nsi = (15+12)/2 = 13,5 ; Nbr = (13+6)/2 = 9,5. 13,5 est numériquement plus grand que 9,5, ce qui va dans le sens de la PE. Il semble exister un effet principal de B₂ sur N, sous réserve de vérification statistique. Le bruit semble gêner la mémorisation.",
        "On attend un effet principal de B₂ sur N (PE : Nsi > Nbr). Avec 13,5 contre 9,5, la PE semble vérifiée. Au niveau descriptif, il semble exister un effet principal de l'ambiance sonore, à confirmer par des statistiques : on semble retenir moins de mots dans le bruit."
       ],
       "pts": "Même démarche que H1. L'âge n'est pas cité dans H2 : on mélange les deux âges, donc c'est un effet principal."
      },
      {
       "q": "Traitez H3 : le bruit devrait gêner davantage les personnes âgées.",
       "p": [
        "Caractérisation : effet d'interaction du 1er ordre entre A₂ et B₂ sur N. HO : N devrait être plus grand dans le silence que dans le bruit, et cet écart devrait être plus grand à 70 ans qu'à 25 ans. PE : (Nsi − Nbr)a70 > (Nsi − Nbr)a25. À 70 ans : 12 − 6 = 6. À 25 ans : 15 − 13 = 2. 6 est numériquement plus grand que 2, ce qui va dans le sens de la PE. Il semble exister un effet d'interaction du 1er ordre entre A₂ et B₂, sous réserve de vérification statistique. Le bruit semble gêner davantage les personnes âgées.",
        "Interaction du 1er ordre A₂ × B₂. PE : (Nsi − Nbr)a70 > (Nsi − Nbr)a25. Le bruit fait perdre 6 mots à 70 ans et 2 mots à 25 ans : la PE semble vérifiée. Graphique : si et br en abscisse, une ligne par âge. Les lignes ne sont pas parallèles et ne se croisent pas, l'interaction semble homogène."
       ],
       "pts": "Deux VI dans la même hypothèse, donc interaction. La PE compare deux écarts, et le graphique est obligatoire."
      },
      {
       "q": "Qu'est-ce qui limite la généralisation des résultats ?",
       "p": [
        "Seulement deux âges sont testés : on ne peut rien dire de ce qui se passe entre 25 et 70 ans. De plus, apprendre une liste de mots est loin de la mémoire de tous les jours, ce qui limite la validité externe.",
        "La validité externe est limitée par la tâche, très artificielle, et par un seul type de bruit. Avec de la musique ou des bruits de rue, les résultats ne seraient peut-être pas les mêmes."
       ],
       "pts": "Ici pas d'effet plafond ni plancher (6 à 15 sur 20). On parle donc des âges, de la tâche ou du type de bruit."
      }
     ]
    },
    {
     "title": "Exercice 3 · Méthode de mémorisation et mots émotionnels (inventé sur le modèle des annales)",
     "ctx": "60 étudiants sont répartis au hasard en deux groupes de 30. Un groupe apprend une liste de 30 mots en les répétant, l'autre en se faisant une image mentale de chaque mot. La liste contient 10 mots positifs, 10 négatifs et 10 neutres. On mesure le nombre de mots rappelés sur 10 pour chaque type. Résultats : répétition, positifs 5, négatifs 5, neutres 3 ; image mentale, positifs 8, négatifs 8, neutres 6. H1 : l'image mentale devrait être plus efficace que la répétition. H2 : les mots émotionnels devraient être mieux rappelés que les mots neutres. H3 : l'avantage de l'image mentale devrait être plus grand pour les mots émotionnels que pour les mots neutres.",
     "qs": [
      {
       "q": "Quelles sont les VI ? Précisez leur statut, le statut des groupes de mesures et justifiez.",
       "p": [
        "Méthode : C₂ (répétition : re ; image mentale : im). VI provoquée, car c'est le chercheur qui donne la consigne. GM indépendants : une personne qui a appris à se faire des images continuerait à le faire avec l'autre consigne, ce qui fausserait les résultats.",
        "Type de mots : E₃ (positifs : pos ; négatifs : neg ; neutres : neu). VI provoquée (caractéristique du matériel). GM répétés : chaque étudiant apprend les trois types de mots, ce qui évite les problèmes dus à la variabilité interindividuelle et réduit le nombre de participants.",
        "C₂ (re, im), provoquée, GM indépendants pour éviter qu'une méthode influence l'autre. E₃ (pos, neg, neu), provoquée, GM répétés pour comparer chaque étudiant à lui-même."
       ],
       "pts": "Le piège : une VI provoquée peut avoir des GM indépendants ou répétés. Il faut donc justifier le choix."
      },
      {
       "q": "Nom du plan, justification, représentation classique, formalisme A<G>*T, nombre de GM et de sujets.",
       "p": [
        "Plan factoriel 2 × 3, car il permet d'étudier toute la décomposition canonique. Formalisme : S30<C₂>*E₃. Il y a 2 × 3 = 6 groupes de mesures et 2 groupes de sujets, soit 60 participants.",
        "Plan factoriel C₂ × E₃. Tableau : re et im en lignes, pos, neg et neu en colonnes, soit GM1 à GM6. S30<C₂>*E₃ : S est emboîté dans C et croisé avec E. 2 groupes de 30 sujets."
       ],
       "pts": "6 GM mais seulement 2 groupes de sujets : seuls les GM indépendants créent des groupes de personnes différentes."
      },
      {
       "q": "Précautions concernant le matériel et la procédure ?",
       "p": [
        "Matériel : les trois types de mots ont la même longueur et sont aussi courants, et un pré-test vérifie qu'ils sont bien jugés positifs, négatifs ou neutres. Procédure : les 30 mots sont mélangés dans un ordre différent pour chaque étudiant (contrebalancement pseudo-aléatoire), avec la même durée d'apprentissage pour les deux groupes.",
        "On contrôle la longueur, la fréquence et le côté concret des mots, car un mot concret est plus facile à imaginer. On contrebalance l'ordre des mots pour éviter que les premiers et les derniers soient mieux retenus. Consignes écrites et identiques dans chaque groupe."
       ],
       "pts": "Mots équivalents, pré-test, contrebalancement de l'ordre des mots, standardisation."
      },
      {
       "q": "Traitez H1 : l'image mentale devrait être plus efficace que la répétition.",
       "p": [
        "HT : se faire une image mentale aiderait plus que répéter. Caractérisation : effet principal de C₂ sur N. HO : N devrait être plus grand avec l'image mentale. PE : Nim > Nre. Nim = (8+8+6)/3 = 7,3 ; Nre = (5+5+3)/3 = 4,3. 7,3 est numériquement plus grand que 4,3, ce qui va dans le sens de la PE. Il semble exister un effet principal de C₂ sur N, sous réserve de vérification statistique. L'image mentale semble plus efficace.",
        "Effet principal de C₂ sur N. PE : Nim > Nre. Avec 7,3 contre 4,3, la PE semble vérifiée. Il semble exister un effet principal de la méthode, sous réserve de vérification statistique."
       ],
       "pts": "Toujours dans le même ordre : HT, caractérisation, HO, PE, vérification, puis les conclusions (PE, opérationnelle, existence de l'effet, théorique). Et la formule « sous réserve de vérification statistique »."
      },
      {
       "q": "Traitez H2 : les mots émotionnels devraient être mieux rappelés que les mots neutres.",
       "p": [
        "Caractérisation : effet principal de E₃ sur N. HO : N devrait être plus grand pour les mots positifs et négatifs que pour les mots neutres. PE : Npos > Nneu et Nneg > Nneu. Npos = (5+8)/2 = 6,5 ; Nneg = 6,5 ; Nneu = (3+6)/2 = 4,5. 6,5 est numériquement plus grand que 4,5 dans les deux cas, ce qui va dans le sens de la PE. Il semble exister un effet principal de E₃ sur N, sous réserve de vérification statistique. Les mots émotionnels semblent mieux rappelés.",
        "Effet principal de E₃. Comme il y a 3 modalités, la PE a deux morceaux : Npos > Nneu et Nneg > Nneu. Moyennes : 6,5, 6,5 et 4,5. La PE semble vérifiée : on semble mieux retenir les mots qui ont une valeur émotionnelle."
       ],
       "pts": "Avec 3 modalités, la PE compare les bonnes modalités entre elles. H2 ne dit rien sur positifs contre négatifs."
      },
      {
       "q": "Traitez H3 : l'avantage de l'image mentale devrait être plus grand pour les mots émotionnels.",
       "p": [
        "Caractérisation : effet d'interaction du 1er ordre entre C₂ et E₃ sur N. HO : N devrait être plus grand avec l'image mentale qu'avec la répétition, et cet écart devrait être plus grand pour les mots positifs et négatifs que pour les neutres. PE : (Nim − Nre)pos > (Nim − Nre)neu et (Nim − Nre)neg > (Nim − Nre)neu. Écarts : 8 − 5 = 3 ; 8 − 5 = 3 ; 6 − 3 = 3. Les écarts sont égaux, ce qui ne va pas dans le sens de la PE. Il ne semble pas exister d'interaction entre C₂ et E₃, sous réserve de vérification statistique. L'image mentale semble aider autant pour tous les types de mots.",
        "On teste l'interaction C₂ × E₃. L'avantage de l'image mentale est de 3 mots pour les positifs, les négatifs et les neutres. La PE ne semble donc pas vérifiée. Sur le graphique, les deux lignes sont parallèles : il ne semble pas y avoir d'interaction, sous réserve de vérification statistique."
       ],
       "pts": "Une hypothèse peut ne pas être vérifiée. On garde la même démarche et on le dit clairement."
      }
     ]
    },
  ],
};
