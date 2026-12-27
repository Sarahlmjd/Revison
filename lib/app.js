// Interface de l'appli (reprise de la version Claude), branchée sur Supabase par la page.
import * as P from "./planner";
import { merge3, stable } from "./merge";
import * as SP from "./spotify";
import * as CK from "./cards";
import { INBOX, REMOVE } from "./card-inbox";
import { PATCHES } from "./patches";
import { QCM, QCM_SIZE } from "./qcm";
import { REDAC } from "./redac";
import { PARTIELS, AB_CHOICES, VF_CHOICES, abKey } from "./partiels";

let started = false;

/**
 * Démarre l'appli dans la page.
 * @param {{initial: object|null, store: {load: () => Promise<object|null>, save: (s: object) => Promise<void>}, icsUrl: string}} opts
 */
export function startApp({ initial, initialAt, store, icsUrl, onSignOut, isOwner = true }) {
  if (started) return;
  started = true;

const ICO={
  today:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  semaine:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  chapitres:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h10.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10.5"/></svg>',
  bilan:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  reglages:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>'
};
const TABS=[{k:"today",t:"Quêtes"},{k:"cartes",t:"Cartes"},{k:"semaine",t:"Semaine"},{k:"chapitres",t:"Chapitres"},{k:"examen",t:"Examens"},{k:"bilan",t:"Bilan"},{k:"reglages",t:"Réglages"}];
const SUBS={matieres:"Matières et coefficients",contraintes:"Contraintes de la semaine",temps:"Temps réel disponible",repartition:"Répartition des heures"};
const MOMENT={r:"☀︎ Début de matinée",y:"◑ Fin de matinée ou fin d'après-midi",g:"◐ Début d'après-midi"};
const CTYPES={cours:"Cours / TD / exam",transport:"Transport",obligation:"Obligation (travail, sport, famille…)"};
const uid=()=>Math.random().toString(36).slice(2,9);

function defaults(){
  return {
    v:1, step:0,
    subjects:[
      {id:uid(),name:"Psychologie cognitive",diff:"y",coef:5,manual:null,exam:false},
      {id:uid(),name:"Psychologie du développement",diff:"y",coef:5,manual:null,exam:false},
      {id:uid(),name:"Psychologie sociale",diff:"y",coef:5,manual:null,exam:false},
      {id:uid(),name:"Psychopathologie",diff:"y",coef:5,manual:null,exam:false},
      {id:uid(),name:"Statistiques",diff:"y",coef:2.3,manual:null,exam:false},
      {id:uid(),name:"Méthodologie",diff:"y",coef:2.3,manual:null,exam:false},
      {id:uid(),name:"Neurosciences fonctionnelles",diff:"y",coef:2.3,manual:null,exam:false},
      {id:uid(),name:"Connaissance de la pratique",diff:"y",coef:3,manual:null,exam:false}
    ],
    listed:{},
    chapters:[],
    constraints:[],
    avail:[190,150,90,150,90,360,120],
    availExample:true,
    examBoost:120,
    plan:null,
    timer:null
  };
}
let S=Object.assign(defaults(),initial||{});
S.tab="today";S.sub=null;

/* ---------- stockage : Supabase (via l'adaptateur fourni par la page) + copie locale ---------- */
const LS="plan-revision-v1";
let saveT=null, dirty=false, syncing=false, again=false;
let base=JSON.parse(JSON.stringify(S)), baseAt=initialAt||null;   // dernière version synchronisée avec le serveur
function setSave(t){saveTxt=t;for(const id of ["saveState","saveState2"]){const el=document.getElementById(id);if(el)el.textContent=id==="saveState2"?"Synchronisation : "+t:t}}
let saveTxt="";
function adoptMerged(next){
  const changed=stable(next)!==stable(S);
  S=Object.assign(defaults(),next);
  try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}
  if(changed&&document.getElementById("modal").hidden)render();
}
/* envoi : on fusionne avec la version en ligne si l'autre appareil a enregistré entre-temps */
async function sync(){
  if(syncing){again=true;return}
  syncing=true;
  try{
    for(let n=0;n<4;n++){
      const mine=JSON.parse(JSON.stringify(S));
      try{
        const at=await store.save(mine,baseAt);
        base=mine;baseAt=at;dirty=false;setSave("enregistré");break;
      }catch(e){
        if(!e.conflict)throw e;
        const r=await store.load(); if(!r)throw e;
        const merged=merge3(base,mine,r.state);
        base=r.state;baseAt=r.at;adoptMerged(merged);
      }
    }
  }catch(e){setSave("pas de connexion : enregistré sur cet appareil")}
  syncing=false;
  if(again){again=false;sync()}
}
function save(){
  try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}
  clearTimeout(saveT);
  setSave("enregistrement…"); dirty=true;
  saveT=setTimeout(sync,700);
}
/* au retour sur l'appli : on récupère ce que l'autre appareil a fait, sans perdre ce qui a été fait ici */
async function refresh(){
  if(syncing||!document.getElementById("modal").hidden)return;
  try{
    const r=await store.load(); if(!r||r.at===baseAt)return;
    const merged=merge3(base,S,r.state);
    base=r.state;baseAt=r.at;adoptMerged(merged);
    if(stable(merged)!==stable(r.state)){dirty=true;sync()}else setSave("à jour");
  }catch(e){}
}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"){if(dirty)sync();else refresh()}});
window.addEventListener("online",()=>{if(dirty)sync();else refresh()});
setInterval(()=>{if(dirty&&!syncing)sync();else refresh()},30000);

/* ---------- helpers ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function fmt(m){m=Math.max(0,Math.round(m));const h=Math.floor(m/60),mm=m%60;if(!h)return mm+" min";return h+" h"+(mm?" "+String(mm).padStart(2,"0"):"")}
const r15=m=>Math.round(m/15)*15;
const budget=()=>P.budget(S);
const toMin=P.toMin;
const subj=id=>P.subjOf(S,id);
/* heure actuelle : aujourd'hui, les quêtes restantes partent de maintenant (jamais d'horaire déjà passé) */
const nowMin=()=>{const n=new Date();return n.getHours()*60+n.getMinutes()};
const STOP=18*60;
function layoutDay(d){const td=(new Date().getDay()+6)%7;return P.dayLayout(S,d,d===td&&S.plan&&S.plan.weekStart===mondayISO()?{from:nowMin()}:{})}
 const {CST,DAYS,DIFF_RANK,DIFF_MULT,BLOCK,PAUSE,workOf,addDays}=P;
const ORDER=["decouverte","arevoir","apprentissage","maitrise"];
const SHORT={decouverte:"pas encore compris",arevoir:"moins de 60 %",apprentissage:"60 à 80 %",maitrise:"80 % ou plus : validé"};
/* ---------- jeu : XP (1 XP = 1 minute travaillée), niveaux de 500 XP, série de jours ---------- */
const LVL=500;
function gameLog(){
  if(!Array.isArray(S.log)){S.log=[];chaps().forEach(c=>(c.hist||[]).forEach((d,i)=>S.log.push({d,m:50,sid:"h-"+c.id+"-"+i})))}
  // chaque entrée doit être unique (sinon la synchro entre appareils fusionnerait deux révisions du même jour)
  S.log.forEach((e,i)=>{if(!e.sid&&!e.bonus)e.sid="h-"+i});
  return S.log;
}
function logAdd(x,m){const n=new Date();gameLog().push({d:todayISO(),m:Math.max(0,Math.round(m)),sid:x.id,t:n.getHours()*60+n.getMinutes()})}
function logDrop(sid){S.log=gameLog().filter(e=>e.sid!==sid)}
function game(){
  const L=gameLog(), xp=L.reduce((t,e)=>t+(e.m||0),0), days=new Set(L.map(e=>e.d)), off=new Set(S.off||[]);
  let d=todayISO(); if(!days.has(d))d=addDays(d,-1);
  let streak=0; const rest=x=>(S.avail||[])[(new Date(x+"T12:00:00").getDay()+6)%7]===0; // jour sans révision prévue (ex. dimanche libre) : ne casse pas la série
  for(let k=0;k<400;k++){if(days.has(d)){streak++;d=addDays(d,-1)}else if(off.has(d)||rest(d)){d=addDays(d,-1)}else break}
  return {xp,level:Math.floor(xp/LVL)+1,inLvl:xp%LVL,streak,today:days.has(todayISO())};
}
/* ---------- joker : une journée off par semaine ---------- */
function jokerLeft(){const ws=S.plan?S.plan.weekStart:mondayISO();return (S.off||[]).filter(d=>d>=ws&&d<=addDays(ws,6)).length?0:1}
function openJoker(){
  const m=document.getElementById("modal");
  m.innerHTML=`<div class="sheet game" role="dialog" aria-modal="true" aria-labelledby="jkT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">1 PAR SEMAINE</p><h2 id="jkT" class="mega small">JOKER</h2>
    <p>Malade, famille, journée trop chargée : tu poses ton joker pour aujourd'hui.</p>
    <ul class="jk"><li>Les quêtes restantes du jour ne comptent pas comme « pas faites ».</li><li>Ta série de jours ne se casse pas.</li><li>Les chapitres prévus reviennent les jours suivants.</li></ul>
    <div class="sheet-acts"><button class="btn primary big" data-jokerok>POSER MON JOKER</button><button class="btn ghost" data-closemodal>Annuler</button></div></div>`;
  m.hidden=false;
}
/* ---------- tuteur : message prêt pour le projet Claude ---------- */
/* ---------- MA MÉTHODE : quoi faire, étape par étape, selon le type de séance ---------- */
const mkind=k=>k==="err"||k==="blanc"||k==="redac"?k:k==="exo"?"exo":k==="disc"||k==="relearn"||k==="new"?"disc":k==="rappel"?"rappel":k==="anki"?"anki":"review";
const pxItems=x=>{const P0=PARTIELS[x.subjId];return P0?P0.items.filter(q=>q.cid===x.chapId).length:0};
const usePx=x=>{const n=QCM[x.chapId]?QCM[x.chapId].length:0,np=pxItems(x);if(!np)return false;if(!n)return true;const c=chaps().find(k=>k.id===x.chapId);return !!c&&c.status==="maitrise"}; // QCM d'abord (compréhension) ; une fois validé, entraînement au format partiel
const chTest=(x,cls)=>{if(!x||!x.chapId)return "";const n=QCM[x.chapId]?QCM[x.chapId].length:0,np=pxItems(x);if(!cls)return n||np;
  if(n&&!usePx(x))return `<button class="btn ${cls}" data-qcm="${x.subjId}" data-qzsess="${x.id}" data-qzcid="${x.chapId}">QCM DU CHAPITRE · ${n} QUESTIONS</button>`;
  return `<button class="btn ${cls}" data-partielgo="${x.subjId}" data-cid="${x.chapId}" data-pxsess="${x.id}">PARTIEL DU CHAPITRE · ${(([a,b])=>`${a}/${b} VUES`)(covN(x.subjId,x.chapId))}</button>`};
const KLBL={blanc:"🎯 Partiel blanc complet · ",redac:"✍️ Partie rédigée · ",err:"🔁 Erreurs · ",px:"🎯 Partiel blanc · ",disc:"📖 Découverte · ",review:"✅ QCM · ",rappel:"📝 Feuille blanche · ",exo:"🧮 Exercices · ",anki:"🃏 Cartes · "};
const METHOD={
  disc:{t:"Nouveau chapitre (45 min)",steps:[
    ["Lecture active · 35 min","Ta page Notion, partie par partie. Après chaque partie : ferme, redis l'essentiel de tête en 1 min, vérifie."],
    ["Feuille blanche · 10 min","De tête : le plan et les notions clés. Puis compare avec Notion et complète en rouge ce qui manquait."],
    ["Fin · Quête terminée","Chapitre fini : choisis « Apprentissage » (QCM dans 2 jours). Pas fini : choisis « Découverte » (il revient à la séance suivante)."]]},
  rappel:{t:"Rappel (10 min)",steps:[
    ["Feuille blanche","Le plan du chapitre et ce dont tu te souviens, de tête."],
    ["Compare","Avec Notion : relis seulement ce qui manque."]]},
  review:{t:"Vérification (20 min)",steps:[
    ["QCM du chapitre","Bouton « QCM du chapitre », sans relire avant."],
    ["Points ratés","Relis seulement ceux-là dans Notion et réexplique-les avec tes mots."]]},
  exo:{t:"Exercices (1 h)",steps:[
    ["Le cours · 10 min","Relis le CM de ce TD : méthode et formules. Recopie les formules sur ta fiche « formules stats »."],
    ["Exercices · 40 min","Refais les exercices du TD sans le corrigé. Bloquée plus de 5 min : regarde seulement l'étape qui bloque, puis continue seule."],
    ["Correction · 10 min","Compare avec le corrigé. Pour chaque erreur, note sur ta fiche l'étape ratée, puis dis où tu en es."]]},
  anki:{t:"Cartes du jour (20 min max)",steps:[
    ["Une matière à la fois","Finis les cartes d'une matière avant la suivante."],
    ["Sois honnête","« À revoir » si tu hésites : la carte reviendra vite."]]},
};
function methodList(kind,cls){const m=METHOD[mkind(kind)];if(!m)return "";return `<ol class="method ${cls||""}">${m.steps.map(([t,d])=>`<li><b>${esc(t)}</b> · ${esc(d)}</li>`).join("")}</ol>`}
// étapes à cocher pendant la séance (gardées dans la séance : x.chk, x.parts)
function stepList(x){const m=METHOD[mkind(x.kind)],ck=x.chk||[];
  return `<ol class="steps" aria-label="Étapes de la séance">${m.steps.map(([t,d,cnt],i)=>`<li class="stp ${ck[i]?"on":""}"><button class="stp-b" data-chk="${x.id}" data-i="${i}" aria-pressed="${!!ck[i]}" aria-label="${esc(t)} : fait"><span class="stp-n">${ck[i]?"✓":i+1}</span></button><div class="stp-t"><b>${esc(t)}</b><small>${esc(d)}</small>${cnt?`<span class="stp-c"><span data-partsn>${x.parts||0}</span> partie(s) faite(s)<button class="stp-plus" data-parts="${x.id}" aria-label="Une partie de plus">+1</button></span>`:""}</div></li>`).join("")}</ol>`}
function openMethod(){
  const m=document.getElementById("modal");
  m.innerHTML=`<div class="sheet game" role="dialog" aria-modal="true" aria-labelledby="mtT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">TA MÉTHODE</p><h2 id="mtT" class="mega small">LE PARCOURS D'UN CHAPITRE</h2>
    <div class="mt-flow"><span>Découverte</span><i>→</i><span>Rappel J+1</span><i>→</i><span>Révisions espacées</span><i>→</i><span>Partiel</span></div>
    ${["disc","rappel","review","anki"].map(k=>`<div class="mt-block"><b>${METHOD[k].t}</b>${methodList(k)}</div>`).join("")}
    <div class="mt-block"><b>Les 3 règles</b><ul class="method plain"><li>Jamais seulement lire : toujours se tester (mots clés, quiz, feuille blanche, cartes).</li><li>Une feuille blanche vide n'est pas un échec : les trous disent quoi mettre en cartes.</li><li>Le bouton « Mon tuteur » prépare le bon message selon la séance : tu n'as qu'à le coller.</li></ul></div>
    <button class="btn primary big" data-closemodal>COMPRIS</button></div>`;
  m.hidden=false;
}
function tutorMsg(c,kind){
  const k=mkind(kind), head=`${subj(c.subjId).name} · ${c.name}`;
  const fmt=`au format exact « Question :: Réponse », une par ligne, une seule info par carte, réponse de 10 mots maximum, sans numéro ni texte autour`;
  if(k==="disc")return `Fin de séance de découverte : ${head}
1. Demande-moi quelle(s) partie(s) j'ai vue(s) aujourd'hui.
2. Fais-moi un quiz QCM de 10 questions sur ces parties seulement : une question à la fois, 4 propositions, attends ma réponse, corrige-moi en une phrase.
3. À la fin, donne mon score et les 3 notions à retravailler.
4. Puis crée les cartes de ces parties : une carte par notion importante (définitions, auteurs, chiffres, mécanismes, notions proches à distinguer), sans les détails anecdotiques, en ajoutant les erreurs du quiz, ${fmt}.`;
  if(k==="rappel")return `Rappel du lendemain : ${head}
1. Donne-moi uniquement les titres et sous-titres du chapitre (pas le contenu).
2. Je vais écrire sous chaque titre ce dont je me souviens : attends ma réponse.
3. Compare avec le cours (les diapos font référence) et liste ce qui manque ou est faux.
4. Dis-moi quelle étape cocher : À revoir = moins de 60 % ; Apprentissage = 60 à 80 % ; Maîtrisé = 80 % ou plus (l'essentiel est su : on passe à la suite).
5. Crée des cartes uniquement sur ce que j'ai oublié ou mal dit, ${fmt}. Si une carte existe déjà sur ce point, ne la refais pas.`;
  return `Quiz de consolidation : ${head}
1. Fais-moi un quiz QCM de 10 questions sur tout le chapitre (pièges classiques de QCM), une question à la fois, 4 propositions, attends ma réponse et corrige en une phrase.
2. À la fin : mon score, et la liste des points ratés avec l'explication courte.
3. Dis-moi quelle étape cocher : À revoir = moins de 7/10 ; Apprentissage = 7 à 9/10 ; Maîtrisé = 10/10 sans hésiter.
4. Crée des cartes uniquement sur mes erreurs (ne refais pas celles qui existent sans doute déjà), ${fmt}.`;
}
function tutorMsgOld(c){
  const st=c.status==="pas"?"pas encore commencé":CST[c.status].t;
  return `Défi feuille blanche : ${subj(c.subjId).name} · ${c.name}
Étape actuelle dans mon appli : ${st}.
1. Demande-moi d'écrire de mémoire tout ce que je sais sur ce chapitre, sans regarder le cours.
2. Compare avec le cours (les diapos du prof font référence) et liste ce qui manque ou est faux.
3. Estime le pourcentage retrouvé et dis-moi quelle étape cocher : Découverte = pas encore compris ; À revoir = moins de 60 % ; Apprentissage = 60 à 80 % ; Maîtrisé = 80 % ou plus (l'essentiel est su : on passe à la suite).
4. Termine par 3 questions sur ce que j'ai oublié.
5. Enfin, crée des cartes de révision UNIQUEMENT sur ce que j'ai oublié ou mal dit, une par ligne, exactement au format :
Question :: Réponse
(une seule info par carte ; question courte ; réponse de 10 mots maximum, simple à redire de tête ; si c'est une liste, découpe en plusieurs cartes ; sans numéro, sans autre texte autour de la liste).`;
}
const notionUrl=s=>s&&s.notion?s.notion:"";
function links(c,kind){
  const s=subj(c.subjId), n=notionUrl(s);
  return `<div class="links"><button class="btn" data-tutor="${c.id}" data-kind="${kind||"review"}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Mon tuteur : copier le message</button>${n?`<a class="btn" href="${esc(n)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 4.5h10.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h10.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Ouvrir le cours</a>`:""}</div>`;
}


