// Pas à pas : l'étape entre le QCM et le partiel. Pour chaque type de question : un exemple corrigé, puis la même avec d'autres chiffres.
// s = énoncé, st = étapes, r = réponse, me = à elle (1re proposition = la bonne)
export const GUIDES = {
 "ch19": [
  {
   "t": "Une part dans un groupe",
   "s": "Sur 200 élèves, 80 portent des lunettes. Quelle est la probabilité qu'un élève porte des lunettes ?",
   "st": [
    [
     "Je traduis",
     "80 élèves sur 200 portent des lunettes."
    ],
    [
     "Je repère",
     "On cherche une part du groupe entier, donc je divise par le total."
    ],
    [
     "Je calcule",
     "80 / 200 = 0,40. Une probabilité est toujours entre 0 et 1, donc « 80 » ou « 40 » sont des pièges."
    ]
   ],
   "r": "0,40",
   "me": [
    {
     "s": "Sur 250 étudiants, 50 fument. Quelle est la probabilité qu'un étudiant fume ?",
     "o": [
      "0,20",
      "50",
      "0,50",
      "5"
     ],
     "st": [
      "50 étudiants sur 250 fument.",
      "50 / 250 = 0,20."
     ]
    },
    {
     "s": "Sur 400 personnes, 60 fument et font du sport. Quelle est la probabilité de fumer et de faire du sport ?",
     "o": [
      "0,15",
      "60",
      "0,60",
      "0,06"
     ],
     "st": [
      "Le « et » est déjà compté dans l'énoncé : 60 personnes font les deux.",
      "On divise par tout le groupe : 60 / 400 = 0,15."
     ]
    }
   ]
  },
  {
   "t": "Le mot « sachant que »",
   "s": "Sur 400 étudiants, 100 travaillent à côté. Parmi ces 100, 30 dorment mal. Sachant qu'un étudiant travaille, quelle est la probabilité qu'il dorme mal ?",
   "st": [
    [
     "Je traduis",
     "On me dit déjà que l'étudiant travaille. Les 300 autres ne comptent plus."
    ],
    [
     "Je repère",
     "« Sachant que » = je change de groupe. Mon nouveau total est 100."
    ],
    [
     "Je calcule",
     "30 / 100 = 0,30."
    ]
   ],
   "r": "0,30",
   "me": [
    {
     "s": "Sur 250 personnes, 50 fument. Parmi ces 50, 20 toussent. Sachant qu'une personne fume, quelle est la probabilité qu'elle tousse ?",
     "o": [
      "0,40",
      "0,08",
      "0,20",
      "20"
     ],
     "st": [
      "On sait qu'elle fume : le total devient 50, pas 250.",
      "20 / 50 = 0,40."
     ]
    },
    {
     "s": "Sur 600 élèves, 200 font de la musique, et 60 font de la musique et sont stressés. Sachant qu'un élève fait de la musique, quelle est la probabilité qu'il soit stressé ?",
     "o": [
      "0,30",
      "0,10",
      "0,33",
      "0,60"
     ],
     "st": [
      "On sait qu'il fait de la musique : le total devient 200.",
      "60 / 200 = 0,30. Le piège est 60 / 600 = 0,10."
     ]
    }
   ]
  },
  {
   "t": "La probabilité d'un test positif",
   "s": "10 % des gens sont anxieux. Un test est positif chez 80 % des anxieux et chez 20 % des autres. Quelle est la probabilité que le test soit positif ?",
   "st": [
    [
     "Je traduis",
     "10 % sont anxieux, donc 90 % ne le sont pas. Un test positif peut venir des deux groupes."
    ],
    [
     "Premier chemin",
     "Anxieux et positif : 0,10 × 0,80 = 0,08."
    ],
    [
     "Deuxième chemin",
     "Pas anxieux et positif : 0,90 × 0,20 = 0,18."
    ],
    [
     "J'additionne les chemins",
     "0,08 + 0,18 = 0,26."
    ]
   ],
   "r": "0,26",
   "me": [
    {
     "s": "20 % des élèves ont un trouble de la lecture. Un test est positif chez 70 % d'entre eux et chez 10 % des autres. Quelle est la probabilité que le test soit positif ?",
     "o": [
      "0,22",
      "0,14",
      "0,80",
      "0,08"
     ],
     "st": [
      "Trouble et positif : 0,20 × 0,70 = 0,14.",
      "Pas de trouble et positif : 0,80 × 0,10 = 0,08.",
      "0,14 + 0,08 = 0,22."
     ]
    },
    {
     "s": "5 % d'une population a une maladie. Un test est positif chez 80 % des malades et chez 4 % des autres. Quelle est la probabilité que le test soit positif ?",
     "o": [
      "0,078",
      "0,040",
      "0,840",
      "0,038"
     ],
     "st": [
      "Malade et positif : 0,05 × 0,80 = 0,04.",
      "Pas malade et positif : 0,95 × 0,04 = 0,038.",
      "0,04 + 0,038 = 0,078."
     ]
    }
   ]
  },
  {
   "t": "Le test est positif, est-il vraiment malade ?",
   "s": "10 % des gens sont anxieux. Un test est positif chez 80 % des anxieux et chez 20 % des autres. Une personne a un test positif. Quelle est la probabilité qu'elle soit anxieuse ?",
   "st": [
    [
     "Je traduis",
     "On sait déjà que le test est positif. Mon nouveau total, ce sont tous les tests positifs."
    ],
    [
     "Je calcule ce total",
     "0,10 × 0,80 = 0,08 et 0,90 × 0,20 = 0,18. En tout : 0,26."
    ],
    [
     "Je prends la bonne part",
     "Parmi ces 0,26, seuls 0,08 sont anxieux : 0,08 / 0,26 = 0,31 environ."
    ]
   ],
   "r": "environ 0,31",
   "me": [
    {
     "s": "20 % des élèves ont un trouble de la lecture. Un test est positif chez 70 % d'entre eux et chez 10 % des autres. Un élève a un test positif. Quelle est la probabilité qu'il ait le trouble ?",
     "o": [
      "environ 0,64",
      "0,70",
      "0,14",
      "0,22"
     ],
     "st": [
      "Tous les positifs : 0,14 + 0,08 = 0,22.",
      "Parmi eux, ceux qui ont le trouble : 0,14.",
      "0,14 / 0,22 = 0,64 environ. Le piège est 0,70, qui part du trouble et pas du test."
     ]
    },
    {
     "s": "M = être malade, T = avoir un test positif. P(M ∩ T) = 0,04 et P(T) = 0,08. Quelle est la probabilité d'être malade sachant que le test est positif ?",
     "o": [
      "0,50",
      "0,04",
      "0,08",
      "0,12"
     ],
     "st": [
      "On sait que le test est positif : on divise par P(T).",
      "0,04 / 0,08 = 0,50."
     ]
    }
   ]
  },
  {
   "t": "Indépendants ou incompatibles ?",
   "s": "P(S sachant A) = 0,20, P(S sachant non A) = 0,35 et P(A ∩ S) n'est pas nulle. A et S sont-ils indépendants ? Incompatibles ?",
   "st": [
    [
     "Indépendants ?",
     "Avec A, la probabilité de S est 0,20. Sans A, elle est 0,35. A change quelque chose, donc ils ne sont pas indépendants."
    ],
    [
     "Incompatibles ?",
     "Incompatibles = jamais ensemble, donc P(A ∩ S) = 0. Ici elle n'est pas nulle, donc ils ne sont pas incompatibles."
    ]
   ],
   "r": "ni l'un, ni l'autre",
   "me": [
    {
     "s": "P(F sachant E) = 0,30 et P(F sachant non E) = 0,30. E et F sont…",
     "o": [
      "indépendants",
      "dépendants",
      "incompatibles",
      "contraires"
     ],
     "st": [
      "Avec ou sans E, la probabilité de F est la même.",
      "E ne change rien : ils sont indépendants."
     ]
    },
    {
     "s": "P(E ∩ F) = 0, avec P(E) et P(F) non nulles. E et F sont…",
     "o": [
      "incompatibles",
      "indépendants",
      "certains",
      "contraires"
     ],
     "st": [
      "P(E ∩ F) = 0 veut dire qu'ils n'arrivent jamais ensemble.",
      "C'est la définition d'incompatibles."
     ]
    }
   ]
  }
 ],
 "ch20": [
  {
   "t": "Reconnaître la loi binomiale",
   "s": "On interroge 60 personnes. Dans la population, 10 % sont gauchers. X = nombre de gauchers. Quelle loi suit X ?",
   "st": [
    [
     "Je traduis",
     "Pour chaque personne, il y a 2 possibilités : gaucher ou pas. Et je compte les gauchers."
    ],
    [
     "Je repère",
     "2 possibilités + je compte = loi binomiale, notée Bin(n ; φ)."
    ],
    [
     "Je remplis",
     "n = nombre de personnes = 60. φ = probabilité = 0,10."
    ]
   ],
   "r": "Bin(60 ; 0,10)",
   "me": [
    {
     "s": "Une personne réussit un essai avec une probabilité de 0,40. Elle fait 25 essais. X = nombre de réussites. Quelle loi suit X ?",
     "o": [
      "Bin(25 ; 0,40)",
      "Bin(0,40 ; 25)",
      "N(25 ; 0,40²)",
      "Student à 24 ddl"
     ],
     "st": [
      "Réussi ou raté, et je compte les réussites : binomiale.",
      "D'abord n = 25, puis φ = 0,40."
     ]
    },
    {
     "s": "On tire 80 personnes dans une population où 15 % sont insomniaques. X = nombre d'insomniaques. Les modalités de X sont…",
     "o": [
      "{0 ; 1 ; 2 ; … ; 80}",
      "{insomniaque ; non insomniaque}",
      "l'intervalle [0 ; 80]",
      "l'intervalle [0 ; 1]"
     ],
     "st": [
      "X compte des personnes : ce sont des nombres entiers.",
      "Il peut y en avoir 0, 1, 2… jusqu'à 80. Un intervalle contiendrait 2,5 personnes, c'est impossible."
     ]
    }
   ]
  },
  {
   "t": "L'espérance et l'écart-type d'une binomiale",
   "s": "X suit Bin(100 ; 0,20). Que valent l'espérance et l'écart-type de X ?",
   "st": [
    [
     "L'espérance",
     "C'est le nombre attendu en moyenne : 20 % de 100 = 20. Formule : n × φ."
    ],
    [
     "La variance",
     "n × φ × (1 − φ) = 100 × 0,20 × 0,80 = 16."
    ],
    [
     "L'écart-type",
     "La racine de la variance : √16 = 4."
    ]
   ],
   "r": "espérance 20, écart-type 4",
   "me": [
    {
     "s": "X suit Bin(50 ; 0,10). Que vaut l'espérance de X ?",
     "o": [
      "5",
      "0,10",
      "4,5",
      "50"
     ],
     "st": [
      "10 % de 50 = 5.",
      "4,5 est la variance (50 × 0,10 × 0,90)."
     ]
    },
    {
     "s": "X suit Bin(36 ; 0,50). Que vaut l'écart-type de X ?",
     "o": [
      "3",
      "9",
      "18",
      "6"
     ],
     "st": [
      "Variance : 36 × 0,50 × 0,50 = 9.",
      "Écart-type : √9 = 3. 18 est l'espérance."
     ]
    }
   ]
  },
  {
   "t": "Lire F(7) = 0,60",
   "s": "X est un nombre entier et F(7) = 0,60. À quoi correspondent 0,60 et 0,40 ?",
   "st": [
    [
     "Je traduis",
     "F(7), c'est P(X ≤ 7) : dans 60 % des cas, on a 7 ou moins."
    ],
    [
     "Je regarde ce qui reste",
     "1 − 0,60 = 0,40. Le reste, c'est « plus de 7 »."
    ],
    [
     "Attention aux entiers",
     "« Plus de 7 », avec des nombres entiers, c'est « 8 ou plus »."
    ]
   ],
   "r": "0,60 = P(X ≤ 7) et 0,40 = P(X ≥ 8)",
   "me": [
    {
     "s": "X est un nombre entier et F(4) = 0,30. À quoi correspond 0,30 ?",
     "o": [
      "P(X ≤ 4)",
      "P(X < 4)",
      "P(X ≥ 4)",
      "P(X = 4)"
     ],
     "st": [
      "F(4) veut toujours dire « 4 ou moins ».",
      "Donc P(X ≤ 4)."
     ]
    },
    {
     "s": "X est un nombre entier et F(10) = 0,85. À quoi correspond 0,15 ?",
     "o": [
      "P(X ≥ 11)",
      "P(X ≥ 10)",
      "P(X = 10)",
      "P(X < 10)"
     ],
     "st": [
      "0,85, c'est « 10 ou moins ».",
      "0,15, c'est le reste : « plus de 10 », donc « 11 ou plus »."
     ]
    }
   ]
  },
  {
   "t": "Entre deux nombres entiers",
   "s": "X est un nombre entier, F(2) = 0,15 et F(6) = 0,75. Que vaut P(3 ≤ X ≤ 6) ?",
   "st": [
    [
     "Je traduis",
     "75 % des cas donnent 6 ou moins. 15 % donnent 2 ou moins."
    ],
    [
     "Je repère",
     "On veut 3, 4, 5 et 6. Je prends tout jusqu'à 6 et j'enlève ce qui est trop bas : 2 ou moins."
    ],
    [
     "Je calcule",
     "0,75 − 0,15 = 0,60. On garde le 3, donc on enlève F(2), pas F(3)."
    ]
   ],
   "r": "0,60",
   "me": [
    {
     "s": "X est un nombre entier, F(4) = 0,20 et F(9) = 0,90. Que vaut P(5 ≤ X ≤ 9) ?",
     "o": [
      "0,70",
      "0,90",
      "1,10",
      "0,20"
     ],
     "st": [
      "Tout jusqu'à 9 : 0,90. Trop bas, 4 ou moins : 0,20.",
      "0,90 − 0,20 = 0,70."
     ]
    },
    {
     "s": "X est un nombre entier. P(6 ≤ X ≤ 10) est égal à…",
     "o": [
      "F(10) − F(5)",
      "F(10) − F(6)",
      "F(11) − F(6)",
      "F(10) + F(5)"
     ],
     "st": [
      "Tout jusqu'à 10 : F(10).",
      "On garde le 6, donc on enlève « 5 ou moins » : F(5)."
     ]
    }
   ]
  }
 ],
 "n23": [
  {
   "t": "Entre deux valeurs",
   "s": "X est un score. P(X ≤ 11,3) = 0,25 et P(X ≤ 20,6) = 0,95. Quelle est la probabilité que X soit entre 11,3 et 20,6 ?",
   "st": [
    [
     "Je traduis",
     "25 % des gens ont moins de 11,3. 95 % ont moins de 20,6."
    ],
    [
     "Je repère",
     "On cherche les gens entre les deux."
    ],
    [
     "Je calcule",
     "Je prends les 95 % et j'enlève les 25 % qui sont trop bas : 0,95 − 0,25 = 0,70."
    ]
   ],
   "r": "0,70",
   "me": [
    {
     "s": "Un temps X vérifie P(X ≤ 12) = 0,30 et P(X ≤ 25) = 0,85. Quelle est la probabilité que X soit entre 12 et 25 ?",
     "o": [
      "0,55",
      "1,15",
      "0,85",
      "0,15"
     ],
     "st": [
      "85 % ont moins de 25, et 30 % ont moins de 12.",
      "0,85 − 0,30 = 0,55."
     ]
    },
    {
     "s": "Un score X vérifie P(X ≤ 40) = 0,10 et P(X ≥ 60) = 0,05. Quelle est la probabilité que X soit entre 40 et 60 ?",
     "o": [
      "0,85",
      "0,15",
      "0,95",
      "0,05"
     ],
     "st": [
      "Attention, ici les 5 % sont en haut : ils ont plus de 60.",
      "J'enlève les deux bouts : 1 − 0,10 − 0,05 = 0,85."
     ]
    }
   ]
  },
  {
   "t": "Loi normale : quelle part a plus, ou moins ?",
   "s": "Un score suit une loi normale de moyenne 50 et d'écart-type 10. Quelle part des gens a plus de 70 ?",
   "st": [
    [
     "Je compte les pas",
     "De 50 à 70 : 20 points. Un pas (l'écart-type) fait 10, donc 2 pas."
    ],
    [
     "Je prends le bon chiffre",
     "1 pas : 68 %. 2 pas : 95 %. Ici 95 % des gens sont entre 30 et 70."
    ],
    [
     "Je regarde ce qui reste",
     "100 − 95 = 5 % en dehors."
    ],
    [
     "Je coupe en deux",
     "La courbe est symétrique : 2,5 % tout en bas, 2,5 % tout en haut."
    ]
   ],
   "r": "2,5 %",
   "me": [
    {
     "s": "Une taille suit une loi normale de moyenne 170 et d'écart-type 8. Quelle part des gens mesure plus de 186 ?",
     "o": [
      "2,5 %",
      "5 %",
      "16 %",
      "95 %"
     ],
     "st": [
      "De 170 à 186 : 16 points, un pas fait 8, donc 2 pas : 95 %.",
      "Il reste 5 %, je coupe en deux : 2,5 %."
     ]
    },
    {
     "s": "Un score suit une loi normale de moyenne 30 et d'écart-type 5. Quelle part des gens a moins de 25 ?",
     "o": [
      "16 %",
      "32 %",
      "2,5 %",
      "68 %"
     ],
     "st": [
      "De 30 à 25 : 5 points, un pas fait 5, donc 1 pas : 68 %.",
      "Il reste 32 %, je coupe en deux : 16 % en bas."
     ]
    }
   ]
  },
  {
   "t": "Loi normale : entre quoi et quoi ?",
   "s": "Un score suit une loi normale de moyenne 100 et d'écart-type 10. Entre quelles valeurs se trouvent environ 95 % des gens ?",
   "st": [
    [
     "Je traduis",
     "95 %, c'est 2 pas de chaque côté de la moyenne."
    ],
    [
     "Je calcule",
     "Un pas fait 10. En bas : 100 − 20 = 80. En haut : 100 + 20 = 120."
    ]
   ],
   "r": "entre 80 et 120",
   "me": [
    {
     "s": "Un score suit une loi normale de moyenne 60 et d'écart-type 4. Environ 68 % des gens sont entre…",
     "o": [
      "56 et 64",
      "52 et 68",
      "−1 et 1",
      "59 et 61"
     ],
     "st": [
      "68 %, c'est 1 pas de chaque côté, et un pas fait 4.",
      "60 − 4 = 56 et 60 + 4 = 64."
     ]
    },
    {
     "s": "Un score suit une loi normale de moyenne 40 et d'écart-type 6. Environ quelle part des gens est entre 28 et 52 ?",
     "o": [
      "95 %",
      "68 %",
      "99,7 %",
      "50 %"
     ],
     "st": [
      "De 40 à 52 : 12 points, un pas fait 6, donc 2 pas.",
      "2 pas de chaque côté : 95 %."
     ]
    }
   ]
  },
  {
   "t": "Le score z",
   "s": "Une note suit une loi normale de moyenne 10 et d'écart-type 2. Quel est le score z d'une note de 14 ?",
   "st": [
    [
     "Je traduis",
     "z = le nombre de pas entre la note et la moyenne."
    ],
    [
     "Je calcule",
     "De 10 à 14 : 4 points. Un pas fait 2. 4 / 2 = 2."
    ],
    [
     "Je regarde le signe",
     "La note est au-dessus de la moyenne, donc z est positif."
    ]
   ],
   "r": "z = 2",
   "me": [
    {
     "s": "Un score a une moyenne de 60 et un écart-type de 10. Quel est le score z d'une personne qui a 45 ?",
     "o": [
      "−1,5",
      "1,5",
      "−15",
      "−0,15"
     ],
     "st": [
      "De 60 à 45 : 15 points en dessous. Un pas fait 10 : 1,5 pas.",
      "En dessous de la moyenne, donc −1,5."
     ]
    },
    {
     "s": "Un score a une moyenne de 50 et un écart-type de 5. Une personne a un score z de −2. Quel est son score ?",
     "o": [
      "40",
      "60",
      "48",
      "45"
     ],
     "st": [
      "z = −2 : 2 pas en dessous de la moyenne, et un pas fait 5.",
      "50 − 10 = 40."
     ]
    }
   ]
  },
  {
   "t": "Le quantile",
   "s": "Le quantile d'ordre 0,90 d'un score vaut 49,7. Qu'est-ce que ça veut dire ?",
   "st": [
    [
     "Je traduis",
     "Ordre 0,90 = 90 % des gens sont en dessous."
    ],
    [
     "Je dis la phrase",
     "90 % des gens ont moins de 49,7."
    ],
    [
     "Je retourne la phrase",
     "Donc 10 % des gens ont plus de 49,7. Les deux phrases sont justes."
    ]
   ],
   "r": "90 % ont moins de 49,7",
   "me": [
    {
     "s": "Le quantile d'ordre 0,25 d'un temps vaut 12 s. Quelle phrase est juste ?",
     "o": [
      "25 % des temps sont inférieurs à 12 s",
      "25 % des temps sont supérieurs à 12 s",
      "25 % des temps valent exactement 12 s",
      "12 % des temps sont inférieurs à 25 s"
     ],
     "st": [
      "Ordre 0,25 = 25 % sont en dessous.",
      "25 % des temps font moins de 12 s."
     ]
    },
    {
     "s": "Un score suit une loi normale de moyenne 50 et d'écart-type 10. Le quantile d'ordre 0,95 de Z vaut 1,645. En dessous de quel score se trouvent 95 % des gens ?",
     "o": [
      "66,45",
      "1,645",
      "51,645",
      "33,55"
     ],
     "st": [
      "1,645, c'est le nombre de pas au-dessus de la moyenne. Un pas fait 10.",
      "50 + 1,645 × 10 = 66,45."
     ]
    }
   ]
  },
  {
   "t": "Utiliser une valeur de la table",
   "s": "X suit une loi normale de moyenne 50 et d'écart-type 10. On donne P(Z ≤ 0,6) = 0,7257. Quelle est la probabilité que X soit inférieur à 44 ?",
   "st": [
    [
     "Je compte les pas",
     "De 50 à 44 : 6 points en dessous, un pas fait 10. Donc z = −0,6."
    ],
    [
     "Je regarde ce qu'on me donne",
     "On me donne z = +0,6, pas −0,6. Les deux sont symétriques."
    ],
    [
     "J'utilise la symétrie",
     "Être sous −0,6, c'est comme être au-dessus de +0,6 : 1 − 0,7257 = 0,2743."
    ],
    [
     "Je vérifie",
     "44 est sous la moyenne, donc la réponse doit être plus petite que 0,50. C'est bon."
    ]
   ],
   "r": "0,2743",
   "me": [
    {
     "s": "X suit une loi normale de moyenne 20 et d'écart-type 4. On donne P(Z ≤ 1) = 0,8413. Quelle est la probabilité que X soit inférieur à 16 ?",
     "o": [
      "0,1587",
      "0,8413",
      "0,6826",
      "0,5000"
     ],
     "st": [
      "16 est 1 pas sous la moyenne : z = −1.",
      "Par symétrie : 1 − 0,8413 = 0,1587."
     ]
    },
    {
     "s": "Le QI suit une loi normale de moyenne 100 et d'écart-type 15. On donne P(Z ≤ 2) = 0,9772. Quelle est la probabilité d'avoir plus de 130 ?",
     "o": [
      "0,0228",
      "0,9772",
      "0,9544",
      "0,4772"
     ],
     "st": [
      "130 est 2 pas au-dessus : z = 2. On me donne la partie en dessous.",
      "On veut la partie au-dessus : 1 − 0,9772 = 0,0228."
     ]
    }
   ]
  }
 ],
 "n24": [
  {
   "t": "Écrire H0 et H1",
   "s": "Dans la population, 20 % des gens sont insomniaques. Sur 100 étudiants, 28 le sont. On veut montrer que les étudiants le sont plus souvent. Quelles sont les hypothèses ?",
   "st": [
    [
     "Je trouve la norme",
     "C'est ce qu'on sait déjà de la population : 0,20."
    ],
    [
     "J'écris H0",
     "Toujours avec « = » et la norme : φ = 0,20."
    ],
    [
     "J'écris H1",
     "Je cherche le mot du sens : « plus souvent », donc φ > 0,20."
    ],
    [
     "Le piège",
     "0,28 vient de l'échantillon. Il ne va jamais dans les hypothèses."
    ]
   ],
   "r": "H0 : φ = 0,20 et H1 : φ > 0,20",
   "me": [
    {
     "s": "40 % des Français font du sport. Sur 50 patients dépressifs, 12 en font. On veut montrer qu'ils en font moins souvent. Les hypothèses sont…",
     "o": [
      "H0 : φ = 0,40 et H1 : φ < 0,40",
      "H0 : φ = 0,24 et H1 : φ < 0,24",
      "H0 : φ = 0,40 et H1 : φ > 0,40",
      "H0 : φ < 0,40 et H1 : φ = 0,40"
     ],
     "st": [
      "La norme est 0,40. 12 / 50 = 0,24 vient de l'échantillon, on ne l'utilise pas ici.",
      "« Moins souvent » : H1 avec <."
     ]
    },
    {
     "s": "10 % des gens sont gauchers. Sur 200 musiciens, 30 le sont. On se demande si la proportion est différente chez les musiciens. H1 est…",
     "o": [
      "φ ≠ 0,10",
      "φ > 0,10",
      "φ ≠ 0,15",
      "φ = 0,10"
     ],
     "st": [
      "La norme est 0,10. 0,15 vient de l'échantillon.",
      "« Différente », sans dire dans quel sens : ≠, donc test bilatéral."
     ]
    }
   ]
  },
  {
   "t": "La loi de X quand H0 est vraie",
   "s": "On teste H0 : φ = 0,30 sur 50 personnes. X = nombre de « oui ». Quelle loi suit X si H0 est vraie ?",
   "st": [
    [
     "Je traduis",
     "Pour chaque personne : oui ou non. Et je compte les oui. C'est une binomiale."
    ],
    [
     "Je remplis",
     "n = 50 personnes. Comme on suppose H0 vraie, φ = 0,30."
    ]
   ],
   "r": "Bin(50 ; 0,30)",
   "me": [
    {
     "s": "On teste H0 : φ = 0,25 sur 80 personnes, et 26 répondent « oui ». Quelle loi suit X si H0 est vraie ?",
     "o": [
      "Bin(80 ; 0,25)",
      "Bin(26 ; 0,25)",
      "Bin(80 ; 0,325)",
      "Student à 79 ddl"
     ],
     "st": [
      "n = 80 personnes, et φ = 0,25 car on suppose H0 vraie.",
      "Les 26 « oui » sont le résultat observé, ils ne vont pas dans la loi."
     ]
    },
    {
     "s": "On teste H0 : φ = 0,40 contre H1 : φ < 0,40. On observe 12 « oui » sur 50. Quelle est la probabilité critique ?",
     "o": [
      "la probabilité que X ≤ 12, si H0 est vraie",
      "la probabilité que X ≥ 12, si H0 est vraie",
      "la probabilité que X = 12, si H0 est vraie",
      "la probabilité que X ≤ 12, si H1 est vraie"
     ],
     "st": [
      "H1 est avec <, donc je regarde « 12 ou moins ».",
      "Une probabilité critique se calcule toujours en supposant H0 vraie."
     ]
    }
   ]
  },
  {
   "t": "Décider avec pc et α",
   "s": "Un test donne pc = 0,02, avec α = 0,05. Que décide-t-on ?",
   "st": [
    [
     "Je compare",
     "0,02 est plus petit que 0,05."
    ],
    [
     "J'applique la règle",
     "pc plus petite que α : on rejette H0."
    ],
    [
     "Je conclus",
     "On affirme H1 dans la population, au seuil de 5 %."
    ]
   ],
   "r": "on rejette H0",
   "me": [
    {
     "s": "Un test donne pc = 0,03, avec α = 0,01. On…",
     "o": [
      "ne rejette pas H0",
      "rejette H0",
      "accepte H0 comme vraie",
      "rejette H1"
     ],
     "st": [
      "0,03 est plus grand que 0,01.",
      "On ne rejette pas H0. On ne dit jamais « on accepte H0 »."
     ]
    },
    {
     "s": "H1 : φ > 0,20. Un test donne pc = 0,004, avec α = 0,05. On conclut que…",
     "o": [
      "φ > 0,20 dans la population",
      "φ > 0,20 dans l'échantillon seulement",
      "φ = 0,20 dans la population",
      "l'on ne peut rien affirmer"
     ],
     "st": [
      "0,004 est plus petit que 0,05 : on rejette H0.",
      "On affirme donc H1, et dans la population. C'est le but du test."
     ]
    }
   ]
  },
  {
   "t": "La largeur de l'intervalle de confiance",
   "s": "On passe d'un niveau de confiance de 95 % à 99 %, avec le même échantillon. Que devient l'intervalle ?",
   "st": [
    [
     "J'imagine un filet de pêche",
     "Pour être plus sûre d'attraper le poisson, je prends un filet plus grand."
    ],
    [
     "J'applique",
     "Plus de confiance = intervalle plus large."
    ],
    [
     "L'autre cas",
     "Plus de personnes = on est plus précis = intervalle plus étroit."
    ]
   ],
   "r": "il devient plus large",
   "me": [
    {
     "s": "On garde 95 % de confiance, mais on interroge 3 fois plus de personnes. L'intervalle devient…",
     "o": [
      "plus étroit",
      "plus large",
      "identique",
      "impossible à prévoir"
     ],
     "st": [
      "Plus de personnes = plus précis.",
      "Donc l'intervalle est plus étroit."
     ]
    },
    {
     "s": "On interroge moins de personnes et on augmente le niveau de confiance. L'intervalle devient…",
     "o": [
      "plus large",
      "plus étroit",
      "identique",
      "impossible à prévoir"
     ],
     "st": [
      "Moins de personnes : moins précis, donc plus large.",
      "Plus de confiance : plus large aussi. Les deux vont dans le même sens."
     ]
    }
   ]
  },
  {
   "t": "Les deux erreurs",
   "s": "Un test conclut qu'un traitement marche, alors qu'en vrai il ne marche pas. Quelle erreur est-ce ?",
   "st": [
    [
     "Je traduis",
     "H0 = « le traitement n'a pas d'effet ». Ici H0 est vraie, mais on l'a rejetée."
    ],
    [
     "Je nomme",
     "Rejeter H0 à tort = erreur de type I. On a vu un effet qui n'existe pas : faux positif."
    ],
    [
     "L'autre erreur",
     "Rater un effet qui existe = erreur de type II, faux négatif."
    ]
   ],
   "r": "type I, un faux positif",
   "me": [
    {
     "s": "Un traitement marche vraiment, mais le test ne le montre pas. C'est une erreur…",
     "o": [
      "de type II, un faux négatif",
      "de type I, un faux positif",
      "de type II, un faux positif",
      "de type I, un faux négatif"
     ],
     "st": [
      "L'effet existe et on l'a raté.",
      "Rater un effet = type II, faux négatif."
     ]
    },
    {
     "s": "On choisit α = 0,05. Qu'est-ce que ça veut dire ?",
     "o": [
      "Si H0 est vraie, on la rejette à tort dans 5 % des cas",
      "Si H1 est vraie, on rate l'effet dans 5 % des cas",
      "Si on rejette H0, elle est vraie dans 5 % des cas",
      "Le test se trompe dans 5 % des cas, quoi qu'il arrive"
     ],
     "st": [
      "α se calcule toujours en partant de « si H0 est vraie ».",
      "C'est le risque de voir un effet qui n'existe pas."
     ]
    }
   ]
  }
 ],
 "n25": [
  {
   "t": "φ ou µ ?",
   "s": "La note moyenne de stress est de 20 dans la population. On veut montrer que les étudiants ont une note plus élevée. Quelles sont les hypothèses ?",
   "st": [
    [
     "Je regarde la variable",
     "Une note de stress, c'est un nombre. On compare une moyenne, donc µ."
    ],
    [
     "L'autre cas",
     "Si la réponse était oui / non, on comparerait une proportion, donc φ."
    ],
    [
     "J'écris",
     "H0 : µ = 20. « Plus élevée » : H1 : µ > 20."
    ]
   ],
   "r": "H0 : µ = 20 et H1 : µ > 20",
   "me": [
    {
     "s": "Les adultes dorment en moyenne 8 h. Des étudiants dorment en moyenne 7,2 h. On veut montrer que les étudiants dorment moins. Les hypothèses sont…",
     "o": [
      "H0 : µ = 8 et H1 : µ < 8",
      "H0 : µ = 7,2 et H1 : µ < 7,2",
      "H0 : φ = 8 et H1 : φ < 8",
      "H0 : µ = 8 et H1 : µ > 8"
     ],
     "st": [
      "Des heures de sommeil : un nombre, donc µ.",
      "La norme est 8. 7,2 vient de l'échantillon. « Moins » : <."
     ]
    },
    {
     "s": "25 % des adultes fument. On veut savoir si c'est différent chez les infirmiers. Les hypothèses sont…",
     "o": [
      "H0 : φ = 0,25 et H1 : φ ≠ 0,25",
      "H0 : µ = 0,25 et H1 : µ ≠ 0,25",
      "H0 : φ = 0,25 et H1 : φ > 0,25",
      "H0 : φ ≠ 0,25 et H1 : φ = 0,25"
     ],
     "st": [
      "Fumer, c'est oui ou non : une proportion, donc φ.",
      "« Différent » : ≠, et H0 a toujours le signe =."
     ]
    }
   ]
  },
  {
   "t": "L'erreur-type",
   "s": "Un score a un écart-type de 20. On prend des échantillons de 100 personnes. Que vaut l'erreur-type de la moyenne ?",
   "st": [
    [
     "Je traduis",
     "Une moyenne de 100 personnes bouge beaucoup moins qu'une personne seule."
    ],
    [
     "Je calcule",
     "Écart-type divisé par la racine de n : 20 / √100 = 20 / 10 = 2."
    ]
   ],
   "r": "2",
   "me": [
    {
     "s": "Un score a un écart-type de 12. On prend des échantillons de 36 personnes. L'erreur-type de la moyenne vaut…",
     "o": [
      "2",
      "12",
      "0,33",
      "72"
     ],
     "st": [
      "√36 = 6.",
      "12 / 6 = 2. Le piège est 12 / 36 = 0,33."
     ]
    },
    {
     "s": "Un score a une moyenne de 14 et un écart-type de 6. Quelle loi suit la moyenne d'échantillons de 36 personnes ?",
     "o": [
      "N(14 ; 1²)",
      "N(14 ; 6²)",
      "N(14 ; 36²)",
      "N(1 ; 14²)"
     ],
     "st": [
      "La moyenne reste 14.",
      "L'écart-type devient 6 / √36 = 1."
     ]
    }
   ]
  },
  {
   "t": "Peut-on faire le test-t ?",
   "s": "On a 12 participants et l'histogramme du score est très asymétrique. Peut-on faire un test-t ?",
   "st": [
    [
     "Première condition",
     "n ≥ 30 ? Non, on a 12 participants."
    ],
    [
     "Deuxième condition",
     "X suit une loi normale ? Non, l'histogramme n'est pas symétrique."
    ],
    [
     "Je conclus",
     "Il suffit d'une des deux conditions, mais ici aucune n'est remplie."
    ]
   ],
   "r": "non",
   "me": [
    {
     "s": "On a 50 participants et on ne connaît pas la loi de X. Peut-on faire un test-t ?",
     "o": [
      "oui, car n ≥ 30",
      "non, car la loi de X est inconnue",
      "non, car il faut n ≥ 100",
      "oui, car X est toujours normale"
     ],
     "st": [
      "50 est plus grand que 30 : la première condition est remplie.",
      "Une seule condition suffit."
     ]
    },
    {
     "s": "On a 20 participants et le score suit une loi normale. Peut-on faire un test-t ?",
     "o": [
      "oui, car X suit une loi normale",
      "non, car n est plus petit que 30",
      "oui, car n est plus petit que 30",
      "non, car σ n'est pas connu"
     ],
     "st": [
      "n est trop petit, mais la deuxième condition est remplie.",
      "Une seule condition suffit."
     ]
    }
   ]
  },
  {
   "t": "Calculer la statistique observée",
   "s": "64 personnes ont une moyenne de 104 et un écart-type corrigé de 16. On teste H0 : µ = 100. Que vaut la statistique observée ?",
   "st": [
    [
     "L'écart à la norme",
     "104 − 100 = 4."
    ],
    [
     "L'erreur-type",
     "16 / √64 = 16 / 8 = 2."
    ],
    [
     "Je divise",
     "4 / 2 = 2. La moyenne est à 2 pas de la norme."
    ]
   ],
   "r": "2",
   "me": [
    {
     "s": "25 personnes ont une moyenne de 53 et un écart-type corrigé de 10. On teste H0 : µ = 50. La statistique observée vaut…",
     "o": [
      "1,5",
      "3",
      "0,3",
      "2"
     ],
     "st": [
      "53 − 50 = 3, et 10 / √25 = 2.",
      "3 / 2 = 1,5."
     ]
    },
    {
     "s": "100 personnes ont une moyenne de 48 et un écart-type corrigé de 10. On teste H0 : µ = 50. La statistique observée vaut…",
     "o": [
      "−2",
      "2",
      "−0,2",
      "−20"
     ],
     "st": [
      "48 − 50 = −2, et 10 / √100 = 1.",
      "−2 / 1 = −2. Le signe montre qu'on est sous la norme."
     ]
    }
   ]
  },
  {
   "t": "Lire un intervalle de confiance",
   "s": "Pour 100 étudiants, l'intervalle de confiance à 95 % de la moyenne d'anxiété est [24 ; 27]. Qu'est-ce que ça veut dire ?",
   "st": [
    [
     "De qui on parle",
     "De la moyenne dans la population. Celle de l'échantillon, on la connaît déjà."
    ],
    [
     "De quoi on parle",
     "De la moyenne, pas des scores de chaque personne."
    ],
    [
     "La phrase juste",
     "Au niveau de confiance de 95 %, la moyenne de la population est entre 24 et 27."
    ]
   ],
   "r": "la moyenne de la population est entre 24 et 27",
   "me": [
    {
     "s": "L'intervalle de confiance à 95 % du temps moyen de sommeil est [6,8 ; 7,4]. Au niveau de confiance de 95 %…",
     "o": [
      "la moyenne de la population est entre 6,8 et 7,4",
      "la moyenne de l'échantillon est entre 6,8 et 7,4",
      "chaque personne dort entre 6,8 et 7,4 heures",
      "95 personnes sur 100 dorment entre 6,8 et 7,4 heures"
     ],
     "st": [
      "L'intervalle parle de la moyenne, pas de chaque personne.",
      "Et il parle de la population, pas de l'échantillon."
     ]
    },
    {
     "s": "Un intervalle de confiance de µ vaut [40 ; 46]. Que vaut sa marge d'erreur ?",
     "o": [
      "3",
      "6",
      "43",
      "46"
     ],
     "st": [
      "Le milieu est 43, c'est la moyenne observée.",
      "De 43 à 46 : 3. La marge est la moitié de la largeur."
     ]
    }
   ]
  }
 ]
};
