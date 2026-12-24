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
        { q: "Caractérisez H4 : l'effet supposé en H3 pourrait varier selon l'âge.",
          p: [
            "Effet d'interaction du 2e ordre entre A₂, E₂ et M₂ sur la VD P.",
            "H4 correspond à une interaction du 2e ordre (trois VI : âge, émotion, masque) sur P. On la représente par deux graphiques M₂ × E₂, un pour a3 et un pour a5.",
            "Interaction de 2e ordre A₂ × E₂ × M₂ : l'interaction masque × émotion serait différente chez les 3 ans et chez les 5 ans.",
          ],
          pts: "Interaction de 1er ordre = 2 VI ; de 2e ordre = 3 VI. Représenter les résultats par des graphiques." },
        { q: "Y a-t-il un motif qui limite la généralisation des résultats ?",
          p: [
            "Oui, un effet plafond : les scores pour la joie sont très élevés (jusqu'à 99 %) car la tâche est facile, on ne distingue plus finement les enfants. Cela limite la généralisation.",
            "Les scores de joie approchent 100 %, ce qui évoque un effet plafond : la VD discrimine mal les participants. De plus, on ne sait pas dans quelle culture l'étude a été menée, les résultats ne seraient peut-être pas les mêmes ailleurs.",
            "La validité externe est limitée par un effet plafond (tâche trop facile pour la joie) et par un possible biais culturel : l'expression et la lecture des émotions peuvent varier selon les pays.",
          ],
          pts: "Repérer dans les résultats un effet plafond ou plancher, et l'expliquer." },
      ],
    },
  ],
};