/* ---------- VERSION LÉGÈRE : quand une séance est trop lourde, la remplacer par un QCM (ou des cartes) dans la même matière ---------- */
function openLight(id){document.getElementById("modal").classList.remove("full");
  const x=S.plan.sessions.find(s=>s.id===id);if(!x)return;const s=subj(x.subjId),m=document.getElementById("modal");
  const seen=chaps().filter(c=>c.subjId===x.subjId&&!c.hold&&c.status!=="pas"),app=qcmChaps(x.subjId).length>0,nk=cards().filter(k=>k.subjId===x.subjId).length;
  const due=seen.slice().sort((a,b)=>(a.next||"9")<(b.next||"9")?-1:1)[0];
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="lgT"><div class="grab" aria-hidden="true"></div>
    <p class="kicker">VERSION LÉGÈRE · ${esc(s.name.toUpperCase())}</p><h2 id="lgT">Pas la force aujourd'hui ?</h2>
    <p class="muted">Tu remplaces cette séance par quelque chose de plus doux dans la même matière. La séance prévue est simplement replanifiée un autre jour.</p>
    <div class="sheet-acts">
      ${app?`<button class="btn primary big" data-lightqcm="${x.id}">QCM DANS L'APPLI · 30 QUESTIONS</button>`:""}
      ${due?`<button class="btn ${app?"":"primary"} big" data-lightquiz="${x.id}" data-ch="${due.id}">Quiz 25 min avec ton tuteur<small class="lb-sub">${esc(due.name)}</small></button>`:""}
      ${nk?`<button class="btn big" data-lightcards="${x.id}">Cartes de ${esc(short(s.name))} (${nk})</button>`:""}
      ${!app&&!due&&!nk?`<p class="muted">Tu n'as encore rien vu dans cette matière : la version légère, c'est 15 min de lecture tranquille du début du cours.</p>`:""}
      <button class="btn ghost" data-closemodal>Annuler</button></div></div>`;
  m.hidden=false;
}
function lightConvert(x,extra){x.light=x.light||{kind:x.kind,chapId:x.chapId,mins:x.mins};Object.assign(x,{kind:"quiz",mins:30},extra);S.plan.lockedDay=todayISO()}

/* ---------- PARTIEL BLANC : format des annales, chronométré, sans correction pendant l'épreuve, note sur 20 ---------- */
let PX=null,pxTick=null;
// carnet d'erreurs : une question ratée y entre, elle en sort après 2 bonnes réponses d'affilée
const qKey=q=>{const t=(q.s||"")+"|"+(q.a||"")+"|"+(q.b||"");let h=5381;for(let i=0;i<t.length;i++)h=(h*33+t.charCodeAt(i))>>>0;return h.toString(36)};
const errOf=sid=>(S.errBook||{})[sid]||{};
// banque d'une matière : questions du partiel + questions des QCM de compréhension (en vrai/faux)
const qcmVf=(cid,[q,o,x])=>o.map((p,j)=>({cid,s:`${q} — ${p}`,v:j===0,x:j?`Bonne réponse : ${o[0]}. ${x||""}`:(x||"")}));
const BANKS={};
function bankOf(sid){if(BANKS[sid])return BANKS[sid];const items=(PARTIELS[sid]?PARTIELS[sid].items:[]).slice();
  chaps().filter(c=>c.subjId===sid).forEach(c=>(QCM[c.id]||[]).forEach(it=>items.push(...qcmVf(c.id,it))));
  const STOP=new Set("selon comme leurs entre cette dans alors aussi avoir etre sont plus moins toujours jamais elles chaque comportement".split(" "));
  items.forEach(q=>{q._k=qKey(q);q._t=new Set(([q.s,q.a,q.b,...(q.o||[]),...(q.m||[])].filter(Boolean).join(" ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").match(/[a-z0-9]{5,}/g)||[]).filter(w=>!STOP.has(w)))});
  return BANKS[sid]=items}
// une question ratée revient sous une autre forme : la question la plus proche (même chapitre, mêmes notions)
function variantOf(sid,k,last,used){const B=bankOf(sid),o=B.find(q=>q._k===k);if(!o)return null;const E=errOf(sid);let best=null,bs=0;
  B.forEach(q=>{if(q.cid!==o.cid||q._k===k||q._k===last||E[q._k]||(used&&used.has(q._k)))return;let n=0;q._t.forEach(w=>{if(o._t.has(w))n++});const sc=n/Math.sqrt(q._t.size*o._t.size||1);if(sc>bs){bs=sc;best=q}});
  return bs>=.25?best:o}
const errKeys=sid=>{const K=new Set(bankOf(sid).map(q=>q._k));return Object.keys(errOf(sid)).filter(k=>K.has(k))}; // une question retirée de la banque ne compte plus
const errDue=sid=>{const E=errOf(sid),td=todayISO();return errKeys(sid).filter(k=>(E[k].d||td)<=td)};
const errItems=(sid,all)=>{const E=errOf(sid),used=new Set();return (all?Object.keys(E):errDue(sid)).map(k=>{const v=variantOf(sid,k,E[k].last,used);if(!v)return null;used.add(v._k);E[k].last=v._k;return {...v,ek:k}}).filter(Boolean)};
function errMark(sid,k,ok,cid){const B=S.errBook=S.errBook||{},E=B[sid]=B[sid]||{},td=todayISO();let r=0;
  if(!ok){r=E[k]?0:1;E[k]={ok:0,d:P.addDays(td,1),cid,last:E[k]&&E[k].last}}
  else if(E[k]){E[k].ok=(E[k].ok||0)+1;if(E[k].ok>=2){delete E[k];r=-1}else E[k].d=P.addDays(td,3)}
  if(!Object.keys(E).length)delete B[sid];return r}
function errUpdate(){let out=0,add=0;const cnt=r=>{if(r>0)add++;if(r<0)out++};PX.qs.forEach((q,i)=>{if(PX.errs&&!PX.ans[i])return;const a=PX.ans[i]||"";
  if(q._ek){if(q.m)q._ek.forEach((k,j)=>cnt(errMark(PX.sid,k,a.includes("abcde"[j])===q.ok[j],q.cid)));else if(q.a!==undefined&&q.v===undefined)q._ek.forEach((k,j)=>cnt(errMark(PX.sid,k,a[j]===((j?q.vb:q.va)?"v":"f"),q.cid)));else cnt(errMark(PX.sid,q._ek[0],a===abKey(q),q.cid));return}
  cnt(errMark(PX.sid,q.ek||qKey(q),a===abKey(q),q.cid))});PX.eb={out,add}}
function qcmErrs(){if(!QZ||QZ.erred)return;QZ.erred=true;QZ.qs.forEach((k,i)=>{const v=QZ.ans[i];if(v==null)return;const it=(QCM[k.cid]||[]).find(x=>x[0]===k.q);if(!it)return;const j=it[1].indexOf(k.p);if(j<0)return;errMark(QZ.sid,qKey(qcmVf(k.cid,it)[j]),k.o[v]===k.ok,k.cid)});commit()}
function errBanner(){const L=(S.subjects||[]).map(sb=>({sb,n:errDue(sb.id).length,w:errKeys(sb.id).length})).filter(o=>o.w);if(!L.length)return "";
  return `<div class="errban"><p class="kicker">🔁 MES ERREURS · ELLES REVIENNENT SOUS UNE AUTRE FORME</p>${L.map(o=>o.n?`<button class="btn big pc-opt" data-partielgo="${o.sb.id}" data-errs="1"><span>${esc(o.sb.name)}</span><small class="lb-sub">${o.n} question${o.n>1?"s":""} à refaire · ${Math.max(2,Math.round(o.n*.75))} min</small></button>`:`<p class="small muted">${esc(o.sb.name)} : ${o.w} en attente, elles reviennent dans quelques jours</p>`).join("")}</div>`}
const pxAvail=sid=>{const P0=PARTIELS[sid];return P0&&P0.items.some(q=>chaps().some(c=>c.id===q.cid))};
// choix : un chapitre en profondeur (toutes ses questions) ou tout le cours (tirage)
function openPartielChoice(sid){document.getElementById("modal").classList.remove("full");
  if(PX&&PX.sid===sid&&!PX.done){renderPartiel();return}
  const P0=PARTIELS[sid],m=document.getElementById("modal"),cs=chaps().filter(c=>c.status!=="pas"&&!c.hold&&P0.items.some(q=>q.cid===c.id));
  const last=cid=>{const h=(S.qcmHist||[]).filter(x=>x.sid===sid&&x.partiel&&(x.cid||null)===cid).pop();return h?` · dernier : ${String(Math.round(h.g/h.n*200)/10).replace(".",",")}/20`:""};
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="pcT"><div class="grab" aria-hidden="true"></div>
    <p class="kicker">PARTIEL BLANC · ${esc(P0.title.toUpperCase())}</p><h2 id="pcT">Sur quoi tu t'entraînes ?</h2>
    <div class="sheet-acts">
      ${(()=>{const ne=errDue(sid).length;return ne?`<button class="btn primary big pc-opt" data-partielgo="${sid}" data-errs="1"><span>🔁 MON CARNET D'ERREURS</span><small class="lb-sub">${ne} question${ne>1?"s":""} à refaire · sous une autre forme · une notion sort après 2 bonnes réponses d'affilée</small></button>`:""})()}
      ${cs.map(c=>{const n=P0.items.filter(q=>q.cid===c.id).length;return `<button class="btn big pc-opt" data-partielgo="${sid}" data-cid="${c.id}"><span>${esc(c.name)}</span><small class="lb-sub">${(([a,b])=>a<b?`${a}/${b} vues · ${b-a} nouvelles à faire`:`${b}/${b} vues · tout le chapitre à refaire`)(covN(sid,c.id))}${last(c.id)}</small></button>`}).join("")}
      <button class="btn primary big pc-opt" data-partielgo="${sid}"><span>TOUT LE COURS</span><small class="lb-sub">${P0.n} questions tirées au sort · ${P0.mins} min${last(null)}</small></button>
      <button class="btn ghost" data-closemodal>Annuler</button></div></div>`;
  m.hidden=false;
}
// couverture : chaque question écrite et chaque question de QCM du chapitre doit passer au moins une fois en format partiel
const seenOf=()=>S.seen=S.seen||{};
const covUnits=(sid,cid)=>[...(PARTIELS[sid]?PARTIELS[sid].items:[]).filter(q=>q.cid===cid).map(qKey),...(QCM[cid]||[]).map(it=>qKey(qcmVf(cid,it)[0]))];
const covN=(sid,cid)=>{const u=covUnits(sid,cid),z=seenOf();return [u.filter(k=>z[k]).length,u.length]};
// questions générées à partir des QCM du chapitre, au format de l'examen : chaque partiel blanc est différent
const pick=a=>a[Math.floor(Math.random()*a.length)];
function genItems(sid,cids,all){const P0=PARTIELS[sid];if(!P0)return [];const out=[];
  cids.forEach(cid=>{const Q=QCM[cid]||[];if(Q.length<4)return;const cn=(chaps().find(c=>c.id===cid)||{}).name||"";
    const st=it=>{const j=Math.random()<.5?0:pick([1,2,3].filter(k=>it[1][k]).sort((a,b)=>it[1][b].length-it[1][a].length).slice(0,2)),v=qcmVf(cid,it)[j];return {t:v.s.replace(/\s*\((?:[^()]*\d{4}[^()]*)\)/g,""),v:j===0,k:qKey(v),x:j?`« ${it[1][j]} » : faux, c'est « ${it[1][0]} ».`:(it[2]||"Vrai.")}};
    const z0=seenOf(),uk=it=>qKey(qcmVf(cid,it)[0]),L=[...shuffle(Q.filter(it=>!z0[uk(it)])),...shuffle(Q.filter(it=>z0[uk(it)]))],stp=P0.fmt==="multi"?5:P0.fmt==="ab"?2:1,n=all?L.length:Math.min(L.length,15*stp);
    for(let i=0;i<n;i+=all?stp:stp){const it=L[i];
      if(P0.fmt==="neuro"&&it[1].length>=4&&it[1][0].length<=1.25*Math.max(...it[1].slice(1).map(o=>o.length)))out.push({cid,s:it[0],o:it[1].slice(0,4),c:0,t:-1,x:it[2]||"",gen:1,_ek:[qKey(qcmVf(cid,it)[0])],_qk:[uk(it)]});
      else if(P0.fmt==="ab"){const i2=(i+1)%L.length,a=st(it),b=st(L[i2]);out.push({cid,s:"",a:a.t,b:b.t,va:a.v,vb:b.v,x:`A : ${a.x} B : ${b.x}`,gen:1,_ek:[a.k,b.k],_qk:[uk(it),uk(L[i2])]})}
      else if(P0.fmt==="multi"){if(L.length<5)continue;const z=[0,1,2,3,4].map(k=>st(L[(i+k)%L.length]));if(!z.some(o=>o.v))z[0]=(()=>{const it2=L[i];const v=qcmVf(cid,it2)[0];return {t:v.s,v:true,k:qKey(v),x:it2[2]||""}})();
        out.push({cid,s:`Concernant « ${cn} », quelles propositions sont exactes ?`,m:z.map(o=>o.t),ok:z.map(o=>o.v),x:z.filter(o=>!o.v).map(o=>o.x).join(" ")||"Tout était vrai.",gen:1,_ek:z.map(o=>o.k),_qk:[0,1,2,3,4].map(k=>uk(L[(i+k)%L.length]))})}
      else {const a=st(it);out.push({cid,s:a.t,v:a.v,x:a.x,gen:1,_ek:[a.k],_qk:[uk(it)]})}}});
  return out}
function startPartiel(sid,cid,errs){
  if(errs&&!errDue(sid).length){const E=errOf(sid),ds=Object.values(E).map(e=>e.d).filter(Boolean).sort();toast(ds.length?`Rien à refaire aujourd'hui : tes erreurs reviennent le ${new Date(ds[0]+"T12:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric"})}`:"Ton carnet d'erreurs est vide");return}
  const P0=PARTIELS[sid],cids=cid?[cid]:chaps().filter(c=>c.subjId===sid&&c.status!=="pas"&&!c.hold).map(c=>c.id);
  let pool;if(errs)pool=errItems(sid);else if(cid){const z=seenOf(),Hall=P0.items.filter(q=>q.cid===cid),G=genItems(sid,[cid],true),
      Hu=Hall.filter(q=>!z[qKey(q)]),Gu=G.filter(q=>q._qk.some(k=>!z[k]));pool=Hu.length+Gu.length?[...Hu,...Gu]:[...Hall,...G]}
  else{const z=seenOf(),Hall=P0.items.filter(q=>cids.includes(q.cid)),G=genItems(sid,cids),T=P0.n,
      Hu=shuffle(Hall.filter(q=>!z[qKey(q)])),Hs=shuffle(Hall.filter(q=>z[qKey(q)])),Gu=G.filter(q=>q._qk.some(k=>!z[k])),Gs=shuffle(G.filter(q=>q._qk.every(k=>z[k])));
    const nh=Math.min(Hu.length,Gu.length?Math.ceil(T*.65):T);pool=[...Hu.slice(0,nh),...Gu.slice(0,T-nh)];
    for(const L of [Hu.slice(nh),Gu.slice(T-nh),Hs,Gs]){if(pool.length>=T)break;pool.push(...L.slice(0,T-pool.length))}}
  const items=shuffle(pool).map(q=>{if(q.m){const pm=shuffle([0,1,2,3,4]);return {...q,m:pm.map(j=>q.m[j]),ok:pm.map(j=>q.ok[j])}}if(!q.o||q.fix)return q;const pm=shuffle([0,1,2,3]);return {...q,o:pm.map(j=>q.o[j]),c:pm.indexOf(q.c),t:pm.indexOf(q.t)}});
  const mins=cid||errs?Math.max(2,Math.round(items.length*P0.chapMins/P0.perChap)):Math.max(10,Math.round(P0.mins*Math.min(1,items.length/P0.n)));
  PX={sid,cid:cid||null,errs:!!errs,cold:coldMap([...new Set(items.map(q=>q.cid))]),qs:items,i:0,ans:[],end:Date.now()+mins*60000,mins,done:false,carded:false,applied:false};renderPartiel();
}
function pxLeft(){return Math.max(0,Math.round((PX.end-Date.now())/1000))}
function pxClock(){const l=pxLeft(),e=document.getElementById("pxClock");if(e)e.textContent=`${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`;if(e&&l<300)e.classList.add("low");if(l<=0&&PX&&!PX.done){PX.done=true;pxFinish();renderPartiel()}}
function pxFinish(){clearInterval(pxTick);pxTick=null;if(PX.cid||PX.errs){const k=PX.qs.map((_,i)=>i).filter(i=>PX.ans[i]);PX.left=PX.qs.length-k.length;if(!k.length){PX=null;closeModal();toast("Aucune réponse : rien n'est enregistré");return}PX.qs=k.map(i=>PX.qs[i]);PX.ans=k.map(i=>PX.ans[i])}{const z=seenOf();PX.qs.forEach(q=>{(q._qk||[qKey(q)]).forEach(k=>z[k]=1)})}{const x=PX.sess&&S.plan&&S.plan.sessions.find(s=>s.id===PX.sess);if(x&&x.status==="todo"&&!PX.left){x.status="done";logDrop(x.id);logAdd(x,x.mins)}}const R=pxResult();errUpdate();if(!PX.errs)(S.qcmHist=S.qcmHist||[]).push({d:todayISO(),sid:PX.sid,cid:PX.cid,g:R.g,n:PX.qs.length,partiel:true});if(PX.errs){PX.applied=true;commit()}else pxApply(true)}
function pxResult(){const per={};let g=0,pts=0,pg=0,pn=0;PX.qs.forEach((q,i)=>{const ok=PX.ans[i]===abKey(q);if(q.m){const a=PX.ans[i]||"",p=per[q.cid]||(per[q.cid]={n:0,g:0});let c=0;q.ok.forEach((v,j)=>{if(v===a.includes("abcde"[j]))c++});p.n+=5;p.g+=c;pn+=5;pg+=c;if(ok){g++;pts++}return}if(q.o){if(ok)pts++;else if(PX.ans[i]==="abcd"[q.t])pts--}else if(ok)pts++;else if(PARTIELS[PX.sid].pen&&PX.ans[i]&&PX.ans[i]!=="0")pts-=PARTIELS[PX.sid].pen;const p=per[q.cid]||(per[q.cid]={n:0,g:0});p.n++;if(ok){p.g++;g++}});return {per,g,pts,pg,pn,errs:PX.qs.filter((q,i)=>PX.ans[i]!==abKey(q))}}
function renderPartiel(){if(!PX)return;
  document.getElementById("modal").classList.add("full");const m=document.getElementById("modal"),P0=PARTIELS[PX.sid],n=PX.qs.length;clearInterval(pxTick);pxTick=null;
  const X=`<button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>`;
  if(PX.done){const R=pxResult(),neu=!P0.nopen&&(P0.fmt==="neuro"||!!P0.pen),note=Math.round((neu?Math.max(0,R.pts):R.g)/n*200)/10,lbl=k=>([...AB_CHOICES,...VF_CHOICES].find(c=>c.k===k)||{t:"Pas de réponse"}).t,lblq=(q,k)=>q.m?(k?k.split("").join(", "):"Rien coché"):q.o?(k&&k!=="0"?k+") "+q.o["abcd".indexOf(k)]:"Je ne réponds pas"):lbl(k);
    m.innerHTML=`<div class="sheet game qz" role="dialog" aria-modal="true" aria-labelledby="pxT"><div class="grab" aria-hidden="true"></div>${X}
      <p class="kicker">${PX.errs?"CARNET D'ERREURS · ":"PARTIEL BLANC · "}${esc((PX.cid?(chaps().find(c=>c.id===PX.cid)||{}).name||"":P0.title).toUpperCase())}</p><h2 id="pxT" class="mega small">${String(note).replace(".",",")} / 20</h2><p class="muted">${R.g} bonne${R.g>1?"s":""} réponse${R.g>1?"s":""} sur ${n}${PX.left?` · ${PX.left} pas encore faite${PX.left>1?"s":""}, elles reviendront au prochain lancement`:""}${R.pn?` (tout ou rien) · ${Math.round(R.pg/R.pn*100)} % des propositions bien jugées`:""}${neu?` · ${R.pts} point${Math.abs(R.pts)>1?"s":""} avec les pénalités`:""}</p>${PX.eb?`<p class="muted">📒 Carnet d'erreurs : ${PX.eb.out} question${PX.eb.out>1?"s":""} maîtrisée${PX.eb.out>1?"s":""} (sortie${PX.eb.out>1?"s":""}), ${PX.eb.add} nouvelle${PX.eb.add>1?"s":""} · il en reste ${Object.keys(errOf(PX.sid)).length}</p>`:""}
      <div class="qz-res">${Object.entries(R.per).map(([cid,p])=>{const c=chaps().find(c=>c.id===cid),q=Math.round(p.g/p.n*100),st=pxQST(PX.sid,q);return `<div class="qz-r"><span class="qz-rn">${esc(c?c.name:"")}</span><span class="qz-rp">${q} %</span>${p.n<QMIN?`<span class="qz-pill few">${p.n} question${p.n>1?"s":""} : trop peu</span>`:`<span class="qz-pill st-${st}">${st==="maitrise"?"Prêt pour l'examen":"Format partiel à retravailler"}</span>`}</div>`}).join("")}</div>
      <div class="sheet-acts">
        ${!PX.errs&&Object.values(R.per).some(p=>p.n>=QMIN)?`<button class="btn primary big" data-pxapply ${PX.applied?"disabled":""}>${PX.applied?"✓ Enregistré · un chapitre compris ne redescend pas, tes erreurs vont au carnet":"METTRE À JOUR MES CHAPITRES"}</button>`:""}
        ${R.errs.length?`<button class="btn big" data-pxcards ${PX.carded?"disabled":""}>${PX.carded?"✓ Cartes créées":"Créer les cartes sur mes erreurs"}</button>`:""}
      </div>
      <h3 class="px-h">Correction</h3>
      <div class="px-corr">${PX.qs.map((q,i)=>{const ok=PX.ans[i]===abKey(q);return `<div class="px-c ${ok?"ok":"ko"}"><p class="px-n">${i+1}. ${ok?"✓":"✗"}${q.src?' <span class="px-src">annale</span>':""}</p>${q.m?`<p class="px-s">${esc(q.s)}</p>${q.m.map((t,j)=>`<p class="px-p"><b>${"abcde"[j]})</b> ${esc(t)} <em>${q.ok[j]?"Vrai":"Faux"}</em>${(PX.ans[i]||"").includes("abcde"[j])!==q.ok[j]?" <span class=\"px-miss\">✗</span>":""}</p>`).join("")}`:q.o?`<p class="px-s">${esc(q.s)}</p>${q.o.map((t,j)=>`<p class="px-p"><b>${"abcd"[j]})</b> ${esc(t)} ${j===q.c?"<em>✓ bonne réponse</em>":j===q.t?"<em>⚠ pénalisée (−1)</em>":""}</p>`).join("")}`:q.v!==undefined?`<p class="px-p">${esc(q.s)} <em>${q.v?"Vrai":"Faux"}</em></p>`:`${q.s?`<p class="px-s">${esc(q.s)}</p>`:""}<p class="px-p"><b>a)</b> ${esc(q.a)} <em>${q.va?"Vrai":"Faux"}</em></p><p class="px-p"><b>b)</b> ${esc(q.b)} <em>${q.vb?"Vrai":"Faux"}</em></p>`}${ok?"":`<p class="px-y">Ta réponse : ${esc(lblq(q,PX.ans[i]))}</p>`}<p class="px-x">${esc(q.x)}</p></div>`}).join("")}</div>
      <p class="small muted">Les questions marquées « annale » viennent de la session 2024-2025 ; il n'y a pas de corrigé officiel, la correction suit ton cours.</p>
      ${errDue(PX.sid).length?`<button class="btn ghost" data-partielgo="${PX.sid}" data-errs="1">🔁 Refaire mon carnet d'erreurs</button>`:""}<button class="btn ghost" data-pxredo="${PX.sid}">Refaire ce partiel blanc</button><button class="btn ghost" data-partiel="${PX.sid}">Choisir un autre chapitre</button></div>`;
    m.hidden=false;return}
  const q=PX.qs[PX.i],a=PX.ans[PX.i],done=PX.ans.filter(Boolean).length;
  m.innerHTML=`<div class="sheet game qz px" role="dialog" aria-modal="true" aria-labelledby="pxT"><div class="grab" aria-hidden="true"></div>${X}
    <div class="px-top"><span class="kicker">PARTIEL BLANC</span><span class="px-clock" id="pxClock" aria-label="Temps restant"></span></div>
    <div class="qz-top"><span>Question ${PX.i+1} / ${n}</span><span>${done} répondue${done>1?"s":""}</span></div>
    <div class="qz-bar" aria-hidden="true"><i style="width:${done/n*100}%"></i></div>
    ${q.s?`<p class="px-stem" id="pxT">${esc(q.s)}</p>`:`<p class="px-stem" id="pxT"></p>`}
    ${q.m?`<p class="small muted">Coche toutes les propositions exactes (de 1 à 5).</p>`:""}${q.m||q.o||q.v!==undefined?"":`<p class="px-prop"><b>a)</b> ${esc(q.a)}</p><p class="px-prop"><b>b)</b> ${esc(q.b)}</p>`}
    <div class="qz-opts">${q.m?q.m.map((t,j)=>{const on=(a||"").includes("abcde"[j]);return `<button class="qz-o ${on?"sel":""}" data-pxtog="${"abcde"[j]}" aria-pressed="${on}"><span>${on?"☑":"☐"} ${"abcde"[j]}) ${esc(t)}</span></button>`}).join(""):(q.o?[...q.o.map((t,j)=>({k:"abcd"[j],t:"abcd"[j]+") "+t})),{k:"0",t:"Je ne réponds pas"}]:q.v!==undefined?(P0.pen?[...VF_CHOICES,{k:"0",t:"Je ne réponds pas"}]:VF_CHOICES):AB_CHOICES).map(c=>`<button class="qz-o ${a===c.k?"sel":""}" data-pxans="${c.k}" aria-pressed="${a===c.k}"${q.v!==undefined&&a?" disabled":""}><span>${c.t}</span></button>`).join("")}</div>
    ${q.v!==undefined&&a?`<div class="px-fb ${a===abKey(q)?"ok":"ko"}"><b>${a===abKey(q)?"✓ Juste":a==="0"?"Pas répondu":"✗ Raté"+(P0.pen?` (−${String(P0.pen).replace(".",",")})`:"")} · c'est ${q.v?"VRAI":"FAUX"}</b><p>${esc(q.x)}</p></div>`:""}
    <div class="px-nav"><button class="btn ghost" data-pxprev ${PX.i?"":"disabled"}>‹ Précédente</button>${PX.i+1<n?`<button class="btn" data-pxnext>Suivante ›</button>`:`<button class="btn primary" data-pxsubmit>Rendre ma copie</button>`}</div>
    ${PX.i+1<n?`<button class="linkbtn px-sub" data-pxsubmit>Rendre ma copie maintenant</button>`:""}
  </div>`;
  m.hidden=false;pxClock();pxTick=setInterval(pxClock,1000);
}
function pxApply(silent){const R=pxResult(),td=todayISO();
  Object.entries(R.per).forEach(([cid,p])=>{const c=chaps().find(c=>c.id===cid);if(!c||p.n<QMIN)return;const st=pxQST(PX.sid,Math.round(p.g/p.n*100));
    // le partiel blanc ne fait jamais redescendre un chapitre compris : les erreurs vont au carnet, et le format partiel revient vite
    const R0={arevoir:0,apprentissage:1,maitrise:2},cur=R0[c.status];c.pxs=Math.round(p.g/p.n*100);c.last=td;c.rappel=false;c.revs=(c.revs||0)+1;
    if(cur!=null&&R0[st]<cur){c.next=P.addDays(td,3);return}
    c.status=st;c.qd=td;c.step=st==="maitrise"?Math.max(c.step||0,4):st==="apprentissage"?Math.max(c.step||0,1):0;
    c.next=P.addDays(td,st==="maitrise"?15:st==="apprentissage"?4:1)});
  PX.applied=true;commit();if(!silent){renderPartiel();toast("Chapitres mis à jour : le planning se recale")}}
function pxCards(){const R=pxResult();let n=0;const by={};
  R.errs.forEach(q=>q.m?q.m.forEach((t,j)=>{if((PX.ans[PX.qs.indexOf(q)]||"").includes("abcde"[j])!==q.ok[j])(by[q.cid]=by[q.cid]||[]).push({q:"Vrai ou faux ? "+t,a:(q.ok[j]?"Vrai":"Faux")+" · "+q.x})}):q.o?(by[q.cid]=by[q.cid]||[]).push({q:q.s,a:q.o[q.c]+" · "+q.x}):(q.v!==undefined?[["s",q.s,q.v]]:[["a",q.a,q.va],["b",q.b,q.vb]]).forEach(([,t,v])=>(by[q.cid]=by[q.cid]||[]).push({q:"Vrai ou faux ? "+t,a:(v?"Vrai":"Faux")+" · "+q.x})));
  Object.entries(by).forEach(([cid,l])=>n+=addCards(cid,l));PX.carded=true;commit();renderPartiel();toast(n+" carte"+(n>1?"s":"")+" ajoutée"+(n>1?"s":""))}
/* ---------- QCM BILAN : questions faites à partir des cours, score par chapitre, état et cartes en un geste ---------- */
let QZ=null;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const qcmChaps=sid=>chaps().filter(c=>c.subjId===sid&&!c.hold&&c.status!=="pas"&&QCM[c.id]);
const qcmSubjects=()=>S.subjects.filter(s=>qcmChaps(s.id).length);
// Loi des 80 % : 80 % ou plus = acquis, on passe au chapitre suivant (les détails se reprennent avant les partiels s'il reste du temps).
const COLD_DAYS=7;
const coldMap=cids=>{const td=todayISO(),m={};cids.forEach(id=>{const c=chaps().find(c=>c.id===id);m[id]=!!(c&&c.last&&P.dayGap(c.last,td)>=COLD_DAYS)});return m};
const pxQST=(sid,p)=>PARTIELS[sid]&&PARTIELS[sid].fmt==="multi"?(p>=90?"maitrise":p>=75?"apprentissage":"arevoir"):QST(p); // tout ou rien sur 5 propositions : 80 % des propositions = environ 1 question sur 3 seulement
const QST=p=>p>=80?"maitrise":p>=60?"apprentissage":"arevoir";
const QMIN=5; // en dessous, pas assez de questions pour juger un chapitre
const QLBL={maitrise:"Acquis",apprentissage:"En cours",arevoir:"À consolider"};
// choix : un chapitre (toutes ses questions, pour savoir vraiment où tu en es) ou un mélange de la matière
function openQcmChoice(sid){
  if(QZ&&QZ.sid===sid&&!QZ.done){renderQcm();return}
  const cs=qcmChaps(sid),m=document.getElementById("modal");m.classList.remove("full");
  const st=c=>c.status==="maitrise"?"acquis":c.status==="apprentissage"?"en cours":"à consolider";
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="qcT"><div class="grab" aria-hidden="true"></div>
    <p class="kicker">QCM BILAN · ${esc(subj(sid).name.toUpperCase())}</p><h2 id="qcT">Sur quoi tu fais le point ?</h2>
    <div class="sheet-acts">
      ${cs.map(c=>`<button class="btn big pc-opt" data-qcmgo="${sid}" data-cid="${c.id}"><span>${esc(c.name)}</span><small class="lb-sub">${QCM[c.id].length} questions · ${st(c)}</small></button>`).join("")}
      ${cs.length>1?`<button class="btn primary big pc-opt" data-qcmgo="${sid}"><span>TOUTE LA MATIÈRE</span><small class="lb-sub">${QCM_SIZE} questions mélangées</small></button>`:""}
      <button class="btn ghost" data-closemodal>Annuler</button></div></div>`;
  m.hidden=false;
}
function startQcm(sid,fresh,cid){
  if(!fresh&&!cid&&QZ&&QZ.sid===sid&&!QZ.done){renderQcm();return}
  const cs=qcmChaps(sid).filter(c=>!cid||c.id===cid);if(!cs.length)return;const per=cid?999:Math.ceil(QCM_SIZE/cs.length);
  const qs=shuffle(cs.flatMap(c=>shuffle(QCM[c.id]).slice(0,per).map(([q,o,x])=>{const t=Math.random()<.5,p=t?o[0]:o[1+Math.floor(Math.random()*(o.length-1))];return {cid:c.id,q,p,right:o[0],ok:t?"Vrai":"Faux",o:["Vrai","Faux"],x}})));
  QZ={sid,cid:cid||null,cold:coldMap(cs.map(c=>c.id)),qs,i:0,ans:[],done:false,applied:false,carded:false};renderQcm();
}
function qcmResult(){const per={};let n=0,g=0;
  QZ.qs.forEach((k,i)=>{const v=QZ.ans[i];if(v==null)return;const p=per[k.cid]||(per[k.cid]={n:0,g:0});p.n++;n++;if(k.o[v]===k.ok){p.g++;g++}});
  const errs=QZ.qs.filter((k,i)=>QZ.ans[i]!=null&&k.o[QZ.ans[i]]!==k.ok);return {per,n,g,errs}}
