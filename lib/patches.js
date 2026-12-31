// Corrections ponctuelles demandées à Claude, appliquées une seule fois (suivies dans S.patched).
export const PATCHES = [
  { id: "2026-10-23-tcc-decouverte", run(S) { // TCC Ch.1 : plus aucun souvenir → retour en découverte
    const c = (S.chapters || []).find((k) => k.id === "ch17"); if (!c) return;
    Object.assign(c, { status: "decouverte", rappel: false, step: 0, next: "2026-10-23" });
    if (S.plan) { S.plan.sessions = S.plan.sessions.filter((x) => !(x.chapId === "ch17" && x.kind === "rappel" && x.status === "todo")); S.plan.lockedDay = null; }
    if (S.timer && /ch17/.test(S.timer.sid || "")) S.timer = null;
  } },
  { id: "2026-10-23-fatigue-25min", run(S) { // fatiguée : dernière séance du jour réduite à 25 min de travail (+5 min de pause)
    const x = S.plan && S.plan.sessions.find((k) => k.id === "p4-ch7-24");
    if (x && x.status === "todo") { x.mins = 30; x.blk = x.blk + "s"; if (S.timer && S.timer.sid === x.id) S.timer = null; }
  } },
  { id: "2026-10-23-fatigue", run(S) { // fatiguée : on s'arrête après psycho cognitive, la séance de stats est replanifiée plus tard
    if (S.plan && S.plan.weekStart === "2026-10-19") S.plan.sessions = S.plan.sessions.filter((x) => !(x.id === "p4-ch19-25" && x.status === "todo"));
  } },
  { id: "2026-10-23-rappel-3j", run(S) { if (S.plan) S.plan.lockedDay = null; } }, // limite des rappels passée à 3 jours : on recalcule la journée
  { id: "2026-10-24-replan", run(S) { if (S.plan) S.plan.lockedDay = null; } }, // créneaux de 30 min récupérés : on recalcule la journée
  { id: "2026-10-25-semaine-realiste", run(S) { // bilan de la semaine : 3 h en semaine, 1 h 30 samedi, dimanche libre ; chapitres vus il y a un mois → découverte
    S.avail = [180, 180, 180, 180, 180, 90, 0];
    // Stats CM/TD 1 : à refaire (base de CM/TD 2) ; Systémique Ch.1 : repart « à commencer », il sera rouvert une fois TCC Ch.1 fini (un seul chapitre en découverte par matière)
    const ch = (id) => (S.chapters || []).find((k) => k.id === id);
    if (ch("ch19")) Object.assign(ch("ch19"), { status: "decouverte", rappel: false, step: 0, next: "2026-10-26" });
    if (ch("ch16")) Object.assign(ch("ch16"), { status: "pas", rappel: false, step: 0, next: null });
    // ses priorités : Neuro > Psy dev > Cognitive > Méthodo, Stats > Sociale, Psychopatho (jamais à zéro)
    const PR = { jys3ygz: 2.3, "2sr2k7u": 1.2, p5nm4a9: 1.1, "2k4cj4o": 1.6, tn4wiv2: 1.6, v7bujfw: 0.75, "39womm4": 0.75 };
    for (const sj of S.subjects || []) if (PR[sj.id]) sj.prio = PR[sj.id];
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-10-25-stats-td3", run(S) { // Stats : les 3 CM sont vus, c'est de la pratique → CM/TD 1 en entraînement espacé, TD 3 en cours (priorité : le finir)
    const ch = (id) => (S.chapters || []).find((k) => k.id === id);
    if (ch("ch19")) Object.assign(ch("ch19"), { status: "apprentissage", rappel: false, step: 1, next: "2026-11-02" });
    if (ch("n23")) Object.assign(ch("n23"), { status: "decouverte", rappel: false, step: 0, next: "2026-10-26", last: ch("n23").last || "2026-10-25", hist: ch("n23").hist && ch("n23").hist.length ? ch("n23").hist : ["2026-10-25"] });
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-10-26-stats-td3-maintenant", run(S) { // la 2e séance de Stats du jour devient la suite du TD 3, à faire tout de suite
    const x = S.plan && S.plan.weekStart === "2026-10-26" && S.plan.sessions.find((k) => k.id === "p0-ch20-3");
    if (x && x.status === "todo") Object.assign(x, { chapId: "n23", kind: "disc", blk: "a0z" });
  } },
  { id: "2026-10-28-cartes-cours-hier", run(S) { // les cartes des cours d'hier (Cognitive, Petite enfance 3/4) dès aujourd'hui
    if (S.cardStats && S.cardStats.d === "2026-10-28") S.cardStats.n = Math.min(S.cardStats.n || 0, 5);
  } },
  { id: "2026-10-28-vision-debut", run(S) { // 2e Pomodoro de Neuro : début de la découverte de Vision → suite demain
    const c = (S.chapters || []).find((k) => k.id === "n2");
    if (c && c.status === "pas") Object.assign(c, { status: "decouverte", rappel: false, step: 0, last: "2026-10-28", next: "2026-10-29", hist: ["2026-10-28"], revs: 1 });
  } },
  { id: "2026-10-28-doublons-cartes", run(S) { // doublons validés : définition de la connaissance, réfutabilité, critère n°2, extinction
    const del = new Set(["kmvkth3il6g4w8", "kpl1ljdmu5fjs", "kmvkth3ilyuzpq", "kmvkpznkulcdda"]);
    S.cards = (S.cards || []).filter((k) => !del.has(k.id));
    const k = S.cards.find((x) => x.id === "kt50xyta9njoc"); if (k) k.a = "Vraie, justifiable, vérifiable.";
  } },
  { id: "2026-11-06-minuteur-5min", run(S) { // minuteur de Neuro remis à zéro par erreur : il restait ~5 min
    const T = S.timer;
    if (T && T.phase === "work" && !T.segEnd && T.sid && /^p4-/.test(T.sid)) { const left = 5 * 60000; if (T.pausedLeft != null) T.pausedLeft = left; else T.endAt = Date.now() + left; }
  } },
  { id: "2026-11-09-cartes-1355min", run(S) { // séance de cartes restée ouverte depuis la veille : 1355 min comptées par erreur
    for (const e of S.log || []) if (e.sid === "cards-1794213962296" && e.m > 60) e.m = 15;
  } },
  { id: "2026-11-09-methode-couverture", run(S) { if (S.plan) S.plan.lockedDay = null; } }, // nouvelle méthode : on recalcule la journée
  { id: "2026-11-09-motricite1-quiz", run(S) { // Motricité 1 : marqué acquis à l'ancienne, jamais testé depuis le 19 oct., aucune carte → quiz pour vérifier
    const c = (S.chapters || []).find((k) => k.id === "ch1"); if (!c || c.status !== "maitrise") return;
    Object.assign(c, { status: "apprentissage", step: 2, rappel: false, next: "2026-11-10" });
  } },
  { id: "2026-11-09-td-audition-de-cote", run(S) { // pour l'instant : CM seulement (TD mis de côté) ; Audition pas notée au programme de l'examen
    for (const c of S.chapters || []) if (["n1", "n8", "n4"].includes(c.id) && c.status === "pas") c.hold = true;
    if (!S.plan) return;
    const x = S.plan.sessions.find((k) => k.id === "p0-n1-2" && k.status === "todo"); // cet après-midi : Olfaction et gustation à la place du TD1
    if (x && (S.chapters || []).some((c) => c.id === "n3")) x.chapId = "n3";
    S.plan.sessions = S.plan.sessions.filter((k) => !(["n1", "n8", "n4"].includes(k.chapId) && k.status === "todo"));
  } },
  { id: "2026-11-18-reprise-douce", run(S) { // malade lun. 16 et mar. 17 : jours off (série gardée) ; mer. 18 : reprise douce
    S.off = [...new Set([...(S.off || []), "2026-11-16", "2026-11-17"])].sort();
    S.availDate = Object.assign({}, S.availDate, { "2026-11-18": 60, "2026-11-19": 120 });
    S.revCap = { d: "2026-11-18", n: 50 };
    if (S.plan && S.plan.weekStart === "2026-11-16") S.plan.lockedDay = null;
  } },
  { id: "2026-11-19-3h", run(S) { // mer. 18 : encore en récupération (off) ; jeu. 19 : 3 h (10h-12h puis une séance vers 14h)
    S.off = [...new Set([...(S.off || []), "2026-11-18"])].sort();
    S.availDate = Object.assign({}, S.availDate, { "2026-11-19": 180 });
    S.revCap = { d: "2026-11-19", n: 70 };
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-11-19-neuro-30", run(S) { // 30 cartes de neuro en plus aujourd'hui
    S.revCap = { d: "2026-11-19", n: 100, pri: "jys3ygz" };
  } },
  { id: "2026-11-19-neuro-tout", run(S) { // toutes les cartes de neuro en retard aujourd'hui (70 déjà faites + 124 neuro)
    S.revCap = { d: "2026-11-19", n: 194, pri: "jys3ygz" };
  } },
  { id: "2026-11-19-weekend-charge", run(S) { // ven. 20 : train, 1 séance (cartes + quiz, pas de découverte) ; sam. 21 et dim. 22 : charger
    S.availDate = Object.assign({}, S.availDate, { "2026-11-20": 55, "2026-11-21": 240, "2026-11-22": 180 });
  } },
  { id: "2026-11-23-partiels-janvier", run(S) { // partiels reportés : une semaine après les vacances de Noël (à confirmer)
    if (!S.examStart || S.examStart < "2027-01-01") S.examStart = "2027-01-11";
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-11-24-tcc-cartes-suspendues", run(S) { // TCC Ch.1 mal vu : cartes suspendues (réactivables), chapitre à redécouvrir
    (S.cards || []).forEach((k) => { if (k.chapId === "ch17") k.suspended = true; });
    const c = (S.chapters || []).find((x) => x.id === "ch17");
    if (c && c.status !== "pas") Object.assign(c, { status: "pas", step: 0, rappel: false, next: null });
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-11-24-chapitres-notion", run(S) { // chapitres ajoutés dans Notion depuis (vérifié le 24/11)
    const C = S.chapters || (S.chapters = []);
    const add = (id, subjId, name, after) => {
      if (C.some((c) => c.id === id)) return;
      const ch = { id, subjId, name, status: "pas", step: 0, last: null, next: null, revs: 0, hist: [] };
      const i = C.findIndex((c) => c.id === after);
      if (i >= 0) C.splice(i + 1, 0, ch); else C.push(ch);
    };
    add("nv2", "jys3ygz", "Vision 2 · transmission et intégration", "n2");
    add("nsm1", "jys3ygz", "Somesthésie non nociceptive", "n3");
    add("nsm2", "jys3ygz", "Somesthésie nociceptive et intéroception", "nsm1");
    add("pe4", "2sr2k7u", "Petite enfance 4/4 · construction des liens d'attachement", "n5");
    add("se1", "2sr2k7u", "Socio-émotionnel · Cours 1 : prémices de l'attachement", "n6");
    add("cm1mot", "p5nm4a9", "Motricité · CM1 (à rattraper)", "n7");
    const au = C.find((c) => c.id === "n4"); if (au) au.hold = false; // Audition : marquée « exam » dans Notion
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-11-28-pe4-au-lieu-de-sociale", run(S) { // sam. 28 : Petite enfance 4/4 à la place de la suite de « Changer les comportements »
    if (!S.plan || S.plan.weekStart !== "2026-11-23") return;
    const x = S.plan.sessions.find((k) => k.day === 5 && k.chapId === "ch10" && k.status === "todo");
    if (x && (S.chapters || []).some((c) => c.id === "pe4")) Object.assign(x, { chapId: "pe4", subjId: "2sr2k7u", kind: "new", mins: 60, chk: [], parts: 0 });
  } },
  { id: "2026-11-28-pe4-pas-evalue", run(S) { // Petite enfance 4/4 : « pas évalué » → de côté ; à la place aujourd'hui : Développement cognitif
    const c = (S.chapters || []).find((k) => k.id === "pe4"); if (c) c.hold = true;
    if (!S.plan) return;
    const x = S.plan.sessions.find((k) => k.chapId === "pe4" && k.status === "todo");
    if (x) Object.assign(x, { chapId: "ch4", subjId: "2sr2k7u", kind: "new", mins: 60, chk: [], parts: 0 });
  } },
  { id: "2026-11-28-stats", run(S) { // stats : TD4 pas encore fait ; CM/TD1 à reprendre en priorité (vu le 28/09)
    const C = S.chapters || [];
    const t4 = C.find((c) => c.id === "n24"); if (t4 && t4.status !== "pas") Object.assign(t4, { status: "pas", step: 0, next: null, rappel: false });
    const t1 = C.find((c) => c.id === "ch19"); if (t1) Object.assign(t1, { status: "arevoir", next: "2026-11-29", rappel: false });
  } },
  { id: "2026-11-30-gustation-separee", run(S) { // Olfaction et gustation séparées : la gustation n'a pas encore été vue
    const C = S.chapters || []; const o = C.find((c) => c.id === "n3"); if (!o) return;
    o.name = "Olfaction";
    if (!C.some((c) => c.id === "gust")) C.splice(C.indexOf(o) + 1, 0, { id: "gust", subjId: o.subjId, name: "Gustation", status: "pas", step: 0, last: null, next: null, revs: 0, hist: [] });
  } },
  { id: "2026-11-30-vision2-vue", run(S) { // Vision 2 déjà vue (avec Vision) : à tester par le QCM bilan
    const c = (S.chapters || []).find((x) => x.id === "nv2");
    if (c && c.status === "pas") Object.assign(c, { status: "apprentissage", step: 1, last: "2026-11-06", next: "2026-11-30", hist: ["2026-11-06"], revs: 1 });
  } },
  { id: "2026-12-03-ch9-partiel-82", run(S) {
    const c = (S.chapters || []).find((c) => c.id === "ch9"); if (!c) return;
    c.status = "maitrise"; c.last = "2026-12-03"; c.rappel = false; c.revs = (c.revs || 0) + 1; c.step = Math.max(c.step || 0, 4); c.next = "2026-12-18";
  } },
  { id: "2026-12-03-n7-survol", run(S) { // CM4 Reconnaissance des mots : survol fait, cours mis en forme dans Notion
    const c = (S.chapters || []).find((c) => c.id === "n7"); if (!c || c.status !== "pas") return;
    Object.assign(c, { status: "decouverte", step: 1, last: "2026-12-03", next: "2026-12-04", revs: 1, hist: ["2026-12-03"] });
  } },
  { id: "2026-12-03-n7-survol-partiel", run(S) { // survol de Reconnaissance des mots commencé seulement : il reste à le finir
    const c = (S.chapters || []).find((c) => c.id === "n7"); if (!c) return;
    c.step = 0; c.next = "2026-12-04";
  } },
  { id: "2026-12-03-stats-exercices", run(S) { // stats : des exercices, pas de quiz → séances d'1 h ; reprise par le TD1 (pas revu depuis septembre)
    const s = (S.subjects || []).find((x) => x.id === "tn4wiv2"); if (s) s.exo = true;
    const C = S.chapters || [];
    const set = (id, o) => { const c = C.find((x) => x.id === id); if (c) Object.assign(c, o); };
    set("ch19", { status: "arevoir", next: "2026-12-04" });
    set("ch20", { next: "2026-12-05" });
    set("n23", { status: "apprentissage", next: "2026-12-06" });
    if (S.plan) S.plan.sessions = (S.plan.sessions || []).filter((x) => !(x.subjId === "tn4wiv2" && x.status === "todo" && x.kind === "quiz"));
  } },
  { id: "2026-12-07-chapitres-manquants", run(S) { // comparaison Notion ↔ appli du 07/12 : chapitres au programme absents de l'appli
    const C = S.chapters || (S.chapters = []);
    const idx = (subjId, re) => { let j = -1; C.forEach((c, i) => { if (c.subjId === subjId && (!re || re.test(c.name))) j = i; }); return j; };
    const add = (id, subjId, name, re) => {
      if (C.some((c) => c.id === id)) return;
      const ch = { id, subjId, name, status: "pas", step: 0, last: null, next: null, revs: 0, hist: [] };
      const i = idx(subjId, re); if (i >= 0) C.splice(i + 1, 0, ch); else C.push(ch);
    };
    // Psy dev : socio-émotionnel 2 et 3 (Danet), TDI 1 et 2 (Courbois)
    add("se2", "2sr2k7u", "Socio-émotionnel · Cours 2 : contingence et théorie de l'attachement", /Socio-émotionnel · Cours 1/);
    add("se3", "2sr2k7u", "Socio-émotionnel · Cours 3 : caregiving et modèles d'attachement", /Socio-émotionnel · Cours 2/);
    add("tdi1", "2sr2k7u", "TDI · Cours 1 : les TND et l'autisme", null);
    add("tdi2", "2sr2k7u", "TDI · Cours 2 : le TDI et la trisomie 21", null);
    // Psy cognitive : motricité CM2-4 (Wamain) et TD2 langage ; TD1 multilinguisme au programme
    add("cm2mot", "p5nm4a9", "Motricité · CM2 (à rattraper)", /Motricité · CM1/);
    add("cm3mot", "p5nm4a9", "Motricité · CM3 (à rattraper)", /Motricité · CM2/);
    add("cm4mot", "p5nm4a9", "Motricité · CM4 (à rattraper)", /Motricité · CM3/);
    add("td2lang", "p5nm4a9", "TD2 · Erreurs de production (à rattraper)", null);
    const td1 = C.find((c) => c.subjId === "p5nm4a9" && /TD1/.test(c.name)); if (td1) { td1.hold = false; if (!/rattraper/.test(td1.name)) td1.name += " (à rattraper)"; }
    // Psychopatho : approche psychanalytique (CM dispo, pas encore dans Notion)
    add("psya", "39womm4", "Approche psychanalytique (CM à rattraper)", null);
    // Psy sociale : 3 articles de TD évalués
    add("tdlp", "v7bujfw", "Article TD · Le Poultier", null);
    add("tdro", "v7bujfw", "Article TD · Rosenhan", null);
    add("tdwz", "v7bujfw", "Article TD · Word, Zanna et Cooper", null);
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-07-motricite2-74", run(S) { // QCM Motricité 2 : 35/47 (74 %) → en cours (les cartes l'avaient repassé en acquis)
    const c = (S.chapters || []).find((x) => x.id === "ch2"); if (!c) return;
    Object.assign(c, { status: "apprentissage", step: Math.max(1, Math.min(c.step || 1, 3)), last: "2026-12-07", qd: "2026-12-07", next: "2026-12-11" });
    const x = S.plan && (S.plan.sessions || []).find((s) => s.chapId === "ch2" && s.kind === "quiz" && s.status === "todo"); if (x) x.status = "done";
  } },
  { id: "2026-12-10-devcog-en-cours", run(S) { // Développement cognitif lu en entier le 10/12 → en cours, QCM dans 2 jours
    const c = (S.chapters || []).find((x) => x.id === "ch4"); if (!c || c.status === "maitrise" || c.status === "apprentissage") return;
    Object.assign(c, { status: "apprentissage", step: Math.max(c.step || 0, 1), last: "2026-12-10", next: "2026-12-12", rappel: false });
  } },
  { id: "2026-12-10-seminaire1-a-finir", run(S) { // Séminaire 1 vu jusqu'aux 3 conditions de Jones et Davis : reste la suite de Jones et Davis + Kelley
    const c = (S.chapters || []).find((x) => x.id === "n9"); if (!c) return;
    Object.assign(c, { status: "decouverte", step: 1, next: "2026-12-11", rappel: false, qd: null });
    if (S.plan) S.plan.sessions = (S.plan.sessions || []).filter((x) => !(x.chapId === "n9" && x.kind === "quiz" && x.status === "todo"));
  } },
  { id: "2026-12-10-seminaire1-a-finir-2", run(S) { // 2e passage : les cartes l'avaient repromu en maîtrisé
    const c = (S.chapters || []).find((x) => x.id === "n9"); if (!c) return;
    Object.assign(c, { status: "decouverte", step: 1, next: "2026-12-11", rappel: false, qd: "2026-12-10" });
    if (S.plan) S.plan.sessions = (S.plan.sessions || []).filter((x) => !(x.chapId === "n9" && x.kind === "quiz" && x.status === "todo"));
  } },
  { id: "2026-12-10-reverif-qcm-indices", run(S) { // anciens QCM à indices (bonne réponse souvent la plus longue) : on revérifie en Vrai/Faux
    const D = { n2: "2026-12-12", ch1: "2026-12-13", ch16: "2026-12-13", n3: "2026-12-14", ch13: "2026-12-14", nv2: "2026-12-15", n19: "2026-12-15" };
    (S.chapters || []).forEach((c) => { if (D[c.id] && c.status === "maitrise") c.next = D[c.id]; });
  } },
  { id: "2026-12-12-mode-examen", run(S) { // période examens : mode examen (doré), plus de séances (≈ 4 h 30 en semaine, 3 h le week-end)
    S.examMode = { from: "2026-12-12" };
    S.avail = [270, 270, 270, 270, 270, 180, 180];
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-12-stats-au-lieu-sociale", run(S) { // 2e séance de stats faite à la place de Changer les comportements (sociale reportée)
    const x = S.plan && (S.plan.sessions || []).find((s) => s.id === "p5-ch10-22");
    if (x && x.status === "todo") { Object.assign(x, { chapId: "ch19", subjId: "tn4wiv2", kind: "exo", mins: 60, status: "done" }); (S.log = S.log || []).push({ d: "2026-12-12", m: 60, sid: x.id }); }
    const c = (S.chapters || []).find((c) => c.id === "ch10"); if (c) c.next = "2026-12-13";
  } },
  { id: "2026-12-13-devcog-a-finir", run(S) { // Développement cognitif pas encore vu en entier : on le finit avant de le tester
    const c = (S.chapters || []).find((x) => x.id === "ch4"); if (!c) return;
    Object.assign(c, { status: "decouverte", step: 1, next: "2026-12-13", rappel: false, qd: "2026-12-13" });
    const x = S.plan && (S.plan.sessions || []).find((s) => s.id === "p6-ch4-27" && s.status === "todo");
    if (x) Object.assign(x, { kind: "disc", mins: 30 });
  } },
  { id: "2026-12-13-psydev-pe2", run(S) { // la séance psy dev du jour devient la vérification de Petite enfance 2/4 (en retard depuis le 10/12)
    const x = S.plan && (S.plan.sessions || []).find((s) => s.id === "p6-ch4-27");
    if (x) Object.assign(x, { chapId: "ch6", kind: "quiz", mins: 30, status: "todo" });
    if (S.log) S.log = S.log.filter((l) => l.sid !== "p6-ch4-27");
  } },
  { id: "2026-12-14-matin-aprem", run(S) { // 8 h : cartes puis 2 séances lourdes ; pause jusqu'à 14 h ; l'après-midi : QCM (et une séance de plus si besoin)
    S.dayStart = "08:00";
    S.constraints = (S.constraints || []).filter((c) => c.label !== "Pause midi");
    for (let d = 0; d < 7; d++) S.constraints.push({ id: "pm" + d, day: d, start: "10:40", end: "14:00", type: "obligation", label: "Pause midi" });
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-14-samedi-matin", run(S) { // samedi : famille l'après-midi → seulement le matin (cartes + 2 séances)
    if (Array.isArray(S.avail)) S.avail[5] = 150;
  } },
  { id: "2026-12-14-prio-coefs", run(S) { // priorité aux coef 5 (sociale en tête, la plus en retard), sans laisser tomber neuro/méthodo/stats : chaque matière compte pour sa moyenne
    const PR = { v7bujfw: 1.3, "39womm4": 1.1, "2sr2k7u": 1, p5nm4a9: 1, jys3ygz: 1.2, "2k4cj4o": 1.2, tn4wiv2: 1.2 };
    for (const sj of S.subjects || []) if (PR[sj.id]) sj.prio = PR[sj.id];
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-14-rattraper-de-cote", run(S) { // chapitres « à rattraper » sans support : mis de côté tant que les diapos ne sont pas là (sinon ils prennent des créneaux pour rien)
    for (const c of S.chapters || []) if (["cm1mot", "cm2mot", "cm3mot", "cm4mot", "n8", "td2lang", "psya"].includes(c.id) && c.status === "pas") c.hold = true;
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-14-absente-19-20", run(S) { // absente le week-end du 19-20 décembre
    S.availDate = Object.assign(S.availDate || {}, { "2026-12-19": 0, "2026-12-20": 0 });
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-14-une-seance-de-plus", run(S) { // +1 grosse séance par jour dès cette semaine : semaine 5 h 30 (14 h-17 h l'après-midi), dimanche 4 h ; samedi inchangé (famille l'après-midi)
    if (Array.isArray(S.avail)) { for (let d = 0; d < 5; d++) S.avail[d] = 330; S.avail[6] = 240; }
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-17-partiels-5-janvier", run(S) { S.examStart = "2027-01-05"; if (S.plan) S.plan.lockedDay = null; } }, // partiels avancés au 5 janvier
  { id: "2026-12-17-rattraper-reactives", run(S) { // elle a les supports : on remet les 7 chapitres « à rattraper » dans le planning
    for (const c of S.chapters || []) if (["cm1mot", "cm2mot", "cm3mot", "cm4mot", "n8", "td2lang", "psya"].includes(c.id)) c.hold = false;
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-17-programme-fixe", run(S) { // programme jusqu'aux partiels : chaque chapitre a sa date (1 séance chacun), tout vu le 29/12, puis examens blancs
    S.schedule = {"2026-12-17": ["ch10", "n6"], "2026-12-18": ["n10", "n11", "se1", "se2"], "2026-12-21": ["n12", "n13", "se3", "tdi1"], "2026-12-22": ["n14", "tdlp", "tdi2", "cm1mot"], "2026-12-23": ["tdro", "tdwz", "cm2mot", "cm3mot"], "2026-12-24": ["n15", "n17", "cm4mot", "n8"], "2026-12-25": ["n16", "ch17", "td2lang", "gust"], "2026-12-26": ["n18", "nsm1"], "2026-12-27": ["psya", "nsm2"], "2026-12-28": ["n20", "n21", "n4", "n24"], "2026-12-29": ["n22", "n25"]};
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-17-3-plus-3", run(S) { // 3 séances le matin + 3 l'après-midi (samedi : matin seulement) ; pause midi 11 h 50 - 14 h
    if (Array.isArray(S.avail)) { for (let d = 0; d < 5; d++) S.avail[d] = 390; S.avail[5] = 210; }
    for (const c of S.constraints || []) if (c.label === "Pause midi") c.start = "11:50";
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-17-programme-realiste", run(S) { // 2-3 séances par chapitre long (sociale, dev), 1-2 pour les courts ; matin 3 séances, après-midi 2 + QCM
    S.schedule = {"2026-12-17": ["n6", "n6"], "2026-12-18": ["ch10", "n10", "n10", "se1", "se1"], "2026-12-21": ["n10", "n11", "n11", "se1", "se2"], "2026-12-22": ["n11", "n12", "n12", "se2", "se2"], "2026-12-23": ["n12", "n13", "n13", "se3", "se3"], "2026-12-24": ["n13", "n14", "n14", "se3", "tdi1"], "2026-12-25": ["n14", "tdlp", "tdro", "tdi1", "tdi2"], "2026-12-26": ["tdwz", "n15", "n17"], "2026-12-27": ["n16", "n16", "ch17"], "2026-12-28": ["ch17", "n18", "n18", "tdi2", "cm1mot"], "2026-12-29": ["psya", "psya", "gust", "cm1mot", "cm2mot"], "2026-12-30": ["gust", "nsm1", "nsm1", "cm2mot", "cm3mot"], "2026-12-31": ["nsm2", "nsm2", "n4", "cm4mot", "n8"], "2027-01-01": ["n4", "n24", "n24", "td2lang", "n20"], "2027-01-02": ["n25", "n20", "n21"], "2027-01-03": ["n21", "n22"]};
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-18-weekend-qcm", run(S) { // week-end 19-20 : 1 h de QCM seulement (train)
    S.availDate = Object.assign(S.availDate || {}, { "2026-12-19": 60, "2026-12-20": 60 });
    S.quizOnly = ["2026-12-19", "2026-12-20"];
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-21-ch10-valide", run(S) { // QCM rendu trop tôt (39/50 avec ~12 sans réponse) : elle était au-dessus de 80 %
    const c = (S.chapters || []).find((x) => x.id === "ch10");
    if (c) Object.assign(c, { status: "maitrise", next: "2027-01-03" });
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-21-seminaire2-a-finir", run(S) { // Séminaire 2 pas fini : repasse en découverte, revient en premier
    const c = (S.chapters || []).find((x) => x.id === "n10");
    if (c) Object.assign(c, { status: "decouverte", next: null, qd: null });
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-21-seminaire2-vu", run(S) { // finalement vu en entier vendredi : apprentissage, QCM dû
    const c = (S.chapters || []).find((x) => x.id === "n10");
    if (c) Object.assign(c, { status: "apprentissage", next: "2026-12-21", step: 1 });
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-22-programme-td-a-la-fin", run(S) { // TD (articles sociale, TD cognitive) à la fin ; reste du programme recalé à partir du 23/12
    const keep = Object.fromEntries(Object.entries(S.schedule || {}).filter(([k]) => k < "2026-12-23"));
    S.schedule = Object.assign(keep, {"2026-12-23": ["n13", "n13", "n13", "se2", "se2"], "2026-12-24": ["n14", "n14", "n14", "se2", "se3"], "2026-12-25": ["n15", "n17", "n16", "se3", "se3"], "2026-12-26": ["n16", "ch17", "ch17"], "2026-12-27": ["n18", "n18", "psya"], "2026-12-28": ["psya", "gust", "gust", "tdi1", "tdi1"], "2026-12-29": ["nsm1", "nsm1", "nsm2", "tdi2", "tdi2"], "2026-12-30": ["nsm2", "n4", "n4", "cm1mot", "cm1mot"], "2026-12-31": ["n24", "n24", "n25", "cm2mot", "cm2mot"], "2027-01-01": ["cm3mot", "cm4mot", "n20", "n20", "n21"], "2027-01-02": ["n21", "n22", "tdlp"], "2027-01-03": ["tdro", "tdwz", "n8"], "2027-01-04": ["td2lang"]});
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-22-obligations", run(S) { // ses obligations : midi 12-14 en semaine, sport lun/mer/ven 14h-15h45 et dim 8h-9h30 → temps réel par jour
    S.avail = [375, 480, 375, 480, 375, 240, 285];
    const keep = Object.fromEntries(Object.entries(S.schedule || {}).filter(([k]) => k < "2026-12-23"));
    S.schedule = Object.assign(keep, {"2026-12-23": ["n13", "n13", "n13", "se2", "se2"], "2026-12-24": ["n14", "n14", "n14", "se2", "se3", "se3"], "2026-12-25": ["n15", "n17", "n16", "se3", "tdi1"], "2026-12-26": ["n16", "ch17", "ch17"], "2026-12-27": ["n18", "n18", "psya", "psya"], "2026-12-28": ["gust", "gust", "nsm1", "tdi1", "tdi2"], "2026-12-29": ["nsm1", "nsm2", "nsm2", "tdi2", "cm1mot", "cm1mot"], "2026-12-30": ["n4", "n4", "n24", "cm2mot", "cm2mot"], "2026-12-31": ["n24", "n25", "cm3mot", "cm4mot", "n20", "n20"], "2027-01-01": ["n21", "n21", "n22", "tdlp", "tdro"], "2027-01-02": ["tdwz", "n8", "td2lang"]});
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-23-sem42-fini", run(S) { // Séminaire 4-2 fini en 1 séance : programme avancé ; dispo jusqu'à 18h30 aujourd'hui
    const c = (S.chapters || []).find((x) => x.id === "n13");
    if (c && (c.status === "pas" || c.status === "decouverte")) Object.assign(c, { status: "apprentissage", last: "2026-12-23", next: "2026-12-25", step: 1 });
    S.availDate = Object.assign(S.availDate || {}, { "2026-12-23": 420 });
    const keep = Object.fromEntries(Object.entries(S.schedule || {}).filter(([k]) => k < "2026-12-23"));
    S.schedule = Object.assign(keep, {"2026-12-23": ["n13", "se2", "se2", "n14"], "2026-12-24": ["n14", "n14", "n15", "se2", "se3", "se3"], "2026-12-25": ["n17", "n16", "n16", "se3", "tdi1"], "2026-12-26": ["ch17", "ch17", "n18"], "2026-12-27": ["n18", "psya", "psya", "gust"], "2026-12-28": ["gust", "nsm1", "nsm1", "tdi1", "tdi2"], "2026-12-29": ["nsm2", "nsm2", "n4", "tdi2", "cm1mot", "cm1mot"], "2026-12-30": ["n4", "n24", "n24", "cm2mot", "cm2mot"], "2026-12-31": ["n25", "cm3mot", "cm4mot", "n20", "n20", "n21"], "2027-01-01": ["n21", "n22", "tdlp", "tdro", "tdwz"], "2027-01-02": ["n8", "td2lang"]});
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-23-replan-avance", run(S) { if (S.plan) S.plan.lockedDay = null; } },
  { id: "2026-12-23-se2-pas-fini", run(S) { // Socio-émotionnel 2 pas fini : repasse en découverte, en premier cet après-midi
    const c = (S.chapters || []).find((x) => x.id === "se2");
    if (c) Object.assign(c, { status: "decouverte", next: null, qd: null });
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-23-sans-se2", run(S) { // Socio-émo 2 déjà vu : retiré du programme
    for (const k of Object.keys(S.schedule || {})) if (k >= "2026-12-23") S.schedule[k] = S.schedule[k].filter((id) => id !== "se2");
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-23-se2-qcm-demain", run(S) { // QCM 2 jours après la découverte, pas 4
    const c = (S.chapters || []).find((x) => x.id === "se2");
    if (c && c.status === "apprentissage" && !c.qd) Object.assign(c, { next: "2026-12-24", step: 1 });
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-24-programme-avance", run(S) { // elle a pris de l'avance (patho Ch2-4, TDI 1) : programme recalé à partir du 25
    const keep = Object.fromEntries(Object.entries(S.schedule || {}).filter(([k]) => k < "2026-12-25"));
    S.schedule = Object.assign(keep, {"2026-12-25": ["ch17", "ch17", "n18", "tdi2", "tdi2"], "2026-12-26": ["n18", "psya", "psya"], "2026-12-27": ["gust", "gust", "nsm1", "nsm1"], "2026-12-28": ["nsm2", "nsm2", "n4", "cm1mot", "cm1mot"], "2026-12-29": ["n4", "n24", "n24", "cm2mot", "cm2mot", "cm3mot"], "2026-12-30": ["n25", "cm4mot", "n20", "n20", "n21"], "2026-12-31": ["n21", "n22", "tdlp", "tdro", "tdwz", "n8"], "2027-01-01": ["td2lang"]});
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-24-pe4-hors-examen", run(S) {
    const c = (S.chapters || []).find(c => c.id === "pe4");
    if (c) c.hold = true;
    for (const k of Object.keys(S.schedule || {})) S.schedule[k] = S.schedule[k].filter(x => x !== "pe4");
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-25-methodo-cm5-hors-programme", run(S) {
    const c = (S.chapters || []).find(c => c.id === "n22");
    if (c) c.hold = true;
    for (const k of Object.keys(S.schedule || {})) S.schedule[k] = S.schedule[k].filter(x => x !== "n22");
    if (S.plan) S.plan.lockedDay = null;
  } },
  { id: "2026-12-26-n16-erreur-de-clic", run(S) {
    const E = S.errBook && S.errBook["39womm4"];
    if (E) { for (const k of Object.keys(E)) if (E[k].cid === "n16" && E[k].d === "2026-12-27") delete E[k]; if (!Object.keys(E).length) delete S.errBook["39womm4"]; }
    const c = (S.chapters || []).find(c => c.id === "n16");
    if (c) c.rappel = false;
    (S.plan && S.plan.sessions || []).forEach(x => { if (x.chapId === "n16" && x.kind === "rappel" && x.status === "todo") x.status = "done"; });
  } },
  { id: "2026-12-27-programme-qcm-partiels", run(S) {
    const L = [["quiz","39womm4","n18",30],["err","jys3ygz",null,20],
      ["quiz","39womm4","ch17",20],["quiz","39womm4","n15",20],["quiz","39womm4","n17",20],
      ["quiz","2sr2k7u","se1",20],["quiz","2sr2k7u","se2",20],["quiz","2sr2k7u","se3",20],
      ["quiz","v7bujfw","n13",20],["quiz","v7bujfw","ch10",20],
      ["quiz","2k4cj4o","ch13",15],["quiz","2k4cj4o","n19",15],
      ["exo","tn4wiv2","ch19",45]];
    const ss = S.plan && S.plan.sessions; if (!ss) return;
    L.forEach(([kind, subjId, chapId, mins], i) => ss.push({ id: "x27-" + i, blk: "x27-" + i, day: 6, kind, mins, note: "", chapId, status: "todo", subjId, extra: true }));
  } },
  { id: "2026-12-27-erreurs-neuro-faites", run(S) {
    const x = S.plan && S.plan.sessions.find(s => s.id === "x27-1"); if (x && x.status === "todo") x.status = "done";
  } },
  { id: "2026-12-27-programme-epreuves", run(S) {
    const DEV = "2sr2k7u", SOC = "v7bujfw", MET = "2k4cj4o", STA = "tn4wiv2", COG = "p5nm4a9", PAT = "39womm4", NEU = "jys3ygz";
    S.examStart = "2027-01-04"; S.focusFrom = "2027-01-02"; S.anki = false;
    S.exams = {
      [DEV]: { d: "2027-01-04", h: "8 h 30", m: 510, am: true }, [SOC]: { d: "2027-01-05", h: "16 h 30", m: 990 },
      [MET]: { d: "2027-01-06", h: "8 h 30", m: 510, am: true }, [STA]: { d: "2027-01-06", h: "16 h 30", m: 990 },
      [COG]: { d: "2027-01-07", h: "8 h 30", m: 510, am: true }, [PAT]: { d: "2027-01-07", h: "13 h 30", m: 810 },
      [NEU]: { d: "2027-01-08", h: "8 h 30", m: 510, am: true },
    };
    Object.assign(S.availDate = S.availDate || {}, { "2027-01-04": 240, "2027-01-05": 300, "2027-01-06": 240, "2027-01-07": 240, "2027-01-08": 0 });
    const old = S.schedule || {}, sch = {}; Object.keys(old).filter((k) => k < "2026-12-27").forEach((k) => (sch[k] = old[k]));
    S.schedule = Object.assign(sch, {
      "2026-12-27": ["psya", "psya"],
      "2026-12-28": ["psya", "cm1mot", "cm2mot", "tdi2", "tdi2"],
      "2026-12-29": ["cm3mot", "cm4mot", "n20", "n21", "n24", "n24"],
      "2026-12-30": ["n25", "nsm1", "nsm1", "nsm2", "nsm2"],
      "2026-12-31": ["tdlp", "tdro", "tdwz", "n8", "td2lang"],
      "2027-01-01": ["n4", "n4"],
    });
    S.fixed = {
      "2026-12-28": [["quiz", STA, "ch20", 20], ["quiz", DEV, "se1", 15]],
      "2026-12-29": [["quiz", STA, "n23", 20], ["quiz", DEV, "se2", 20]],
      "2026-12-30": [["quiz", DEV, "se3", 20], ["quiz", SOC, "n13", 15]],
      "2026-12-31": [["quiz", STA, "n24", 20], ["quiz", SOC, "ch10", 20]],
      "2027-01-01": [["blanc", STA, null, 120]],
      "2027-01-02": [["blanc", COG, null, 120], ["blanc", PAT, null, 120]],
      "2027-01-03": [["blanc", DEV, null, 120], ["err", DEV, null, 20], ["redac", MET, null, 45]],
      "2027-01-04": [["blanc", SOC, null, 120], ["err", SOC, null, 20]],
      "2027-01-05": [["err", SOC, null, 20], ["blanc", MET, null, 30], ["err", STA, null, 20]],
      "2027-01-06": [["blanc", STA, null, 120], ["err", COG, null, 20], ["err", PAT, null, 20]],
      "2027-01-07": [["err", PAT, null, 20], ["blanc", NEU, null, 120], ["err", NEU, null, 20]],
    };
    const ss = S.plan && S.plan.sessions; if (!ss || S.plan.weekStart !== "2026-12-21") return;
    // ce soir : psychanalyse, méthodo et stats ; dev et sociale sont répartis sur les jours suivants
    const move = new Set(["x27-5", "x27-6", "x27-7", "x27-8", "x27-9"]);
    S.plan.sessions = ss.filter((x) => !(x.day === 6 && x.status === "todo" && (move.has(x.id) || x.kind === "anki" || x.chapId === "tdi2" || x.chapId === "psya")));
    if (S.chapters.some((c) => c.id === "psya" && (c.status === "pas" || c.status === "decouverte")))
      [0, 1].forEach((i) => S.plan.sessions.push({ id: "x27-psya" + i, blk: "a27-" + i, day: 6, kind: "new", mins: 60, note: "", chapId: "psya", status: "todo", subjId: PAT, extra: true }));
    const st = S.plan.sessions.find((x) => x.id === "x27-12"); if (st && st.status === "todo") Object.assign(st, { kind: "quiz", mins: 20 });
  } },
  // questions réécrites pour se suffire à elles-mêmes : on garde ce qui a déjà été vu ou raté
  { id: "2026-12-27-questions-reecrites", run(S) {
    const R = {"1gnbt72": "18kauso", "v9bfov": "trf4q6", "hw1q26": "mq1m3s", "1828ele": "sxikod", "mfmoz6": "1xe3l0w", "1t3f1fl": "adns66", "jzu3b3": "1f4qyn0", "2sd29f": "54ue0c", "iduv94": "gfjw5t", "24njm3": "1pachaz", "1o9c2jt": "xnes1l", "3gas8t": "1cr8v7x", "oo0g1e": "9rzj5u", "e9wdhq": "jbfj7k", "mvc6xc": "t80ig2", "1mjatn": "bprnyh", "1awvxvb": "gyzbk9", "1dwofo9": "16gk4tn", "dlukhw": "yttexi", "18ddfm7": "wlwpb3", "vo20fo": "mzakqs", "q0f3ci": "1tts20v", "2n2imy": "1y27ltf", "u88bik": "1to0ty", "kprndw": "ug1ehx", "7ycp4n": "c0q804", "1bk5ow8": "t911b4", "1pkhtvo": "ppchyr", "bq8ej0": "t5xucc", "g6b58": "15p69n3", "1872j5z": "1ppjpn2", "1crui88": "1qrskhq", "14y3hm2": "mixz1l", "1esxdr8": "rb2bqo", "17gwaeo": "10g8tjq", "34546l": "1m758fu", "fy1dxm": "a7a2yh", "akdv0g": "19arkq4", "1vt0siy": "269pgy", "cj51p6": "197sews", "pc7vrg": "rg1uic", "1mzrwvg": "1x0h57i", "1rfx24t": "zx0fl6", "t79706": "18w3spi", "l0mkwh": "114b8on", "31n7qw": "tbfvtl", "1krl4o6": "p14kg2", "d88wi0": "l1uw81", "6gofq5": "e2qp4d", "17knf51": "qilsuq", "ugyjp0": "ueayns", "18gnjhy": "a34ba3", "12ibcx0": "1xhb3yo", "1bccsuq": "jxslfr", "edxtvn": "dp311i", "1l5qiv5": "1kj4or0", "11vlfcb": "b0n7ac", "xjv1x8": "1fdvm2d", "ivg7z8": "if6let", "wuqc6f": "10rccrj", "1vpqo95": "d6ydjk", "1hu2hdd": "ydwyc1", "1hp4njg": "axgw6i", "1ihdy59": "vpt100", "1krr1y7": "171d9fu", "nbqu8": "1tlgdwb", "hh5ec1": "1yjxnio", "zjm94z": "wvv9fy", "19sajo9": "1txdo90", "csv396": "d6ydjk", "1ugwio8": "5xfyr1", "nur4jg": "140dakr", "1uy4xtd": "rnso1s", "1k7n3vi": "r7bpsd", "s3tn5n": "17nv6ay"};
    const z = S.seen || {};
    for (const k in R) if (z[k]) { z[R[k]] = 1; delete z[k]; }
    for (const sid in S.errBook || {}) { const E = S.errBook[sid];
      for (const k of Object.keys(E)) { if (R[E[k].last]) E[k].last = R[E[k].last]; if (R[k]) { if (!E[R[k]]) E[R[k]] = E[k]; delete E[k]; } } }
  } },
  // vérification complète : chaque chapitre a son passage au format partiel avant l'épreuve, et chaque carnet d'erreurs a sa séance
  { id: "2026-12-27-chaque-chapitre-en-partiel", run(S) {
    const DEV = "2sr2k7u", MET = "2k4cj4o", STA = "tn4wiv2", COG = "p5nm4a9", NEU = "jys3ygz", SOC = "v7bujfw", PAT = "39womm4";
    const add = {
      "2026-12-28": [["err", MET, null, 15], ["quiz", DEV, "ch4", 10]],
      "2026-12-29": [["quiz", COG, "ch7", 15]],
      "2026-12-31": [["quiz", DEV, "tdi1", 10], ["quiz", DEV, "n6", 10]],
      "2027-01-01": [["quiz", STA, "n25", 20], ["quiz", SOC, "n9", 15], ["quiz", SOC, "n11", 15], ["quiz", SOC, "n12", 15], ["quiz", DEV, "n5", 15]],
      "2027-01-02": [["quiz", COG, "cm1mot", 15], ["quiz", COG, "cm2mot", 15], ["quiz", PAT, "psya", 20], ["quiz", PAT, "n18", 15], ["quiz", NEU, "ch1", 10], ["quiz", NEU, "ch2", 10], ["quiz", NEU, "n2", 10], ["quiz", NEU, "nv2", 10]],
      "2027-01-03": [["quiz", DEV, "tdi2", 15], ["quiz", COG, "cm3mot", 15], ["quiz", COG, "cm4mot", 15], ["quiz", MET, "n20", 15], ["quiz", MET, "n21", 15]],
      "2027-01-05": [["err", MET, null, 15]],
      "2027-01-07": [["quiz", NEU, "nsm1", 10], ["quiz", NEU, "nsm2", 10], ["quiz", NEU, "n4", 10], ["quiz", NEU, "gust", 10], ["quiz", NEU, "n3", 10]],
    };
    // neuro et méthodo déjà revues : elles quittent le 30, trop chargé, pour les jours programmés ci-dessus
    const later = { ch1: "2027-01-02", ch2: "2027-01-02", n2: "2027-01-02", nv2: "2027-01-02", n19: "2027-01-05" };
    (S.chapters || []).forEach((c) => { if (later[c.id] && c.next === "2026-12-30") c.next = later[c.id]; });
    S.fixed = S.fixed || {};
    for (const d in add) for (const q of add[d]) { const L = S.fixed[d] = S.fixed[d] || []; if (!L.some((f) => f[0] === q[0] && f[1] === q[1] && f[2] === q[2])) L.push(q); }
  } },
  // TDI cours 3 (évalué) manquait dans l'appli ; les TD passent tout à la fin, après l'audition
  { id: "2026-12-27-tdi3-et-td-a-la-fin", run(S) {
    const C = S.chapters || [];
    if (!C.some((c) => c.id === "tdi3")) {
      const i = C.findIndex((c) => c.id === "tdi2");
      C.splice(i < 0 ? C.length : i + 1, 0, { id: "tdi3", subjId: "2sr2k7u", name: "TDI · Cours 3 : trisomie 21 (suite) et approche transactionnelle (à rattraper)", status: "pas", next: null, last: null, hist: [], hold: false });
    }
    S.schedule = S.schedule || {};
    S.schedule["2026-12-31"] = ["tdi3", "n4", "n4", "tdlp", "tdro"];
    S.schedule["2027-01-01"] = ["tdwz", "n8", "td2lang"];
    S.lastCh = ["tdlp", "tdro", "tdwz", "n8", "td2lang"]; // affichés en dernier dans la journée
  } },
  // le cours 3 est retranscrit : il n'est plus « à rattraper »
  { id: "2026-12-27-tdi3-pret", run(S) {
    const c = (S.chapters || []).find((c) => c.id === "tdi3");
    if (c) c.name = "TDI · Cours 3 : trisomie 21 (suite) et approche transactionnelle";
    // QCM le lendemain du cours, format partiel la veille de l'épreuve
    S.fixed = S.fixed || {};
    for (const [d, q] of [["2027-01-02", ["quiz", "2sr2k7u", "tdi3", 15]], ["2027-01-03", ["quiz", "2sr2k7u", "tdi3", 15]]]) (S.fixed[d] = S.fixed[d] || []).push(q);
  } },
  // Psychanalytique CM2 et CM3 : questions prêtes, cours placés avant les TD (épreuve le 7 janvier, tous les CM)
  { id: "2026-12-28-psya-cm2-cm3", run(S) {
    const C = S.chapters || [], names = { psya2: "Psychanalytique · CM2 Lacan et anthropo-psychanalyse", psya3: "Psychanalytique · CM3 Lacan et phénoménologie" };
    for (const id in names) { const c = C.find((c) => c.id === id); if (c) c.name = names[id]; else { const i = C.findIndex((c) => c.id === "psya"); C.splice(i < 0 ? C.length : i + 1 + (id === "psya3" ? 1 : 0), 0, { id, subjId: "39womm4", name: names[id], status: "pas", next: null, last: null, hist: [], hold: false }); } }
    S.schedule = S.schedule || {};
    S.schedule["2026-12-31"] = ["tdi3", "n4", "n4", "psya2", "psya3"];
    S.schedule["2027-01-01"] = ["tdlp", "tdro", "tdwz", "n8", "td2lang"];
    S.fixed = S.fixed || {};
    const add = { "2027-01-02": ["psya2", "psya3"], "2027-01-04": ["psya"], "2027-01-05": ["psya2"], "2027-01-06": ["psya3"] };
    for (const d in add) for (const c of add[d]) { const L = S.fixed[d] = S.fixed[d] || []; if (!L.some((f) => f[0] === "quiz" && f[2] === c)) L.push(["quiz", "39womm4", c, 15]); }
  } },
  // Stats : CM/TD 2 et 3 vus en octobre et oubliés → on revoit le cours et les exercices du TD avant tout entraînement
  { id: "2026-12-28-stats-revoir-cours", run(S) {
    const STA = "tn4wiv2", C = S.chapters || [], td = "2026-12-28";
    for (const id of ["ch20", "n23"]) { const c = C.find((c) => c.id === id); if (c) { c.status = "decouverte"; c.next = null; c.rappel = false; c.step = 0; } }
    S.schedule = S.schedule || {}; S.fixed = S.fixed || {};
    S.schedule[td] = [...(S.schedule[td] || []), "ch20"];
    S.schedule["2026-12-29"] = ["cm3mot", "cm4mot", "n20", "n21", "n23", "n24"];
    S.schedule["2026-12-30"] = ["n24", "nsm1", "nsm1", "nsm2", "nsm2"];
    S.schedule["2026-12-31"] = ["tdi3", "n25", "n4", "n4", "psya2", "psya3"];
    const sub = (d, ch, q) => { const L = S.fixed[d] = S.fixed[d] || [], i = L.findIndex((f) => f[1] === STA && f[2] === ch); if (i >= 0) L[i] = q; else L.push(q); };
    sub(td, "ch20", ["exo", STA, "ch20", 60]);
    sub("2026-12-29", "n23", ["quiz", STA, "ch20", 20]); // l'entraînement vient le lendemain du cours
    sub("2026-12-30", "n23", ["quiz", STA, "n23", 20]);
    sub("2026-12-30", "ch19", ["quiz", STA, "ch19", 20]);
    const x = S.plan && (S.plan.sessions || []).find((x) => x.id === "f2026-12-28-0" && x.chapId === "ch20" && x.status === "todo");
    if (x) Object.assign(x, { kind: "exo", mins: 60 });
  } },
  // ordre du plus difficile au plus facile : sert à classer les cours de la journée
  { id: "2026-12-29-plus-dur-d-abord", run(S) { S.hard = ["tn4wiv2", "2k4cj4o", "v7bujfw", "jys3ygz", "39womm4", "p5nm4a9", "2sr2k7u"]; } },
  // les découvertes le matin ; la motricité avant la méthodo
  { id: "2026-12-29-decouvertes-le-matin", run(S) { S.hard = ["tn4wiv2", "p5nm4a9", "2k4cj4o", "v7bujfw", "jys3ygz", "39womm4", "2sr2k7u"]; } },
  // méthodo CM2 à 70 % : un entraînement de plus le 2 janvier (ajouté à la fin, rien ne bouge)
  { id: "2026-12-29-methodo-cm2", run(S) { const L = (S.fixed = S.fixed || {})["2027-01-02"] = S.fixed["2027-01-02"] || []; if (!L.some((f) => f[2] === "n19")) L.push(["quiz", "2k4cj4o", "n19", 15]); } },
  // méthodo : interactions de 1er ordre remises au programme (consignes de la prof) et un exercice de TD en plus
  { id: "2026-12-29-methodo-interactions-td", run(S) {
    const c = (S.chapters || []).find((c) => c.id === "n22"); if (c) { c.hold = false; c.name = "Interactions de 1er ordre (dans le CM5)"; }
    const F = S.fixed = S.fixed || {}, add = (d, q) => { const L = F[d] = F[d] || []; if (!L.some((f) => f[0] === q[0] && f[2] === q[2] && f[1] === q[1])) L.push(q); };
    add("2026-12-30", ["new", "2k4cj4o", "n22", 20]);
    add("2026-12-30", ["redac", "2k4cj4o", null, 30]);
    add("2027-01-03", ["quiz", "2k4cj4o", "n22", 10]);
  } },
  // vrais sujets de TD : exercice 1 le 30/12, exercice 2 le 3/01, exercice 3 le 5/01
  { id: "2026-12-29-methodo-exercice-3", run(S) { const F = S.fixed = S.fixed || {}, L = F["2027-01-05"] = F["2027-01-05"] || []; if (!L.some((f) => f[0] === "redac")) L.push(["redac", "2k4cj4o", null, 40]); } },
  // interactions vues le 29/12 : QCM le jour même, et demain un QCM à la place de la découverte (mêmes positions)
  { id: "2026-12-29-qcm-interactions", run(S) {
    const F = S.fixed = S.fixed || {}, D = F["2026-12-30"] || [], i = D.findIndex((f) => f[0] === "new" && f[2] === "n22"), c = (S.chapters || []).find((c) => c.id === "n22");
    if (i >= 0 && c && c.last) D[i] = ["quiz", "2k4cj4o", "n22", 10];
    if (S.plan && S.plan.weekStart === "2026-12-28" && new Date() < new Date("2026-12-30T00:00:00") && !S.plan.sessions.some((x) => x.id === "x29-n22"))
      S.plan.sessions.push({ id: "x29-n22", blk: "x29-n22", day: 1, kind: "quiz", mins: 10, note: "", chapId: "n22", status: "todo", subjId: "2k4cj4o", extra: true });
  } },
  // stats CM/TD 3 vu le 29/12 : son QCM le jour même
  { id: "2026-12-29-qcm-stats", run(S) {
    if (S.plan && S.plan.weekStart === "2026-12-28" && new Date() < new Date("2026-12-30T00:00:00") && !S.plan.sessions.some((x) => x.id === "x29-n23"))
      S.plan.sessions.push({ id: "x29-n23", blk: "x29-n23", day: 1, kind: "quiz", mins: 10, note: "", chapId: "n23", status: "todo", subjId: "tn4wiv2", extra: true });
  } },
  // stats : l'étape « pas à pas » entre le QCM et le partiel, un ou deux chapitres par jour
  { id: "2026-12-29-pas-a-pas-stats", run(S) {
    const F = S.fixed = S.fixed || {}, add = (d, c) => { const L = F[d] = F[d] || []; if (!L.some((f) => f[0] === "guide" && f[2] === c)) L.push(["guide", "tn4wiv2", c, 10]); };
    add("2026-12-30", "n23"); add("2026-12-30", "ch20"); add("2026-12-31", "ch19"); add("2026-12-31", "n24"); add("2027-01-02", "n25");
  } },
  // socio-émotionnel cours 2 : question ambiguë (« cette idée ») réécrite ; sa réponse se défendait, elle est comptée juste
  { id: "2026-12-29-bowlby-visites", run(S) {
    const E = (S.errBook || {})["2sr2k7u"], c = (S.chapters || []).find((c) => c.id === "se2"), h = (S.qcmHist || []).filter((h) => h.cid === "se2" && h.partiel && h.d === "2026-12-29" && h.g === 27 && h.n === 36).pop();
    if (E) delete E["1j2k6b9"]; (S.seen = S.seen || {})["f6sae9"] = 1;
    if (h) { h.g = 28; if (c && c.pxs === 75) c.pxs = 78; }
  } },
  // ses disponibilités : 31/12 de 8 h à 11 h 30, 1/01 jusqu'à 16 h, 2 ou 3/01 raccourci (elle ne sait pas encore lequel)
  { id: "2026-12-30-dispos-nouvel-an", run(S) {
    S.availDate = Object.assign(S.availDate || {}, { "2026-12-31": 210, "2027-01-01": 270, "2027-01-02": 240, "2027-01-03": 240 });
    S.quizOnly = [...new Set([...(S.quizOnly || []), "2027-01-03"])]; // veille de développement : pas de nouveau cours
    S.peu = ["2026-12-31"]; S.rapMax = 2;
    Object.assign(S.schedule = S.schedule || {}, { "2026-12-31": ["tdi3", "psya2", "psya3"], "2027-01-01": ["n4", "n4", "n25", "tdlp"], "2027-01-02": ["tdro", "n8", "td2lang"], "2027-01-04": ["tdwz"] });
    const F = S.fixed = S.fixed || {}, mv = (F["2026-12-31"] || []).filter((f) => f[4] !== "s"), keep = ["n24", "tdi1", "n6"];
    F["2026-12-31"] = mv.filter((f) => f[0] === "quiz" && keep.includes(f[2]));
    const J = F["2027-01-01"] = F["2027-01-01"] || [];
    mv.filter((f) => !(f[0] === "quiz" && keep.includes(f[2]))).forEach((f) => { if (!J.some((g) => g[0] === f[0] && g[2] === f[2])) J.push(f); });
    S.serK = "";
  } },
  // stats : une séance = une seule chose (cours, TD avec le cours, TD seule). TD 3 à finir (exercice 3.2) avant le CM4
  { id: "2026-12-30-stats-par-etapes", run(S) {
    const STA = "tn4wiv2", F = S.fixed = S.fixed || {}, C = S.schedule = S.schedule || {}; S.exoFix = true; S.serK = "";
    ["2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04", "2027-01-05"].forEach((d) => {
      F[d] = (F[d] || []).filter((f) => !(f[1] === STA && f[4] !== "s" && ["blanc", "exo", "guide", "quiz"].includes(f[0])));
      if (C[d]) C[d] = C[d].filter((id) => id !== "n24" && id !== "n25");
    });
    const J = C["2027-01-01"] = C["2027-01-01"] || [], k = J.lastIndexOf("n4"); J.splice(k + 1, 0, "n24");
    const add = (d, ...q) => (F[d] = F[d] || []).push(...q);
    add("2027-01-01", ["guide", STA, "ch19", 10], ["guide", STA, "n23", 10]);
    add("2027-01-02", ["exo", STA, "n24", 60, "td"], ["exo", STA, "n23", 45, "seule"]);
    add("2027-01-03", ["exo", STA, "n24", 60, "seule"], ["quiz", STA, "n24", 20]);
    add("2027-01-04", ["new", STA, "n25", 30], ["guide", STA, "n24", 10]);
    add("2027-01-05", ["guide", STA, "n25", 10]);
    if (S.plan && S.plan.weekStart === "2026-12-28") {
      const x = S.plan.sessions.find((x) => x.id === "p2-n24-27" && x.status === "todo");
      if (x) Object.assign(x, { chapId: "n23", part: "td", note: "exercice 3.2" });
const T = F["2026-12-30"] || [], g = (i) => S.plan.sessions.find((x) => x.id === "f2026-12-30-" + i && x.kind === "guide" && x.status === "todo"), a = g(6), b = g(7);
      if (a && b && T.length === 8) { a.chapId = "ch20"; T[6] = T[7]; T.pop(); S.plan.sessions = S.plan.sessions.filter((x) => x !== b); } // le pas à pas du TD 3 attend que les exercices soient finis
      if (x && C["2026-12-30"]) C["2026-12-30"] = C["2026-12-30"].filter((id) => id !== "n24");
    }
  } },
  // rappel express : elle a peur d'oublier la psychanalytique CM1, elle passe en premier ; les séries de patho ne tombent plus le jour de l'épreuve
  { id: "2026-12-31-rappel-express", run(S) { S.memoPin = ["psya"]; S.serK = ""; } },
  // psychanalytique : questions refaites uniquement sur la fiche de synthèse de la prof ; les anciennes erreurs (hors fiche) sont effacées
  { id: "2026-12-31-psychanalytique-fiche", run(S) {
    const N = { psya: "Psychanalytique · Synthèse 1 : Freud, Klein et Winnicott", psya2: "Psychanalytique · Synthèse 2 : Lacan et le social", psya3: "Psychanalytique · Synthèse 3 : phénoménologie et soin" };
    (S.chapters || []).forEach((c) => { if (N[c.id]) c.name = N[c.id]; });
    const E = (S.errBook || {})["39womm4"]; if (E) Object.keys(E).forEach((k) => { if (N[E[k].cid]) delete E[k]; });
    S.serK = "";
  } },
];