function renderQcm(){
  document.getElementById("modal").classList.add("full");const m=document.getElementById("modal"),s=subj(QZ.sid),X=`<button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>`;
  if(QZ.done){const R=qcmResult(),pct=R.n?Math.round(R.g/R.n*100):0;
    m.innerHTML=`<div class="sheet game qz" role="dialog" aria-modal="true" aria-labelledby="qzT"><div class="grab" aria-hidden="true"></div>${X}
      <p class="kicker">QCM BILAN · ${esc(s.name.toUpperCase())}</p><h2 id="qzT" class="mega small">${pct} %</h2><p class="muted">${R.g} bonnes réponses sur ${R.n}</p>
      <div class="qz-res">${Object.entries(R.per).map(([cid,p])=>{const c=chaps().find(c=>c.id===cid),q=Math.round(p.g/p.n*100),st=QST(q,(QZ.cold||{})[cid]);return `<div class="qz-r"><span class="qz-rn">${esc(c?c.name:"")}</span><span class="qz-rp">${q} %</span>${p.n<QMIN?`<span class="qz-pill few">${p.n} question${p.n>1?"s":""} : trop peu</span>`:`<span class="qz-pill st-${st}">${QLBL[st]}</span>`}</div>`}).join("")}</div>
      <p class="small muted">80 % ou plus : acquis, tu passes à la suite · 60 à 80 % : en cours · moins de 60 % : à consolider.</p>
      <div class="sheet-acts">
        ${Object.values(R.per).some(p=>p.n>=QMIN)?`<button class="btn primary big" data-qzapply ${QZ.applied?"disabled":""}>${QZ.applied?"✓ Chapitres mis à jour automatiquement":"METTRE À JOUR MES CHAPITRES"}</button>`:""}
        ${R.errs.length?`<button class="btn big" data-qzcards ${QZ.carded?"disabled":""}>${QZ.carded?"✓ Cartes créées":`Créer ${R.errs.length} carte${R.errs.length>1?"s":""} sur mes erreurs`}</button>`:""}
        ${R.errs.length?`<details class="qz-errs"><summary>Revoir mes erreurs (${R.errs.length})</summary>${R.errs.map(k=>`<p><b>${esc(k.q)}</b><br>→ ${esc(k.right)}<br><span class="muted">${esc(k.x)}</span></p>`).join("")}</details>`:""}
        <button class="btn ghost" data-qzredo="${QZ.sid}">Refaire ce QCM</button><button class="btn ghost" data-qcm="${QZ.sid}">Choisir un autre chapitre</button></div></div>`;
    m.hidden=false;return}
  const k=QZ.qs[QZ.i],a=QZ.ans[QZ.i],n=QZ.qs.length,good=QZ.ans.filter((v,i)=>v!=null&&QZ.qs[i].o[v]===QZ.qs[i].ok).length;
  m.innerHTML=`<div class="sheet game qz" role="dialog" aria-modal="true" aria-labelledby="qzT"><div class="grab" aria-hidden="true"></div>${X}
    <p class="kicker">QCM BILAN · ${esc(s.name.toUpperCase())}</p>
    <div class="qz-top"><span>Question ${QZ.i+1} / ${n}</span><span>${good} bonne${good>1?"s":""} réponse${good>1?"s":""}</span></div>
    <div class="qz-bar" aria-hidden="true"><i style="width:${(QZ.i+(a!=null?1:0))/n*100}%"></i></div>
    <h2 id="qzT" class="qz-q">${esc(k.q)}</h2>
    <p class="qz-prop">${esc(k.p)}</p>
    <div class="qz-opts vf">${k.o.map((t,j)=>{const st=a==null?"":t===k.ok?"ok":j===a?"ko":"dim";return `<button class="qz-o ${st}" data-qzans="${j}" ${a!=null?"disabled":""}><span class="qz-l">${"AB"[j]}</span><span>${esc(t)}</span></button>`}).join("")}</div>
    ${a!=null?`<p class="qz-x ${k.o[a]===k.ok?"good":"bad"}"><b>${k.o[a]===k.ok?"Juste.":"Raté."}</b> ${k.ok==="Faux"?`La bonne réponse : ${esc(k.right)}. `:""}${esc(k.x)}</p><button class="btn primary big" data-qznext>${QZ.i+1<n?"QUESTION SUIVANTE":"VOIR MON BILAN"}</button>`:""}
    ${QZ.i>0&&a==null?`<button class="btn ghost" data-qzstop>Arrêter ici et voir mon bilan</button>`:""}
  </div>`;
  m.hidden=false;
}
function qcmAuto(){if(!QZ.applied&&Object.values(qcmResult().per).some(p=>p.n>=QMIN))qcmApply()}
function qcmSessDone(){const x=QZ&&QZ.sess&&S.plan&&S.plan.sessions.find(s=>s.id===QZ.sess);if(x&&x.status==="todo"){x.status="done";logDrop(x.id);logAdd(x,x.mins);commit()}}
function qcmApply(){const R=qcmResult(),td=todayISO();
  Object.entries(R.per).forEach(([cid,p])=>{const c=chaps().find(c=>c.id===cid);if(!c||p.n<QMIN)return;const st=QST(Math.round(p.g/p.n*100),(QZ.cold||{})[cid]);
    c.status=st;c.last=td;c.qd=td;c.rappel=false;c.revs=(c.revs||0)+1;c.step=st==="maitrise"?Math.max(c.step||0,4):st==="apprentissage"?Math.max(c.step||0,1):0;
    c.next=P.addDays(td,st==="maitrise"?15:st==="apprentissage"?4:1)});
  (S.qcmHist=S.qcmHist||[]).push({d:td,sid:QZ.sid,g:R.g,n:R.n});
  QZ.applied=true;commit();renderQcm();toast("Chapitres mis à jour : le planning se recale")}
function qcmCards(){const R=qcmResult();let n=0;const by={};R.errs.forEach(k=>(by[k.cid]=by[k.cid]||[]).push({q:k.q,a:k.right}));
  Object.entries(by).forEach(([cid,l])=>n+=addCards(cid,l));QZ.carded=true;commit();renderQcm();toast(n+" carte"+(n>1?"s":"")+" ajoutée"+(n>1?"s":""))}
/* ---------- CARTES : ta propre appli de cartes (algorithme d'Anki), reliée aux chapitres ---------- */
const cards=()=>S.cards||(S.cards=[]);
const cstats=()=>{const d=CK.ankiDay();if(!S.cardStats||S.cardStats.d!==d)S.cardStats={d,n:0,r:0,v:0};const st=S.cardStats;if(S.revCap&&S.revCap.d===d){st.cap=S.revCap.n;if(S.revCap.pri)st.pri=S.revCap.pri;else delete st.pri}else{delete st.cap;delete st.pri}return st};
function addCards(chapId,list){const c=chaps().find(c=>c.id===chapId);if(!c)return 0;let n=0;
  list.forEach(x=>{if(!x.q||!x.a)return;if(cards().some(k=>k.chapId===chapId&&k.q.trim().toLowerCase()===x.q.trim().toLowerCase()))return;cards().push(CK.newCard(chapId,c.subjId,x.q,x.a));n++});return n}
const chapName=id=>{const c=chaps().find(c=>c.id===id);return c?c.name:""};
let RV=null; // séance de révision en cours : {filter, sid, start, shown, undo:[], done}
function openReview(opts={}){RV={filter:opts.chapId?(c=>c.chapId===opts.chapId):null,chapId:opts.chapId||null,sid:opts.sid||null,start:Date.now(),last:Date.now(),active:0,shown:false,undo:[],done:0};renderReview()}
function closeReview(finished){
  if(!RV)return;
  const mins=Math.max(1,Math.min(90,Math.round(((RV.active||0)+Math.min(120000,Date.now()-(RV.last||RV.start)))/60000))), x=RV.sid&&S.plan&&S.plan.sessions.find(s=>s.id===RV.sid);
  const q=CK.queue(cards(),cstats(),{filter:RV.filter});
  if(RV.done>0){
    // la quête « Cartes du jour » est faite quand la file du jour est vide (ou au moins une séance faite depuis la quête)
    const td=(new Date().getDay()+6)%7, ak=x||(S.plan&&S.plan.sessions.find(s=>s.day===td&&s.kind==="anki"&&s.status==="todo"));
    if(ak&&ak.status==="todo"&&(!q.next||x)){ak.status="done";logDrop(ak.id);logAdd(ak,mins)}
    else gameLog().push({d:todayISO(),m:mins,sid:"cards-"+Date.now()});
    {const now=Date.now(),d=todayISO(),R=S.focusRun&&S.focusRun.d===d&&now-S.focusRun.at<30*60000?S.focusRun:{d,m:0,at:now};R.m+=mins;R.at=now;S.focusRun=R}
  }
  const el=document.getElementById("review");if(el)el.hidden=true;
  RV=null;commit();
  if(finished)toast("Cartes du jour terminées");
}
/* ordre des cartes : une matière à la fois (on finit la matière en cours), chapitres mélangés à l'intérieur */
const mixKey=id=>{let h=2166136261;for(const ch of id)h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0};
function pickCard(q,sid){
  const all=[...q.learn,...q.rev,...q.nw];if(!all.length)return null;
  sid=sid||(q.learn[0]||q.rev[0]||q.nw[0]).subjId;
  const learn=q.learn.filter(k=>k.subjId===sid);if(learn.length)return learn[0];
  const mix=a=>a.filter(k=>k.subjId===sid).sort((x,y)=>mixKey(x.id)-mixKey(y.id));
  return mix(q.rev)[0]||mix(q.nw)[0]||null;
}
/* fin d'une matière : écran « c'est fini, on passe à la suivante » */
function showSubjDone(el,q){
  const done=subj(RV.subj), nx=subj(RV.nextSubj), n=[...q.learn,...q.rev,...q.nw].filter(k=>k.subjId===RV.nextSubj).length||q.ahead.filter(k=>k.subjId===RV.nextSubj).length;
  const others=new Set([...q.learn,...q.rev,...q.nw].map(k=>k.subjId)).size;
  el.innerHTML=`<div class="rv-top"><button class="focus-min" data-rvclose aria-label="Quitter la révision" title="Quitter (Échap)"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button><span></span><span></span></div>
  <div class="rv-done rv-subjdone">
    <p class="kicker">${sdot(RV.subj)}${esc((done?done.name:"").toUpperCase())}</p>
    <h2 class="mega small">C'EST FINI ✓</h2>
    <p>${RV.sn||0} carte${(RV.sn||0)>1?"s":""} revue${(RV.sn||0)>1?"s":""} dans cette matière. Respire 10 secondes avant de changer de sujet.</p>
    <div class="rv-next" style="--sc:${scol(RV.nextSubj)}"><small>MATIÈRE SUIVANTE${others>1?` · encore ${others} matières`:""}</small><b>${sdot(RV.nextSubj)}${esc(nx?nx.name:"")}</b><span>${n} carte${n>1?"s":""}</span></div>
    <button class="btn primary big" data-rvnext>ON PASSE À LA SUIVANTE</button>
    <button class="btn ghost" data-rvclose data-fin="1">J'arrête là pour aujourd'hui</button>
  </div>`;
}
function renderReview(){
  let el=document.getElementById("review");
  if(!el){el=document.createElement("div");el.id="review";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label","Révision des cartes");document.body.appendChild(el)}
  el.hidden=false;
  let q=CK.queue(cards(),cstats(),{filter:RV.filter}); let c=null, ahead=false;
  // la carte en cours reste affichée jusqu'à la réponse (une carte « 1 min » qui arrive à échéance ne la remplace plus)
  const cur=RV.card&&cards().find(k=>k.id===RV.card&&!k.suspended);
  if(cur){c=cur;ahead=(cur.type===CK.LEARN||cur.type===CK.RELEARN)&&cur.due>Date.now()}
  else if(RV.subj){
    // on reste dans la matière en cours jusqu'à la dernière carte (y compris celles « à revoir dans quelques minutes »)
    c=pickCard(q,RV.subj);if(!c){const a=q.ahead.find(k=>k.subjId===RV.subj);if(a){c=a;ahead=true}}
    if(!c){const first=q.learn[0]||q.rev[0]||q.nw[0]||q.nextAhead;
      if(first){RV.nextSubj=first.subjId;showSubjDone(el,q);return}
      RV.subj=null}
  }
  if(!c&&!cur){c=pickCard(q,RV.nextSubj||null);RV.nextSubj=null;if(!c&&q.nextAhead){c=q.nextAhead;ahead=true}}
  if(c&&c.subjId!==RV.subj){RV.subj=c.subjId;RV.sn=0}
  // compteur : cartes restantes dans le chapitre de la carte affichée (et dans la matière)
  const pend=[...q.learn,...q.rev,...q.nw,...q.ahead].filter((k,i,a)=>a.findIndex(z=>z.id===k.id)===i);
  if(c&&!pend.some(k=>k.id===c.id))pend.push(c);
  const inC=c?pend.filter(k=>k.chapId===c.chapId).length:0, inS=c?pend.filter(k=>k.subjId===c.subjId).length:0;
  const top=`<div class="rv-top"><button class="focus-min" data-rvclose aria-label="Quitter la révision" title="Quitter (Échap)"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    ${c?`<div class="rv-left" aria-label="${inC} cartes restantes dans ce chapitre, ${inS} dans la matière"><b>${inC}</b><span>restante${inC>1?"s":""} dans ce chapitre</span><small>${inS} dans la matière</small></div>`:"<span></span>"}
    <button class="focus-min" data-rvundo ${RV.undo.length?"":"disabled"} aria-label="Annuler la dernière réponse" title="Annuler (Z)"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`;
  if(!c){
    const total=cards().filter(k=>!RV.filter||RV.filter(k)).length;
    el.innerHTML=`${top}<div class="rv-done"><p class="kicker">${RV.chapId?esc(chapName(RV.chapId).toUpperCase()):"CARTES DU JOUR"}</p><h2 class="mega small">${total?"C'EST FINI":"AUCUNE CARTE"}</h2>
      <p>${total?`${RV.done} carte${RV.done>1?"s":""} revue${RV.done>1?"s":""}${(RV.best||0)>=3?` · meilleure série : ${RV.best} d'affilée`:""}. Les suivantes reviennent quand il faudra.`:"Ajoute des cartes depuis l'onglet Cartes, ou colle celles de ton tuteur à la fin d'une séance."}</p>
      <button class="btn primary big" data-rvclose data-fin="1">TERMINER</button></div>`;
    return;
  }
  RV.card=c.id;
  const pv=CK.preview(c), L=["À revoir","Difficile","Correct","Facile"];
  const dC=(RV.doneBy||{})[c.chapId]||0, pct=Math.round(dC/Math.max(1,dC+inC)*100);
  const kick=`<p class="kicker">${sdot(c.subjId)}${esc(subj(c.subjId)?subj(c.subjId).name.toUpperCase():"")} · ${esc(chapName(c.chapId))}${ahead?" · en avance":""} <span class="rv-state">${CK.stateOf(c)}</span></p>`;
  const flipped=RV.shown&&!RV.animFlip;
  el.innerHTML=`${top}
  <div class="rv-prog" aria-hidden="true"><i style="width:${pct}%"></i></div>
  ${(RV.combo||0)>=3?`<div class="rv-combo ${RV.comboPop?"pop":""}">${FLAME}<b>${RV.combo}</b> bonnes réponses d'affilée</div>`:""}
  <div class="flip-wrap ${RV.enter?"enter":""}" style="--sc:${scol(c.subjId)}">
    <div class="flip ${flipped?"flipped":""}" ${RV.shown?"":`data-rvshow role="button" tabindex="0" aria-label="Retourner la carte"`}>
      <div class="face front">${kick}<div class="rv-q">${esc(c.q)}</div><span class="flip-hint">${RV.shown?"":"Touche la carte pour la retourner ↻"}</span></div>
      <div class="face back">${kick}<div class="rv-q small">${esc(c.q)}</div><hr><div class="rv-a">${esc(c.a)}</div>
        <button class="rv-edit" data-cedit="${c.id}" title="Modifier la carte">Modifier</button></div>
    </div>
  </div>
  <div class="rv-acts">${RV.shown?`<div class="rv-btns">${pv.map((p,i)=>`<button class="rv-b b${i+1}" data-rvans="${i+1}"><small>${p.label}</small><b>${L[i]}</b></button>`).join("")}</div>`
    :`<button class="btn primary big" data-rvshow>RETOURNER LA CARTE</button>`}
    <p class="muted small rv-keys">${RV.shown?"Clavier : 1 À revoir · 2 Difficile · 3 Correct · 4 Facile":"Clavier : espace pour retourner"}</p></div>`;
  RV.enter=false;RV.comboPop=false;
  if(RV.animFlip){RV.animFlip=false;requestAnimationFrame(()=>requestAnimationFrame(()=>el.querySelector(".flip")?.classList.add("flipped")))}
}
function rvAnswer(b){
  if(!RV||!RV.shown||RV.busy||Date.now()-(RV.shownAt||0)<600)return;
  const c=cards().find(k=>k.id===RV.card);if(!c)return;
  // le contour de la carte s'allume selon la réponse, puis on passe à la suivante
  const face=document.querySelector("#review .face.back");
  if(face&&!matchMedia("(prefers-reduced-motion: reduce)").matches){RV.busy=true;face.classList.add(b>=3?"glow-good":b===2?"glow-hard":"glow-bad");
    document.querySelectorAll("#review [data-rvans]").forEach(z=>{z.disabled=true;z.classList.toggle("picked",+z.dataset.rvans===b)});
    setTimeout(()=>{RV.busy=false;rvCommit(b)},420);return}
  rvCommit(b);
}
function rvCommit(b){
  const c=RV&&cards().find(k=>k.id===RV.card);if(!c)return;
  RV.undo.push({id:c.id,card:JSON.stringify(c),st:JSON.stringify(cstats())});
  const wasNew=c.type===CK.NEW,wasRev=c.type===CK.REVIEW;CK.answer(c,b);const st=cstats();if(wasNew)st.n++;if(wasRev)st.v=(st.v||0)+1;st.r++;
  if(b>=3){RV.combo=(RV.combo||0)+1;if(RV.combo>=3)RV.comboPop=true;if(RV.combo>(RV.best||0))RV.best=RV.combo}else RV.combo=0;
  {const now=Date.now();RV.active=(RV.active||0)+Math.min(120000,now-(RV.last||RV.start));RV.last=now}
  (RV.doneBy=RV.doneBy||{})[c.chapId]=((RV.doneBy[c.chapId])||0)+1;
  RV.done++;RV.sn=(RV.sn||0)+1;RV.shown=false;RV.card=null;RV.enter=true;save();renderReview();
}
function openDeck(chapId){
  const c=chaps().find(c=>c.id===chapId);if(!c)return;
  const ks=cards().filter(k=>k.chapId===chapId), q=CK.queue(cards(),cstats(),{filter:k=>k.chapId===chapId});
  const m=document.getElementById("modal");
  m.innerHTML=`<div class="sheet game deck" role="dialog" aria-modal="true" aria-labelledby="dkT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">${esc(subj(c.subjId).name.toUpperCase())} · CARTES</p><h2 id="dkT">${esc(c.name)}</h2>
    <div class="pills"><span class="pill">${ks.length} carte${ks.length>1?"s":""}</span><span class="pill cream">${q.counts.n+q.counts.l+q.counts.r} à voir</span></div>
    ${ks.length?`<button class="btn primary big" data-crev="${chapId}">RÉVISER CE CHAPITRE</button>`:""}
    <div class="defi"><b>Ajouter une carte</b>
      <input id="cQ" placeholder="Question" autocomplete="off"><textarea id="cA" placeholder="Réponse" rows="2"></textarea>
      <button class="btn" data-cadd="${chapId}">Ajouter</button></div>
    <details class="defi"><summary><b>Coller plusieurs cartes</b> <span class="muted small">(ex. celles du tuteur)</span></summary>
      <textarea id="cBulk" rows="5" placeholder="Question :: Réponse&#10;Une carte par ligne"></textarea><button class="btn" data-cbulk="${chapId}">Ajouter ces cartes</button></details>
    ${ks.length?`<div class="clist">${ks.map(k=>`<div class="crow ${k.suspended?"susp":""}"><div><b>${esc(k.q)}</b><small>${esc(k.a)}</small></div><span class="cst">${k.suspended?"suspendue":CK.stateOf(k)}</span><button class="ic" data-cedit="${k.id}" aria-label="Modifier">✎</button></div>`).join("")}</div>`:`<p class="muted small">Pas encore de carte pour ce chapitre.</p>`}
  </div>`;
  m.hidden=false;
}
function openCardEdit(id){
  const k=cards().find(k=>k.id===id);if(!k)return;
  const m=document.getElementById("modal");
  m.innerHTML=`<div class="sheet game" role="dialog" aria-modal="true" aria-labelledby="ceT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">${esc(chapName(k.chapId).toUpperCase())}</p><h2 id="ceT">Modifier la carte</h2>
    <label class="muted small" for="eQ">Question</label><textarea id="eQ" rows="2">${esc(k.q)}</textarea>
    <label class="muted small" for="eA">Réponse</label><textarea id="eA" rows="3">${esc(k.a)}</textarea>
    <p class="muted small">${CK.stateOf(k)}${k.type===CK.REVIEW?` · prochaine fois le ${frDate(k.due)} · intervalle ${k.ivl} j`:""}${k.lapses?` · oubliée ${k.lapses} fois`:""}</p>
    <div class="sheet-acts"><button class="btn primary big" data-csave="${k.id}">ENREGISTRER</button>
      <div class="row-2"><button class="btn ghost" data-csusp="${k.id}">${k.suspended?"Réactiver":"Suspendre"}</button><button class="btn ghost danger" data-cdel="${k.id}">Supprimer</button></div></div></div>`;
  m.hidden=false;
}
/* ---------- partiels : le boss ---------- */
const EXAM_DEFAULT="2026-12-14"; // semaine des partiels (avant les vacances de Noël) — réglable
function boss(){
  const ex=S.examStart||EXAM_DEFAULT, days=P.dayGap(todayISO(),ex);
  const cs=chaps(), max=cs.length*4, lvl=c=>c.status==="pas"?0:ORDER.indexOf(c.status)+1;
  const hp=cs.reduce((t,c)=>t+(4-lvl(c)),0), todo=cs.filter(c=>c.status==="pas").length;
  const weeks=Math.max(0,Math.floor(days/7));
  const pace=todo?Math.ceil(todo/Math.max(1,weeks-1)):0; // on garde la dernière semaine pour réviser
  return {ex,days,hp,max,todo,weeks,pace};
}
/* ---------- explication du jeu (XP, niveau, série, boss) ---------- */
function openGameHelp(){
  const g=game(), b=boss(), m=document.getElementById("modal");
  const row=(ic,t,big,txt)=>`<div class="gh-row"><div class="gh-ic ${ic}">${big}</div><div><b>${t}</b><p>${txt}</p></div></div>`;
  m.innerHTML=`<div class="sheet game" role="dialog" aria-modal="true" aria-labelledby="ghT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">LES RÈGLES DU JEU</p><h2 id="ghT" class="mega small">COMMENT ÇA MARCHE</h2>
    ${row("xp","XP : ton temps de travail","+1","<b>1 minute de travail = 1 XP.</b> Une séance d'1 h rapporte 50 XP (50 min de travail). Journée entièrement faite : <b>+25 XP bonus</b>.")}
    ${row("lv","Niveau : tous les "+LVL+" XP",g.level,`Tu es <b>niveau ${g.level}</b>. Encore <b>${LVL-g.inLvl} XP</b> (environ ${Math.ceil((LVL-g.inLvl)/50)} séance${Math.ceil((LVL-g.inLvl)/50)>1?"s":""} d'1 h) pour passer niveau ${g.level+1}.`)}
    ${row("st","Série : jours d'affilée",`${FLAME}${g.streak}`,`<b>${g.streak} jour${g.streak>1?"s":""} de suite</b> avec au moins une quête faite. La flamme est grise tant que tu n'as rien fait aujourd'hui. Ton joker (1 par semaine) protège la série.`)}
    ${b.max?row("bo","Boss : ce qu'il reste avant les partiels",b.hp,`Chaque chapitre a 4 étapes (Découverte → À revoir → Apprentissage → Maîtrisé). Le boss a <b>1 PV par étape pas encore atteinte</b> : il lui en reste <b>${b.hp}</b> sur ${b.max}. Quand tu fais monter un chapitre d'une étape, il perd 1 PV. <b>À 0 PV, tout est maîtrisé</b> pour le ${new Date(b.ex+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"long"})}.`):""}
    <button class="btn primary big" data-closemodal>COMPRIS</button>
  </div>`;
  m.hidden=false;
}
function bossBar(compact){
  const b=boss(); if(!b.max)return"";
  const pct=Math.round(b.hp/b.max*100), ex=new Date(b.ex+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"short"});
  return `<button class="boss ${compact?"compact":""}" data-gamehelp aria-label="Boss des partiels : il lui reste ${b.hp} points de vie. Comment ça marche ?">
    <div class="boss-t"><b>BOSS · PARTIELS</b><span>${b.days>0?`J-${b.days} · ${ex}`:b.days===0?"C'est aujourd'hui":"terminé"}</span></div>
    <div class="boss-bar"><i style="width:${pct}%"></i></div>
    <div class="boss-s"><span><b>${b.hp} PV</b> restants · déjà −${b.max-b.hp}</span><span>1 étape de chapitre gagnée = −1 PV</span></div>
  </button>`;
}
/* ---------- progression : XP par semaine (8 dernières) + boss au fil des semaines ---------- */
function progress(){
  const ws=S.plan?S.plan.weekStart:mondayISO(), W=[];
  for(let k=7;k>=0;k--){const a=addDays(ws,-7*k),b=addDays(a,6);W.push({a,xp:gameLog().filter(e=>e.d>=a&&e.d<=b).reduce((t,e)=>t+(e.m||0),0)})}
  const first=W.findIndex(w=>w.xp>0); const Wv=first<0?W.slice(-1):W.slice(Math.max(0,Math.min(first,W.length-4)));
  const max=Math.max(60,...Wv.map(w=>w.xp)), H=110, bw=100/Wv.length;
  const lab=a=>new Date(a+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"short"}).replace(".","");
  const best=Math.max(...Wv.map(w=>w.xp));
  const bh=Object.entries(S.bossHist||{}).sort(), b0=bh[0], bn=bh[bh.length-1];
  return `<h3 class="sec">Progression</h3>
  <figure class="wkchart" aria-label="XP gagné par semaine">
    <div class="wkbars">${Wv.map((w,i)=>{const h=Math.max(2,Math.round(w.xp/max*H)),cur=i===Wv.length-1;return `<button class="wkb ${cur?"cur on":""}" data-wkbar="${i}" data-wkcap="Semaine du ${lab(w.a)} : ${w.xp} XP" aria-label="Semaine du ${lab(w.a)} : ${w.xp} XP" style="width:${bw}%">
      <span class="wkv">${cur||w.xp===best&&w.xp>0?w.xp:""}</span><i style="height:${h}px"></i><small>${lab(w.a)}</small></button>`}).join("")}</div>
    <figcaption id="wkcap" class="muted small">Semaine du ${lab(Wv[Wv.length-1].a)} : ${Wv[Wv.length-1].xp} XP · touche une barre pour voir sa valeur</figcaption>
  </figure>
  ${b0&&bn&&b0[0]!==bn[0]?`<p class="muted small">Boss : ${b0[1]} PV la semaine du ${lab(b0[0])} → ${bn[1]} PV cette semaine (−${b0[1]-bn[1]}).</p>`:`<p class="muted small">L'évolution du boss s'affichera ici semaine après semaine.</p>`}`;
}
/* ---------- succès ---------- */
const ACH=[
  {id:"first",t:"Premier pas",h:"Finir une quête",ok:g=>g.L.length>0},
  {id:"perfect",t:"Journée parfaite",h:"Toutes les quêtes d'une journée faites",ok:g=>g.L.some(e=>e.bonus==="perfect")},
  {id:"early",t:"Lève-tôt",h:"Une quête finie avant 9 h 30",ok:g=>g.L.some(e=>e.t!=null&&e.t>=300&&e.t<570&&!e.bonus)},
  {id:"marathon",t:"Marathon",h:"4 h de travail en une journée",ok:g=>Object.values(g.byDay).some(m=>m>=240)},
  {id:"s3",t:"Série de 3",h:"3 jours d'affilée",ok:g=>g.best>=3},
  {id:"s7",t:"Série de 7",h:"7 jours d'affilée",ok:g=>g.best>=7},
  {id:"s14",t:"Série de 14",h:"14 jours d'affilée",ok:g=>g.best>=14},
  {id:"l5",t:"Niveau 5",h:"Atteindre le niveau 5",ok:g=>g.level>=5},
  {id:"l10",t:"Niveau 10",h:"Atteindre le niveau 10",ok:g=>g.level>=10},
  {id:"m1",t:"Maîtrise",h:"Un chapitre maîtrisé",ok:g=>g.mast>=1},
  {id:"m5",t:"Expert·e",h:"5 chapitres maîtrisés",ok:g=>g.mast>=5},
  {id:"zero",t:"Zéro retard",h:"Plus aucun chapitre en retard",ok:g=>g.started>=5&&g.late===0},
  {id:"full",t:"Tour complet",h:"Tous les chapitres d'une matière commencés",ok:g=>g.fullSubj},
];
function achStats(){
  const L=gameLog(), byDay={}; L.forEach(e=>byDay[e.d]=(byDay[e.d]||0)+(e.m||0));
  const days=[...new Set(L.map(e=>e.d))].sort(), off=new Set(S.off||[]); let best=0,run=0,prev=null;
  days.forEach(d=>{let p=addDays(d,-1);while(off.has(p))p=addDays(p,-1);run=prev&&p===prev?run+1:1;best=Math.max(best,run);prev=d});
  const cs=chaps();
  return {L,byDay,best,level:game().level,mast:cs.filter(c=>c.status==="maitrise").length,
    started:cs.filter(c=>c.status!=="pas").length,late:cs.filter(c=>alertOf(c)==="late").length,
    fullSubj:S.subjects.some(s=>{const x=cs.filter(c=>c.subjId===s.id);return x.length>=3&&x.every(c=>c.status!=="pas")})};
}
let celebQ=[];
function checkGame(){
  // bonus « journée parfaite » : +25 XP quand toutes les quêtes du jour sont faites (au moins 2)
  const td=(new Date().getDay()+6)%7, L=S.plan?layoutDay(td):[], d=todayISO();
  const perfect=L.length>=2&&L.every(o=>o.x.status==="done"||o.x.status==="partial");
  const has=gameLog().some(e=>e.bonus==="perfect"&&e.d===d);
  if(perfect&&!has){S.log.push({d,m:25,bonus:"perfect"});celebQ.push({k:"JOURNÉE PARFAITE",t:"+25 XP bonus",s:"Toutes les quêtes du jour sont faites."})}
  if(!perfect&&has)S.log=S.log.filter(e=>!(e.bonus==="perfect"&&e.d===d));
  // PV du boss de la semaine (pour la progression)
  if(S.plan){const b=boss();S.bossHist=S.bossHist||{};S.bossHist[S.plan.weekStart]=b.hp}
  // niveaux
  const g=game(); S.ach=S.ach||{};
  if(S.lvlSeen==null)S.lvlSeen=g.level;
  if(g.level>S.lvlSeen){celebQ.push({k:"NIVEAU "+g.level,t:"Niveau supérieur",s:`Encore ${LVL} XP pour le suivant.`});S.lvlSeen=g.level}
  else if(g.level<S.lvlSeen)S.lvlSeen=g.level;
  // succès (on ne les retire jamais)
  const st=achStats(), first=!Object.keys(S.ach).length;
  ACH.forEach(a=>{if(!S.ach[a.id]&&a.ok(st)){S.ach[a.id]=d;if(!first)celebQ.push({k:"SUCCÈS",t:a.t,s:a.h})}});
  showCeleb();
}
let celebT=null;
function showCeleb(){
  if(!celebQ.length||celebT)return;
  const c=celebQ.shift();
  let el=document.getElementById("celeb");
  if(!el){el=document.createElement("div");el.id="celeb";el.setAttribute("role","status");document.body.appendChild(el)}
  el.innerHTML=`<div class="celeb-badge" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z" fill="currentColor"/></svg></div><div><small>${esc(c.k)}</small><b>${esc(c.t)}</b><span>${esc(c.s)}</span></div>`;
  el.classList.add("show");
  try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
  celebT=setTimeout(()=>{el.classList.remove("show");celebT=null;setTimeout(showCeleb,350)},3200);
}
const FLAME='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6c0 2 1 3 2 3c0-4-1-6 1-9z" fill="currentColor"/></svg>';
const RIPPLE=(cls)=>`<svg class="${cls}" viewBox="-10 -30 440 440" aria-hidden="true"><g fill="none" stroke-width="12"><circle cx="200" cy="200" r="28"/><circle cx="206" cy="195" r="60"/><circle cx="212" cy="190" r="92"/><circle cx="218" cy="185" r="124"/><circle cx="224" cy="180" r="156"/><circle cx="230" cy="175" r="188"/></g></svg>`;
function hud(){
  const g=game();
  return `<button class="hud" data-gamehelp aria-label="Niveau ${g.level}, ${LVL-g.inLvl} XP avant le niveau ${g.level+1}, série de ${g.streak} jour${g.streak>1?"s":""}. Comment ça marche ?">
    <div class="lvl" aria-hidden="true">${g.level}</div>
    <div class="xp"><div class="xp-t"><span>Niveau ${g.level}</span><span>${LVL-g.inLvl} XP → niv. ${g.level+1}</span></div><div class="xp-bar"><i style="width:${Math.round(g.inLvl/LVL*100)}%"></i></div></div>
    <div class="streak ${g.today?"":"dim"}" aria-hidden="true">${FLAME}<b>${g.streak}</b><small>j</small></div>
    <span class="hud-i" aria-hidden="true">?</span>
  </button>`;
}
const stageBox=cur=>`<div class="stagebox opts" role="radiogroup" aria-label="Où en es-tu ?">${ORDER.map(k=>`<button type="button" class="opt ${k===cur?"on":""}" data-cst="${k}" role="radio" aria-checked="${k===cur}"><b>${CST[k].t}</b><span>${SHORT[k]}</span></button>`).join("")}</div>`;
const fmtT=m=>Math.floor(m/60)+" h "+String(m%60).padStart(2,"0");
const todayISO=()=>P.localToday();
const mondayISO=()=>P.mondayOf(todayISO());
const frDate=d=>d?new Date(d+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"short"}):"";
const chaps=()=>S.chapters||(S.chapters=[]);
function alertOf(c,ref){ref=ref||todayISO();if(c.status==="pas"||!c.next)return"pas";if(c.next<ref)return"late";if(c.next===ref)return"due";if(c.next<=addDays(ref,3))return"soon";return"ok"}
const AL_TODAY={late:"En retard",due:"Aujourd'hui",soon:"Bientôt",ok:"OK",pas:"Pas commencé"};
const AL_SESS={late:"en retard",due:"révision prévue",soon:"révision",ok:"consolidation",pas:"à commencer"};
function stagePill(c,ref){const k=alertOf(c,ref);const t=c.status==="pas"?"à commencer":CST[c.status].t.toLowerCase();return `<span class="al st-${c.status}">${t}</span>${c.status!=="pas"&&c.status!=="decouverte"&&k==="late"?` <span class="al late">en retard</span>`:""}`}
function chapLine(x,i){const c=x.chapId&&chaps().find(c=>c.id===x.chapId);if(!c)return"";const K={quiz:"quiz",quick:"test rapide",relearn:"à réapprendre",disc:"nouvelle explication",new:"nouveau chapitre",ahead:"en avance",rappel:"rappel J+1"};return `<div class="chap">→ ${esc(c.name)} ${stagePill(c,addDays(S.plan.weekStart||mondayISO(),i))}${x.status==="todo"&&K[x.kind]?` <span class="al">${K[x.kind]}</span>`:""}</div>`}
const pmBlocked=d=>S.constraints.some(c=>c.day===d&&toMin(c.start)<=14*60&&toMin(c.end)>=15*60);

const volumes=()=>P.volumes(S);

// Les cartes font aussi avancer un chapitre : 60 % de ses cartes tenues ≥ 7 jours → en cours ; 80 % tenues ≥ 7 jours → acquis (loi des 80 %). Jamais de recul.
function cardPromote(){
  const td=todayISO(),by={};let ch=false;
  (S.cards||[]).forEach(k=>{if(!k.suspended)(by[k.chapId]=by[k.chapId]||[]).push(k)});
  chaps().forEach(c=>{const ks=by[c.id];if(!ks||ks.length<5)return;if(c.qd&&c.qd>P.addDays(td,-7))return; // un QCM récent fait foi

    const share=d=>ks.filter(k=>k.type===CK.REVIEW&&(k.ivl||0)>=d).length/ks.length;
    if(c.status==="arevoir"&&share(7)>=0.6){c.status="apprentissage";c.step=Math.max(c.step||0,1);c.rappel=false;if(!c.next||c.next<P.addDays(td,3))c.next=P.addDays(td,3);ch=true}
    if(c.status==="apprentissage"&&share(7)>=0.8){c.status="maitrise";c.step=Math.max(c.step||0,4);if(!c.next||c.next<P.addDays(td,15))c.next=P.addDays(td,15);ch=true}
  });
  if(ch)save();return ch;
}
const planWeek=()=>{cardPromote();P.planWeek(S,todayISO());
  if(S.plan)S.plan.sessions=S.plan.sessions.filter(x=>!(x.status==="todo"&&x.kind==="quiz"&&x.chapId&&!chTest(x)))}; // pas de quête QCM tant que le chapitre n'a pas de questions
function generatePlan(fresh){if(fresh)S.plan=null;planWeek()}

/* ---------- render ---------- */
function renderSteps_unused(){
  const nav=document.getElementById("steps");
  nav.innerHTML=STEPS.map((s,i)=>`<button class="step-btn" data-go="${i}" ${i===S.step?'aria-current="step"':""}><span class="n">${i+1}</span>${s.t}</button>`).join("");
  const cur=nav.querySelector('[aria-current]'); if(cur) nav.scrollLeft=Math.max(0,cur.offsetLeft-nav.clientWidth/2+cur.offsetWidth/2);
}
function renderBudget(){
  if(!document.getElementById("budgetTxt"))return;
  const V=volumes(),B=budget();
  const placed=Object.values(V).reduce((a,v)=>a+v.mins,0);
  document.getElementById("budgetTxt").textContent=fmt(placed)+" / "+fmt(B);
  document.getElementById("budgetBar").style.width=(B?Math.min(100,placed/B*100):0)+"%";
}
function idea(tag,html){return `<div class="idea"><span class="tag">${tag}</span><p>${html}</p></div>`}
function nav(){
  return S.tab==="reglages"&&S.sub?`<div class="nav"><button class="btn ghost" data-sub="">← Réglages</button></div>`:"";
}
function diffDots(s){return `<div class="diff" role="group" aria-label="Difficulté">${["r","y","g"].map(d=>`<button class="dot" data-d="${d}" data-diff="${s.id}" aria-pressed="${s.diff===d}" title="${{r:"Difficile",y:"Moyenne",g:"Facile"}[d]}"><i></i></button>`).join("")}</div>`}

/* ---------- couleurs : une par matière (ordre des matières), stable partout ---------- */
const SUBJ_COLORS=["#F2B8C6","#B9A6E8","#9FC4F2","#86D0D6","#E2A8E6","#F3E3C3","#D9C29E","#B7C0D8","#F0A9A0","#C6D99A"];
function scol(id){if(id===P.ANKI)return"#ECE4DA";const i=S.subjects.findIndex(s=>s.id===id);return SUBJ_COLORS[(i<0?0:i)%SUBJ_COLORS.length]}
const sdot=id=>`<i class="sdot" style="--sc:${scol(id)}" aria-hidden="true"></i>`;
/* durée lisible : « 2 × 25 MIN » pour une séance en Pomodoros, « 25 MIN » pour un seul bloc */
function pomoLbl(x){if(x.kind==="anki")return x.mins+" MIN";const sg=P.segsOf(workOf(x.mins));return sg.length>1?`${sg.length} × ${sg[0]} MIN`:`${sg[0]} MIN`}
const durLbl=x=>pomoLbl(x).replace("MIN","min");
function sessCard(o,opts){
  const {x,a,w}=o, s=subj(x.subjId), c=x.chapId&&chaps().find(c=>c.id===x.chapId);
  const K={quiz:"QCM",err:"Erreurs à refaire",blanc:"Partiel blanc complet",redac:"Partie rédigée",lite:"QCM bilan",quick:"Défi éclair",relearn:"À réapprendre",disc:"Nouvelle explication",new:"Nouveau chapitre",ahead:"En avance",review:"Révision",rappel:"Rappel J+1 · mini feuille blanche",anki:"Cartes du jour"};
  const running=S.timer&&S.timer.sid===x.id&&(S.timer.phase==="work"||S.timer.phase==="mini");
  const xp=workOf(x.mins);
  const st=x.status==="done"?"Fait":x.status==="partial"?"Pas fini":x.status==="skipped"?"Pas fait":x.status==="off"?"Joker":"";
  if(opts.hero){
    const lv=c?Math.max(0,ORDER.indexOf(c.status)+1):0;
    return `<article class="quest" style="--sc:${scol(x.subjId)}">
      <div class="quest-top"><span>${a<=nowMin()&&x.status==="todo"?"Maintenant":fmtT(a)} → ${fmtT(w)}${x.lite==="app"?" · QCM bilan":K[x.kind]?" · "+K[x.kind]:""}</span><b>+${xp} XP</b></div>
      <h3>${sdot(x.subjId)}${esc(s.name)}</h3>
      ${x.kind==="redac"?`<p class="quest-tip">Rédige sur papier sans regarder, puis compare avec les 3 propositions dans l'onglet Examens.</p>`:x.kind==="rappel"?`<p class="quest-tip">10 min, mots-clés seulement. Copie le prompt et envoie-le dans ton projet L2 - révisions.</p><button class="btn big" data-fbp="${x.chapId}">📋 COPIER LE PROMPT FEUILLE BLANCHE</button>`:x.kind==="anki"?`<p class="quest-tip">${(()=>{const q=CK.queue(cards(),cstats());const n=q.counts.n+q.counts.l+q.counts.r;return cards().length?`${n} carte${n>1?"s":""} à voir aujourd'hui, avant tout contenu nouveau.`:"Pas encore de carte : ajoute-les dans l'onglet Cartes (ou via le tuteur en fin de séance)."})()}</p>`:""}
      ${c?`<p class="quest-chap">${esc(c.name)}</p>
      <div class="lvbar st-${c.status}"><span aria-hidden="true">${[1,2,3,4].map(n=>`<i class="${n<=lv?"on":""}"></i>`).join("")}</span>Niveau ${lv}/4 · ${c.status==="pas"?"à commencer":CST[c.status].t.toLowerCase()}${alertOf(c)==="late"&&c.status!=="decouverte"?" · en retard":""}</div>`:""}
      ${running?`<button class="btn primary big" data-focus>Reprendre le minuteur</button>`:x.lite==="app"?`<button class="btn primary big" data-qcm="${x.subjId}" data-qzsess="${x.id}">LANCER LE QCM · 30 QUESTIONS</button>`:x.kind==="blanc"?`<button class="btn primary big" data-partielgo="${x.subjId}" data-pxsess="${x.id}">LANCER LE PARTIEL BLANC</button>`:x.kind==="err"?`<button class="btn primary big" data-partielgo="${x.subjId}" data-errs="1" data-pxsess="${x.id}">LANCER MES ERREURS</button>`:mkind(x.kind)==="review"&&chTest(x)?chTest(x,"primary big"):`<button class="btn primary big" data-start="${x.id}">JOUER · ${pomoLbl(x)}</button>`}
      <div class="quest-sub"><button class="btn ghost" data-done="${x.id}">Déjà fait</button><button class="btn ghost" data-skip="${x.id}">Pas fait</button></div>
      ${x.status==="todo"&&!running&&!x.lite&&["disc","new","review","relearn","ahead","quick"].includes(x.kind)?`<button class="lightbtn" data-light="${x.id}">Pas la force pour ça ? <b>Version légère</b></button>`:""}
      ${x.kind!=="anki"&&METHOD[mkind(x.kind)]?`<div class="quest-method"><div class="qm-h"><b>Ta séance, étape par étape</b><button class="linkbtn" data-method>Toute la méthode</button></div>${methodList(x.kind)}</div>`:""}
      ${c?links(c,x.kind):""}
    </article>`;
  }
  const tone={r:"t-rose",y:"t-lav",g:"t-cream"}[s.diff]||"t-lav";
  return `<div class="qrow ${x.status}">
      <span class="qtime" style="background:${scol(x.subjId)}">${x.mins} min</span>
      <div class="qmain"><b><span class="qkind">${KLBL[mkind(x.kind)==="review"&&chTest(x)&&usePx(x)?"px":mkind(x.kind)]||""}</span>${esc(s.name)}</b><small><span class="qdur">${durLbl(x)}</span>${c?" · "+esc(c.name):""}${x.chap2&&chaps().find(k=>k.id===x.chap2)?" + "+esc(chaps().find(k=>k.id===x.chap2).name):""}${st?" · "+st:""}</small></div>
      ${x.status==="todo"?`<span class="qxp">+${xp}</span>${x.kind==="rappel"?`<button class="ic" data-fbp="${x.chapId}" aria-label="Copier le prompt feuille blanche">📋</button>`:""}${x.day===(new Date().getDay()+6)%7&&!running?`<button class="ic go" ${x.kind==="err"?`data-partielgo="${x.subjId}" data-errs="1" data-pxsess="${x.id}"`:x.kind==="blanc"?`data-partielgo="${x.subjId}" data-pxsess="${x.id}"`:mkind(x.kind)==="review"&&chTest(x)?(!usePx(x)?`data-qcm="${x.subjId}" data-qzsess="${x.id}" data-qzcid="${x.chapId}"`:`data-partielgo="${x.subjId}" data-cid="${x.chapId}" data-pxsess="${x.id}"`):`data-start="${x.id}"`} aria-label="Lancer cette quête maintenant"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5.5v13l10-6.5z" fill="currentColor"/></svg></button>`:""}<button class="ic" data-done="${x.id}" aria-label="Marquer comme fait"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`:`<button class="ic" data-undo="${x.id}" aria-label="Remettre à faire"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`}
    </div>`;
}
function fbPrompt(cid){const c=chaps().find(c=>c.id===cid);if(!c)return "";const sb=subj(c.subjId),calc=sb&&(sb.exo||/m[ée]thodo/i.test(sb.name));
  return `Feuille blanche express sur ${sb?sb.name:""} – ${c.name}.

Étape 1 – Va chercher ce chapitre dans mon Notion et donne-moi uniquement le squelette : les sous-titres dans l'ordre, sans aucun contenu, sans indice, sans exemple. Puis attends ma réponse.

Étape 2 – ${calc?"Donne-moi un exercice type de ce chapitre (un calcul ou une question à rédiger, format examen). Je le fais de mémoire, sans le cours, en 10 minutes maximum.":"Je vais écrire sous chaque sous-titre seulement des mots-clés : les notions, les oppositions (ex. interne / externe), et pour les études « ce qu'ils ont fait → ce qu'ils ont trouvé ». Pas de phrases. Je m'arrête au bout de 10 minutes, même si je n'ai pas fini."}

Étape 3 – Compare avec mon cours Notion, sous-titre par sous-titre, en quelques mots seulement :
✅ ce que j'ai retrouvé
❌ les notions clés que j'ai oubliées
⚠️ ce que j'ai confondu ou inversé (c'est le plus important, c'est ce qui tombe en piège au QCM)
Ne réexplique pas tout le cours. Ignore les détails, les chiffres et les dates.

Pour finir, donne-moi au maximum 5 points à relire tout de suite, puis dis-moi si je peux lancer le QCM de compréhension.`}
const short=n=>n.replace(/^Psychologie (du |de la |)/,"").replace(/^./,c=>c.toUpperCase()).replace("Neurosciences fonctionnelles","Neurosciences").replace("Connaissance de la pratique","Pratique");

const EXFMT={ab:"Deux propositions A et B à juger",vf:"Vrai / Faux",neuro:"4 propositions, 1 seule bonne",multi:"5 propositions, de 1 à 5 justes"};
const EXBAR=P0=>P0.nopen?"+1 bonne · pas de points négatifs":P0.fmt==="neuro"?"+1 bonne · −1 piège · 0 sinon":P0.fmt==="multi"?"Tout ou rien, sans points négatifs":P0.pen?`+1 juste · −${String(P0.pen).replace(".",",")} faux · 0 sans réponse`:"+1 juste · pas de points négatifs";
function examLeft(){const d=Math.max(0,Math.round((new Date(S.examStart+"T09:00:00")-new Date(todayISO()+"T09:00:00"))/864e5));return {d,w:Math.max(1,Math.round(d/7))}}
function redacView(){return Object.entries(REDAC).map(([sid,exs])=>{const sb=(S.subjects||[]).find(x=>x.id===sid);
  return exs.map(ex=>`<div class="excard redac"><h3>✍️ ${esc(sb?sb.name:"")} · partie rédigée</h3><p class="small"><b>${esc(ex.title)}</b></p><p class="muted small">${esc(ex.ctx)}</p><p class="small">Écris ta réponse sur papier, puis ouvre les propositions pour comparer.</p>
  ${ex.qs.map((q,i)=>`<details class="rq"><summary><b>Q${i+1}.</b> ${esc(q.q)}</summary><details class="rp"><summary>Voir 3 propositions de rédaction</summary>${q.p.map((x,j)=>`<p class="small"><b>Proposition ${j+1}</b><br>${esc(x)}</p>`).join("")}<p class="small rpts">🎯 ${esc(q.pts)}</p></details></details>`).join("")}</div>`).join("")}).join("")}
const dayFr=k=>new Date(k+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"});
const nextExam=()=>{const E=S.exams||{},n=new Date(),k=todayISO();return Object.keys(E).map(id=>({id,...E[id]})).filter(e=>e.d>k||(e.d===k&&n.getHours()*60+n.getMinutes()<e.m)).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.m-b.m)[0]};
function progView(){const P=S.schedule;if(!P)return "";const td=todayISO(),byId=Object.fromEntries(chaps().map(c=>[c.id,c])),F=S.fixed||{},E=S.exams||{};
  const sh=id=>{const sj=subj(id);return esc(sj?sj.name.replace(/^Psychologie (du |de la )?/,"Psy "):"")};
  const days=[...new Set([...Object.keys(P),...Object.keys(F),...Object.values(E).map(e=>e.d)])].filter(k=>k>=td).sort();
  const rows=days.map(k=>{const cnt={};(P[k]||[]).forEach(id=>cnt[id]=(cnt[id]||0)+1);
    const ex=Object.keys(E).filter(id=>E[id].d===k).sort((a,b)=>E[a].m-E[b].m).map(id=>`<li><b>🎓 Épreuve · ${sh(id)} · ${esc(E[id].h)}</b></li>`).join("");
    const it=Object.keys(cnt).map(id=>{const c=byId[id];if(!c)return "";const ok=c.status!=="pas"&&c.status!=="decouverte";
      return `<li class="${ok?"pg-ok":""}"><span class="pg-s">${sh(c.subjId)}</span> ${esc(c.name)}${cnt[id]>1?` <span class="pg-s">· ${cnt[id]} séances</span>`:""}${ok?" ✓":""}</li>`}).join("");
    const fx=(F[k]||[]).map(([kd,sid,cid])=>{const c=cid&&byId[cid];return `<li>${KLBL[kd==="quiz"?"px":kd]||""}<span class="pg-s">${sh(sid)}</span>${c?" "+esc(c.name):""}</li>`}).join("");
    return `<div class="pg-day${k===td?" pg-today":""}"><b>${dayFr(k)}</b><ul>${ex}${it}${fx}</ul></div>`}).join("");
  return `<details class="excard pg" open><summary><h3 style="display:inline">Programme jusqu'aux partiels</h3></summary><p class="muted small">Séances de 50 min. Un chapitre non fini passe automatiquement au jour suivant.</p>${rows}</details>`}
function examBanner(){if(!S.examMode||!S.examStart)return "";if(S.exams){const e=nextExam();if(!e)return "";const n=P.dayGap(todayISO(),e.d),sj=subj(e.id);return `<button class="exban" data-tab="examen"><span class="exban-k">PROCHAINE ÉPREUVE</span><b>${n?"J-"+n:"Aujourd'hui"}</b><span>${esc(sj?sj.name:"")} · ${dayFr(e.d)} à ${esc(e.h)} →</span></button>`}const {d,w}=examLeft();return `<button class="exban" data-tab="examen"><span class="exban-k">MODE EXAMEN</span><b>J-${d}</b><span>Plus que ${w} semaine${w>1?"s":""} avant les partiels · examens blancs →</span></button>`}
const views={
today(){
  planWeek();
  const td=(new Date().getDay()+6)%7, L=layoutDay(td);
  const todo=L.filter(o=>o.x.status==="todo"), fin=L.filter(o=>o.x.status!=="todo");
  const late=chaps().filter(c=>alertOf(c)==="late").length;
  const dl=new Date().toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"}).replace(/\./g,"").toUpperCase();
  const tmr=td<6?layoutDay(td+1).filter(o=>o.x.status==="todo"&&o.x.kind!=="anki"):[];
  return `<section class="today">
    ${RIPPLE("ripple")}
    ${examBanner()}
    ${errBanner()}
    ${hud()}
    ${bossBar(true)}
    <p class="kicker">${dl} · <span class="now">${fmtT(nowMin())}</span>${L.length?` · QUÊTE ${Math.min(fin.length+1,L.length)}/${L.length}`:""}</p>
    ${todo.length&&todo[todo.length-1].w>STOP?`<p class="late18">Il est ${fmtT(nowMin())} : ${todo.filter(o=>o.w>STOP).length} quête${todo.filter(o=>o.w>STOP).length>1?"s":""} dépasse${todo.filter(o=>o.w>STOP).length>1?"nt":""} 18 h. Fais ce qui tient avant 18 h, le reste revient automatiquement les jours suivants.</p>`:""}
    <h2 class="mega">QUÊTES<br>DU J<span>O</span>UR</h2>
    ${L.length?`<div class="segs" role="progressbar" aria-valuenow="${fin.length}" aria-valuemin="0" aria-valuemax="${L.length}" aria-label="${fin.length} quêtes sur ${L.length}">${L.map(o=>`<i class="${o.x.status==="todo"?"":"on"}"></i>`).join("")}</div>`:""}
    ${todo.length?sessCard(todo[0],{hero:true}):(S.off||[]).includes(todayISO())?`<div class="win"><b>Joker posé aujourd'hui.</b><span>Repose-toi : ta série est protégée et les chapitres reviennent demain.</span></div>`:L.length?`<div class="win"><b>Toutes les quêtes sont faites.</b><span>Soirée libre méritée.</span></div>`:`<div class="empty">Pas de quête aujourd'hui. Repos.</div>`}
    ${todo.length>1?`<h3 class="sec">Ensuite</h3><div class="qrows">${todo.slice(1).map(o=>(o.gp?`<div class="gpause"><span>Grande pause · 20 min</span><small>Sors de ta bulle : marche, mange, pas d'écran.</small></div>`:"")+sessCard(o,{})).join("")}</div>`:""}
    ${fin.length?`<details class="donebox" ${todo.length?"":"open"}><summary><h3 class="sec">Terminées (${fin.length})</h3></summary><div class="qrows">${fin.map(o=>sessCard(o,{})).join("")}</div></details>`:""}
    ${late?`<button class="latebar" data-tab="chapitres">${late} chapitre${late>1?"s":""} en retard · ${late>1?"ils passent":"il passe"} en premier →</button>`:""}
    ${(S.off||[]).includes(todayISO())?"":todo.length?(jokerLeft()?`<button class="jokerbtn" data-joker>Poser mon joker du jour <small>1 par semaine · la série ne se casse pas</small></button>`:`<p class="muted small tomorrow">Joker déjà utilisé cette semaine.</p>`):""}
    ${tmr.length?`<p class="muted small tomorrow">Demain : ${tmr.slice(0,3).map(o=>esc(subj(o.x.subjId).name)).join(", ")}${tmr.length>3?"…":""}</p>`:""}
  </section>`;
},
chapitres(){
  cardPromote();
  const all=S.subjects.filter(s=>s.name.trim()&&chaps().some(c=>c.subjId===s.id));
  const open=S.chFilter&&S.mapSubj?S.mapSubj:null;
  const tri=c=>c.status==="pas"?"gris":c.status==="maitrise"?"vert":c.status==="apprentissage"?"orange":"rouge";
  const ORD={vert:0,orange:1,rouge:2,gris:3};
  const LBL={rouge:"à consolider",orange:"en cours",vert:"acquis",gris:"pas vus"};
  const today=todayISO(), td=(new Date().getDay()+6)%7, plan={};
  if(S.plan){S.plan.sessions.filter(x=>x.chapId&&x.status==="todo"&&x.day>=td).sort((a,b)=>a.day-b.day).forEach(x=>{if(!plan[x.chapId])plan[x.chapId]=P.addDays(S.plan.weekStart,x.day)});
    try{const N=P.forecastNextWeek({...S,cards:[],log:[]});N.plan.sessions.slice().sort((a,b)=>a.day-b.day).forEach(x=>{if(x.chapId&&!plan[x.chapId])plan[x.chapId]=P.addDays(N.plan.weekStart,x.day)})}catch(e){}}
  const nextTxt=c=>{const d=plan[c.id];if(d)return d===today?"aujourd'hui":d===P.addDays(today,1)?"demain":frDate(d);if(c.status==="pas")return "";if(c.next&&c.next>today)return frDate(c.next);return "plus tard"};
  const cs0=chaps().filter(c=>!c.hold&&subj(c.subjId)&&subj(c.subjId).name.trim());
  const cnt={rouge:0,orange:0,vert:0,gris:0};cs0.forEach(c=>cnt[tri(c)]++);
  const bar=cs=>cs.map(tri).sort((a,b)=>ORD[a]-ORD[b]).map(t=>`<i class="t-${t}"></i>`).join("");
  const card=s=>{const csAll=chaps().filter(c=>c.subjId===s.id),cs=csAll.filter(c=>!c.hold),isO=open===s.id,ok=cs.filter(c=>tri(c)==="vert").length;
    return `<div class="sjc ${isO?"open":""}" style="--sc:${scol(s.id)}">
      <button class="sjc-h" data-mapsubj="${s.id}" aria-expanded="${isO}"><span class="sjc-n">${esc(short(s.name))}</span><span class="sjc-c">${ok}/${cs.length}</span><svg class="sjc-chev" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
      <div class="sjc-bar" aria-hidden="true">${bar(cs)}</div>
      ${isO?`<div class="sjc-list">${csAll.map(c=>{const t=tri(c),n=nextTxt(c);return c.hold?`<button class="chr t-gris held" data-opench="${c.id}"><i class="chr-d"></i><span class="chr-n">${esc(c.name)}</span><span class="chr-x">de côté</span></button>`:`<button class="chr t-${t}" data-opench="${c.id}"><i class="chr-d" aria-label="${LBL[t]}"></i><span class="chr-n">${esc(c.name)}</span>${n?`<span class="chr-x ${n==="aujourd'hui"?"now":""}">${n}</span>`:""}</button>`}).join("")}
        <div class="chadd"><input id="nc-${s.id}" placeholder="Nouveau chapitre" aria-label="Nouveau chapitre en ${esc(short(s.name))}"><button class="btn" data-addch="${s.id}">Ajouter</button></div></div>`:""}
    </div>`};
  return `<section class="chv">
    <h2>Mes chapitres</h2>
    <div class="chv-tot" aria-hidden="true">${bar(cs0)}</div>
    <p class="chv-leg"><span class="t-vert"><i></i>${cnt.vert} acquis</span><span class="t-orange"><i></i>${cnt.orange} en cours</span><span class="t-rouge"><i></i>${cnt.rouge} à consolider</span><span class="t-gris"><i></i>${cnt.gris} pas vus</span></p>
    ${S.subjects.some(s=>pxAvail(s.id))?`<div class="qz-entry px-entry"><b>Partiel blanc</b><small>Format des annales, chronométré, note sur 20. Correction à la fin.</small><div class="qz-btns">${S.subjects.filter(s=>pxAvail(s.id)).map(s=>{const h=(S.qcmHist||[]).filter(x=>x.sid===s.id&&x.partiel).pop();return `<button class="btn" data-partiel="${s.id}">${sdot(s.id)}${esc(short(s.name))}${h?`<span class="qz-last">${String(Math.round(h.g/h.n*200)/10).replace(".",",")}/20</span>`:""}</button>`}).join("")}</div></div>`:""}
    ${qcmSubjects().length?`<div class="qz-entry"><b>QCM bilan</b><small>Un chapitre en entier ou toute la matière, score par chapitre.</small><div class="qz-btns">${qcmSubjects().map(s=>{const h=(S.qcmHist||[]).filter(x=>x.sid===s.id).pop();return `<button class="btn" data-qcm="${s.id}">${sdot(s.id)}${esc(short(s.name))}${h?`<span class="qz-last">${Math.round(h.g/h.n*100)} %</span>`:""}</button>`}).join("")}</div></div>`:""}
    <div class="sjcs">${all.map(card).join("")}</div>
    <details class="mini how"><summary><b>Comment un chapitre change de couleur</b></summary>
      <p class="small"><b>À consolider</b> : découverte faite, pas encore stabilisé.</p>
      <p class="small"><b>En cours</b> : 60 à 80 % retrouvé, ou 60 % de ses cartes tenues une semaine.</p>
      <p class="small"><b>Acquis</b> : 80 % ou plus retrouvé, ou 80 % de ses cartes tenues une semaine. L'essentiel est su : tu passes à la suite, les détails se reprennent avant les partiels.</p>
    </details>
  </section>`;
},
reglages(){
  const V=volumes(),B=budget(),placed=Object.values(V).reduce((a,v)=>a+v.mins,0);
  const row=(k,sub)=>`<button class="setrow" data-sub="${k}"><span><b>${SUBS[k]}</b><small>${sub}</small></span><span aria-hidden="true">›</span></button>`;
  return `<section class="panel">
    <h2>Réglages</h2>
    <div class="setlist">
      ${row("matieres",`${S.subjects.filter(s=>s.name.trim()).length} matières`)}
      ${row("contraintes",`${S.constraints.length} contrainte${S.constraints.length>1?"s":""}`)}
      ${row("temps",`${fmt(B)} par semaine`)}
      ${row("repartition",`${fmt(placed)} réparties`)}
    </div>
    <div class="setlist">
      <label class="setrow" for="examStart"><span><b>Partiels</b><small>Premier jour de la semaine d'examens</small></span><input type="date" id="examStart" data-examstart value="${esc(S.examStart||EXAM_DEFAULT)}"></label>
      <label class="setrow" for="coursesEnd"><span><b>Fin des cours</b><small>Jusque-là, de nouveaux chapitres arrivent ; ensuite, le plan passe en révision</small></span><input type="date" id="coursesEnd" data-coursesend value="${esc(S.coursesEnd||P.COURSES_END_DEFAULT)}"></label>
      <label class="setrow" for="dayStart2"><span><b>Je commence à</b><small>Heure de ta première session</small></span><input type="time" id="dayStart2" data-daystart value="${esc(S.dayStart||"09:00")}" step="300"></label>
      <button class="setrow" data-ankion><span><b>Cartes du jour chaque matin</b><small>25 min au début de chaque jour de révision · ${S.anki===false?"désactivé":"activé"}</small></span><span class="sw ${S.anki===false?"":"on"}" aria-hidden="true"><i></i></span></button>
      <button class="setrow" data-method><span><b>Ma méthode</b><small>Quoi faire à chaque étape : découverte, rappel, révision, cartes</small></span><span class="chev" aria-hidden="true">›</span></button>
      <button class="setrow" data-spguide><span><b>Musique Spotify pendant le travail</b><small>${SP.connected()?"Connecté sur cet ordinateur":"Pas connecté"} · ordinateur seulement</small></span><span aria-hidden="true">›</span></button>
      <button class="setrow" data-cal><span><b>Calendrier</b><small>Ajouter ton planning à ton calendrier</small></span><span aria-hidden="true">›</span></button>
    </div>
    <div class="setlist"><button class="setrow danger" data-signout><span><b>Se déconnecter</b></span></button></div>
    <p class="muted small" id="saveState2"></p>
  </section>`;
},
matieres(){
  const L=S.listed;
  return `<section class="panel">
    <h2>Matières et coefficients</h2>
    <p class="muted small">La difficulté place la matière au bon moment de la journée. Le coefficient décide du nombre d'heures. ★ Master : un peu plus d'heures.</p>
    <div class="sublist">${S.subjects.map(s=>`<div class="subc">
      <div class="subc-top"><input class="name-in" id="n-${s.id}" data-name="${s.id}" value="${esc(s.name)}" placeholder="Nom de la matière" aria-label="Nom"><button class="x" data-delsub="${s.id}" aria-label="Supprimer la matière">×</button></div>
      <div class="seg3" role="group" aria-label="Difficulté pour toi">${[["r","Difficile"],["y","Moyenne"],["g","Facile"]].map(([d,t])=>`<button class="${s.diff===d?"on d-"+d:""}" data-d="${d}" data-diff="${s.id}" aria-pressed="${s.diff===d}">${t}</button>`).join("")}</div>
      <div class="subc-bot"><label class="coefl">Coef <input class="coef-in" id="c-${s.id}" data-coef="${s.id}" type="number" inputmode="decimal" step="0.1" min="0" value="${s.coef===""?"":s.coef}" placeholder="–"></label>
        <button class="chip ${s.master?"on":""}" data-master="${s.id}" aria-pressed="${!!s.master}">${s.master?"★ Master":"Master ?"}</button></div>
      <input class="notion-in" id="nu-${s.id}" data-notion="${s.id}" value="${esc(s.notion||"")}" placeholder="Lien de la page Notion du cours" aria-label="Lien Notion" inputmode="url">
    </div>`).join("")}</div>
    <div class="row-actions"><button class="btn" data-addsub>+ Ajouter une matière</button></div>
    <details class="mini">
      <summary><b>Ne cache rien. Liste tout.</b></summary>
      <div class="checklist">${[["princ","Les matières principales"],["sec","Les matières secondaires"],["proj","Les projets (ex. l'interview de TD)"],["opt","Les options"],["conc","Les examens ou concours parallèles"],["sans","Même les matières sans coefficient"]].map(([k,t])=>`<label><input type="checkbox" id="l-${k}" data-listed="${k}" ${L[k]?"checked":""}> ${t}</label>`).join("")}</div>
      <p class="muted" style="font-size:.85rem;margin-top:6px">Pas de coefficient officiel ? Mets une <b>importance relative</b> de 1 à 5, ou laisse vide et c'est la difficulté qui départage.</p>
    </details>
    ${nav()}
  </section>`;
},
contraintes(){
  const C=S.constraints;
  const H0=7,H1=23,PX=400/(H1-H0);
  const cols=DAYS.map((d,i)=>`<div class="col">${C.filter(c=>c.day===i).map(c=>{
    const a=Math.max(H0*60,toMin(c.start)),b=Math.min(H1*60,toMin(c.end)); if(b<=a)return"";
    return `<div class="blk ${c.type}" style="top:${(a/60-H0)*PX}px;height:${Math.max(16,(b-a)/60*PX)}px" title="${esc(c.label||CTYPES[c.type])} ${c.start}–${c.end}">${esc(c.label||CTYPES[c.type].split(" ")[0])}<button data-delc="${c.id}" aria-label="Supprimer">×</button></div>`}).join("")}</div>`).join("");
  const hrs=[];for(let h=H0;h<=H1;h+=2)hrs.push(`<span style="top:${(h-H0)*PX}px">${h}h</span>`);
  return `<section class="panel">
    <h2>Contraintes de la semaine</h2>
    ${idea("Emploi du temps vierge","<b>Ce qui ne bouge pas, on le pose d'abord.</b> Le travail perso vient seulement dans ce qui reste.")}
    <div class="cards3">
      <div class="mini"><h3>Les cours</h3><p class="muted">Cours, TD, TP, examens. Hachurés : créneaux indisponibles.</p></div>
      <div class="mini"><h3>Les transports</h3><p class="muted">Aller et retour. Un trajet sert à une tâche légère, pas à du travail profond.</p></div>
      <div class="mini"><h3>Les obligations récurrentes</h3><p class="muted">Travail, sport, famille, repas, récupération.</p></div>
    </div>
    <form class="add-c" id="addC">
      <label>Jour<select id="cDay">${DAYS.map((d,i)=>`<option value="${i}">${d}</option>`).join("")}</select></label>
      <label>Type<select id="cType">${Object.entries(CTYPES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></label>
      <label>Début<input type="time" id="cStart" value="09:00" step="900"></label>
      <label>Fin<input type="time" id="cEnd" value="12:00" step="900"></label>
      <label>Nom (facultatif)<input id="cLabel" placeholder="ex. sport, famille"></label>
      <button class="btn primary" type="submit">Ajouter</button>
    </form>
    ${C.length?`<div class="tbl-wrap"><div class="week"><div></div>${DAYS.map(d=>`<div class="hd">${d.slice(0,3)}</div>`).join("")}<div class="hrs">${hrs.join("")}</div>${cols}</div></div>`
      :`<div class="empty">Ta semaine est encore vide. Ajoute d'abord tes cours, puis tes trajets, puis tes heures de travail et tes obligations.</div>`}
    ${nav()}
  </section>`;
},
temps(){
  const free=DAYS.map((d,i)=>{let busy=0;S.constraints.filter(c=>c.day===i).forEach(c=>busy+=Math.max(0,Math.min(23*60,toMin(c.end))-Math.max(7*60,toMin(c.start))));return Math.max(0,16*60-busy)});
  return `<section class="panel">
    <h2>Temps réel disponible</h2>
    <div class="qq">
      <div class="q bad"><span class="k">Idéal</span><p class="t">« Combien d'heures devrais-je idéalement travailler ? »</p><p class="muted" style="font-size:.88rem">Fabrique le planning parfait que tu abandonnes en deux jours.</p></div>
      <div class="q good"><span class="k">Réel</span><p class="t">« Combien d'heures suis-je réellement capable de travailler cette semaine ? »</p><p style="font-size:.88rem">Fabrique le planning que tu peux tenir. <b>Le seul qui compte.</b></p></div>
    </div>
    ${S.availExample?`<p class="example">Valeurs d'exemple (celles de la vidéo). Remplace-les par les tiennes.</p>`:""}
    <div class="days">${DAYS.map((d,i)=>`<div class="day">
      <b>${d}</b>
      <span class="hint">${S.constraints.length?`${fmt(free[i])} libres hors contraintes (7h–23h). Ton temps réel sera plus bas.`:""}</span>
      <div class="stepper"><button data-av="${i}" data-dv="-15" aria-label="Moins 15 minutes">−</button><output class="mono">${fmt(S.avail[i])}</output><button data-av="${i}" data-dv="15" aria-label="Plus 15 minutes">+</button></div>
    </div>`).join("")}</div>
    <div class="total"><b>Total hebdomadaire</b><span class="mono">${fmt(budget())}</span></div>
    <p class="muted" style="font-size:.9rem">Ton budget de la semaine. Pas ta note, pas ton niveau : ce que tu peux distribuer.</p>
    <details class="mini"><summary><b>Le piège du planning idéal</b></summary>
      <ol style="margin:8px 0 0;padding-left:20px;display:flex;flex-direction:column;gap:2px">
        <li>Tu prévois trop.</li><li>Tu n'arrives pas à suivre.</li><li>Tu prends du retard.</li><li>Tu perds confiance dans ton planning.</li><li>Tu conclus que tu manques de discipline <i>(faux)</i>.</li><li>Tu refais un planning encore plus ambitieux… et le cycle recommence.</li>
      </ol></details>
    ${nav()}
  </section>`;
},
repartition(){
  const V=volumes(),B=budget();
  const placed=Object.values(V).reduce((a,v)=>a+v.mins,0);
  const subs=S.subjects.filter(s=>s.name.trim()&&chaps().some(c=>c.subjId===s.id));
  const maxM=Math.max(1,...subs.map(s=>(V[s.id]||{}).mins||0));
  return `<section class="panel">
    <h2>Répartition des heures</h2>
    ${idea("Règle","<b>Le coefficient prime.</b> La difficulté départage, et les matières ★ utiles pour ton master reçoivent un peu plus. Le total colle au budget réaliste, pas à un idéal.")}
    <div class="sublist">${subs.map(s=>{const v=V[s.id]||{mins:0,boost:0};return `<div class="subc">
      <div class="subc-top"><b>${s.master?"★ ":""}${esc(s.name)}</b><span class="muted small">coef ${s.coef===""||s.coef==null?"–":s.coef}</span></div>
      <div class="share"><i style="width:${v.mins/maxM*100}%"></i></div>
      <div class="subc-bot"><button class="chip ${s.exam?"on":""}" data-exam="${s.id}" aria-pressed="${s.exam}">${s.exam?"Examen proche ✓":"Examen proche ?"}</button>
        <span class="vol"><button data-vol="${s.id}" data-dv="-15" aria-label="Moins 15 minutes">−</button><span>${fmt(v.mins)}</span><button data-vol="${s.id}" data-dv="15" aria-label="Plus 15 minutes">+</button></span></div>
      ${s.exam&&v.boost?`<small class="muted">+${fmt(v.boost)} temporaire</small>`:""}${s.manual!=null?`<button class="chip man" data-auto="${s.id}">ajusté à la main · revenir en auto</button>`:""}
    </div>`}).join("")}</div>
    <div class="total"><b>Total hebdomadaire</b><span class="mono">${fmt(placed)}</span></div>
    ${placed>B?`<div class="warn">Tu dépasses ton budget de ${fmt(placed-B)}. Baisse une matière ajustée à la main : le total doit rester ${fmt(B)}.</div>`:`<div class="ok">Le total colle à ton budget réaliste (${fmt(B)}).</div>`}
    ${idea("Échéance","Un examen modifie <b>temporairement</b> l'importance d'une matière : elle reçoit plus d'heures, retirées aux autres. Le budget total reste identique. Pense à décocher « Examen proche » après l'épreuve.")}
    <label style="display:flex;gap:10px;align-items:center;font-size:.92rem">Bonus par examen proche
      <span class="stepper"><button data-boost="-30" aria-label="Moins">−</button><output class="mono">${fmt(S.examBoost)}</output><button data-boost="30" aria-label="Plus">+</button></span></label>
    ${nav()}
  </section>`;
},
semaine(){
  planWeek();
  const late=chaps().filter(c=>alertOf(c)==="late").length;
  const Ps=S.plan.sessions.filter(x=>subj(x.subjId)), today=(new Date().getDay()+6)%7, ws=S.plan.weekStart||mondayISO();
  const isPast=i=>addDays(ws,i)<todayISO();
  const sel=S.weekDay==null?today:S.weekDay;
  const unplaced=Ps.filter(x=>x.day==null);
  const placed=Ps.filter(x=>x.day!=null), finN=placed.filter(x=>x.status!=="todo").length;
  const work=placed.filter(x=>x.status==="done"||x.status==="partial").reduce((t,x)=>t+workOf(x.mins),0);
  const L=layoutDay(sel), tot=L.reduce((t,o)=>t+o.x.mins,0);
  const dd=d=>new Date(addDays(ws,d)+"T12:00:00");
  const row=o=>{const {x,a,w}=o, sj=subj(x.subjId), c=x.chapId&&chaps().find(c=>c.id===x.chapId), past=isPast(sel), tone={r:"t-rose",y:"t-lav",g:"t-cream"}[sj.diff]||"t-lav";
    const st=x.status==="done"?"fait":x.status==="partial"?"pas fini":x.status==="skipped"?"pas fait":x.status==="off"?"joker":past?"fait ou pas fait ?":"";
    return `<div class="wrow ${x.status} ${x.status==="todo"&&past?"ask":""}">
      <span class="qtime" style="background:${scol(x.subjId)}">${x.logged?"noté":x.mins+" min"}</span>
      <div class="qmain"><b><span class="qkind">${KLBL[mkind(x.kind)==="review"&&chTest(x)&&usePx(x)?"px":mkind(x.kind)]||""}</span>${esc(sj.name)}</b><small><span class="qdur">${durLbl(x)}</span>${c?" · "+esc(c.name):""}${x.extra?" · rattrapage":""}</small>${st?`<small class="st">${st}</small>`:""}</div>
      <div class="acts">${x.status==="todo"?`${past||sel!==today?"":`<button class="ic go" ${x.kind==="err"?`data-partielgo="${x.subjId}" data-errs="1" data-pxsess="${x.id}"`:x.kind==="blanc"?`data-partielgo="${x.subjId}" data-pxsess="${x.id}"`:mkind(x.kind)==="review"&&chTest(x)?(!usePx(x)?`data-qcm="${x.subjId}" data-qzsess="${x.id}" data-qzcid="${x.chapId}"`:`data-partielgo="${x.subjId}" data-cid="${x.chapId}" data-pxsess="${x.id}"`):`data-start="${x.id}"`} aria-label="Lancer la quête"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5.5v13l10-6.5z" fill="currentColor"/></svg></button>`}<button class="ic" data-done="${x.id}" aria-label="Fait"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="ic" data-skip="${x.id}" aria-label="Pas fait"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>`:`<button class="ic" data-undo="${x.id}" aria-label="Remettre à faire"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`}</div>
    </div>`};
  return `<section class="weekview">
    <h2 class="mega small">LA SEMAINE</h2>
    <p class="muted small">${finN}/${placed.length} quêtes · ${fmt(work)} de travail</p>
    <div class="segs">${placed.map(x=>`<i class="${x.status==="todo"?"":"on"}"></i>`).join("")}</div>
    <div class="days7" role="tablist" aria-label="Jours">${DAYS.map((d,i)=>{const xs=placed.filter(x=>x.day===i),f=xs.filter(x=>x.status!=="todo").length,ask=isPast(i)&&xs.some(x=>x.status==="todo");
      return `<button role="tab" class="d7 ${i===sel?"on":""} ${i===today?"is-today":""}" aria-selected="${i===sel}" data-wday="${i}"><span>${d.slice(0,3)}</span><b>${dd(i).getDate()}</b><small class="${ask?"ask":""}">${xs.length?`${f}/${xs.length}`:"–"}</small></button>`}).join("")}</div>
    <div class="dayhead"><h3>${DAYS[sel]} ${dd(sel).getDate()}${sel===today?" · aujourd'hui":""}</h3><span class="muted small">${fmt(tot)} / ${fmt((S.availDate&&S.availDate[P.addDays(S.plan.weekStart,sel)])??S.avail[sel])}</span></div>
    ${L.length?`<div class="qrows">${L.map(row).join("")}</div>`:`<div class="empty">Pas de quête ce jour-là.</div>`}
    ${late?`<button class="latebar" data-tab="chapitres">${late} chapitre${late>1?"s":""} en retard · ${late>1?"ils passent":"il passe"} en premier →</button>`:""}
    ${unplaced.length?`<div class="warn">Pas assez de place pour : ${unplaced.map(x=>esc(subj(x.subjId).name)+" ("+fmt(x.mins)+")").join(", ")}. Ajoute du temps dans Réglages › Temps réel.</div>`:""}
    <details class="mini how"><summary><b>Comment ta semaine est calculée</b></summary>
      <p class="small"><b>Matin</b> : tes matières difficiles (ton meilleur moment). <b>Fin de matinée</b> : difficulté moyenne. <b>Début d'après-midi</b> : matières faciles, fiches. <b>18 h</b> : stop, soirée libre.</p>
      <p class="small">Aujourd'hui est figé. Les jours suivants se recalculent tout seuls selon ce que tu as fait et le niveau de chaque chapitre. Une matière sans chapitre n'est pas planifiée.</p>
      <p class="small"><b>Le créneau est un mur</b> : quand le minuteur sonne, tu t'arrêtes et tu passes à la suite.</p>
    </details>
  </section>`;
},
cartes(){
  const q=CK.queue(cards(),cstats()), due=q.counts.n+q.counts.l+q.counts.r, all=cards();
  const mature=all.filter(k=>k.type===CK.REVIEW&&k.ivl>=21).length, young=all.filter(k=>k.type===CK.REVIEW&&k.ivl<21).length, fresh=all.filter(k=>k.type===CK.NEW).length;
  const subs=S.subjects.filter(s=>s.name.trim());
  return `<section class="cardsview">
    <h2 class="mega small">CARTES</h2>
    <div class="cbox">
      <div class="rv-counts big"><span class="n" title="Nouvelles">${q.counts.n}<small>nouvelles</small></span><span class="l" title="À apprendre">${q.counts.l}<small>à apprendre</small></span><span class="r" title="À revoir">${q.counts.r}<small>à revoir</small></span></div>
      ${due?`<button class="btn primary big" data-crev="all">RÉVISER · ${due} CARTE${due>1?"S":""}</button>`:`<p class="muted small">${all.length?(q.nextAhead?"Prochaine carte dans quelques minutes.":"Rien à réviser pour l'instant. Reviens demain."):"Pas encore de carte. Ajoute-les par chapitre ci-dessous, ou colle celles du tuteur à la fin d'une séance."}</p>`}
      <p class="muted small">Aujourd'hui : ${cstats().r} réponse${cstats().r>1?"s":""} · ${cstats().n}/${CK.CFG.newPerDay} nouvelles</p>
    </div>
    <div class="tiles"><div class="tile"><b>${all.length}</b><span>cartes</span></div><div class="tile"><b class="cream">${mature}</b><span>mûres (≥ 21 j)</span></div><div class="tile"><b class="rose">${young+fresh}</b><span>jeunes ou nouvelles</span></div></div>
    <h3 class="sec">Tes paquets</h3>
    ${subs.map(s=>{const cs=chaps().filter(c=>c.subjId===s.id);if(!cs.length)return"";
      return `<details class="dsub" ${cards().some(k=>k.subjId===s.id)?"open":""}><summary><b>${sdot(s.id)}${esc(s.name)}</b><span class="muted small">${cards().filter(k=>k.subjId===s.id).length} cartes</span></summary>
        <div class="qrows">${cs.map(c=>{const ks=cards().filter(k=>k.chapId===c.id),qq=CK.queue(cards(),cstats(),{filter:k=>k.chapId===c.id}),dd=qq.counts.n+qq.counts.l+qq.counts.r;
          return `<button class="deckrow" data-deck="${c.id}"><span class="dname">${esc(c.name)}</span><span class="dc">${ks.length?`${dd?`<i class="dot"></i>${dd} à voir · `:""}${ks.length}`:"+ ajouter"}</span></button>`}).join("")}</div></details>`}).join("")}
    <details class="mini how"><summary><b>Comment ça marche</b></summary>
      <p class="small">Même logique qu'Anki : une nouvelle carte passe par 1 min puis 10 min, puis revient le lendemain. Ensuite, chaque « Correct » allonge l'intervalle (×2,5 environ), « Difficile » le rallonge peu, « Facile » beaucoup, « À revoir » la fait réapprendre.</p>
      <p class="small">Les nouvelles cartes arrivent dans l'ordre où elles ont été créées (60 par jour au maximum) : aucune ne reste bloquée, et un cours a ses cartes dès le lendemain. La quête « Cartes du jour » ouvre directement ta révision chaque matin.</p>
      <p class="small">À la fin d'une séance, le bouton « Défi avec mon tuteur » demande aussi des cartes sur ce que tu as raté : colle-les dans la fenêtre de fin de séance, elles sont rangées dans le bon chapitre.</p>
    </details>
  </section>`;
},
examen(){
  const {d,w}=examLeft();
  const subs=S.subjects.filter(s=>s.name.trim());
  const last=sid=>(S.qcmHist||[]).filter(h=>h.sid===sid&&h.partiel&&!h.cid).slice(-1)[0];
  const cards=subs.map(s=>{const P0=PARTIELS[s.id];
    if(!P0)return `<div class="excard off"><h3>${esc(s.name)}</h3><p class="muted small">Pas encore d'examen blanc : il me faut les annales.</p></div>`;
    const ok=new Set(chaps().filter(c=>c.subjId===s.id&&c.status!=="pas"&&!c.hold).map(c=>c.id));
    const pool=P0.items.filter(q=>ok.has(q.cid)).length,n=Math.min(P0.n,pool),L=last(s.id);
    return `<div class="excard"><h3>${esc(s.name)}</h3>
      <p class="small">${EXFMT[P0.fmt]||""} · ${EXBAR(P0)}</p>
      <p class="muted small">${P0.n} questions et ${P0.mins} min à l'examen · ${pool} questions prêtes sur tes chapitres vus</p>
      ${L?`<p class="small">Dernier examen blanc : <b>${Math.round(L.g/L.n*200)/10}/20</b> (${L.d.slice(8,10)}/${L.d.slice(5,7)})</p>`:""}
      <button class="btn primary" data-partielgo="${s.id}" ${pool?"":"disabled"}>${pool?`LANCER L'EXAMEN BLANC · ${n} QUESTIONS`:"Aucun chapitre vu pour l'instant"}</button></div>`}).join("");
  return `<section class="examen">
    <div class="exhead"><span class="exban-k">MODE EXAMEN</span><h2>J-${d}</h2><p class="muted">Plus que ${w} semaine${w>1?"s":""} avant les partiels (${new Date(S.examStart+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"long"})}). Chaque examen blanc suit le format réel de la matière, sur les chapitres que tu as déjà vus.</p></div>
    ${progView()}${cards}${redacView()}</section>`;
},
bilan(){
  const Pl=(S.plan?S.plan.sessions:[]).filter(x=>subj(x.subjId));
  const done=Pl.filter(x=>x.status==="done").length, part=Pl.filter(x=>x.status==="partial"||x.status==="skipped"), todo=Pl.filter(x=>x.status==="todo").length;
  const over=Pl.length&&part.length/Pl.length>=.3, g=game(), ws=S.plan?S.plan.weekStart:mondayISO();
  const wxp=gameLog().filter(e=>e.d>=ws).reduce((t,e)=>t+(e.m||0),0);
  const cs=chaps(), cnt=k=>cs.filter(c=>c.status===k).length;
  const lv=[["pas","À commencer","t-none"],["decouverte","1 · Découverte","sg-decouverte"],["arevoir","2 · À revoir","sg-arevoir"],["apprentissage","3 · Apprentissage","sg-apprentissage"],["maitrise","4 · Maîtrisé","sg-maitrise"]];
  return `<section class="bilanview">
    <h2 class="mega small">BILAN</h2>
    <div class="tiles">
      <div class="tile"><b>${wxp}</b><span>XP cette semaine</span></div>
      <div class="tile"><b>${g.level}</b><span>niveau · ${g.inLvl}/${LVL} XP</span></div>
      <div class="tile"><b class="cream">${g.streak} j</b><span>série en cours</span></div>
      <div class="tile"><b class="rose">${done}</b><span>quêtes faites</span></div>
      <div class="tile"><b>${part.length}</b><span>pas finies ou pas faites</span></div>
      <div class="tile"><b>${todo}</b><span>à venir</span></div>
    </div>
    ${bossBar(false)}
    ${(()=>{const b=boss();return b.days>0&&b.todo?`<p class="pace ${b.pace>2?"hot":""}">Il reste <b>${b.todo} chapitre${b.todo>1?"s":""}</b> à commencer et <b>${b.weeks} semaine${b.weeks>1?"s":""}</b> avant les partiels : vise <b>${b.pace} nouveau${b.pace>1?"x":""} chapitre${b.pace>1?"s":""} par semaine</b> pour tout voir et garder la dernière semaine pour réviser.</p>`:""})()}
    ${over?`<div class="warn">Beaucoup de quêtes pas finies : l'objectif était trop ambitieux, ce n'est pas un manque de discipline. Baisse ton temps réel la semaine prochaine (Réglages › Temps réel).</div>`:""}
    ${progress()}
    <h3 class="sec">Succès · ${Object.keys(S.ach||{}).length}/${ACH.length}</h3>
    <div class="achs">${ACH.map(a=>{const on=S.ach&&S.ach[a.id];return `<div class="ach ${on?"on":""}" title="${esc(a.h)}"><span class="ach-i" aria-hidden="true">${on?'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24" width="16" height="16"><rect x="6" y="11" width="12" height="9" rx="2" fill="currentColor"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>'}</span><b>${esc(a.t)}</b><small>${on?"débloqué le "+frDate(on):esc(a.h)}</small></div>`}).join("")}</div>
    <h3 class="sec">Niveau de tes chapitres</h3>
    <div class="lvls">${cs.length?lv.map(([k,t,c])=>{const n=cnt(k);return `<div class="lvrow"><span class="lvname">${t}</span><div class="lvtrack"><i class="${c}" style="width:${cs.length?n/cs.length*100:0}%"></i></div><b>${n}</b></div>`}).join(""):`<p class="muted small">Pas encore de chapitres.</p>`}</div>
    <h3 class="sec">À reprendre</h3>
    ${part.length?`<div class="redo">${part.map(x=>`<div class="redo-c"><b>${esc(subj(x.subjId).name)}</b><small>${DAYS[x.day]??""} · ${x.status==="skipped"?"pas fait":"pas fini"}${x.note?" · "+esc(x.note):""}</small>
      <div class="redo-a"><select id="rd-${x.id}" aria-label="Jour du rattrapage">${DAYS.map((d,i)=>`<option value="${i}">${d}</option>`).join("")}</select><select id="rm-${x.id}" aria-label="Durée"><option value="30">30 min</option><option value="45">45 min</option><option value="60" selected>1 h</option></select><button class="btn" data-extra="${x.id}">Rattraper</button></div></div>`).join("")}</div>`
      :`<div class="empty">Rien à reprendre. Quand une quête se termine sans être finie, ce qui reste arrive ici.</div>`}
    <details class="mini how"><summary><b>Les règles du jeu</b></summary>
      <p class="small"><b>À la fin d'une quête</b> : arrête la matière, passe à la suivante, note ce qui n'est pas fini, et prévois un rattrapage séparé si besoin.</p>
      <p class="small"><b>À éviter</b> : décaler toute la semaine, laisser une matière déborder sur la suivante, refaire un planning plus ambitieux pour rattraper.</p>
      <p class="small"><b>XP</b> : 1 minute travaillée = 1 XP. Un niveau tous les ${LVL} XP. Journée parfaite (toutes les quêtes du jour faites) : +25 XP. La série compte les jours d'affilée avec au moins une quête faite.</p>
      <p class="small"><b>Boss des partiels</b> : 4 PV par chapitre. Chaque niveau gagné sur un chapitre (Découverte → À revoir → Apprentissage → Maîtrisé) lui retire 1 PV. Le but : l'amener le plus bas possible avant la semaine d'examens.</p>
    </details>
    <button class="btn primary big" data-newweek>NOUVELLE SEMAINE</button>
  </section>`;
}
};

let lastView="";
function renderTabs(){
  const nav=document.getElementById("tabs"); if(!nav)return;
  nav.innerHTML=TABS.map(t=>`<button class="tab" data-tab="${t.k}" ${S.tab===t.k?'aria-current="page"':""}>${t.t}</button>`).join("");
}
function render(){
  chaps().forEach(c=>{if(c.status==="encours")c.status="apprentissage"});
  if(!S.tab||!TABS.some(t=>t.k===S.tab))S.tab="today";
  const key=S.tab+"/"+(S.tab==="reglages"?(S.sub||""):"");
  const y=window.scrollY;
  document.documentElement.classList.toggle("exam",!!S.examMode);
  renderTabs();renderBudget();
  const a=document.activeElement, aid=a&&a.id, sel=a&&a.selectionStart;
  const v=S.tab==="reglages"&&S.sub&&views[S.sub]?views[S.sub]():views[S.tab]();
  const main=document.getElementById("main");
  main.innerHTML=v;
  if(key!==lastView){window.scrollTo(0,0);main.classList.remove("enter");void main.offsetWidth;main.classList.add("enter");
    if(S.tab==="semaine")document.getElementById("todayCard")?.scrollIntoView({block:"start",behavior:"instant"});}
  else window.scrollTo(0,y);
  lastView=key;
  if(aid){const el=document.getElementById(aid);if(el){el.focus({preventScroll:true});try{if(sel!=null)el.setSelectionRange(sel,sel)}catch(e){}}}
  renderTimer();setSave(saveTxt||"à jour");
}
function commit(rerender=true){try{checkGame()}catch(e){}save();if(rerender)render();else renderBudget()}

/* ---------- timer ---------- */
let tick=null, actx=null;
function beep(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.0001,actx.currentTime+t);g.gain.exponentialRampToValueAtTime(.25,actx.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+t+.3);o.start(actx.currentTime+t);o.stop(actx.currentTime+t+.32)})}catch(e){}}
let timerMin=false, wake=null;
/* ---------- musique (ordinateur) : ta playlist Spotify pendant le travail, rien à l'écran ---------- */
let musicWant=false, spErr="";
const wide=()=>window.matchMedia("(min-width: 760px)").matches;
function musicEl(){
  let el=document.getElementById("music");
  if(!el){el=document.createElement("div");el.id="music";el.hidden=true;
    el.innerHTML=`<button class="mu-b" data-mutoggle aria-label="Couper ou relancer la musique" title="Couper / relancer"><span id="muIco">❚❚</span></button><span class="mu-t" id="muName">♫ Spotify</span><button class="mu-b" data-munext aria-label="Morceau suivant" title="Morceau suivant">⏭</button><input type="range" min="0" max="100" step="5" id="muVol" aria-label="Volume de la musique"><button class="mu-b" data-muoff aria-label="Pas de musique pour cette séance" title="Pas de musique pour cette séance">✕</button>`;
    document.body.appendChild(el);
    el.querySelector("#muVol").addEventListener("input",e=>{S.music.vol=+e.target.value;SP.setVolume(S.music.vol/100);save()});
    SP.onTrack(t=>{const n=document.getElementById("muName");if(n)n.textContent="♫ "+t.name+(t.artist?" · "+t.artist:"")});
  }
  return el;
}
function syncMusic(){
  S.music=S.music||{on:true,vol:35};
  const T=S.timer, play=!!(T&&T.phase==="work"&&T.pausedLeft==null&&!T.rang&&S.music.on!==false&&!S.music.skip&&wide()&&SP.connected());
  const el=document.getElementById("music");
  if(!play){musicWant=false;SP.pause();if(el)el.hidden=true;return}
  const m=musicEl();m.hidden=false;m.querySelector("#muVol").value=S.music.vol??35;musicWant=true;
  document.getElementById("muIco").textContent=S.music.paused?"▶":"❚❚";
  if(S.music.paused){SP.pause();return}
  SP.play(S.music.playlist).then(()=>SP.setVolume((S.music.vol??35)/100)).catch(e=>{spErr=e.message||String(e);toast("Spotify : "+spErr)});
}
async function keepAwake(on){try{if(on&&!wake&&navigator.wakeLock){wake=await navigator.wakeLock.request("screen");wake.addEventListener("release",()=>{wake=null})}else if(!on&&wake){await wake.release();wake=null}}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&S.timer)keepAwake(true)});
/* grande pause : après ~2 h de travail enchaîné (cartes comprises), la pause de fin de séance passe à 20 min.
   Le compteur repart à zéro après une grande pause, une coupure de plus de 30 min, ou un nouveau jour. */
function endPause(x){
  const now=Date.now(),d=todayISO(),R=S.focusRun&&S.focusRun.d===d&&now-S.focusRun.at<30*60000?S.focusRun:{d,m:0,at:now};
  R.m+=workOf(x.mins);R.at=now;
  if(R.m>=100){S.focusRun={d,m:0,at:now};return P.BIG_PAUSE}
  S.focusRun=R;return P.endPauseOf(x.mins);
}
function startTimer(x){const segs=P.segsOf(workOf(x.mins)),ms=segs[0]*60000;S.timer={sid:x.id,phase:"work",endAt:Date.now()+ms,total:ms,segs,seg:0,done:0};timerMin=false;keepAwake(true);commit()}
function nextSeg(){const T=S.timer;if(!T||!T.segs)return;delete T.segEnd;T.seg=(T.seg||0)+1;T.phase="work";T.total=T.segs[T.seg]*60000;T.endAt=Date.now()+T.total;delete T.pausedLeft;commit()}
/* rituel avant de jouer : bulle de concentration, objectif, respiration */
let brTick=null;
function openRitual(id){
  const x=S.plan.sessions.find(s=>s.id===id);if(!x)return;
  const c=x.chapId&&chaps().find(c=>c.id===x.chapId);
  const prev=x.chapId?S.plan.sessions.filter(y=>y.chapId===x.chapId&&y.id!==x.id&&y.note&&y.status!=="todo").map(y=>y.note).pop():"";
  const m=document.getElementById("modal");
  m.innerHTML=`<div class="sheet game ritual" role="dialog" aria-modal="true" aria-labelledby="rtT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">AVANT DE JOUER · ${esc(subj(x.subjId).name.toUpperCase())}</p><h2 id="rtT" class="mega small">TA BULLE</h2>
    ${c?`<p class="muted">${esc(c.name)}</p>`:""}
    <button class="rt-step" data-rphone aria-pressed="false"><span class="rt-n">1</span><span><b>Téléphone dans une autre pièce</b><small>Pas juste retourné : hors de portée.</small></span><span class="rt-ok" aria-hidden="true">✓</span></button>
    <div class="rt-step static"><span class="rt-n">2</span><label for="rGoal"><b>Mon objectif pour cette séance</b><small>${prev?"Dernière fois : "+esc(prev):"Une chose précise et faisable en "+workOf(x.mins)+" min."}</small>
      <input id="rGoal" maxlength="90" value="${esc(x.goal||"")}" placeholder="ex : finir la partie 2"></label></div>
    <div class="rt-step static" id="rtBreath"><span class="rt-n">3</span><span><b>1 minute de respiration</b><small>Inspire 4 s, expire 6 s : le corps se calme, l'esprit se pose.</small></span><button class="btn" data-rbreath>Respirer</button></div>
    <details class="rt-method"><summary>Ta séance, étape par étape</summary>${methodList(x.kind)}</details>
    <button class="btn primary big" data-rgo="${x.id}">C'EST PARTI</button>
    <p class="muted small" style="text-align:center">${P.segsOf(workOf(x.mins)).length>1?P.segsOf(workOf(x.mins)).length+" Pomodoros de 25 min, 5 min de pause entre les deux":workOf(x.mins)+" min de concentration"}</p>
  </div>`;
  m.hidden=false;setTimeout(()=>document.getElementById("rGoal")?.focus(),60);
}
function startBreath(){
  const box=document.getElementById("rtBreath");if(!box)return;const t0=Date.now();
  box.classList.add("breathing");box.innerHTML=`<div class="breath" aria-hidden="true"></div><div class="breath-t"><b id="brL">Inspire</b><small id="brC">60 s</small></div><button class="btn ghost" data-rbskip>Passer</button>`;
  clearInterval(brTick);brTick=setInterval(()=>{const e=(Date.now()-t0)/1000;if(e>=60){stopBreath(true);return}const L=document.getElementById("brL"),C=document.getElementById("brC");if(!L){clearInterval(brTick);return}L.textContent=e%10<4?"Inspire":"Expire";C.textContent=Math.ceil(60-e)+" s"},250);
}
function stopBreath(show){clearInterval(brTick);brTick=null;const box=document.getElementById("rtBreath");if(show&&box){box.classList.remove("breathing");box.innerHTML=`<span class="rt-n">3</span><span><b>Respiration faite</b><small>Tu peux lancer la séance.</small></span><span class="rt-ok on" aria-hidden="true">✓</span>`}}
function renderTimer(){
  const el=document.getElementById("timer");
  const T=S.timer, x=T&&T.sid&&S.plan&&S.plan.sessions.find(s=>s.id===T.sid);
  if(!T||(T.phase!=="pause"&&(!x||!subj(x.subjId)))){renderTimer._m=null;syncMusic();el.hidden=true;el.className="";clearInterval(tick);tick=null;keepAwake(false);document.title="Mon plan de révision";return}
  el.hidden=false;
  if(!renderTimer._m||renderTimer._m!==T.phase+T.endAt+(T.pausedLeft!=null)+!!T.rang){renderTimer._m=T.phase+T.endAt+(T.pausedLeft!=null)+!!T.rang;if(T.phase==="work"&&S.music)S.music.skip=false;syncMusic()}
  const paused=T.pausedLeft!=null;
  const left=paused?T.pausedLeft:Math.max(0,T.endAt-Date.now()), total=T.total||(T.phase==="pause"?PAUSE*60000:(x?workOf(x.mins)*60000:left))||1;
  const over=T.segEnd?Math.max(0,Date.now()-T.endAt):0, shown=T.segEnd?over:left;
  const mm=Math.floor(shown/60000), ss=Math.floor(shown%60000/1000), clock=`${T.segEnd?"+":""}${String(mm).padStart(2,"0")}:${String(ss).padStart(2,"0")}`;
  document.title=`${paused?"⏸ ":""}${clock} · ${T.phase==="pause"||T.phase==="mini"?"Pause":subj(x.subjId).name}`;
  const c=x&&x.chapId&&chaps().find(c=>c.id===x.chapId);
  if(timerMin){
    el.className="timerbar";
    el.innerHTML=`<button class="tb-open" data-focus aria-label="Agrandir le minuteur"><span class="mono">${paused?"⏸ ":""}${clock}</span><span>${T.phase==="pause"||T.phase==="mini"?"Pause":esc(subj(x.subjId).name)}</span></button>`;
  }else{
    const R=104, C=2*Math.PI*R, frac=Math.min(1,Math.max(0,left/total)), g=game(), mini=T.phase==="mini", pause=T.phase==="pause"||mini, nseg=T.segs?T.segs.length:1;
    const nextUp=pause&&!mini?(()=>{const td=(new Date().getDay()+6)%7;const o=layoutDay(td).find(o=>o.x.status==="todo");return o?subj(o.x.subjId).name:""})():"";
    el.className="focus "+(pause?"pause":"work");
    el.innerHTML=`${RIPPLE("ripple big")}<div class="focus-in">
      <div class="focus-top"><button class="focus-min" data-tstop aria-label="Quitter le minuteur" title="Quitter"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
        <span class="kicker">${paused?"EN PAUSE":T.big?"GRANDE PAUSE · SORS DE TA BULLE : MARCHE, MANGE, PAS D'ÉCRAN":mini?"PETITE PAUSE · LÈVE-TOI, RESPIRE":pause?"PAUSE · LÈVE-TOI, BOIS DE L'EAU":nseg>1?`POMODORO ${(T.seg||0)+1}/${nseg} · CONCENTRATION`:"CONCENTRATION · LE CRÉNEAU EST UN MUR"}</span>
        <button class="focus-min" data-minimize aria-label="Réduire le minuteur" title="Réduire"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
      <div class="ring"><svg viewBox="0 0 240 240" aria-hidden="true"><circle class="ring-bg" cx="120" cy="120" r="${R}"/><circle class="ring-fg" cx="120" cy="120" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-frac)}"/></svg>
        <div class="ring-t"><span class="clock ${paused?"blink":""}">${clock}</span>${T.phase==="work"&&!T.segEnd?`<span class="tadj" aria-label="Ajuster le temps restant"><button data-tadj="-5" aria-label="Retirer 5 minutes">−5</button><button data-tadj="-1" aria-label="Retirer 1 minute">−1</button><button data-tadj="1" aria-label="Ajouter 1 minute">+1</button><button data-tadj="5" aria-label="Ajouter 5 minutes">+5</button></span>`:""}<small>${T.segEnd?(mini?"Pause terminée · temps en plus":"Pomodoro terminé · temps en plus"):paused?"en pause":pause?"avant la reprise":`+${workOf(x.mins)} XP à la fin`}</small></div></div>
      ${mini?`<h2>Petite pause</h2><p class="focus-c">Ensuite : Pomodoro ${(T.seg||0)+2}/${nseg} · ${esc(subj(x.subjId).name)}</p>`:pause?`<h2>${T.big?"Grande pause · 20 min":"Pause"}</h2>${nextUp?`<p class="focus-c">Ensuite : ${esc(nextUp)}</p>`:""}`:`<h2>${sdot(x.subjId)}${esc(subj(x.subjId).name)}</h2>${c?`<p class="focus-c">${esc(c.name)}</p>`:""}${x.goal?`<p class="focus-goal">Objectif : ${esc(x.goal)}</p>`:""}`}
      <div class="pills">${paused||T.segEnd?"":`<span class="pill">${pause?"Reprise à "+fmtT(Math.round((T.endAt-new Date().setHours(0,0,0,0))/60000)):"Pause à "+fmtT(Math.round((T.endAt-new Date().setHours(0,0,0,0))/60000))}</span>`}<span class="pill cream">${FLAME} Série ${g.streak} j</span></div>
      ${mini?`<button class="btn primary big" data-skipmini>${T.segEnd?`REPRENDRE · POMODORO ${(T.seg||0)+2}/${nseg}`:"Reprendre maintenant"}</button>`:pause?`<button class="btn primary big" data-skippause>Reprendre maintenant</button>`:T.segEnd&&!mini?`<div class="kw-box"><b>${mkind(x.kind)==="disc"?"Cours fermé : écris tes 5 mots clés":"Cours fermé : redis 3 choses de mémoire"}</b><small>${mkind(x.kind)==="disc"?"Ceux de la partie que tu viens de voir, avec une demi-ligne chacun. 3 min, puis pause.":"Ce que tu viens de revoir, sans regarder. Puis pause."}</small></div><button class="btn primary big" data-startmini>C'EST FAIT · LANCER LA PAUSE</button>`:`<div class="focus-acts"><button class="btn big" data-${paused?"tresume":"tpause"}>${paused?"▶ REPRENDRE":"❚❚ PAUSE"}</button><button class="btn primary big" data-endnow>J'AI FINI</button></div><button class="btn ghost restart" data-trestart>↺ Remettre à zéro</button>`}
      ${!pause&&x&&mkind(x.kind)!=="anki"?stepList(x):""}
    </div>`;
  }
  // une fois le temps écoulé (T.rang), plus de tic-tac : la fenêtre de fin s'ouvre une seule fois
  if(!tick&&!T.rang)tick=setInterval(()=>{if(S.timer&&S.timer.pausedLeft==null&&!S.timer.rang&&!S.timer.segEnd&&Date.now()>=S.timer.endAt){clearInterval(tick);tick=null;beep();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}if(S.timer.phase==="pause"){S.timer=null;commit();toast("Pause terminée : créneau suivant !")}else if(S.timer.phase==="mini"){S.timer.segEnd=true;save();renderTimer()}else if(S.timer.segs&&S.timer.seg<S.timer.segs.length-1){S.timer.segEnd=true;save();renderTimer()}else{S.timer.rang=true;timerMin=true;save();renderTimer();openEnd(S.timer.sid,true)}}else renderTimer()},1000);
}
function openEnd(sid,rang){
  const x=S.plan.sessions.find(s=>s.id===sid); if(!x)return;
  const m=document.getElementById("modal");
  const c=x.chapId&&chaps().find(c=>c.id===x.chapId), cur=c?(c.status==="pas"?"decouverte":c.status):"";
  const fromTimer=S.timer&&S.timer.sid===sid, g=game();
  m.innerHTML=`<div class="sheet game" role="dialog" aria-modal="true" aria-labelledby="endT">
    <div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">${rang?"TEMPS ÉCOULÉ":"QUÊTE TERMINÉE ?"}</p>
    <h2 id="endT" class="mega small">BIEN JOUÉ</h2>
    <div class="pills"><span class="pill rose">+${workOf(x.mins)} XP</span><span class="pill cream">${FLAME} Série ${g.today?g.streak:g.streak+1} j</span></div>
    ${c?`<label class="endchap"><span>${sdot(x.subjId)}${esc(subj(x.subjId).name)} · chapitre travaillé</span>
      <select id="endChap" data-sid="${sid}" data-rang="${rang?1:""}">${chaps().filter(k=>k.subjId===x.subjId).map(k=>`<option value="${k.id}" ${k.id===c.id?"selected":""}>${esc(k.name)}</option>`).join("")}</select>
      <small>Tu as travaillé sur un autre chapitre ? Choisis-le ici.</small></label>`:`<p class="muted">${esc(subj(x.subjId).name)}</p>`}
    ${c?`<div class="defi"><b>${mkind(x.kind)==="exo"?"Avant de valider : correction":mkind(x.kind)==="disc"?"Avant de valider : QCM du chapitre":mkind(x.kind)==="rappel"?"Avant de valider : feuille blanche":"Avant de valider : QCM du chapitre"}</b>
      <p>${mkind(x.kind)==="exo"?"Corrige tes exercices avec le corrigé et note sur ta fiche les étapes ratées. Puis choisis : si tu as réussi au moins 80 % des exercices seule, c'est acquis.":mkind(x.kind)==="disc"?"Feuille blanche faite ? Choisis « En cours » : le QCM du chapitre reviendra dans 3-4 jours et mettra le statut à jour tout seul.":mkind(x.kind)==="review"&&chTest(x)?"Fais le test du chapitre ci-dessous : le chapitre se met à jour tout seul avec ton score. Si tu l'as déjà fait, valide simplement.":mkind(x.kind)==="disc"?"Feuille blanche faite ? Pas encore de QCM pour ce chapitre : demande-le à Claude, puis indique où tu en es.":mkind(x.kind)==="review"?"Pas encore de QCM pour ce chapitre : demande-le à Claude.":"Copie le message pour ton tuteur : il te donne les titres, tu écris ce que tu retiens, il corrige, puis prépare les cartes de tes oublis."}</p>
      ${mkind(x.kind)==="exo"||mkind(x.kind)==="disc"?"":chTest(x)?chTest(x,"primary"):links(c,x.kind)}
      <p>${mkind(x.kind)==="disc"?"Où en es-tu sur ce chapitre ?":"Tu retrouves…"}</p>${stageBox(cur)}</div>
    <details class="defi"><summary><b>Coller les cartes de ton tuteur</b> <span class="muted small">(${cards().filter(k=>k.chapId===c.id).length} dans ce chapitre)</span></summary>
      <p>Colle ici les cartes données par ton tuteur (une par ligne, « Question :: Réponse »), ou écris-les toi-même.</p>
      <textarea id="endCards" rows="4" placeholder="Qui a proposé le modèle écologique ? :: Bronfenbrenner"></textarea></details>`:""}
    ${c&&P.segsOf(workOf(x.mins)).length>1?(()=>{const cs=chaps().filter(k=>k.subjId===x.subjId&&k.id!==c.id),all=chaps().filter(k=>k.subjId===x.subjId),i=all.findIndex(k=>k.id===c.id),guess=(all[i+1]&&all[i+1].id!==c.id?all[i+1]:cs[0]);return cs.length?`<details class="defi" id="end2"><summary><b>Le 2e Pomodoro portait sur un autre chapitre</b></summary>
      <label class="endchap"><span>Chapitre du 2e Pomodoro</span><select id="endChap2">${cs.map(k=>`<option value="${k.id}" ${guess&&k.id===guess.id?"selected":""}>${esc(k.name)}</option>`).join("")}</select></label>
      <p>Et sur ce chapitre-là, tu retrouves…</p>${stageBox("decouverte")}</details>`:""})():""}
    <label class="check"><input type="checkbox" id="notDone"> <span>Je n'ai pas fini</span></label>
    <textarea id="endNote" placeholder="Ce qui reste à faire (ex. fin du chapitre, exercices 4 à 6)" hidden>${esc(x.note||"")}</textarea>
    <div class="sheet-acts"><button class="btn primary big" data-finish="${sid}">${fromTimer&&P.endPauseOf(x.mins)>0?`VALIDER · PAUSE ${P.endPauseOf(x.mins)} MIN`:"VALIDER"}</button>${fromTimer?"":`<button class="btn ghost" data-closemodal>Annuler</button>`}</div>
  </div>`;
  m.hidden=false;
}
document.addEventListener("change",e=>{if(e.target.id!=="endChap")return;const x=S.plan.sessions.find(s=>s.id===e.target.dataset.sid);if(!x)return;x.chapId=e.target.value;save();openEnd(x.id,!!e.target.dataset.rang)});
function openChap(id){
  const c=chaps().find(c=>c.id===id); if(!c)return;
  const m=document.getElementById("modal");
  m.innerHTML=`<div class="sheet game" role="dialog" aria-modal="true" aria-labelledby="chT">
    <div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">${esc(subj(c.subjId).name.toUpperCase())}</p>
    <h2 id="chT">${esc(c.name)}</h2>
    ${links(c,c.status==="pas"||c.status==="decouverte"?"disc":"review")}
    <button class="btn" data-deck="${c.id}">Cartes du chapitre (${cards().filter(k=>k.chapId===c.id).length})</button>
    <p class="muted small">${c.last?`Vu le ${frDate(c.last)}`:"Pas encore vu"}${c.next&&c.status!=="pas"?` · prochaine révision ${frDate(c.next)}`:""}${c.revs?` · ${c.revs} révision${c.revs>1?"s":""}`:""}</p>
    <div class="order"><span class="kicker">ORDRE DANS LA MATIÈRE</span>
      <div class="row-2"><button class="btn" data-chmove="${c.id}" data-dir="-1" ${chaps().filter(x=>x.subjId===c.subjId)[0]===c?"disabled":""}>↑ Monter</button><button class="btn" data-chmove="${c.id}" data-dir="1" ${chaps().filter(x=>x.subjId===c.subjId).slice(-1)[0]===c?"disabled":""}>↓ Descendre</button></div></div>
    <div class="defi"><b>Où en es-tu ?</b>${stageBox(c.status==="pas"?"":c.status)}
      <button type="button" class="opt wide ${c.status==="pas"?"on":""}" data-cst="pas"><b>Pas commencé</b><span>le chapitre attend son tour</span></button></div>
    <div class="sheet-acts"><button class="btn primary big" data-chsave="${c.id}">ENREGISTRER</button>
      <button class="btn ghost" data-hold="${c.id}">${c.hold?"Remettre au programme":"Mettre de côté (pas au programme pour l'instant)"}</button>
      <div class="row-2"><button class="btn ghost" data-closemodal>Fermer</button><button class="btn ghost danger" data-delch="${c.id}">Supprimer</button></div></div>
  </div>`;
  m.hidden=false;
}
function openSkip(sid){
  const x=S.plan.sessions.find(s=>s.id===sid); if(!x)return;
  const m=document.getElementById("modal");
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="skT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <h2 id="skT">Créneau pas fait : ${esc(subj(x.subjId).name)}</h2>
    <p class="muted">Pas grave. On ne décale pas toute la semaine : on note, et on avance.</p>
    <label for="skNote"><b>Pourquoi ?</b> (facultatif)</label>
    <textarea id="skNote" placeholder="ex. trop fatiguée, rendez-vous, j'ai pris du retard le matin">${esc(x.note||"")}</textarea>
    <div class="sheet-acts"><button class="btn primary big" data-skipok="${sid}">Je ne l'ai pas fait</button><button class="btn ghost" data-closemodal>Annuler</button></div>
    <div class="skip-alt">
      <b>Ou : j'ai fait autre chose à la place</b>
      <select id="skSubj" data-sksubj aria-label="Matière faite">${S.subjects.filter(s=>s.name.trim()).map(s=>`<option value="${s.id}" ${s.id===x.subjId?"selected":""}>${esc(s.name)}</option>`).join("")}</select>
      <select id="skChap" aria-label="Chapitre">${chapOpts(x.subjId)}</select>
      ${stageBox("apprentissage")}
      <button class="btn" data-skipswap="${sid}">Enregistrer ce que j'ai fait</button>
    </div>
  </div>`;
  m.hidden=false;
}
function chapOpts(sid){const cs=chaps().filter(c=>c.subjId===sid);const pick=cs.find(c=>c.status==="decouverte")||cs.find(c=>c.status!=="maitrise");return cs.length?cs.map(c=>`<option value="${c.id}" ${c===pick?"selected":""}>${esc(c.name)} (${CST[c.status].t.toLowerCase()})</option>`).join(""):`<option value="">Pas de chapitre</option>`}

/* ---------- petit message en bas, avec « Annuler » ---------- */
let toastT=null, undoSnap=null;
function toast(msg,undo){
  let t=document.getElementById("toast");
  if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");document.body.appendChild(t)}
  undoSnap=undo||null;
  t.innerHTML=`<span>${esc(msg)}</span>${undo?`<button data-undoall>Annuler</button>`:""}`;
  t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>{t.classList.remove("show");undoSnap=null},5000);
}
const snap=()=>JSON.stringify(S);
function closeModal(){clearInterval(brTick);brTick=null;clearInterval(pxTick);pxTick=null;const m=document.getElementById("modal");m.classList.add("closing");setTimeout(()=>{m.hidden=true;m.classList.remove("closing","full")},180)}
/* ---------- events ---------- */
document.addEventListener("click",e=>{
  if(e.target.id==="modal"){closeModal();return}
  const b=e.target.closest("button")||e.target.closest(".flip[data-rvshow]")||e.target.closest("tr[data-opench]"); if(!b)return;
  const d=b.dataset;
  if(d.tab){S.tab=d.tab;if(d.tab!=="reglages")S.sub=null;if(d.tab==="semaine")S.weekDay=null;commit();return}
  if(d.wday!=null){S.weekDay=+d.wday;commit();return}
  if(d.sub!=null){S.sub=d.sub||null;commit();return}
  if(d.focus!=null){timerMin=false;renderTimer();return}
  if(d.minimize!=null){timerMin=true;renderTimer();return}
  if(d.undoall!=null){if(undoSnap){S=Object.assign(defaults(),JSON.parse(undoSnap));undoSnap=null;commit();document.getElementById("toast")?.classList.remove("show")}return}
  if(d.signout!=null){onSignOut&&onSignOut();return}
  if(d.cal!=null){openCal();return}
  if(d.finish){const before=snap();const x=S.plan.sessions.find(s=>s.id===d.finish);const nd=document.getElementById("notDone").checked;x.status=nd?"partial":"done";
    const on=document.querySelector("#modal .defi:not(#end2) [data-cst].on"),c=x.chapId&&chaps().find(c=>c.id===x.chapId);
    if(c&&on){P.grade(c,on.dataset.cst,todayISO(),S);x.chapDone=c.id;if((x.kind==="new"||x.kind==="disc")&&c.status==="apprentissage"){c.next=P.addDays(todayISO(),2);c.step=1}}
    {const e2=document.getElementById("end2");if(e2&&e2.open){const c2=chaps().find(k=>k.id===document.getElementById("endChap2").value),on2=e2.querySelector("[data-cst].on");if(c2&&on2&&(!c||c2.id!==c.id)){P.grade(c2,on2.dataset.cst,todayISO(),S);x.chap2=c2.id}}}
    const newC=c&&document.getElementById("endCards")?addCards(c.id,CK.parseCards(document.getElementById("endCards").value)):0;
    x.note=nd?document.getElementById("endNote").value.trim():"";
    logDrop(x.id);const wasT0=S.timer&&S.timer.sid===x.id&&(S.timer.phase==="work"||S.timer.phase==="mini");logAdd(x,wasT0&&S.timer.total?Math.min(workOf(x.mins),Math.round(((S.timer.done||0)+(S.timer.phase==="work"?S.timer.total-(S.timer.pausedLeft??Math.max(0,S.timer.endAt-Date.now())):0))/60000)) || workOf(x.mins):workOf(x.mins));
    const wasTimer=S.timer&&S.timer.sid===x.id;
    if(wasTimer){const pm=endPause(x);S.timer=pm>0?{phase:"pause",endAt:Date.now()+pm*60000,total:pm*60000,big:pm>=P.BIG_PAUSE}:null;timerMin=false}
    closeModal();commit();toast((c&&on?`+${workOf(x.mins)} XP · revu le ${frDate(c.next)}`:`+${workOf(x.mins)} XP`)+(newC?` · +${newC} carte${newC>1?"s":""}`:""),before);return}
  if(d.diff){subj(d.diff).diff=b.dataset.d;commit();return}
  if(d.addsub!=null){const s={id:uid(),name:"",diff:"y",coef:"",manual:null,exam:false};S.subjects.push(s);commit();document.getElementById("n-"+s.id)?.focus();return}
  if(d.delsub){S.subjects=S.subjects.filter(s=>s.id!==d.delsub);commit();return}
  if(d.delc){S.constraints=S.constraints.filter(c=>c.id!==d.delc);commit();return}
  if(d.av!=null){const i=+d.av;S.avail[i]=Math.max(0,Math.min(16*60,S.avail[i]+ +d.dv));S.availExample=false;commit();return}
  if(d.exam){const s=subj(d.exam);s.exam=!s.exam;commit();return}
  if(d.master){const s=subj(d.master);s.master=!s.master;commit();return}
  if(d.vol){const V=volumes(),s=subj(d.vol);s.manual=Math.max(0,(V[s.id]?V[s.id].mins:0)+ +d.dv);commit();return}
  if(d.auto){subj(d.auto).manual=null;commit();return}
  if(d.boost){S.examBoost=Math.max(30,Math.min(300,S.examBoost+ +d.boost));commit();return}
  if(d.regen!=null){generatePlan();commit();return}
  if(d.start){const xa=S.plan.sessions.find(s=>s.id===d.start);if(xa&&xa.kind==="anki"){openReview({sid:xa.id});return}}
  if(d.start){SP.activate();const x=S.plan.sessions.find(s=>s.id===d.start);try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(err){}
    if(x.mins>=30&&x.kind!=="rappel"){openRitual(x.id);return}startTimer(x);return}
  if(d.gamehelp!=null){openGameHelp();return}
  if(d.rphone!=null){b.classList.toggle("on");b.setAttribute("aria-pressed",b.classList.contains("on"));return}
  if(d.rbreath!=null){startBreath();return}
  if(d.rbskip!=null){stopBreath(true);return}
  if(d.rgo){SP.activate();const x=S.plan.sessions.find(s=>s.id===d.rgo);if(!x)return;stopBreath();x.goal=(document.getElementById("rGoal")||{}).value?.trim()||"";closeModal();if(mkind(x.kind)==="review"&&chTest(x)&&x.chapId){if(!usePx(x)){startQcm(x.subjId,false,x.chapId);if(QZ)QZ.sess=x.id}else{PX=null;startPartiel(x.subjId,x.chapId,false);if(PX)PX.sess=x.id}return}startTimer(x);return}
  if(d.startmini!=null){const T=S.timer;if(!T||!T.segEnd)return;T.done=(T.done||0)+T.total+Math.max(0,Date.now()-T.endAt);delete T.segEnd;T.phase="mini";T.total=P.MINI*60000;T.endAt=Date.now()+T.total;commit();return}
  if(d.skipmini!=null){if(S.timer&&S.timer.phase==="mini")nextSeg();return}
  if(d.skippause!=null){S.timer=null;commit();return}
  if(d.endnow!=null){const sid=S.timer.sid;timerMin=true;renderTimer();openEnd(sid);return}
  if(d.done){openEnd(d.done);return}
  if(d.closemodal!=null){closeModal();return}
  if(d.cst){(b.closest(".defi")||b.closest(".stagebox")).querySelectorAll("[data-cst]").forEach(z=>{z.classList.toggle("on",z===b);z.setAttribute("aria-checked",z===b)});return}
  if(d.opench){openChap(d.opench);return}
  if(d.joker!=null){openJoker();return}
  if(d.crev){closeModal();openReview(d.crev==="all"?{}:{chapId:d.crev});return}
  if(d.rvnext!=null){if(RV){RV.subj=null;RV.card=null;renderReview()}return}
  if(d.rvshow!=null){if(!RV.shown){RV.shown=true;RV.animFlip=true;RV.shownAt=Date.now();renderReview()}return}
  if(d.rvans){rvAnswer(+d.rvans);return}
  if(d.rvundo!=null){const u=RV&&RV.undo.pop();if(!u)return;const i=cards().findIndex(k=>k.id===u.id);if(i>=0)cards()[i]=JSON.parse(u.card);S.cardStats=JSON.parse(u.st);RV.done=Math.max(0,RV.done-1);RV.shown=true;RV.card=u.id;save();renderReview();return}
  if(d.rvclose!=null){closeReview(!!d.fin);return}
  if(d.deck){openDeck(d.deck);return}
  if(d.cadd){const q=document.getElementById("cQ").value,a=document.getElementById("cA").value;if(!q.trim()||!a.trim()){toast("Écris la question et la réponse");return}addCards(d.cadd,[{q,a}]);commit();openDeck(d.cadd);document.getElementById("cQ")?.focus();toast("Carte ajoutée");return}
  if(d.cbulk){const n=addCards(d.cbulk,CK.parseCards(document.getElementById("cBulk").value));commit();openDeck(d.cbulk);toast(n?`+${n} carte${n>1?"s":""}`:"Aucune ligne au format « Question :: Réponse »");return}
  if(d.cedit){openCardEdit(d.cedit);return}
  if(d.csave){const k=cards().find(k=>k.id===d.csave);if(k){k.q=document.getElementById("eQ").value.trim()||k.q;k.a=document.getElementById("eA").value.trim()||k.a}commit();if(RV){closeModal();renderReview()}else openDeck(k.chapId);return}
  if(d.csusp){const k=cards().find(k=>k.id===d.csusp);if(k)k.suspended=!k.suspended;commit();if(RV){closeModal();renderReview()}else openDeck(k.chapId);return}
  if(d.cdel){const before=snap(),k=cards().find(k=>k.id===d.cdel);S.cards=cards().filter(x=>x.id!==d.cdel);commit();if(RV){closeModal();renderReview()}else if(k)openDeck(k.chapId);toast("Carte supprimée",before);return}
  if(d.tpause!=null){if(!S.timer)return;S.timer.pausedLeft=Math.max(0,S.timer.endAt-Date.now());commit();return}
  if(d.tresume!=null){SP.activate();if(!S.timer||S.timer.pausedLeft==null)return;S.timer.endAt=Date.now()+S.timer.pausedLeft;delete S.timer.pausedLeft;commit();return}
  if(d.trestart!=null){if(!S.timer)return;const before=snap();const tot=S.timer.total||PAUSE*60000;S.timer.endAt=Date.now()+tot;delete S.timer.pausedLeft;delete S.timer.rang;commit();toast("Minuteur remis à zéro",before);return}
  if(d.tadj!=null){const T=S.timer;if(!T||T.segEnd)return;const dm=(+d.tadj)*60000;
    if(T.pausedLeft!=null)T.pausedLeft=Math.max(60000,Math.min(T.total,T.pausedLeft+dm));else T.endAt=Math.max(Date.now()+60000,Math.min(Date.now()+T.total,T.endAt+dm));
    commit();return}
  if(d.tstop!=null){const before=snap();S.timer=null;timerMin=false;closeModal();commit();toast("Minuteur arrêté · la quête reste à faire",before);return}
  if(d.munext!=null){SP.next();return}
  if(d.mutoggle!=null){S.music.paused=!S.music.paused;syncMusic();save();return}
  if(d.spguide!=null){openSpotify();return}
  if(d.ankion!=null){S.anki=S.anki===false;commit();return}
  if(d.splogin!=null){const id=document.getElementById("spCid").value.trim();if(!id){toast("Colle d'abord ton Client ID");return}SP.setClientId(id);S.music=S.music||{on:true,vol:35};S.music.cid=id;save();setTimeout(()=>SP.login().catch(e=>toast(e.message)),300);return}
  if(d.spout!=null){SP.disconnect();closeModal();render();toast("Spotify déconnecté sur cet ordinateur");return}
  if(d.fbp!=null){const t=fbPrompt(d.fbp);try{navigator.clipboard.writeText(t).then(()=>toast("Prompt copié · colle-le dans L2 - révisions"),()=>prompt("Copie ce prompt :",t))}catch(e){prompt("Copie ce prompt :",t)}return}
  if(d.spcopy!=null){navigator.clipboard.writeText(SP.redirectUri()).then(()=>toast("Adresse copiée"),()=>{});return}
  if(d.muoff!=null){S.music.skip=true;syncMusic();toast("Musique coupée pour cette séance");return}
  if(d.musicon!=null){S.music=S.music||{on:true,vol:35};S.music.on=S.music.on===false;commit();openSpotify();return}
  if(d.jokerok!=null){const before=snap(),td=(new Date().getDay()+6)%7,t=todayISO();
    (S.off=S.off||[]).push(t);S.plan.sessions.forEach(x=>{if(x.day===td&&x.status==="todo")x.status="off"});
    if(S.timer)S.timer=null;closeModal();commit();toast("Joker posé · repose-toi",before);return}
  if(d.method!=null){openMethod();return}
  if(d.tutor){const c=chaps().find(c=>c.id===d.tutor);if(!c)return;const txt=tutorMsg(c,d.kind);
    const done=()=>toast("Copié · colle-le dans ton projet Claude « L2 - revisions »");
    try{navigator.clipboard.writeText(txt).then(done,()=>{prompt("Copie ce message :",txt)})}catch(e){prompt("Copie ce message :",txt)}return}
  if(d.wkbar!=null){const el=document.getElementById("wkcap");if(el)el.textContent=d.wkcap;document.querySelectorAll("[data-wkbar]").forEach(z=>z.classList.toggle("on",z===b));return}
  if(d.chmove){const A=chaps(),i=A.findIndex(c=>c.id===d.chmove),c=A[i],dir=+d.dir;
    let j=i+dir;while(j>=0&&j<A.length&&A[j].subjId!==c.subjId)j+=dir;
    if(j>=0&&j<A.length){[A[i],A[j]]=[A[j],A[i]];commit();openChap(c.id)}return}
  if(d.chk!=null){const x=S.plan&&S.plan.sessions.find(s=>s.id===d.chk);if(x){const i=+d.i;x.chk=x.chk||[];x.chk[i]=!x.chk[i];const li=b.closest(".stp");li.classList.toggle("on",x.chk[i]);b.setAttribute("aria-pressed",x.chk[i]);b.querySelector(".stp-n").textContent=x.chk[i]?"✓":i+1;save()}return}
  if(d.parts){const x=S.plan&&S.plan.sessions.find(s=>s.id===d.parts);if(x){x.parts=(x.parts||0)+1;const n=b.closest(".stp-c").querySelector("[data-partsn]");if(n)n.textContent=x.parts;save()}return}
  if(d.mapsubj){if(S.tab==="chapitres"&&S.chFilter&&S.mapSubj===d.mapsubj)S.chFilter=false;else{S.mapSubj=d.mapsubj;S.chFilter=true}commit();return}
  if(d.chall!=null){S.chFilter=false;commit();return}
  if(d.chsave){const before=snap(),c=chaps().find(c=>c.id===d.chsave),on=document.querySelector("#modal [data-cst].on");
    if(c&&on&&on.dataset.cst!==c.status){const k=on.dataset.cst;c.status=k;if(k==="pas"){c.next=null}else{c.last=todayISO();c.next=addDays(todayISO(),CST[k].d)}}
    closeModal();commit();toast(c?`Niveau : ${c.status==="pas"?"pas commencé":CST[c.status].t.toLowerCase()}`:"Enregistré",before);return}
  if(d.guess){const box=b.closest(".stagebox");box.querySelectorAll("[data-cst]").forEach(z=>z.classList.toggle("on",z.dataset.cst===d.guess));box.querySelectorAll("[data-guess]").forEach(z=>z.classList.toggle("on",z===b));return}
  if(d.addch){const inp=document.getElementById("nc-"+d.addch),n=inp.value.trim();if(!n)return;chaps().push({id:uid(),subjId:d.addch,name:n,status:"pas",last:null,next:null,revs:0});commit();toast("Chapitre ajouté");document.getElementById("nc-"+d.addch)?.focus();return}
  if(d.partiel){openPartielChoice(d.partiel);return}
  if(d.partielgo){PX=null;startPartiel(d.partielgo,d.cid||null,!!d.errs);if(PX&&d.pxsess)PX.sess=d.pxsess;else if(!PX&&d.errs&&d.pxsess&&S.plan){const x=S.plan.sessions.find(s=>s.id===d.pxsess);if(x&&x.status==="todo"){x.status="done";commit()}}return}
  if(d.pxtog&&PX&&!PX.done){const cur=PX.ans[PX.i]||"",L=d.pxtog;PX.ans[PX.i]=("abcde".split("").filter(x=>x===L?!cur.includes(x):cur.includes(x))).join("")||undefined;renderPartiel();return}
  if(d.pxans&&PX&&!PX.done){const q0=PX.qs[PX.i];if(q0.v!==undefined&&PX.ans[PX.i])return;PX.ans[PX.i]=d.pxans;renderPartiel();return}
  if(b.hasAttribute("data-pxnext")&&PX){PX.i++;renderPartiel();return}
  if(b.hasAttribute("data-pxprev")&&PX){PX.i=Math.max(0,PX.i-1);renderPartiel();return}
  if(b.hasAttribute("data-pxsubmit")&&PX){const left=PX.qs.length-PX.ans.filter(Boolean).length;if(left&&(!b.dataset.sure||Date.now()-b.dataset.sure<1200)){if(!b.dataset.sure){b.dataset.sure=Date.now();b.classList.add("danger");b.textContent=`⚠️ ${left} questions sans réponse · appuie de nouveau pour rendre quand même`;setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.classList.remove("danger");b.textContent="Rendre ma copie maintenant"}},5000)}return}PX.done=true;pxFinish();renderPartiel();return}
  if(b.hasAttribute("data-pxapply")&&PX){pxApply();return}
  if(b.hasAttribute("data-pxcards")&&PX){pxCards();return}
  if(d.pxredo){const c=PX&&PX.cid,e=PX&&PX.errs;PX=null;startPartiel(d.pxredo,c,e);return}
  if(d.light){openLight(d.light);return}
  if(d.lightqcm){const x=S.plan.sessions.find(s=>s.id===d.lightqcm);if(x){lightConvert(x,{lite:"app",chapId:null});commit();startQcm(x.subjId,true);QZ.sess=x.id}return}
  if(d.lightquiz){const x=S.plan.sessions.find(s=>s.id===d.lightquiz);if(x){lightConvert(x,{lite:"tuteur",chapId:d.ch});closeModal();commit();toast("Séance remplacée par un quiz de 25 min")}return}
  if(d.lightcards){const x=S.plan.sessions.find(s=>s.id===d.lightcards);if(x){const sj=x.subjId;lightConvert(x,{lite:"cartes",chapId:null,mins:25});commit();RV=null;openReview({sid:x.id});RV.filter=k=>k.subjId===sj;renderReview()}return}
  if(d.qcm){if(d.qzsess){startQcm(d.qcm,false,d.qzcid||undefined);if(QZ)QZ.sess=d.qzsess}else openQcmChoice(d.qcm);return}
  if(d.qcmgo){startQcm(d.qcmgo,true,d.cid||null);return}
  if(d.qzans!=null&&QZ){if(QZ.ans[QZ.i]==null){QZ.ans[QZ.i]=+d.qzans;renderQcm()}return}
  if(b.hasAttribute("data-qznext")&&QZ){if(QZ.i+1<QZ.qs.length)QZ.i++;else{QZ.done=true;qcmSessDone();qcmErrs();qcmAuto()}renderQcm();return}
  if(b.hasAttribute("data-qzstop")&&QZ){QZ.done=true;qcmSessDone();qcmErrs();qcmAuto();renderQcm();return}
  if(b.hasAttribute("data-qzapply")&&QZ){qcmApply();return}
  if(b.hasAttribute("data-qzcards")&&QZ){qcmCards();return}
  if(d.qzredo){startQcm(d.qzredo,true,QZ&&QZ.cid);return}
  if(d.hold){const c=chaps().find(c=>c.id===d.hold);if(c){c.hold=!c.hold;if(S.plan){S.plan.sessions=S.plan.sessions.filter(x=>!(c.hold&&x.chapId===c.id&&x.status==="todo"));S.plan.lockedDay=null}closeModal();commit();toast(c.hold?"Mis de côté : il ne sera plus planifié":"Remis au programme")}return}
  if(d.delch){const before=snap(),c=chaps().find(c=>c.id===d.delch);S.chapters=chaps().filter(c=>c.id!==d.delch);if(!document.getElementById("modal").hidden)closeModal();commit();toast("Chapitre supprimé",before);return}
  if(d.skip){openSkip(d.skip);return}
  if(d.skipok){const before=snap();const x=S.plan.sessions.find(s=>s.id===d.skipok);x.status="skipped";x.note=document.getElementById("skNote").value.trim();if(S.timer&&S.timer.sid===x.id)S.timer=null;closeModal();commit();toast("Noté : pas fait",before);return}
  if(d.skipswap){const before=snap();const x=S.plan.sessions.find(s=>s.id===d.skipswap);const sj=document.getElementById("skSubj").value,cid=document.getElementById("skChap").value;
    const on=document.querySelector("#modal .skip-alt [data-cst].on");
    x.origSubjId=x.origSubjId||x.subjId;x.subjId=sj;x.status="done";x.note="à la place de "+subj(x.origSubjId).name;
    const c=cid&&chaps().find(c=>c.id===cid);
    if(c){x.chapId=c.id;if(on){const k=on.dataset.cst,dt=addDays(S.plan.weekStart||mondayISO(),x.day),base=dt<todayISO()?dt:todayISO();P.grade(c,k,base,S)}}
    logDrop(x.id);logAdd(x,workOf(x.mins));
    if(S.timer&&S.timer.sid===x.id)S.timer=null;closeModal();commit();toast("Enregistré",before);return}
  if(d.undo){const before=snap();const x=S.plan.sessions.find(s=>s.id===d.undo);if(x.status==="off"){const t=todayISO();S.off=(S.off||[]).filter(z=>z!==t);S.plan.sessions.forEach(y=>{if(y.day===x.day&&y.status==="off")y.status="todo"})}x.status="todo";logDrop(x.id);commit();toast("Quête remise à faire",before);return}
  if(d.fin){const x=S.plan.sessions.find(s=>s.id===d.sid);x.status=d.fin;
    const on=document.querySelector("#modal [data-cst].on"),c=x.chapId&&chaps().find(c=>c.id===x.chapId);
    if(c&&on){P.grade(c,on.dataset.cst,todayISO(),S);x.chapDone=c.id;if((x.kind==="new"||x.kind==="disc")&&c.status==="apprentissage"){c.next=P.addDays(todayISO(),2);c.step=1}}x.note=document.getElementById("endNote").value.trim();S.timer=S.timer&&S.timer.sid===x.id?(()=>{const pm=endPause(x);return pm>0?{phase:"pause",endAt:Date.now()+pm*60000,total:pm*60000,big:pm>=P.BIG_PAUSE}:null})():S.timer;document.getElementById("modal").hidden=true;commit();return}
  if(d.extra){const x=S.plan.sessions.find(s=>s.id===d.extra);const day=+document.getElementById("rd-"+x.id).value,m=+document.getElementById("rm-"+x.id).value;S.plan.sessions.push({id:uid(),subjId:x.subjId,mins:m,day,status:"todo",note:"",extra:true});x.status="done";x.note=(x.note?x.note+" · ":"")+"rattrapage prévu "+DAYS[day];commit();return}
  if(d.newweek!=null){S.timer=null;generatePlan(true);S.tab="today";commit();return}
});
document.addEventListener("input",e=>{
  const t=e.target,d=t.dataset;
  if(d.name){subj(d.name).name=t.value;commit(false);return}
  if(d.coef){subj(d.coef).coef=t.value===""?"":Number(t.value);commit(false);return}
  if(d.notion){subj(d.notion).notion=t.value.trim();commit(false);return}
  if(d.spplaylist!=null){S.music=S.music||{on:true,vol:35};S.music.playlist=t.value.trim();SP.restart();commit(false);return}
});
document.addEventListener("change",e=>{
  const t=e.target,d=t.dataset;
  if(d.listed){S.listed[d.listed]=t.checked;commit(false);return}
  if(t.id==="notDone"){const n=document.getElementById("endNote");n.hidden=!t.checked;if(t.checked)n.focus();return}
  if(d.sksubj!=null){document.getElementById("skChap").innerHTML=chapOpts(t.value);return}
  if(d.daystart!=null){if(t.value){S.dayStart=t.value;commit()}return}
  if(d.examstart!=null){if(t.value){S.examStart=t.value;commit()}return}
  if(d.coursesend!=null){if(t.value){S.coursesEnd=t.value;if(S.plan)S.plan.lockedDay=null;commit()}return}
  if(d.cstat){const c=chaps().find(c=>c.id===d.cstat);c.status=t.value;if(t.value==="pas"){c.next=null}else{c.last=todayISO();c.next=addDays(todayISO(),CST[t.value].d)}(S.openCh=S.openCh||{})[c.subjId]=true;commit();return}
});
document.addEventListener("submit",e=>{
  if(e.target.id!=="addC")return; e.preventDefault();
  const s=document.getElementById("cStart").value,en=document.getElementById("cEnd").value;
  if(!s||!en||toMin(en)<=toMin(s))return;
  S.constraints.push({id:uid(),day:+document.getElementById("cDay").value,type:document.getElementById("cType").value,start:s,end:en,label:document.getElementById("cLabel").value.trim()});
  commit();
});
document.addEventListener("toggle",e=>{const t=e.target;if(t.classList&&t.classList.contains("chs")){(S.openCh=S.openCh||{})[t.id.slice(2)]=t.open;save()}},true);
document.addEventListener("keydown",e=>{
  if(RV&&!document.getElementById("review").hidden&&document.getElementById("modal").hidden&&!/INPUT|TEXTAREA/.test((e.target.tagName||""))){
    if((e.key===" "||e.key==="Enter")&&document.querySelector("#review [data-rvnext]")){e.preventDefault();RV.subj=null;RV.card=null;renderReview();return}
    if(e.key===" "||e.key==="Enter"){e.preventDefault();if(!RV.shown){RV.shown=true;RV.animFlip=true;RV.shownAt=Date.now();renderReview()}else rvAnswer(3);return}
    if(RV.shown&&/^[1-4]$/.test(e.key)){e.preventDefault();rvAnswer(+e.key);return}
    if(e.key==="z"||e.key==="Z"){document.querySelector("[data-rvundo]")?.click();return}
    if(e.key==="Escape"){closeReview(false);return}
  }if(e.key==="Enter"&&e.target.id&&e.target.id.startsWith("nc-")){e.preventDefault();document.querySelector(`[data-addch="${e.target.id.slice(3)}"]`)?.click();return}if(e.key==="Escape"){if(!document.getElementById("modal").hidden)closeModal();else if(S.timer&&!timerMin){timerMin=true;renderTimer()}}});


/* ---------- calendrier (abonnement .ics) ---------- */
function openSpotify(){
  const m=document.getElementById("modal"), on=SP.connected(), cid=SP.clientId()||(S.music&&S.music.cid)||"", ru=SP.redirectUri();
  m.innerHTML=`<div class="sheet game" role="dialog" aria-modal="true" aria-labelledby="spT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">MUSIQUE · ORDINATEUR</p><h2 id="spT" class="mega small">SPOTIFY</h2>
    ${on?`<p>Connecté. Ta playlist démarre quand tu lances une quête et se coupe pendant les pauses.</p>
      <button class="setrow" data-musicon><span><b>Musique pendant le travail</b><small>${(S.music&&S.music.on===false)?"désactivée":"activée"}</small></span><span class="sw ${(S.music&&S.music.on===false)?"":"on"}" aria-hidden="true"><i></i></span></button>
      <label class="setrow col" for="spPl"><span><b>Ta playlist</b><small>Colle le lien d'une playlist Spotify (Partager › Copier le lien). Vide = une playlist « jazz instrumental » trouvée pour toi.</small></span><input id="spPl" data-spplaylist value="${esc((S.music&&S.music.playlist)||"")}" placeholder="https://open.spotify.com/playlist/…"></label>
      <button class="btn ghost danger" data-spout>Déconnecter Spotify</button>`
    :`<ol class="steps-sp">
      <li>Ouvre <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a> et connecte-toi avec ton compte Spotify.</li>
      <li>Clique <b>Create app</b>. Nom : <i>Révisions</i>. Description : <i>Musique pendant mes révisions</i>.</li>
      <li>Dans <b>Redirect URIs</b>, colle cette adresse puis clique <b>Add</b> :<div class="copyrow"><code>${esc(ru)}</code><button class="btn" data-spcopy>Copier</button></div></li>
      <li>Coche <b>Web API</b> et <b>Web Playback SDK</b>, accepte les conditions, puis <b>Save</b>.</li>
      <li>Dans l'app créée : <b>Settings</b> › copie le <b>Client ID</b> et colle-le ici :<input id="spCid" value="${esc(cid)}" placeholder="Client ID (32 caractères)" autocomplete="off"></li>
      <li>Si Spotify refuse la connexion : onglet <b>User Management</b> › ajoute ton nom et l'e-mail de ton compte Spotify.</li>
    </ol>
    <div class="sheet-acts"><button class="btn primary big" data-splogin>SE CONNECTER À SPOTIFY</button></div>`}
  </div>`;
  m.hidden=false;
}
function openCal(){
  const m=document.getElementById("modal");
  const web=icsUrl.replace(/^https?:/,"webcal:");
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="calT"><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <h2 id="calT">Mon planning dans le calendrier</h2>
    <p class="muted">Abonne ton calendrier à ce lien une seule fois : tes créneaux s'y affichent tout seuls et se mettent à jour. Les jours à venir sont marqués « prévu » tant qu'ils ne sont pas figés.</p>
    <a class="btn primary" href="${esc(web)}" style="text-align:center;text-decoration:none">Ajouter à mon calendrier</a>
    <label for="icsUrl" class="muted" style="font-size:.85rem">Ou copie le lien (iPhone : Réglages › Calendrier › Comptes › Ajouter un compte › Autre › Ajouter un calendrier avec abonnement)</label>
    <input id="icsUrl" readonly value="${esc(icsUrl)}" style="font-size:.85rem">
    <div class="row-actions"><button class="btn" id="copyIcs">Copier le lien</button><button class="btn ghost" data-closemodal>Fermer</button></div>
    <p class="muted" style="font-size:.8rem">Garde ce lien pour toi : toute personne qui l'a peut voir ton planning.</p>
  </div>`;
  m.hidden=false;
  document.getElementById("copyIcs").addEventListener("click",async()=>{const i=document.getElementById("icsUrl");try{await navigator.clipboard.writeText(icsUrl);document.getElementById("copyIcs").textContent="Copié ✓"}catch(e){i.select()}});
}
document.getElementById("calBtn")?.addEventListener("click",openCal);

setInterval(()=>{if(document.visibilityState==="visible"&&document.getElementById("modal").hidden&&!(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))&&(S.tab==="today"||S.tab==="semaine"))render()},60000);
/* nouvelles règles de révision (rappel J+1, escalier J+3/J+7/J+15/mois, Anki) : mise à niveau unique */
if((S.rulesV||0)<2){
  chaps().forEach(c=>{const h=(c.hist||[]).slice().sort();if(c.step==null)c.step=Math.max(0,Math.min(5,h.length-1));
    if(h.length===1&&c.status!=="pas"&&c.status!=="decouverte"){const r=addDays(h[0],1);c.rappel=true;if(!c.next||c.next>r)c.next=r}});
  if(S.plan)S.plan.lockedDay=null;
  S.rulesV=2;save();
}
/* rappels trop anciens (> 7 jours) : remplacés par une séance pour réapprendre ; on recalcule la journée une fois */
if((S.rulesV||0)<3){if(S.plan){S.plan.lockedDay=null;const t=S.timer&&S.plan.sessions.find(x=>x.id===S.timer.sid);if(t&&t.kind==="rappel"&&t.status==="todo")S.timer=null}S.rulesV=3;save()}
/* corrections ponctuelles demandées à Claude (une seule fois) */
if(isOwner){const done=S.patched||(S.patched={});let ch=false;for(const p of PATCHES){if(done[p.id])continue;try{p.run(S)}catch(e){}done[p.id]=1;ch=true}if(ch)save()}
/* cartes préparées par Claude : ajoutées une seule fois (une carte supprimée ne revient pas) */
if(isOwner){const seen=S.cardInbox||(S.cardInbox={});let n=0,ch=false;
  for(const id of REMOVE){if(seen["-"+id])continue;seen["-"+id]=1;ch=true;S.cards=cards().filter(k=>k.id!==id)}
  for(const x of INBOX){if(seen[x.id])continue;const c=chaps().find(k=>k.id===x.chapId);if(!c)continue;seen[x.id]=1;ch=true;
    if(cards().some(k=>k.id===x.id||k.q===x.q))continue;cards().push({...CK.newCard(x.chapId,c.subjId,x.q,x.a),id:x.id});n++}
  if(ch)save();if(n)setTimeout(()=>toast(`+${n} carte${n>1?"s":""} préparée${n>1?"s":""} pour toi`),600);
}
/* Spotify : on prépare le lecteur dès l'ouverture sur ordinateur (pour qu'il puisse jouer au clic sur JOUER) */
if(SP.connected()&&wide()&&!(S.music&&S.music.on===false))SP.init(((S.music&&S.music.vol)??35)/100).catch(e=>{spErr=e.message});
if(!SP.clientId()&&S.music&&S.music.cid)SP.setClientId(S.music.cid);
/* au démarrage : succès déjà mérités débloqués sans fête, puis affichage */
try{const had=JSON.stringify([S.ach,S.lvlSeen,S.log&&S.log.length]);checkGame();celebQ=[];if(JSON.stringify([S.ach,S.lvlSeen,S.log&&S.log.length])!==had)save()}catch(e){}
render();

}
