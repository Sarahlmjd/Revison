// Interface de l'appli (reprise de la version Claude), branchée sur Supabase par la page.
import * as P from "./planner";
import { merge3, stable } from "./merge";
import * as SP from "./spotify";
import * as CK from "./cards";
import { INBOX, REMOVE } from "./card-inbox";
import { PATCHES } from "./patches";
import { QCM, QCM_SIZE } from "./qcm";
import { REDAC } from "./redac";
import { FRISES } from "./frises";
import { GUIDES } from "./guides";
import { PARTIELS, AB_CHOICES, VF_CHOICES, abKey } from "./partiels";

let started = false;

/**
 * Démarre l'appli dans la page.
 * @param {{initial: object|null, store: {load: () => Promise<object|null>, save: (s: object) => Promise<void>}, icsUrl: string}} opts
 */
export function startApp({ initial, initialAt, store, icsUrl, onSignOut, isOwner = true }) {
  if (started) return;
  started = true;

const TABS=[{k:"today",t:"Quêtes",i:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>'},{k:"semaine",t:"Semaine",i:'<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4"/>'},{k:"chapitres",t:"Chapitres",i:'<path d="M5 4.5h10.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10.5"/>'},{k:"examen",t:"Examens",i:'<path d="M3 9.5L12 5l9 4.5-9 4.5zM7 12v4.2c1.4 1.2 3.1 1.8 5 1.8s3.6-.6 5-1.8V12"/>'},{k:"reglages",t:"Plus",i:'<circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/>'}];
const INPLUS=["cartes","bilan"]; // écrans rangés dans « Plus »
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
function setSave(t){saveTxt=t;document.documentElement.classList.toggle("offline",/connexion/.test(t));for(const id of ["saveState","saveState2"]){const el=document.getElementById(id);if(el)el.textContent=id==="saveState2"?"Synchronisation : "+t:t}}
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
const SHORT={decouverte:"pas fini ou pas compris",arevoir:"moins de 60 % retrouvé",apprentissage:"60 à 80 % retrouvé",maitrise:"80 % ou plus"};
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
const mkind=k=>k==="err"||k==="blanc"||k==="redac"||k==="guide"?k:k==="exo"?"exo":k==="disc"||k==="relearn"||k==="new"?"disc":k==="rappel"?"rappel":k==="anki"?"anki":"review";
const pxItems=x=>{const P0=PARTIELS[x.subjId];return P0?P0.items.filter(q=>q.cid===x.chapId).length:0};
const usePx=x=>{const n=QCM[x.chapId]?QCM[x.chapId].length:0,np=pxItems(x);if(!np)return false;if(!n)return true;const c=chaps().find(k=>k.id===x.chapId);return !!c&&c.status==="maitrise"}; // QCM d'abord (compréhension) ; une fois validé, entraînement au format partiel
const chTest=(x,cls)=>{if(!x||!x.chapId)return "";const n=QCM[x.chapId]?QCM[x.chapId].length:0,np=pxItems(x);if(!cls)return n||np;
  if(n&&!usePx(x))return `<button class="btn ${cls}" data-qcm="${x.subjId}" data-qzsess="${x.id}" data-qzcid="${x.chapId}">QCM DU CHAPITRE · ${n} QUESTIONS</button>`;
  return `<button class="btn ${cls}" data-partielgo="${x.subjId}" data-cid="${x.chapId}" data-pxsess="${x.id}">PARTIEL DU CHAPITRE · ${(([a,b])=>`${a}/${b} VUES`)(covN(x.subjId,x.chapId))}</button>`};
// secondes par question, d'après le format (pour annoncer une durée réaliste)
const SPQ={ab:25,vf:14,neuro:25,multi:45};
// une séance de dev ne dépasse pas 36 questions : la suite passe à la séance suivante, annales et questions du prof d'abord
const pxCap=P0=>P0.fmt==="ab"?36:40; // 40 au plus par séance : le reste (questions jamais vues d'abord) passe à la séance suivante
// chapitre dont toutes les questions sont déjà passées : 40 au plus, dont la moitié sur les notions ratées
const REVU=40;
function pxCount(sid,cid){const P0=PARTIELS[sid];if(!P0)return {n:0,neuf:0};const z=seenOf(),H=P0.items.filter(q=>q.cid===cid),Q=QCM[cid]||[],stp=P0.fmt==="multi"?5:P0.fmt==="ab"?2:1,ok=Q.length>=(stp===5?5:4);
  const hu=H.filter(q=>!z[qKey(q)]).length,gu=ok?Math.ceil(Q.filter(it=>!z[qKey(qcmVf(cid,it)[0])]).length/stp):0;
  const cap=pxCap(P0);return hu+gu?{n:Math.min(cap,hu+gu),neuf:true}:{n:Math.min(cap,REVU,H.length+(ok?Math.ceil(Q.length/stp):0)),neuf:false}}
/* RYTHME RÉEL : temps passé par question (correction comprise), mesuré à chaque QCM et partiel.
   S.pace = { "qcm": [s…], "qcm:matière": […], "px:matière": […] } ; les pauses (téléphone posé) ne comptent pas. */
const PACE_MIN=12,PACE_KEEP=120,QSEC=13;
const paceDef=k=>{if(k.startsWith("qcm"))return QSEC;const sid=k.slice(3);return (SPQ[(PARTIELS[sid]||{}).fmt]||20)*(sid==="tn4wiv2"?2:1)};
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
function paceOf(k){const A=S.pace||{},own=A[k]||[],d=paceDef(k);if(own.length>=PACE_MIN)return avg(own);
  if(k.startsWith("qcm:")&&(A.qcm||[]).length>=PACE_MIN)return avg(A.qcm);
  // pas encore assez de mesures dans cette matière : on applique sa vitesse générale
  let r=0,e=0,n=0;Object.entries(A).forEach(([q,l])=>{if(q.startsWith("qcm:"))return;l.forEach(v=>{r+=v;e+=paceDef(q);n++})});
  return n>=PACE_MIN?d*Math.max(.25,Math.min(2,r/e)):d}
let qT=null;
const qSee=run=>{if(!qT||qT.run!==run||qT.i!==run.i)qT={run,i:run.i,t:Date.now()}};
function qLeave(run,ok){if(!qT||qT.run!==run||qT.i!==run.i)return;const s=(Date.now()-qT.t)/1000;qT=null;const D=run.td=run.td||{};if(!ok||D[run.i]!=null)return;if(s>=.8&&s<=(run.sid==="tn4wiv2"?420:150))D[run.i]=Math.round(s*10)/10}
function paceAdd(k,run){const L=Object.values(run.td||{});run.td={};if(!L.length)return;runAdd(L.reduce((a,v)=>a+v,0)/60);S.pace=S.pace||{};(k.startsWith("qcm")?["qcm",k]:[k]).forEach(q=>S.pace[q]=[...(S.pace[q]||[]),...L].slice(-PACE_KEEP));save()}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&qT)qT.t=-1e12;else if(qT&&qT.t<0)qT=null});
const pxMin=(sid,n)=>Math.max(1,Math.ceil(n*paceOf("px:"+sid)/60));
const qcmMin=(sid,n)=>Math.max(1,Math.ceil(n*paceOf("qcm:"+sid)/60));
const isTest=x=>mkind(x.kind)==="review"&&!!chTest(x)&&x.lite!=="app";
// stats : un chapitre pas encore compris se travaille par le cours, puis les exercices du TD
// stats : le cours, puis le TD avec le cours, puis le TD seule (x.part : "td" ou "seule")
const PARTS={td:"TD avec le cours",seule:"TD refait seule"};
const isExo=x=>x.kind==="exo"||(mkind(x.kind)==="disc"&&!!(subj(x.subjId)||{}).exo);
const exoDisc=x=>{const c=x&&x.kind==="exo"&&!x.part&&chaps().find(c=>c.id===x.chapId);return !!c&&(c.status==="pas"||c.status==="decouverte")};
const methOf=x=>x.part&&METHOD["exo_"+x.part]?METHOD["exo_"+x.part]:exoDisc(x)?METHOD.exod:METHOD[mkind(x.kind)];
// cours vu il y a longtemps : on le relit avant de s'entraîner
const oldDays=x=>{const c=x.chapId&&isTest(x)&&chaps().find(c=>c.id===x.chapId);return c&&c.last?P.dayGap(c.last,todayISO()):0};
function qInfo(x){const k=mkind(x.kind),c=x.chapId&&chaps().find(c=>c.id===x.chapId),qn=n=>`${n} question${n>1?"s":""}`;
  if(x.kind==="anki")return {i:"🃏",t:"Cartes",m:x.mins};
  if(x.lite==="app")return {i:"✅",t:"QCM bilan",m:qcmMin(x.subjId,30),q:"30 questions"};
  if(x.kind==="err"){const n=errDue(x.subjId).length;return {i:"🔁",t:"Mes erreurs",m:n?pxMin(x.subjId,n):x.mins,q:n?qn(n):""}}
  if(x.kind==="blanc"){const P0=PARTIELS[x.subjId];return {i:"🎯",t:"Partiel blanc complet",m:P0?pxMin(x.subjId,P0.n):x.mins,q:P0?qn(P0.n):""}}
  if(x.kind==="redac")return {i:"✍️",t:"Partie rédigée",m:x.mins};
  if(x.kind==="guide"){const n=gdTodo(x.chapId).length;return {i:"🪜",t:"Pas à pas",m:Math.max(2,n*2),q:`${n} type${n>1?"s":""} de questions`}}
  if(isTest(x)){if(usePx(x)){const n=pxCount(x.subjId,x.chapId).n;return {i:"🎯",t:"Entraînement partiel",m:pxMin(x.subjId,n),q:qn(n)}}const n=QCM[x.chapId].length;return {i:"✅",t:"QCM",m:qcmMin(x.subjId,n),q:qn(n)}}
  if(k==="disc")return {i:"📖",t:c&&c.status==="decouverte"?"Suite du cours":"Nouveau cours",m:workOf(x.mins)};
  if(k==="rappel")return {i:"📝",t:"Feuille blanche",m:10};
  if(k==="exo"&&PARTS[x.part])return {i:"🧮",t:PARTS[x.part],m:workOf(x.mins),q:x.note||""};
  if(k==="exo")return exoDisc(x)?{i:"📖",t:"Cours et exercices du TD",m:workOf(x.mins)}:{i:"🧮",t:"Exercices",m:workOf(x.mins)};
  return {i:"✅",t:"Révision",m:workOf(x.mins)}}
// attributs du bouton qui lance une quête
const isNext=(L,i)=>mkind(L[i].x.kind)==="disc"&&L.slice(0,i).some(o=>o.x.chapId===L[i].x.chapId&&mkind(o.x.kind)==="disc"&&o.x.status==="todo");
// parties rédigées : la 1re séance prévue ouvre l'exercice 1, la 2e l'exercice 2…
const redacI=x=>{const L=REDAC[x.subjId]||[],F=S.fixed||{},d=S.plan?addDays(S.plan.weekStart,x.day):"",ds=Object.keys(F).sort().filter(k=>F[k].some(f=>f[0]==="redac"&&f[1]===x.subjId));return Math.min(L.length-1,Math.max(0,ds.indexOf(d)))};
const redacT=x=>{const e=(REDAC[x.subjId]||[])[redacI(x)];return e?e.title.replace(/ \(.*\)$/,""):""};
const goAttr=x=>x.lite==="app"?`data-qcm="${x.subjId}" data-qzsess="${x.id}"`:x.kind==="err"?`data-partielgo="${x.subjId}" data-errs="1" data-pxsess="${x.id}"`:x.kind==="blanc"?`data-partielgo="${x.subjId}" data-pxsess="${x.id}"`:isTest(x)?(usePx(x)?`data-partielgo="${x.subjId}" data-cid="${x.chapId}" data-pxsess="${x.id}"`:`data-qcm="${x.subjId}" data-qzsess="${x.id}" data-qzcid="${x.chapId}"`):x.kind==="guide"?`data-guide="${x.chapId}" data-gdsess="${x.id}"`:x.kind==="redac"?`data-redac="${x.subjId}" data-rdi="${redacI(x)}"`:`data-start="${x.id}"`;
const ICO={go:'<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M8 5.5v13l10-6.5z" fill="currentColor"/></svg>',ok:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',no:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',undo:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
// une ligne de quête, identique dans « Quêtes » et « Semaine » : ce que c'est, la matière, la durée, puis le chapitre en entier
function questRow(x,o={}){const s=subj(x.subjId),c=x.chapId&&chaps().find(c=>c.id===x.chapId),I=qInfo(x),todo=x.status==="todo",c2=x.chap2&&chaps().find(k=>k.id===x.chap2);
  const st={done:"fait",partial:"pas fini",skipped:"pas fait",off:"joker"}[x.status]||(o.past?"fait ou pas fait ?":"");
  const b=(cls,at,lb,ic)=>`<button class="ic ${cls}" ${at} aria-label="${lb} : ${esc(I.t)} ${esc(c?c.name:s.name)}" title="${lb}">${ic}</button>`;
  return `<div class="qr ${x.status} ${todo&&o.past?"ask":""}" style="--sc:${scol(x.subjId)}"><div class="qr-m"${o.pick&&todo?` data-pick="${x.id}" role="button" tabindex="0"`:""}><small class="qr-1">${o.pick?`<span class="qr-s">${esc(short(s.name))}</span>`:`<span class="qr-k">${I.i} ${o.again?"Suite du cours":I.t}</span>`}${todo?` · ${I.m} min`:""}</small><b>${esc(c?c.name:x.kind==="anki"?"Cartes du jour":x.kind==="redac"&&redacT(x)||s.name)}${c2?" + "+esc(c2.name):""}</b>${o.pick?(famOf(x)===0&&(o.again||I.t!=="Nouveau cours")||["err","blanc"].includes(x.kind)?`<small>${o.again?"Suite du cours":I.t}</small>`:""):c||st?`<small>${c?`<span class="qr-s">${esc(short(s.name))}</span>`:""}${st?`<span class="qr-st">${c?"· ":""}${st}</span>`:""}</small>`:""}</div>
    <div class="qr-a">${todo?`${o.past?b("",`data-skip="${x.id}"`,"Pas fait",ICO.no):""}${o.go?b("go",goAttr(x),"Commencer",ICO.go):""}${b("",`data-done="${x.id}"`,"Marquer comme fait",ICO.ok)}`:b("",`data-undo="${x.id}"`,"Remettre à faire",ICO.undo)}</div></div>`}
const KLBL={guide:"🪜 Pas à pas · ",blanc:"🎯 Partiel blanc complet · ",redac:"✍️ Partie rédigée · ",err:"🔁 Erreurs · ",px:"🎯 Entraînement · ",disc:"📖 Découverte · ",review:"✅ QCM · ",rappel:"📝 Feuille blanche · ",exo:"🧮 Exercices · ",anki:"🃏 Cartes · "};
const METHOD={
  disc:{t:"Nouveau cours (50 min)",steps:[
    ["Lecture active · 35 min","Ta page Notion, partie par partie. Après chaque partie : ferme, redis l'essentiel de tête en 1 min, vérifie."],
    ["Feuille blanche · 10 min","De tête : le plan et les notions clés. Puis compare avec Notion et complète en rouge ce qui manquait."],
    ["Fin","Appuie sur « J'ai fini », puis dis si le chapitre est terminé ou s'il reste une partie."]]},
  rappel:{t:"Rappel (10 min)",steps:[
    ["Feuille blanche","Le plan du chapitre et ce dont tu te souviens, de tête."],
    ["Compare","Avec Notion : relis seulement ce qui manque."]]},
  review:{t:"Vérification",steps:[
    ["Réponds sans relire avant","C'est l'effort de te souvenir qui fait retenir."],
    ["Relis seulement les points ratés","Dans Notion, puis réexplique-les avec tes mots."]]},
  exo:{t:"Exercices (1 h)",steps:[
    ["Le cours · 10 min","Relis le CM de ce TD : méthode et formules. Recopie les formules sur ta fiche « formules stats »."],
    ["Exercices · 40 min","Refais les exercices du TD sans le corrigé. Bloquée plus de 5 min : regarde seulement l'étape qui bloque, puis continue seule."],
    ["Correction · 10 min","Compare avec le corrigé. Pour chaque erreur, note sur ta fiche l'étape ratée, puis dis où tu en es."]]},
  exo_td:{t:"TD avec le cours (50 min)",steps:[
    ["Un ou deux exercices, pas plus","Garde le cours et le formulaire ouverts. Pour chaque question, dis d'abord quelle méthode il faut, puis calcule."],
    ["Bloquée plus de 5 min","Regarde seulement l'étape qui bloque dans le corrigé, puis continue."],
    ["Fin","Note sur ta fiche les étapes où tu as eu besoin d'aide. Tu les referas seule une autre fois."]]},
  exo_seule:{t:"TD refait seule",steps:[
    ["Les mêmes exercices, cours fermé","Seulement la calculatrice et le formulaire, comme à l'examen."],
    ["Corrige à la fin","Refais uniquement les étapes ratées. Inutile de recommencer ce qui est juste."]]},
  exod:{t:"Cours puis exercices du TD (50 min)",steps:[
    ["Le cours · 25 min","Relis le CM comme si tu le découvrais, partie par partie. Après chaque partie, redis la méthode et la formule avec tes mots."],
    ["Exercices du TD · 20 min","Fais les plus simples d'abord. Bloquée ? Regarde l'étape dans le corrigé, puis refais-la seule."],
    ["Fin","Tu n'as pas fini les exercices : garde le chapitre en « à comprendre », il revient demain."]]},
  anki:{t:"Cartes du jour (20 min max)",steps:[
    ["Une matière à la fois","Finis les cartes d'une matière avant la suivante."],
    ["Sois honnête","« À revoir » si tu hésites : la carte reviendra vite."]]},
};
function methodList(kind,cls,m=METHOD[mkind(kind)]){if(!m)return "";return `<ol class="method ${cls||""}">${m.steps.map(([t,d])=>`<li><b>${esc(t)}</b> · ${esc(d)}</li>`).join("")}</ol>`}
// étapes à cocher pendant la séance (gardées dans la séance : x.chk, x.parts)
function stepList(x){const m=methOf(x),ck=x.chk||[];
  return `<ol class="steps" aria-label="Étapes de la séance">${m.steps.map(([t,d,cnt],i)=>`<li class="stp ${ck[i]?"on":""}"><button class="stp-b" data-chk="${x.id}" data-i="${i}" aria-pressed="${!!ck[i]}" aria-label="${esc(t)} : fait"><span class="stp-n">${ck[i]?"✓":i+1}</span></button><div class="stp-t"><b>${esc(t)}</b><small>${esc(d)}</small>${cnt?`<span class="stp-c"><span data-partsn>${x.parts||0}</span> partie(s) faite(s)<button class="stp-plus" data-parts="${x.id}" aria-label="Une partie de plus">+1</button></span>`:""}</div></li>`).join("")}</ol>`}
function openMethod(){
  const m=document.getElementById("modal");
  m.innerHTML=`<div class="sheet game" role="dialog" aria-modal="true" aria-labelledby="mtT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">TA MÉTHODE</p><h2 id="mtT" class="mega small">LE PARCOURS D'UN CHAPITRE</h2>
    <div class="mt-flow"><span>Découvrir</span><i>→</i><span>Feuille blanche</span><i>→</i><span>QCM</span><i>→</i><span>Partiel</span></div>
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
4. Dis-moi quelle étape cocher : À consolider = moins de 60 % ; En cours = 60 à 80 % ; Acquis = 80 % ou plus (l'essentiel est su : on passe à la suite).
5. Crée des cartes uniquement sur ce que j'ai oublié ou mal dit, ${fmt}. Si une carte existe déjà sur ce point, ne la refais pas.`;
  return `Quiz de consolidation : ${head}
1. Fais-moi un quiz QCM de 10 questions sur tout le chapitre (pièges classiques de QCM), une question à la fois, 4 propositions, attends ma réponse et corrige en une phrase.
2. À la fin : mon score, et la liste des points ratés avec l'explication courte.
3. Dis-moi quelle étape cocher : À consolider = moins de 6/10 ; En cours = 6 ou 7/10 ; Acquis = 8/10 ou plus.
4. Crée des cartes uniquement sur mes erreurs (ne refais pas celles qui existent sans doute déjà), ${fmt}.`;
}
function tutorMsgOld(c){
  const st=c.status==="pas"?"pas encore commencé":CST[c.status].t;
  return `Défi feuille blanche : ${subj(c.subjId).name} · ${c.name}
Étape actuelle dans mon appli : ${st}.
1. Demande-moi d'écrire de mémoire tout ce que je sais sur ce chapitre, sans regarder le cours.
2. Compare avec le cours (les diapos du prof font référence) et liste ce qui manque ou est faux.
3. Estime le pourcentage retrouvé et dis-moi quelle étape cocher : À comprendre = pas encore compris ; À consolider = moins de 60 % ; En cours = 60 à 80 % ; Acquis = 80 % ou plus (l'essentiel est su : on passe à la suite).
4. Termine par 3 questions sur ce que j'ai oublié.
5. Enfin, crée des cartes de révision UNIQUEMENT sur ce que j'ai oublié ou mal dit, une par ligne, exactement au format :
Question :: Réponse
(une seule info par carte ; question courte ; réponse de 10 mots maximum, simple à redire de tête ; si c'est une liste, découpe en plusieurs cartes ; sans numéro, sans autre texte autour de la liste).`;
}
const notionUrl=s=>s&&s.notion?s.notion:"";
function links(c,kind){
  const s=subj(c.subjId), n=notionUrl(s);
  return `<div class="links"><button class="btn" data-tutor="${c.id}" data-kind="${kind||"review"}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Message tuteur</button>${n?`<a class="btn" href="${esc(n)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 4.5h10.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h10.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Ouvrir le cours</a>`:""}</div>`;
}


/* ---------- VERSION LÉGÈRE : quand une séance est trop lourde, la remplacer par un QCM (ou des cartes) dans la même matière ---------- */
function openLight(id){document.getElementById("modal").classList.remove("full");
  const x=S.plan.sessions.find(s=>s.id===id);if(!x)return;const s=subj(x.subjId),m=document.getElementById("modal");
  const seen=chaps().filter(c=>c.subjId===x.subjId&&!c.hold&&c.status!=="pas"),app=qcmChaps(x.subjId).length>0,nk=cards().filter(k=>k.subjId===x.subjId).length;
  const due=seen.slice().sort((a,b)=>(a.next||"9")<(b.next||"9")?-1:1)[0];
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="lgT"><div class="grab" aria-hidden="true"></div>
    <p class="kicker">${sdot(x.subjId)}${esc(s.name)}</p><h2 id="lgT">Pas la force aujourd'hui ?</h2>
    <p class="muted">Fais quelque chose de plus doux dans la même matière : la séance prévue passe à un autre jour.</p>
    <div class="sheet-acts">
      ${app?`<button class="btn primary big" data-lightqcm="${x.id}">QCM · 30 QUESTIONS</button>`:""}
      ${due?`<button class="btn ${app?"":"primary"} big" data-lightquiz="${x.id}" data-ch="${due.id}">Quiz 25 min avec ton tuteur<small class="lb-sub">${esc(due.name)}</small></button>`:""}
      ${nk?`<button class="btn big" data-lightcards="${x.id}">Cartes de ${esc(short(s.name))} (${nk})</button>`:""}
      ${!app&&!due&&!nk?`<p class="muted">Tu n'as encore rien vu dans cette matière : la version légère, c'est 15 min de lecture tranquille du début du cours.</p>`:""}
      <button class="btn ghost" data-closemodal>Annuler</button></div></div>`;
  m.hidden=false;
}
function lightConvert(x,extra){x.light=x.light||{kind:x.kind,chapId:x.chapId,mins:x.mins};Object.assign(x,{kind:"quiz",mins:30},extra);S.plan.lockedDay=todayISO()}

/* ---------- PARTIEL BLANC : format des annales, chronométré, sans correction pendant l'épreuve, note sur 20 ---------- */
let PX=null,pxTick=null,pxGo=null;
const DK="plan-revision-pause";
const drafts=()=>{try{return JSON.parse(localStorage.getItem(DK)||"{}")}catch(e){return {}}};
const dKey=(t,sid,cid,errs)=>[t,sid,cid||"",errs?1:""].join("|");
function putDraft(k,v){const D=drafts();if(v)D[k]={d:todayISO(),v,b:1};else delete D[k];const ks=Object.keys(D).sort((a,b)=>D[a].d<D[b].d?1:-1);ks.slice(8).forEach(x=>delete D[x]);try{localStorage.setItem(DK,JSON.stringify(D))}catch(e){}}
function getDraft(k){const D=drafts()[k];if(!D)return null;if(!D.b&&/\|39womm4\|(psya\w*)?\|/.test(k)){putDraft(k,null);return null} // questions psychanalytiques refaites le 31/12
  const lim=k.endsWith("|1")?0:7;if(P.dayGap(D.d,todayISO())>lim){putDraft(k,null);return null}return D.v}
const pxDraft=()=>{if(PX&&!PX.done&&PX.ans.some(Boolean))putDraft(dKey("px",PX.sid,PX.cid,PX.errs),{...PX,leftMs:Math.max(0,PX.end-Date.now())})};
const qzDraft=()=>{if(QZ&&!QZ.done&&QZ.ans.some(v=>v!=null))putDraft(dKey("qz",QZ.sid,QZ.cid),QZ)};
function pauseRun(){const n=PX&&!PX.done&&document.querySelector("#modal .px-run")?PX.ans.filter(Boolean).length:QZ&&!QZ.done&&document.querySelector("#modal .qz-run")?QZ.ans.filter(v=>v!=null).length:0;if(n){if(document.querySelector("#modal .px-run")){pxDraft();PX=null}else{qzDraft();QZ=null}render();toast("En pause : tu reprendras où tu en étais")}}
function resumeCard(){const L=Object.keys(drafts()).filter(k=>getDraft(k)).map(k=>{const [t,sid,cid,e]=k.split("|"),v=getDraft(k),c=cid&&chaps().find(c=>c.id===cid),s=sid==="memo"?{name:"Rappel express"}:subj(sid);if(!s)return "";const n=v.ans.filter(a=>a!=null&&a!=="").length;
    return `<div class="resume" style="--sc:${scol(sid)}"><div><small>En pause · ${t==="qz"?"QCM":e?"Mes erreurs":cid?"Entraînement partiel":"Partiel blanc"} · ${n}/${v.qs.length}</small><b>${esc(c?c.name:s.name)}</b></div><button class="btn" data-resume="${esc(k)}">Reprendre</button><button class="ic" data-dropdraft="${esc(k)}" aria-label="Abandonner">${ICO.no}</button></div>`}).filter(Boolean);return L.slice(0,2).join("")}
// prochaine quête du jour (pour enchaîner sans repasser par l'accueil)
// trois familles bien séparées : apprendre un cours, vérifier avec un QCM, s'entraîner comme au partiel
const FAM=[{k:"cours",t:"📖 Cours",d:"J'apprends"},{k:"fb",t:"📝 Feuille blanche",d:"J'écris ce dont je me souviens"},{k:"qcm",t:"✅ QCM",d:"Je vérifie que j'ai compris"},{k:"gd",t:"🪜 Pas à pas",d:"Un exemple corrigé, puis à moi"},{k:"px",t:"🎯 Entraînement partiel",d:"Comme à l'examen"},{k:"rd",t:"✍️ Partie rédigée",d:"Je rédige sur papier"}];
const famOf=x=>{const k=mkind(x.kind);return k==="disc"||k==="exo"?0:k==="rappel"?1:k==="guide"?3:k==="redac"?5:k==="blanc"||(isTest(x)&&usePx(x))?4:2};
let PICK=null; // ligne touchée : elle passe en premier
const dayTodo=L=>{const T=L.filter(o=>o.x.status==="todo").map((o,i)=>({o,i,f:famOf(o.x)})).sort((a,b)=>a.f-b.f||a.i-b.i).map(z=>z.o),p=T.findIndex(o=>o.x.id===PICK);if(p>0)T.unshift(T.splice(p,1)[0]);return T};
function famList(todo,nCours){return FAM.map((F,f)=>{const A=todo.filter(o=>famOf(o.x)===f);if(!A.length)return "";const m=A.reduce((a,o)=>a+qInfo(o.x).m,0),wd=(new Date().getDay()+6)%7<5;
  let last="";const rows=A.map((o,i)=>{let h="";if(!f&&wd&&(nCours+A.length>3||A.some(o=>isExo(o.x)))){const p=nCours+i<3&&!isExo(o.x)?"Ce matin":"Cet après-midi";if(p!==last){h=`<p class="fam-p">${p}</p>`;last=p}}
    return h+(o===todo[0]?`<div class="fam-now"><b>Maintenant : ${esc((chaps().find(c=>c.id===o.x.chapId)||{}).name||qInfo(o.x).t)}</b><small>la carte tout en haut</small></div>`:questRow(o.x,{go:true,pick:true,again:isNext(todo,todo.indexOf(o))}))}).join("");
  return `<section class="fam fam-${F.k}"><header><div><h3>${F.t}</h3><small>${F.d}</small></div><span><b>${A.length}</b>${fmt(m)}</span></header><div class="qrs">${rows}</div></section>`}).join("")}
function nextQuest(){if(!S.plan)return null;const o=dayTodo(layoutDay((new Date().getDay()+6)%7))[0];return o?o.x:null}
function nextBtn(){const x=nextQuest(),pm=nextBreak();if(pm)return `<button class="btn primary big" data-home>CONTINUER<small class="lb-sub">Ensuite : pause de ${pm} min</small></button>`;if(!x)return `<button class="btn primary big" data-home>TERMINER</button>`;const I=qInfo(x),c=x.chapId&&chaps().find(c=>c.id===x.chapId);return `<button class="btn primary big" data-home>CONTINUER<small class="lb-sub">Ensuite : ${I.t} · ${esc(c?c.name:subj(x.subjId).name)}</small></button>`}
// FRISES : petits blocs à regarder puis à retrouver de mémoire ; un bloc réussi revient à J+1, J+2 puis J+4
// S.frise = { chapitre: { bloc: { n: réussites, d: prochaine date, w: date de la dernière } } }
let FR=null;
const frOf=cid=>((S.frise||{})[cid])||{};
const frDue=cid=>{const F=FRISES[cid],E=frOf(cid),td=todayISO();if(!F)return [];const rev=F.blocs.map((_,i)=>i).filter(i=>E[i]&&E[i].d<=td),neufs=F.blocs.map((_,i)=>i).filter(i=>!E[i]),auj=Object.values(E).filter(e=>e.n===1&&e.w===td).length;return [...rev,...neufs.slice(0,Math.max(0,2-auj))]};
const frRow=cid=>{const F=FRISES[cid];if(!F)return "";const n=Object.keys(frOf(cid)).length,due=frDue(cid).length;return `<button class="pickrow" data-frise="${cid}"><span><b>Ma frise des âges</b><small>${n} bloc${n>1?"s":""} sur ${F.blocs.length} su${n>1?"s":""}${due?` · ${due} à faire aujourd'hui`:""}</small></span><i aria-hidden="true">›</i></button>`};
function frHome(){return Object.keys(FRISES).map(cid=>{const c=chaps().find(c=>c.id===cid),n=frDue(cid).length;if(!c||!n)return "";return `<div class="resume" style="--sc:${scol(c.subjId)}"><div><small>Par cœur · ${n} bloc${n>1?"s":""} · ${n*2} min</small><b>Ma frise des âges</b></div><button class="btn" data-frise="${cid}">${Object.keys(frOf(cid)).length?"Continuer":"Commencer"}</button></div>`}).join("")}
const frHit=(B,i,age)=>B.l[i][0]===age||(B.ok||[]).some(g=>g.includes(B.l[i][0])&&g.includes(age));
function openFrise(cid){const F=FRISES[cid];if(!F)return;const E=frOf(cid),due=frDue(cid),m=document.getElementById("modal");FR=null;m.classList.remove("full");
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="frT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer">${ICO.no}</button>
    <h2 id="frT">Ma frise des âges</h2><p class="muted">Un petit bloc à la fois : tu le regardes, il se cache, tu le retrouves.</p>
    ${due.length?`<button class="btn primary big" data-frgo="${cid}" data-bl="${due[0]}">${E[due[0]]?"REVOIR":"APPRENDRE"}<small class="lb-sub">${esc(F.blocs[due[0]].t)} · 2 min</small></button>`:`<div class="win"><b>C'est bon pour aujourd'hui.</b><p>Les blocs reviennent tout seuls au bon moment.</p></div>`}
    <h3 class="sec">Tous les blocs</h3><div class="picks">${F.blocs.map((B,i)=>`<button class="pickrow" data-frgo="${cid}" data-bl="${i}"><span><b>${esc(B.t)}</b><small>${E[i]?(E[i].d<=todayISO()?"à revoir aujourd'hui":`su · revient le ${frDate(E[i].d)}`):"pas encore appris"}</small></span><i aria-hidden="true">›</i></button>`).join("")}</div></div>`;m.hidden=false}
function startFrise(cid,bl){const B=FRISES[cid].blocs[bl];FR={cid,bl,look:true,q:shuffle(B.l.map((_,i)=>i)),miss:[],a:null,good:0,n:B.l.length};renderFrise()}
function renderFrise(){const B=FRISES[FR.cid].blocs[FR.bl],m=document.getElementById("modal");m.classList.add("full");
  const wrap=(sub,r,pct,body)=>{m.innerHTML=`<div class="sheet qz-run" role="dialog" aria-modal="true" aria-label="${esc(B.t)}">${runTop(B.t,sub,r,pct)}${body}</div>`;m.hidden=false};
  if(FR.look)return wrap("Ma frise des âges","",0,`<p class="fr-tip">${esc(B.tip)}</p><ol class="fr-l">${B.l.map(([a,t])=>`<li><b>${esc(a)}</b><span>${esc(t)}</span></li>`).join("")}</ol><p class="muted small">Lis-la à voix haute, une fois dans l'ordre, une fois à l'envers.</p><button class="btn primary big" data-frhide>JE CACHE, INTERROGE-MOI</button>`);
  if(!FR.q.length){const E=frOf(FR.cid)[FR.bl],due=frDue(FR.cid);return wrap("Terminé","",100,`<div class="win"><b>Bloc retrouvé de mémoire.</b><p>${FR.miss.length?`${FR.miss.length} âge${FR.miss.length>1?"s t'ont fait hésiter, tu les as repris":" t'a fait hésiter, tu l'as repris"}.`:"Sans aucune erreur."} Il revient ${E.d===P.addDays(todayISO(),1)?"demain":"le "+new Date(E.d+"T12:00").toLocaleDateString("fr-FR",{day:"numeric",month:"long"})}.</p></div>
    ${FR.miss.length?`<ol class="fr-l">${FR.miss.sort((a,b)=>a-b).map(i=>`<li><b>${esc(B.l[i][0])}</b><span>${esc(B.l[i][1])}</span></li>`).join("")}</ol>`:""}
    <button class="btn primary big" ${due.length?`data-frgo="${FR.cid}" data-bl="${due[0]}"`:"data-closemodal"}>${due.length?`BLOC SUIVANT<small class="lb-sub">${esc(FRISES[FR.cid].blocs[due[0]].t)}</small>`:"TERMINER"}</button>`)}
  const i=FR.q[0],done=FR.a!=null,ages=[...new Set(B.l.map(x=>x[0]))];
  wrap("À quel âge ?",`${FR.good}/${FR.n}`,FR.good/FR.n*100,`<h2 class="qz-q">${esc(B.l[i][1])}</h2><div class="qz-opts">${ages.map(a=>{const ok=frHit(B,i,a);return `<button class="qz-o ${done?(ok?"ok":a===FR.a?"ko":"dim"):""}" data-frans="${esc(a)}" ${done?"disabled":""}>${esc(a)}</button>`}).join("")}</div>
    ${done?`<p class="qz-x">${frHit(B,i,FR.a)?"Oui.":`C'est ${esc(B.l[i][0].toLowerCase())}. La question revient dans un instant.`}</p><button class="btn primary big" data-frnext>CONTINUER</button>`:""}`)}
function frNext(){const B=FRISES[FR.cid].blocs[FR.bl],i=FR.q.shift(),ok=frHit(B,i,FR.a);FR.a=null;if(ok)FR.good++;else{if(!FR.miss.includes(i))FR.miss.push(i);FR.q.splice(Math.min(2,FR.q.length),0,i)}
  if(!FR.q.length){const td=todayISO();S.frise=S.frise||{};const F=S.frise[FR.cid]=S.frise[FR.cid]||{},e=F[FR.bl];if(!e||e.d<=td){const n=(e?e.n:0)+1;F[FR.bl]={n:FR.miss.length>2?1:n,w:td,d:P.addDays(td,FR.miss.length>2?1:[1,2,4,7][Math.min(n-1,3)])}}commit()}
  renderFrise()}
// PAS À PAS : entre le QCM et le partiel. Un exemple corrigé étape par étape, puis 2 questions du même type avec d'autres chiffres.
// S.guide = { chapitre: { type: { ok, w } } } ; ok = réussi sans erreur. Un type raté revient en premier la fois suivante.
let GD=null;
const gdOf=cid=>((S.guide||{})[cid])||{};
const gdTodo=cid=>{const G=GUIDES[cid]||[],E=gdOf(cid),L=G.map((_,i)=>i),r=L.filter(i=>!E[i]||!E[i].ok);return r.length?r:L};
const gdRow=cid=>{const G=GUIDES[cid];if(!G)return "";const n=Object.values(gdOf(cid)).filter(e=>e.ok).length;return `<button class="pickrow" data-guide="${cid}"><span><b>Pas à pas</b><small>${n?`${n} type${n>1?"s":""} de questions sur ${G.length} réussi${n>1?"s":""}`:`${G.length} types de questions, avec un exemple corrigé`}</small></span><i aria-hidden="true">›</i></button>`};
function startGuide(cid,sess){if(!GUIDES[cid])return;GD={cid,sess,L:gdTodo(cid),k:0,res:[],t0:Date.now()};gdType();renderGuide()}
function gdType(){Object.assign(GD,{ex:true,n:1,q:[0,1],miss:0,good:0});gdAsk()}
function gdAsk(){GD.a=null;GD.help=false;GD.ord=shuffle([0,1,2,3])}
const gdSteps=(L,n)=>`<ol class="gd-l">${L.slice(0,n).map(s=>Array.isArray(s)?`<li><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`:`<li><span>${esc(s)}</span></li>`).join("")}</ol>`;
function renderGuide(){const G=GUIDES[GD.cid],m=document.getElementById("modal"),c=chaps().find(c=>c.id===GD.cid);m.classList.add("full");
  const wrap=(t,sub,r,pct,body)=>{const s=m.querySelector(".gd-run"),y=s&&GD.keep?s.scrollTop:0;m.innerHTML=`<div class="sheet qz-run gd-run" role="dialog" aria-modal="true" aria-label="${esc(t)}">${runTop(t,sub,r,pct)}${body}</div>`;m.hidden=false;if(y)m.querySelector(".gd-run").scrollTop=y;GD.keep=true};
  const nm=c?c.name:"",tot=GD.L.length;
  if(GD.k>=tot){const ko=GD.res.filter(r=>!r.ok);
    return wrap("Terminé",nm,"",100,`<div class="win"><b>${tot} type${tot>1?"s":""} de questions travaillé${tot>1?"s":""}.</b><p>${ko.length?"Ceux où tu as hésité reviennent en premier la prochaine fois.":"Réussi sans erreur. Tu peux passer à l'entraînement partiel."}</p></div>
      <ul class="gd-end">${GD.res.map(r=>`<li class="${r.ok?"gd-ok":""}"><b>${r.ok?"✓":"↻"}</b>${esc(G[r.i].t)}</li>`).join("")}</ul>${nextBtn()}`)}
  const T=G[GD.L[GD.k]],pct=(GD.k+(GD.ex?0:(GD.good+.5)/3))/tot*100,num=`${GD.k+1}/${tot}`;
  if(GD.ex){const all=GD.n>=T.st.length;return wrap(T.t,"Exemple corrigé",num,pct,`<h2 class="qz-q">${esc(T.s)}</h2>${gdSteps(T.st,GD.n)}${all?`<p class="gd-r">Réponse : <b>${esc(T.r)}</b></p>`:""}
      <button class="btn primary big" ${all?"data-gdgo":"data-gdstep"}>${all?`À MOI<small class="lb-sub">la même, avec d'autres chiffres</small>`:"ÉTAPE SUIVANTE"}</button>`)}
  const Q=T.me[GD.q[0]],done=GD.a!=null,ok=GD.a===0;
  wrap(T.t,"À toi",num,pct,`<h2 class="qz-q">${esc(Q.s)}</h2>${!done&&GD.help?`<p class="gd-h"><b>Pour démarrer.</b> ${esc(Q.st[0])}</p>`:""}
    <div class="qz-opts">${GD.ord.map(i=>`<button class="qz-o ${done?(i===0?"ok":i===GD.a?"ko":"dim"):""}" data-gda="${i}" ${done?"disabled":""}>${esc(Q.o[i])}</button>`).join("")}</div>
    ${done?`<div class="qz-x ${ok?"good":"bad"}"><b>${ok?"C'est ça.":"Pas encore. Regarde les étapes, cette question va revenir."}</b>${gdSteps(Q.st,9)}</div><button class="btn primary big" data-gdnext>CONTINUER</button>`:GD.help?"":`<button class="btn ghost" data-gdhelp>Je ne sais pas par où commencer</button>`}`)}
function gdNext(){const i=GD.q.shift();if(GD.a===0){GD.good++}else{GD.miss++;GD.q.push(i)}
  GD.keep=false;
  if(GD.q.length){gdAsk();renderGuide();return}
  const t=GD.L[GD.k],ok=!GD.miss;S.guide=S.guide||{};(S.guide[GD.cid]=S.guide[GD.cid]||{})[t]={ok,w:todayISO()};GD.res.push({i:t,ok});GD.k++;
  if(GD.k<GD.L.length)gdType();else{runAdd(Math.min(GD.L.length*8,(Date.now()-GD.t0)/60000));const x=GD.sess&&S.plan&&S.plan.sessions.find(s=>s.id===GD.sess);if(x&&x.status==="todo"){x.status="done";logDrop(x.id);logAdd(x,x.mins)}}
  commit();renderGuide()}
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
function qcmErrs(){if(!QZ||QZ.erred)return;QZ.erred=true;QZ.qs.forEach((k,i)=>{const v=QZ.ans[i];if(v==null)return;const it=(QCM[k.cid]||[]).find(x=>x[0]===k.q);if(!it)return;const j=it[1].indexOf(k.p);if(j<0)return;errMark((chaps().find(c=>c.id===k.cid)||{}).subjId||QZ.sid,qKey(qcmVf(k.cid,it)[j]),k.o[v]===k.ok,k.cid)});commit()}
function errBanner(){const L=(S.subjects||[]).map(sb=>({sb,n:errDue(sb.id).length})).filter(o=>o.n);if(!L.length)return "";
  return `<h3 class="sec">Mes erreurs à refaire</h3><div class="errs">${L.map(o=>`<button class="errchip" style="--sc:${scol(o.sb.id)}" data-partielgo="${o.sb.id}" data-errs="1" aria-label="${esc(o.sb.name)} : ${o.n} erreurs à refaire">${sdot(o.sb.id)}${esc(short(o.sb.name))}<b>${o.n}</b></button>`).join("")}</div>`}
const pxAvail=sid=>{const P0=PARTIELS[sid];return P0&&P0.items.some(q=>chaps().some(c=>c.id===q.cid))};
// choix : un chapitre en profondeur (toutes ses questions) ou tout le cours (tirage)
function openPartielChoice(sid){document.getElementById("modal").classList.remove("full");
  const P0=PARTIELS[sid],m=document.getElementById("modal"),cs=chaps().filter(c=>c.status!=="pas"&&!c.hold&&P0.items.some(q=>q.cid===c.id));
  const last=cid=>{const h=(S.qcmHist||[]).filter(x=>x.sid===sid&&x.partiel&&(x.cid||null)===cid).pop();return h?`${String(Math.round(h.g/h.n*200)/10).replace(".",",")}/20`:""};
  const row=(at,t,sub,note)=>`<button class="pickrow" ${at}><span><b>${t}</b><small>${sub}</small></span>${note?`<em>${note}</em>`:""}<i aria-hidden="true">›</i></button>`,ne=errDue(sid).length;
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="pcT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">${sdot(sid)}${esc(P0.title)}</p><h2 id="pcT">Entraînement partiel</h2>
    <div class="picks">
      ${row(`data-partielgo="${sid}"`,"Partiel blanc complet",`${P0.n} questions tirées au sort · environ ${pxMin(sid,P0.n)} min`,last(null))}
      ${ne?row(`data-partielgo="${sid}" data-errs="1"`,"Mes erreurs",`${ne} question${ne>1?"s":""} à refaire, sous une autre forme`,""):""}</div>
    ${cs.length?`<h3 class="sec">Un chapitre à la fois</h3><div class="picks">${cs.map(c=>{const k=pxCount(sid,c.id);return row(`data-partielgo="${sid}" data-cid="${c.id}"`,esc(c.name),`${k.n} question${k.n>1?"s":""}${k.neuf?"":" · déjà toutes vues"} · environ ${pxMin(sid,k.n)} min`,last(c.id))}).join("")}</div>`:""}</div>`;
  m.hidden=false;
}
// couverture : chaque question écrite et chaque question de QCM du chapitre doit passer au moins une fois en format partiel
const seenOf=()=>S.seen=S.seen||{};
const covUnits=(sid,cid)=>[...(PARTIELS[sid]?PARTIELS[sid].items:[]).filter(q=>q.cid===cid).map(qKey),...(QCM[cid]||[]).map(it=>qKey(qcmVf(cid,it)[0]))];
const covN=(sid,cid)=>{const u=covUnits(sid,cid),z=seenOf();return [u.filter(k=>z[k]).length,u.length]};
// OÙ J'EN SUIS : sur toutes les questions d'un chapitre, combien sont passées au format partiel, et combien sont justes aujourd'hui.
// Une question ratée redevient juste quand elle est réussie dans « Mes erreurs » ou dans une série suivante.
const READY=80;
function rdOf(sid,cid){const u=covUnits(sid,cid),z=seenOf(),E=errOf(sid),M={};(QCM[cid]||[]).forEach(it=>{const v=qcmVf(cid,it),k0=qKey(v[0]);v.forEach(q=>M[qKey(q)]=k0)});
  const ko=new Set(Object.keys(E).filter(k=>!E[k].ok).map(k=>M[k]||k)),V=u.filter(k=>z[k]),b=V.filter(k=>ko.has(k)).length;return {n:u.length,v:V.length,ko:b,ok:V.length-b}}
const rdSum=L=>L.reduce((a,r)=>({n:a.n+r.n,v:a.v+r.v,ko:a.ko+r.ko,ok:a.ok+r.ok}),{n:0,v:0,ko:0,ok:0});
const rdPct=r=>r.v?Math.round(r.ok/r.v*100):0;
const rdLbl=r=>!r.v?["none","Pas encore testé"]:rdPct(r)<READY?["ko","À renforcer"]:r.v<r.n?["mid","Bien parti"]:["ok","Prêt"];
const rdBar=r=>`<span class="rd-bar" aria-hidden="true"><i class="rd-g" style="width:${r.n?r.ok/r.n*100:0}%"></i><i class="rd-r" style="width:${r.n?r.ko/r.n*100:0}%"></i></span>`;
const rdTxt=r=>r.v?`${r.v} question${r.v>1?"s":""} vue${r.v>1?"s":""} sur ${r.n} · ${rdPct(r)} % justes`:`${r.n} questions à faire`;
function rdView(sid){const L=chaps().filter(c=>c.subjId===sid&&!c.hold).map(c=>({c,r:rdOf(sid,c.id)})).filter(o=>o.r.n);if(!L.length)return "";const T=rdSum(L.map(o=>o.r));
  return `<div class="rd"><p><b>${T.v?`${rdPct(T)} % justes`:"Pas encore testé"}</b><span>${T.v} question${T.v>1?"s":""} vue${T.v>1?"s":""} sur ${T.n}</span></p>${rdBar(T)}
    <details class="rd-d"><summary>Chapitre par chapitre</summary>${L.map(({c,r})=>{const [k,t]=rdLbl(r),pas=c.status==="pas";return `<${pas?"div":"button"} class="rd-c" ${pas?"":`data-partielgo="${sid}" data-cid="${c.id}"`}><b>${esc(c.name)}</b><em class="rd-${pas?"none":k}">${pas?"Cours pas vu":t}</em>${rdBar(r)}<small>${rdTxt(r)}</small>${pas?"":`<small>${backTxt(c)}</small>`}</${pas?"div":"button"}>`}).join("")}</details></div>`}
// SÉRIES SUIVANTES : tant qu'un chapitre a des questions jamais vues, la série d'après est programmée avant l'épreuve, le jour le moins chargé.
// Elles sont marquées "s" dans S.fixed et recalculées quand les réponses changent (jamais pour aujourd'hui).
function pxRest(sid,cid){const P0=PARTIELS[sid];if(!P0)return 0;const z=seenOf(),Q=QCM[cid]||[],stp=P0.fmt==="multi"?5:P0.fmt==="ab"?2:1,ok=Q.length>=(stp===5?5:4);
  return P0.items.filter(q=>q.cid===cid&&!z[qKey(q)]).length+(ok?Math.ceil(Q.filter(it=>!z[qKey(qcmVf(cid,it)[0])]).length/stp):0)}
function seriesFill(){const E=S.exams||{},td=todayISO();if(!S.schedule||!Object.keys(E).length)return;
  const cs=chaps().filter(c=>c.status!=="pas"&&!c.hold&&E[c.subjId]&&PARTIELS[c.subjId]),sig=[td,...cs.map(c=>c.id+c.status[0]+pxRest(c.subjId,c.id))].join();if(S.serK===sig)return;S.serK=sig;
  const F=S.fixed=S.fixed||{};Object.keys(F).forEach(d=>{if(d>td){F[d]=F[d].filter(f=>f[4]!=="s");if(!F[d].length)delete F[d]}});
  // épreuve le matin, ou moins de 6 h après une autre : les séries s'arrêtent la veille
  const last=sid=>E[sid].am||Object.values(E).some(o=>o!==E[sid]&&o.d===E[sid].d&&o.m<E[sid].m&&E[sid].m-o.m<360)?P.addDays(E[sid].d,-1):E[sid].d,end=Object.keys(E).map(last).sort().pop(),days=[];for(let d=P.addDays(td,1);d<=end;d=P.addDays(d,1))if(!(S.peu||[]).includes(d))days.push(d);
  const load={},cnt={},MAXJ=16,SW=4;days.forEach(d=>{load[d]=((S.schedule[d]||[]).length)*50+(F[d]||[]).reduce((a,f)=>a+qInfo({kind:f[0],subjId:f[1],chapId:f[2],mins:f[3]}).m,0)+Object.values(E).filter(e=>e.d===d).length*110+(Object.values(E).some(e=>e.d===d)||(S.availDate||{})[d]==null?0:Math.max(0,360-S.availDate[d]));cnt[d]=(F[d]||[]).length});
  // séances ajoutées par le planning cette semaine (hors programme fixe)
  if(S.plan)S.plan.sessions.forEach(x=>{const d=P.addDays(S.plan.weekStart,x.day);if(load[d]!=null&&x.status==="todo"&&!/^f\d{4}/.test(x.id)&&!(S.schedule[d]||[]).includes(x.chapId)){load[d]+=qInfo(x).m;cnt[d]++}});
  cs.slice().sort((a,b)=>E[a.subjId].d<E[b.subjId].d?-1:1).forEach(c=>{const sid=c.subjId,cap=pxCap(PARTIELS[sid]),D=days.filter(d=>d<=last(sid)),has=D.filter(d=>(F[d]||[]).some(f=>f[0]==="quiz"&&f[2]===c.id));
    let left=pxRest(sid,c.id)-Math.max(0,has.length-(c.status==="maitrise"?0:1))*cap;const used=new Set(has);
    while(left>0&&D.length){const O=[D.filter(d=>!used.has(d)&&cnt[d]<MAXJ),D.filter(d=>cnt[d]<MAXJ),D.filter(d=>!used.has(d)),D].find(l=>l.length),d=O.slice().sort((a,b)=>load[a]-load[b])[0],m=pxMin(sid,Math.min(cap,left));(F[d]=F[d]||[]).push(["quiz",sid,c.id,m,"s"]);used.add(d);cnt[d]++;load[d]+=m+SW;left-=cap}})}
const nextSerie=cid=>{const F=S.fixed||{},td=todayISO();return Object.keys(F).sort().find(d=>d>td&&F[d].some(f=>f[0]==="quiz"&&f[2]===cid))};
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
const revu=(sid,L)=>{const E=errOf(sid),bad=q=>(q._qk||[qKey(q)]).some(k=>E[k]),A=L.filter(bad).slice(0,REVU/2);return [...A,...L.filter(q=>!A.includes(q))].slice(0,REVU)};
function startPartiel(sid,cid,errs){
  if(errs&&!errDue(sid).length){const E=errOf(sid),ds=Object.values(E).map(e=>e.d).filter(Boolean).sort();toast(ds.length?`Rien à refaire aujourd'hui : tes erreurs reviennent le ${new Date(ds[0]+"T12:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric"})}`:"Ton carnet d'erreurs est vide");return}
  const dr=getDraft(dKey("px",sid,cid,errs));if(dr){PX={...dr,end:Date.now()+(dr.leftMs||0)};delete PX.sess;renderPartiel();return}
  const P0=PARTIELS[sid],cids=cid?[cid]:chaps().filter(c=>c.subjId===sid&&c.status!=="pas"&&!c.hold).map(c=>c.id);
  let pool;if(errs)pool=errItems(sid);else if(cid){const z=seenOf(),Hall=P0.items.filter(q=>q.cid===cid),G=genItems(sid,[cid],true),
      Hu=Hall.filter(q=>!z[qKey(q)]),Gu=G.filter(q=>q._qk.some(k=>!z[k]));pool=Hu.length+Gu.length?[...shuffle(Hu.filter(q=>q.src)),...shuffle([...Hu.filter(q=>!q.src),...Gu])]:revu(sid,shuffle([...Hall,...G]));pool=pool.slice(0,pxCap(P0))}
  else{const z=seenOf(),Hall=P0.items.filter(q=>cids.includes(q.cid)),G=genItems(sid,cids),T=P0.n,
      Hn=shuffle(Hall.filter(q=>!z[qKey(q)])),Hu=[...Hn.filter(q=>q.src),...Hn.filter(q=>!q.src)],Hs=shuffle(Hall.filter(q=>z[qKey(q)])),Gu=G.filter(q=>q._qk.some(k=>!z[k])),Gs=shuffle(G.filter(q=>q._qk.every(k=>z[k])));
    const nh=Math.min(Hu.length,Gu.length?Math.ceil(T*.65):T);pool=[...Hu.slice(0,nh),...Gu.slice(0,T-nh)];
    for(const L of [Hu.slice(nh),Gu.slice(T-nh),Hs,Gs]){if(pool.length>=T)break;pool.push(...L.slice(0,T-pool.length))}}
  const items=shuffle(pool).map(q=>{if(q.m){const pm=shuffle([0,1,2,3,4]);return {...q,m:pm.map(j=>q.m[j]),ok:pm.map(j=>q.ok[j])}}if(!q.o||q.fix)return q;const pm=shuffle([0,1,2,3]);return {...q,o:pm.map(j=>q.o[j]),c:pm.indexOf(q.c),t:pm.indexOf(q.t)}});
  const mins=cid||errs?Math.max(2,Math.round(items.length*P0.chapMins/P0.perChap)):Math.max(10,Math.round(P0.mins*Math.min(1,items.length/P0.n)));
  PX={sid,cid:cid||null,errs:!!errs,cold:coldMap([...new Set(items.map(q=>q.cid))]),qs:items,i:0,ans:[],end:Date.now()+mins*60000,mins,done:false,carded:false,applied:false};renderPartiel();
}
const runTop=(title,sub,right,pct)=>`<div class="run-top"><button class="run-x" data-closemodal aria-label="Mettre en pause et fermer">${ICO.no}</button><div class="run-t"><b>${esc(title)}</b><small>${esc(sub)}</small></div><span class="run-r">${right}</span><div class="qz-bar" aria-hidden="true"><i style="width:${pct}%"></i></div></div>`;
function pxLeft(){return Math.max(0,Math.round((PX.end-Date.now())/1000))}
const pxTimed=()=>PX&&!PX.cid&&!PX.errs;
function pxClock(){if(!pxTimed())return;const l=pxLeft(),e=document.getElementById("pxClock");if(e)e.textContent=`${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`;if(e&&l<300)e.classList.add("low");if(l<=0&&PX&&!PX.done){PX.done=true;pxFinish();renderPartiel()}}
function pxFinish(){clearInterval(pxTick);pxTick=null;qLeave(PX,!!PX.ans[PX.i]);paceAdd("px:"+PX.sid,PX);putDraft(dKey("px",PX.sid,PX.cid,PX.errs),null);if(PX.cid||PX.errs){const k=PX.qs.map((_,i)=>i).filter(i=>PX.ans[i]);PX.left=PX.qs.length-k.length;if(!k.length){PX=null;closeModal();render();toast("Aucune réponse : rien n'est enregistré");return}PX.qs=k.map(i=>PX.qs[i]);PX.ans=k.map(i=>PX.ans[i])}{const z=seenOf();PX.qs.forEach(q=>{(q._qk||[qKey(q)]).forEach(k=>z[k]=1)})}{const x=PX.sess&&S.plan&&S.plan.sessions.find(s=>s.id===PX.sess);if(x&&x.status==="todo"&&!PX.left){x.status="done";logDrop(x.id);logAdd(x,x.mins)}}const R=pxResult();errUpdate();if(!PX.errs)(S.qcmHist=S.qcmHist||[]).push({d:todayISO(),sid:PX.sid,cid:PX.cid,g:R.g,n:PX.qs.length,partiel:true});if(PX.errs){PX.applied=true;commit()}else pxApply(true)}
// format A/B : montre la proposition ratée, et ce qui avait été répondu
const abMiss=(a,j,v)=>/^[vf]{2}$/.test(a||"")&&a[j]!==(v?"v":"f")?` <span class="px-miss">✗ tu as mis ${v?"faux":"vrai"}</span>`:"";
function pxResult(){const per={};let g=0,pts=0,pg=0,pn=0;PX.qs.forEach((q,i)=>{const ok=PX.ans[i]===abKey(q);if(q.m){const a=PX.ans[i]||"",p=per[q.cid]||(per[q.cid]={n:0,g:0});let c=0;q.ok.forEach((v,j)=>{if(v===a.includes("abcde"[j]))c++});p.n+=5;p.g+=c;pn+=5;pg+=c;if(ok){g++;pts++}return}if(q.o){if(ok)pts++;else if(PX.ans[i]==="abcd"[q.t])pts--}else if(ok)pts++;else if(PARTIELS[PX.sid].pen&&PX.ans[i]&&PX.ans[i]!=="0")pts-=PARTIELS[PX.sid].pen;const p=per[q.cid]||(per[q.cid]={n:0,g:0});p.n++;if(ok){p.g++;g++}});return {per,g,pts,pg,pn,errs:PX.qs.filter((q,i)=>PX.ans[i]!==abKey(q))}}
function renderPartiel(){if(!PX)return;
  document.getElementById("modal").classList.add("full");const m=document.getElementById("modal"),P0=PARTIELS[PX.sid],n=PX.qs.length;clearInterval(pxTick);pxTick=null;
  const X=`<button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>`;
  if(PX.done){const R=pxResult(),neu=!P0.nopen&&(P0.fmt==="neuro"||!!P0.pen),note=Math.round((neu?Math.max(0,R.pts):R.g)/n*200)/10,lbl=k=>([...AB_CHOICES,...VF_CHOICES].find(c=>c.k===k)||{t:"pas de réponse"}).t.replace(/^[AB] · /,""),lblq=(q,k)=>q.m?(k?k.toUpperCase().split("").join(", "):"rien coché"):q.o?(k&&k!=="0"?k+") "+q.o["abcd".indexOf(k)]:"Je ne réponds pas"):lbl(k);
    m.innerHTML=`<div class="sheet game qz" role="dialog" aria-modal="true" aria-labelledby="pxT"><div class="grab" aria-hidden="true"></div>${X}
      <p class="kicker">${PX.errs?"Mes erreurs · ":""}${esc(PX.cid?(chaps().find(c=>c.id===PX.cid)||{}).name||"":P0.title)}</p><h2 id="pxT" class="mega small">${String(note).replace(".",",")} / 20</h2><p>${R.g} bonne${R.g>1?"s":""} réponse${R.g>1?"s":""} sur ${n}${neu?` · ${String(R.pts).replace(".",",").replace("-","−")} point${Math.abs(R.pts)>1?"s":""} avec les pénalités`:""}</p>${R.pn?`<p class="muted small">Tout ou rien à l'examen : ici ${Math.round(R.pg/R.pn*100)} % des propositions sont bien jugées.</p>`:""}
      ${PX.cid&&!PX.errs?(()=>{seriesFill();const r=rdOf(PX.sid,PX.cid),[k,t]=rdLbl(r),rest=pxRest(PX.sid,PX.cid),d=rest&&nextSerie(PX.cid);return `<div class="rd rd-res"><p><b>Tout le chapitre</b><em class="rd-${k}">${t}</em></p>${rdBar(r)}<small>${rdTxt(r)}</small>${rest?`<p class="small">Encore ${rest} question${rest>1?"s":""} jamais vue${rest>1?"s":""}.${d?` La suite est prévue ${d===P.addDays(todayISO(),1)?"demain":"le "+dayFr(d).replace(/\.$/,"")}.`:""}</p><button class="btn" data-partielgo="${PX.sid}" data-cid="${PX.cid}">Faire la série suivante maintenant</button>`:""}</div>`})():""}<ul class="facts">${PX.left?`<li>${PX.left} question${PX.left>1?"s":""} pas encore faite${PX.left>1?"s":""} : elle${PX.left>1?"s":""} reviendr${PX.left>1?"ont":"a"} la prochaine fois.</li>`:""}${PX.eb&&PX.eb.out?`<li>${PX.eb.out} erreur${PX.eb.out>1?"s":""} corrigée${PX.eb.out>1?"s":""} pour de bon.</li>`:""}${PX.eb&&PX.eb.add?`<li>${PX.eb.add} nouvelle${PX.eb.add>1?"s":""} erreur${PX.eb.add>1?"s":""} notée${PX.eb.add>1?"s":""} : elle${PX.eb.add>1?"s":""} reviendr${PX.eb.add>1?"ont":"a"} sous une autre forme.</li>`:""}</ul>
      ${PX.errs?"":`<div class="qz-res">${Object.entries(R.per).map(([cid,p])=>{const c=chaps().find(c=>c.id===cid),q=Math.round(p.g/p.n*100),st=pxQST(PX.sid,q);return `<div class="qz-r"><span class="qz-rn">${esc(c?c.name:"")}</span><span class="qz-rp">${q} %</span>${p.n<QMIN?`<span class="qz-pill few">${p.n} question${p.n>1?"s":""} : trop peu</span>`:`<span class="qz-pill st-${st}">${st==="maitrise"?"Réussi":"À retravailler"}</span>`}</div>`}).join("")}</div>`}
      <div class="sheet-acts">${nextBtn()}${R.errs.length&&S.anki!==false?`<button class="btn" data-pxcards ${PX.carded?"disabled":""}>${PX.carded?"✓ Cartes créées":"Créer des cartes sur mes erreurs"}</button>`:""}</div>
      ${(()=>{const one=(q,i)=>{const ok=PX.ans[i]===abKey(q);return `<div class="px-c ${ok?"ok":"ko"}"><p class="px-n">${i+1}. ${ok?"✓":"✗"}${q.src?` <span class="px-src">${q.src==="prof"?"question du prof":"annale"}</span>`:""}</p>${q.m?`<p class="px-s">${esc(q.s)}</p>${q.m.map((t,j)=>`<p class="px-p"><b>${"abcde"[j]})</b> ${esc(t)} <em>${q.ok[j]?"Vrai":"Faux"}</em>${(PX.ans[i]||"").includes("abcde"[j])!==q.ok[j]?" <span class=\"px-miss\">✗</span>":""}</p>`).join("")}`:q.o?`<p class="px-s">${esc(q.s)}</p>${q.o.map((t,j)=>`<p class="px-p"><b>${"abcd"[j]})</b> ${esc(t)} ${j===q.c?"<em>✓ bonne réponse</em>":j===q.t?"<em>⚠ pénalisée (−1)</em>":""}</p>`).join("")}`:q.v!==undefined?`<p class="px-p">${esc(q.s)} <em>${q.v?"Vrai":"Faux"}</em></p>`:`${q.s?`<p class="px-s">${esc(q.s)}</p>`:""}<p class="px-p"><b>a)</b> ${esc(q.a)} <em>${q.va?"Vrai":"Faux"}</em>${abMiss(PX.ans[i],0,q.va)}</p><p class="px-p"><b>b)</b> ${esc(q.b)} <em>${q.vb?"Vrai":"Faux"}</em>${abMiss(PX.ans[i],1,q.vb)}</p>`}${ok?"":q.a!==undefined&&q.v===undefined&&/^[vf]{2}$/.test(PX.ans[i]||"")?"":`<p class="px-y">Ta réponse : ${esc(lblq(q,PX.ans[i]))}</p>`}<p class="px-x">${esc(q.x)}</p></div>`},L=PX.qs.map((q,i)=>[q,i]),ko=L.filter(([q,i])=>PX.ans[i]!==abKey(q)),okk=L.filter(([q,i])=>PX.ans[i]===abKey(q));
        return `${ko.length?`<h3 class="px-h">À revoir (${ko.length})</h3><div class="px-corr">${ko.map(z=>one(...z)).join("")}</div>`:`<div class="win"><b>Aucune erreur.</b></div>`}${okk.length?`<details class="px-okk"><summary>Mes bonnes réponses (${okk.length})</summary><div class="px-corr">${okk.map(z=>one(...z)).join("")}</div></details>`:""}${PX.qs.some(q=>q.src)?`<p class="small muted">« annale » : question tirée des sujets des années passées, corrigée d'après ton cours.</p>`:""}`})()}
      <div class="row-2"><button class="btn" data-pxredo="${PX.sid}">Refaire</button><button class="btn" data-partiel="${PX.sid}">Autre chapitre</button></div></div>`;
    m.hidden=false;return}
  const q=PX.qs[PX.i],a=PX.ans[PX.i],done=PX.ans.filter(Boolean).length,timed=pxTimed(),lastQ=PX.i+1>=n,c=PX.cid&&chaps().find(c=>c.id===PX.cid);
  const moved=m.dataset.q!==PX.i+"";m.dataset.q=PX.i;
  m.innerHTML=`<div class="sheet game qz px px-run" role="dialog" aria-modal="true" aria-labelledby="pxT">
    ${runTop(PX.errs?"Mes erreurs":PX.cid?"Entraînement partiel":"Partiel blanc",c?c.name:P0.title,timed?`<span class="px-clock" id="pxClock" aria-label="Temps restant"></span>`:`${PX.i+1}/${n}`,done/n*100)}
    ${timed?`<p class="run-n">Question ${PX.i+1} sur ${n}</p>`:""}
    <p class="px-stem" id="pxT">${q.s?esc(q.s):q.m||q.o||q.v!==undefined?"":"Vrai ou faux pour chaque proposition ?"}</p>
    ${q.m?`<p class="small muted">Coche toutes les propositions exactes.</p>`:""}${q.m||q.o||q.v!==undefined?"":`<p class="px-prop"><b>A</b><span>${esc(q.a)}</span></p><p class="px-prop"><b>B</b><span>${esc(q.b)}</span></p>`}
    <div class="qz-opts ${q.v!==undefined?"vf":""}">${q.m?q.m.map((t,j)=>{const on=(a||"").includes("abcde"[j]);return `<button class="qz-o ${on?"sel":""}" data-pxtog="${"abcde"[j]}" role="checkbox" aria-checked="${on}"><span class="qz-c" aria-hidden="true">${on?"✓":""}</span><span>${esc(t)}</span></button>`}).join(""):(q.o?[...q.o.map((t,j)=>({k:"abcd"[j],l:"ABCD"[j],t:esc(t)})),...(P0.nopen?[]:[{k:"0",t:"Je ne réponds pas",z:1}])]:q.v!==undefined?[{k:VF_CHOICES[0].k,t:"Vrai"},{k:VF_CHOICES[1].k,t:"Faux"},...(P0.pen?[{k:"0",t:"Je ne réponds pas",z:1}]:[])]:AB_CHOICES).map(c=>`<button class="qz-o ${c.z?"skipo":""} ${q.v!==undefined&&a?(c.k===abKey(q)?"ok":a===c.k&&a!=="0"?"ko":"dim"):a===c.k?"sel":""}" data-pxans="${c.k}" aria-pressed="${a===c.k}"${q.v!==undefined&&a?" disabled":""}>${c.l?`<span class="qz-l">${c.l}</span>`:""}<span>${c.t}</span></button>`).join("")}</div>
    ${q.v!==undefined&&a?`<p class="qz-x ${a===abKey(q)?"good":"bad"}" role="status"><b>${a===abKey(q)?"Juste.":a==="0"?`C'était ${q.v?"vrai":"faux"}.`:"Raté."+(P0.pen?` (−${String(P0.pen).replace(".",",")})`:"")}</b> ${esc(q.x)}</p>`:""}
    <div class="run-nav">${PX.i?`<button class="btn" data-pxprev aria-label="Question précédente">‹</button>`:""}${lastQ?`<button class="btn primary big" data-pxsubmit>RENDRE MA COPIE</button>`:`<button class="btn big ${a?"primary":""}" data-pxnext>${a?"SUIVANTE":"Passer"}</button>`}</div>
    ${!lastQ&&done?`<button class="linkbtn px-sub" data-pxsubmit>${PX.cid||PX.errs?"Arrêter là et voir ma correction":"Rendre ma copie maintenant"}</button>`:""}
  </div>`;
  m.hidden=false;if(moved)m.scrollTop=0;qSee(PX);pxDraft();if(timed){pxClock();pxTick=setInterval(pxClock,1000)}
}
function pxApply(silent){const R=pxResult(),td=todayISO();
  Object.entries(R.per).forEach(([cid,p])=>{const c=chaps().find(c=>c.id===cid);if(!c||p.n<QMIN)return;const st=pxQST(PX.sid,Math.round(p.g/p.n*100));
    // le partiel blanc ne fait jamais redescendre un chapitre compris : les erreurs vont au carnet, et le format partiel revient vite
    const R0={arevoir:0,apprentissage:1,maitrise:2},cur=R0[c.status];c.pxs=Math.round(p.g/p.n*100);c.last=td;c.rappel=false;c.revs=(c.revs||0)+1;
    if(cur!=null&&R0[st]<cur){c.next=P.addDays(td,3);return}
    c.status=st;c.qd=td;c.step=st==="maitrise"?Math.max(c.step||0,4):st==="apprentissage"?Math.max(c.step||0,1):0;
    c.next=P.addDays(td,st==="maitrise"?15:st==="apprentissage"?4:1)});
  PX.applied=true;commit();if(!silent)renderPartiel()}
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
// QCM fait le jour même de la découverte : il sert à renforcer, pas à valider (la mémoire est encore toute fraîche)
const isHot=c=>!!c&&c.last===todayISO()&&(c.hist||[]).length===1&&c.hist[0]===todayISO();
const QMIN=5; // en dessous, pas assez de questions pour juger un chapitre
const QLBL={maitrise:"Acquis",apprentissage:"En cours",arevoir:"À consolider"};
// choix : un chapitre (toutes ses questions, pour savoir vraiment où tu en es) ou un mélange de la matière
function openQcmChoice(sid){
  const cs=qcmChaps(sid),m=document.getElementById("modal");m.classList.remove("full");
  const row=(at,t,sub,st)=>`<button class="pickrow" ${at}><span><b>${t}</b><small>${sub}</small></span>${st?`<em class="st-${st}">${QLBL[st]||"À comprendre"}</em>`:""}<i aria-hidden="true">›</i></button>`;
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="qcT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">${sdot(sid)}${esc(subj(sid).name)}</p><h2 id="qcT">QCM de compréhension</h2>
    <div class="picks">${cs.length>1?row(`data-qcmgo="${sid}"`,"Toute la matière",`${QCM_SIZE} questions mélangées`,""):""}${cs.map(c=>row(`data-qcmgo="${sid}" data-cid="${c.id}"`,esc(c.name),`${QCM[c.id].length} questions`,c.status)).join("")}</div></div>`;
  m.hidden=false;
}
const qcmItem=(cid,[q,o,x])=>{const t=Math.random()<.5,p=t?o[0]:o[1+Math.floor(Math.random()*(o.length-1))];return {cid,q,p,right:o[0],ok:t?"Vrai":"Faux",o:["Vrai","Faux"],x}};
function startQcm(sid,fresh,cid){
  const dr=getDraft(dKey("qz",sid,cid));if(dr){QZ=dr;delete QZ.sess;renderQcm();return}
  const cs=cid?chaps().filter(c=>c.id===cid&&QCM[c.id]):qcmChaps(sid);if(!cs.length){toast("Pas encore de question pour ce chapitre");return}const per=cid?999:Math.ceil(QCM_SIZE/cs.length);
  const qs=shuffle(cs.flatMap(c=>shuffle(QCM[c.id]).slice(0,per).map(([q,o,x])=>{return qcmItem(c.id,[q,o,x])})));
  QZ={sid,cid:cid||null,cold:coldMap(cs.map(c=>c.id)),qs,i:0,ans:[],done:false,applied:false,carded:false};renderQcm();
}
/* RAPPEL EXPRESS : chaque jour, 8 chapitres pas revus depuis 2 jours ou plus, 3 questions chacun, matières mélangées.
   S.memo = {chapitre: dernier rappel}. Deux questions ratées sur trois : le chapitre revient en entier le lendemain. */
const MEMO_CH=8,MEMO_Q=3;
const memoSeen=c=>[c.last,(S.memo||{})[c.id]].filter(Boolean).sort().pop()||null;
const todayQ=()=>{const dy=(new Date().getDay()+6)%7;return ((S.plan&&S.plan.weekStart===mondayISO()&&S.plan.sessions)||[]).filter(x=>x.day===dy&&x.status==="todo")};
function memoDue(){const td=todayISO(),E=S.exams||{},busy=new Set(todayQ().map(x=>x.chapId)),by={};
  chaps().forEach(c=>{const e=E[c.subjId],l=memoSeen(c);if(c.status==="pas"||c.hold||!l||busy.has(c.id)||(QCM[c.id]||[]).length<4||(e&&(e.d<td||(e.d===td&&e.am))))return;const g=P.dayGap(l,td);if(g<2)return;
    (by[c.subjId]=by[c.subjId]||[]).push({c,sc:((S.memoPin||[]).includes(c.id)&&!(S.memo||{})[c.id]?50:0)+Math.min(g,8)+(c.status==="maitrise"?0:2)+((subj(c.subjId)||{}).coef>=5?1:0)})});
  // une matière à la fois, la plus urgente d'abord
  const G=Object.values(by).map(l=>l.sort((a,b)=>b.sc-a.sc)),out=[];for(let i=0;G.some(l=>l[i]);i++)out.push(...G.map(l=>l[i]).filter(Boolean).sort((a,b)=>b.sc-a.sc).map(o=>o.c));return out}
function startMemo(){if(getDraft(dKey("qz","memo",null))){startQcm("memo",true,null);return}
  const cs=memoDue().slice(0,MEMO_CH);if(!cs.length)return;
  const L=cs.map(c=>shuffle(QCM[c.id]).slice(0,MEMO_Q).map(it=>qcmItem(c.id,it))),qs=[];for(let i=0;i<MEMO_Q;i++)qs.push(...shuffle(L.map(l=>l[i]).filter(Boolean)));
  QZ={sid:"memo",cid:null,memo:true,cold:{},qs,i:0,ans:[],done:false,applied:true,carded:false};renderQcm()}
function memoApply(){if(!QZ||!QZ.memo||QZ.saved)return;QZ.saved=true;const td=todayISO(),tm=P.addDays(td,1),F=S.fixed=S.fixed||{};S.memo=S.memo||{};S.memoDay=td;QZ.back=[];
  Object.entries(qcmResult().per).forEach(([cid,p])=>{S.memo[cid]=td;const c=chaps().find(c=>c.id===cid),e=c&&(S.exams||{})[c.subjId];if(!c||p.n-p.g<2)return;
    if(e&&(e.d<tm||(e.d===tm&&e.am)))return;QZ.back.push(cid);const L=F[tm]=F[tm]||[];if(!L.some(f=>f[0]==="quiz"&&f[2]===cid))L.push(["quiz",c.subjId,cid,15])});
  commit()}
function memoCard(){const L=memoDue(),done=S.memoDay===todayISO();if(!L.length)return "";const A=L.slice(0,MEMO_CH),n=A.reduce((a,c)=>a+Math.min(MEMO_Q,QCM[c.id].length),0);
  return `<section class="memo"><div><small>${done?"Déjà fait aujourd'hui":"Pour ne pas oublier"}</small><b>🔁 Rappel express</b><p>${n} questions sur ${A.length} chapitre${A.length>1?"s":""} pas revu${A.length>1?"s":""} depuis 2 jours ou plus · ${qcmMin("memo",n)} min</p></div><button class="btn ${done?"":"primary"}" data-memo>${done?"EN REFAIRE UN":"COMMENCER"}</button>
    <details><summary>Voir les chapitres</summary><ul>${A.map(c=>`<li>${esc(c.name)} <span>· il y a ${P.dayGap(memoSeen(c),todayISO())} j</span></li>`).join("")}</ul></details></section>`}
// quand un chapitre revient : aujourd'hui, au prochain QCM programmé, ou dans un rappel express
function backTxt(c){const td=todayISO(),l=memoSeen(c),g=l?P.dayGap(l,td):null,now=todayQ().some(x=>x.chapId===c.id&&isTest(x)),d=nextSerie(c.id);
  return `Vu ${g===0?"aujourd'hui":g===1?"hier":g?`il y a ${g} j`:"il y a longtemps"} · ${now?"revient aujourd'hui":d?`revient ${new Date(d+"T12:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric"})}`:"revient dans un rappel express"}`}
function qcmResult(){const per={};let n=0,g=0;
  QZ.qs.forEach((k,i)=>{const v=QZ.ans[i];if(v==null)return;const p=per[k.cid]||(per[k.cid]={n:0,g:0});p.n++;n++;if(k.o[v]===k.ok){p.g++;g++}});
  const errs=QZ.qs.filter((k,i)=>QZ.ans[i]!=null&&k.o[QZ.ans[i]]!==k.ok);return {per,n,g,errs}}
function renderQcm(){
  document.getElementById("modal").classList.add("full");const m=document.getElementById("modal"),s=QZ.memo?{name:"Rappel express"}:subj(QZ.sid),X=`<button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>`;
  if(QZ.done){putDraft(dKey("qz",QZ.sid,QZ.cid),null);const R=qcmResult(),pct=R.n?Math.round(R.g/R.n*100):0;
    m.innerHTML=`<div class="sheet game qz" role="dialog" aria-modal="true" aria-labelledby="qzT"><div class="grab" aria-hidden="true"></div>${X}
      <p class="kicker">QCM · ${esc(QZ.cid?chapName(QZ.cid):s.name)}</p><h2 id="qzT" class="mega small">${pct} %</h2><p>${R.g} bonne${R.g>1?"s":""} réponse${R.g>1?"s":""} sur ${R.n}</p>
      <div class="qz-res">${Object.entries(R.per).map(([cid,p])=>{const c=chaps().find(c=>c.id===cid),q=Math.round(p.g/p.n*100),st=QST(q,(QZ.cold||{})[cid]);return `<div class="qz-r"><span class="qz-rn">${esc(c?c.name:"")}</span><span class="qz-rp">${q} %</span>${QZ.memo?((QZ.back||[]).includes(cid)?`<span class="qz-pill few">revient demain</span>`:""):p.n<QMIN?`<span class="qz-pill few">${p.n} question${p.n>1?"s":""} : trop peu</span>`:(QZ.hot||{})[cid]?"":`<span class="qz-pill st-${st}">${QLBL[st]}</span>`}</div>`}).join("")}</div>
      ${QZ.memo?`<p class="small muted">${(QZ.back||[]).length?"Deux questions ratées sur un chapitre : il revient en entier demain.":"Rien d'oublié : ces chapitres tiennent bien."}</p>`:QZ.hot?`<p class="small muted">${R.errs.length?"Relis tout de suite les points ci-dessous : c'est là que tu gagnes le plus.":"Tout est bien saisi."} Ce QCM fait juste après le cours ne valide pas encore le chapitre : il revient dans quelques jours pour vérifier que ça a tenu.</p>`:`<p class="small muted">Acquis à partir de 80 %.${Object.values(R.per).some(p=>p.n>=QMIN)?" C'est enregistré, ton planning s'adapte tout seul.":""}</p>`}
      <div class="sheet-acts">
        ${nextBtn()}${R.errs.length&&S.anki!==false?`<button class="btn" data-qzcards ${QZ.carded?"disabled":""}>${QZ.carded?"✓ Cartes créées":"Créer des cartes sur mes erreurs"}</button>`:""}</div>
        ${R.errs.length?`<h3 class="px-h">À revoir (${R.errs.length})</h3><div class="px-corr">${R.errs.map(k=>`<div class="px-c ko"><p class="px-s">${esc(k.q)}</p><p class="px-p">→ <b>${esc(k.right)}</b></p><p class="px-x">${esc(k.x)}</p></div>`).join("")}</div>`:""}
        ${QZ.memo?"":`<div class="row-2"><button class="btn" data-qzredo="${QZ.sid}">Refaire</button><button class="btn" data-qcm="${QZ.sid}">Autre chapitre</button></div>`}</div>`;
    m.hidden=false;return}
  const k=QZ.qs[QZ.i],a=QZ.ans[QZ.i],n=QZ.qs.length,good=QZ.ans.filter((v,i)=>v!=null&&QZ.qs[i].o[v]===QZ.qs[i].ok).length;
  const moved=m.dataset.q!==QZ.i+"";m.dataset.q=QZ.i;
  m.innerHTML=`<div class="sheet game qz qz-run" role="dialog" aria-modal="true" aria-labelledby="qzT">
    ${runTop("QCM",QZ.cid?chapName(QZ.cid):s.name,`${QZ.i+1}/${n}`,(QZ.i+(a!=null?1:0))/n*100)}
    <h2 id="qzT" class="qz-q">${esc(k.q)}</h2>
    <p class="qz-prop">${esc(k.p)}</p>
    <div class="qz-opts vf">${k.o.map((t,j)=>{const st=a==null?"":t===k.ok?"ok":j===a?"ko":"dim";return `<button class="qz-o ${st}" data-qzans="${j}" ${a!=null?"disabled":""}><span>${esc(t)}</span></button>`}).join("")}</div>
    ${a!=null?`<p class="qz-x ${k.o[a]===k.ok?"good":"bad"}" role="status"><b>${k.o[a]===k.ok?"Juste.":"Raté."}</b> ${k.ok==="Faux"?`La bonne réponse : ${esc(k.right)}. `:""}${esc(k.x)}</p><div class="run-nav"><button class="btn primary big" data-qznext>${QZ.i+1<n?"SUIVANTE":"VOIR MON RÉSULTAT"}</button></div>`:""}
    ${QZ.i>0&&a==null?`<button class="linkbtn px-sub" data-qzstop>Arrêter là et voir mon résultat</button>`:""}
  </div>`;
  m.hidden=false;if(moved)m.scrollTop=0;qSee(QZ);qzDraft();
}
function qcmAuto(){if(!QZ.memo&&!QZ.applied&&Object.values(qcmResult().per).some(p=>p.n>=QMIN))qcmApply()}
function qcmSessDone(){const x=QZ&&QZ.sess&&S.plan&&S.plan.sessions.find(s=>s.id===QZ.sess);if(x&&x.status==="todo"){x.status="done";logDrop(x.id);logAdd(x,x.mins);commit()}}
function qcmApply(){const R=qcmResult(),td=todayISO();
  Object.entries(R.per).forEach(([cid,p])=>{const c=chaps().find(c=>c.id===cid);if(!c||p.n<QMIN)return;if(isHot(c)){(QZ.hot=QZ.hot||{})[cid]=1;return}const st=QST(Math.round(p.g/p.n*100),(QZ.cold||{})[cid]);
    c.status=st;c.last=td;c.qd=td;c.rappel=false;c.revs=(c.revs||0)+1;c.step=st==="maitrise"?Math.max(c.step||0,4):st==="apprentissage"?Math.max(c.step||0,1):0;
    c.next=P.addDays(td,st==="maitrise"?15:st==="apprentissage"?4:1)});
  (S.qcmHist=S.qcmHist||[]).push({d:td,sid:QZ.sid,g:R.g,n:R.n});
  QZ.applied=true;commit();renderQcm()}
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
    runAdd(mins);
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
    <p class="kicker">${sdot(RV.subj)}${esc(done?done.name:"")}</p>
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
    el.innerHTML=`${top}<div class="rv-done"><p class="kicker">${RV.chapId?esc(chapName(RV.chapId)):"Cartes du jour"}</p><h2 class="mega small">${total?"C'EST FINI":"AUCUNE CARTE"}</h2>
      <p>${total?`${RV.done} carte${RV.done>1?"s":""} revue${RV.done>1?"s":""}${(RV.best||0)>=3?` · meilleure série : ${RV.best} d'affilée`:""}. Les suivantes reviennent quand il faudra.`:"Ajoute des cartes depuis l'onglet Cartes, ou colle celles de ton tuteur à la fin d'une séance."}</p>
      <button class="btn primary big" data-rvclose data-fin="1">TERMINER</button></div>`;
    return;
  }
  RV.card=c.id;
  const pv=CK.preview(c), L=["À revoir","Difficile","Correct","Facile"];
  const dC=(RV.doneBy||{})[c.chapId]||0, pct=Math.round(dC/Math.max(1,dC+inC)*100);
  const kick=`<p class="kicker">${sdot(c.subjId)}${esc(subj(c.subjId)?subj(c.subjId).name:"")} · ${esc(chapName(c.chapId))}${ahead?" · en avance":""} <span class="rv-state">${CK.stateOf(c)}</span></p>`;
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
    <p class="kicker">${esc(subj(c.subjId).name)} · cartes</p><h2 id="dkT">${esc(c.name)}</h2>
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
    <p class="kicker">${esc(chapName(k.chapId))}</p><h2 id="ceT">Modifier la carte</h2>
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
    ${b.max?row("bo","Boss : ce qu'il reste avant les partiels",b.hp,`Chaque chapitre a 4 étapes (À comprendre → À consolider → En cours → Acquis). Le boss a <b>1 PV par étape pas encore atteinte</b> : il lui en reste <b>${b.hp}</b> sur ${b.max}. Quand tu fais monter un chapitre d'une étape, il perd 1 PV. <b>À 0 PV, tout est acquis</b> pour le ${new Date(b.ex+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"long"})}.`):""}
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
// durée prévue d'un QCM ou d'un partiel dans le planning, dès que le rythme réel est connu
const planEst=x=>{if(!["quiz","blanc"].includes(x.kind)||Object.values(S.pace||{}).reduce((a,l)=>a+l.length,0)<PACE_MIN)return x.mins;const m=qInfo(x).m;return m||x.mins};
const planWeek=()=>{cardPromote();try{seriesFill()}catch(e){}P.planWeek(S,todayISO(),{est:planEst});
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
  return "";
}
function diffDots(s){return `<div class="diff" role="group" aria-label="Difficulté">${["r","y","g"].map(d=>`<button class="dot" data-d="${d}" data-diff="${s.id}" aria-pressed="${s.diff===d}" title="${{r:"Difficile",y:"Moyenne",g:"Facile"}[d]}"><i></i></button>`).join("")}</div>`}

/* ---------- couleurs : une par matière (ordre des matières), stable partout ---------- */
const SUBJ_COLORS=["#F2B8C6","#B9A6E8","#9FC4F2","#86D0D6","#E2A8E6","#F3E3C3","#D9C29E","#B7C0D8","#F0A9A0","#C6D99A"];
function scol(id){if(id===P.ANKI)return"#ECE4DA";const i=S.subjects.findIndex(s=>s.id===id);return SUBJ_COLORS[(i<0?0:i)%SUBJ_COLORS.length]}
const sdot=id=>`<i class="sdot" style="--sc:${scol(id)}" aria-hidden="true"></i>`;
/* durée lisible : « 2 × 25 MIN » pour une séance en Pomodoros, « 25 MIN » pour un seul bloc */
function pomoLbl(x){if(x.kind==="anki")return x.mins+" MIN";const sg=P.segsOf(workOf(x.mins));return sg.length>1?`${sg.length} × ${sg[0]} MIN`:`${sg[0]} MIN`}
const durLbl=x=>pomoLbl(x).replace("MIN","min");
function sessCard(o){
  const {x}=o,s=subj(x.subjId),c=x.chapId&&chaps().find(c=>c.id===x.chapId),I=qInfo(x),k=mkind(x.kind);
  const running=S.timer&&S.timer.sid===x.id&&(S.timer.phase==="work"||S.timer.phase==="mini");
  const n=notionUrl(s),old=oldDays(x),course=n&&!s.exo&&(["disc","exo","rappel"].includes(k)||old>=10);
  const tip=x.kind==="guide"?"Un exemple corrigé étape par étape, puis la même question avec d'autres chiffres.":x.kind==="redac"?"Rédige sur papier sans regarder, puis compare avec les propositions de l'onglet Examens.":x.kind==="rappel"?"Mots-clés seulement. Copie le message, puis envoie-le dans ton projet « L2 - révisions ».":x.kind==="err"?"Les notions ratées reviennent avec d'autres questions.":old>=10?`Vu il y a ${old} jours. Relis ton cours 10 min avant de commencer.`:"";
  const meta=[I.q,`environ ${I.m} min`].filter(Boolean).join(" · ");
  return `<article class="quest fam-${FAM[famOf(x)].k}" style="--sc:${scol(x.subjId)}">
      <div class="quest-top"><span class="fam-tag">${I.t}</span>${c&&c.status!=="pas"?`<em class="st-${c.status}">${CST[c.status].t}</em>`:""}</div>
      <h3>${esc(c?c.name:x.kind==="anki"?"Cartes du jour":s.name)}</h3>
      <p class="quest-sj">${c?sdot(x.subjId)+esc(s.name)+" · ":""}${meta}</p>
      ${tip?`<p class="quest-tip">${tip}</p>`:""}
      ${x.kind==="rappel"?`<button class="btn big" data-fbp="${x.chapId}">Copier le message</button>`:""}
      ${running?`<button class="btn primary big" data-focus>REPRENDRE LE MINUTEUR</button>`:`<button class="btn primary big" ${goAttr(x)}>COMMENCER</button>`}
      ${course?`<a class="btn big" href="${esc(n)}" target="_blank" rel="noopener">Ouvrir mon cours</a>`:""}
      <div class="quest-sub"><button data-done="${x.id}">Déjà fait</button><button data-skip="${x.id}">Pas fait</button>${!running&&!x.lite&&["disc","new","review","relearn","ahead","quick"].includes(x.kind)?`<button data-light="${x.id}">Plus léger</button>`:""}</div>
      ${METHOD[k]&&k!=="anki"&&k!=="review"?`<details class="quest-method"><summary>Comment faire cette séance</summary>${methodList(x.kind,"",methOf(x))}${c&&k==="disc"?`<button class="linkbtn" data-tutor="${c.id}" data-kind="${x.kind}">Copier un message pour mon tuteur</button>`:""}</details>`:""}
    </article>`;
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
  return exs.map((ex,n)=>`<details class="exc redac" data-rd="${sid}-${n}" style="--sc:${scol(sid)}"><summary><h3>${esc(ex.title.replace(/ \(.*\)$/,""))}</h3></summary><p class="muted small">${esc(sb?short(sb.name):"")} · partie rédigée · ${esc((ex.title.match(/\((.*)\)$/)||["",""])[1])}</p><p class="small">${esc(ex.ctx)}</p>${ex.tab?`<div class="rtab"><table>${(ex.tab[0].length>ex.tab.length?ex.tab[0].map((_,j)=>ex.tab.map(l=>l[j])):ex.tab).map((l,a)=>`<tr>${l.map((t,b)=>a&&b?`<td>${esc(t)}</td>`:`<th>${esc(t)}</th>`).join("")}</tr>`).join("")}</table></div>`:""}${ex.hyp?`<ul class="rhyp small">${ex.hyp.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}${ex.note?`<p class="muted small">${esc(ex.note)}</p>`:""}<p class="small">Écris ta réponse sur papier, puis ouvre les propositions pour comparer.</p>
  ${ex.qs.map((q,i)=>`<details class="rq"><summary><b>Q${i+1}.</b> ${esc(q.q)}</summary><details class="rp"><summary>Voir ${q.p.length} propositions de rédaction</summary>${q.p.map((x,j)=>`<p class="small"><b>Proposition ${j+1}</b><br>${esc(x)}</p>`).join("")}<p class="small rpts">🎯 ${esc(q.pts)}</p></details></details>`).join("")}</details>`).join("")}).join("")}
const dayFr=k=>new Date(k+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"});
const nextExam=()=>{const E=S.exams||{},n=new Date(),k=todayISO();return Object.keys(E).map(id=>({id,...E[id]})).filter(e=>e.d>k||(e.d===k&&n.getHours()*60+n.getMinutes()<e.m)).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.m-b.m)[0]};
function progView(){const P=S.schedule;if(!P)return "";const td=todayISO(),byId=Object.fromEntries(chaps().map(c=>[c.id,c])),F=S.fixed||{},E=S.exams||{};
  const sh=id=>{const sj=subj(id);return esc(sj?short(sj.name):"")};
  const days=[...new Set([...Object.keys(P),...Object.keys(F),...Object.values(E).map(e=>e.d)])].filter(k=>k>=td).sort();
  const rows=days.map(k=>{const cnt={};(P[k]||[]).forEach(id=>cnt[id]=(cnt[id]||0)+1);
    const ex=Object.keys(E).filter(id=>E[id].d===k).sort((a,b)=>E[a].m-E[b].m).map(id=>`<li><b>🎓 Épreuve · ${sh(id)} · ${esc(E[id].h)}</b></li>`).join("");
    const it=Object.keys(cnt).map(id=>{const c=byId[id];if(!c)return "";const ok=c.status!=="pas"&&c.status!=="decouverte";
      return `<li class="${ok?"pg-ok":""}">📖 ${esc(c.name)} <span class="pg-s">· ${sh(c.subjId)}${cnt[id]>1?` · ${cnt[id]} séances`:""}</span>${ok?" ✓":""}</li>`}).join("");
    // une séance programmée est faite quand la quête du même jour est terminée
    const dn=i=>((S.plan&&S.plan.sessions)||[]).some(x=>x.id==="f"+k+"-"+i&&x.status==="done"),twice=(kd,cid)=>kd==="exo"&&!!cnt[cid];
    const fx=(F[k]||[]).map(([kd,sid,cid,,pt],i)=>{if(twice(kd,cid)&&!pt)return "";const c=cid&&byId[cid],ok=dn(i);return `<li class="${ok?"pg-ok":""}">${PARTS[pt]?`🧮 ${PARTS[pt]} · `:KLBL[kd==="quiz"?"px":kd==="new"?"disc":kd]||""}${c?`${esc(c.name)} <span class="pg-s">· ${sh(sid)}</span>`:sh(sid)}${ok?" ✓":""}</li>`}).join("");
    const nb=(P[k]||[]).filter(id=>byId[id]&&!["maitrise","apprentissage","arevoir"].includes(byId[id].status)).length+(F[k]||[]).filter(([kd,,cid],i)=>!dn(i)&&!twice(kd,cid)).length,hasEx=Object.keys(E).some(id=>E[id].d===k);
    return `<details class="pg-day"${k===td?" open":""}><summary><b>${k===td?"Aujourd'hui":dayFr(k)}</b><span>${hasEx?"Épreuve":""}${hasEx&&nb?" · ":""}${nb?`${nb} séance${nb>1?"s":""}`:""}</span></summary><ul>${ex}${it}${fx}</ul></details>`}).join("");
  return `<h3 class="sec">Programme jusqu'aux partiels</h3><div class="pg">${rows}</div><p class="muted small">Un chapitre pas fini passe tout seul au jour suivant.</p>`}
function examBanner(){if(!S.examMode||!S.examStart||!chaps().length)return "";if(S.exams){const e=nextExam();if(!e)return "";const n=P.dayGap(todayISO(),e.d),sj=subj(e.id);return `<button class="exban" data-tab="examen"><b>${n?"J-"+n:"Aujourd'hui"}</b><span>${esc(sj?short(sj.name):"")} · ${dayFr(e.d)}, ${esc(e.h)}</span><i aria-hidden="true">›</i></button>`}const {d,w}=examLeft();return `<button class="exban" data-tab="examen"><span class="exban-k">MODE EXAMEN</span><b>J-${d}</b><span>Plus que ${w} semaine${w>1?"s":""} avant les partiels · examens blancs →</span></button>`}
const views={
today(){
  planWeek();
  const td=(new Date().getDay()+6)%7, L=layoutDay(td);
  const todo=dayTodo(L), fin=L.filter(o=>o.x.status!=="todo");
  const dl=new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}),off=(S.off||[]).includes(todayISO()),g=game();
  const tmr=td<6?layoutDay(td+1).filter(o=>o.x.status==="todo"&&o.x.kind!=="anki"):[],left=todo.reduce((a,o)=>a+qInfo(o.x).m,0),errs=errBanner();
  return `<section class="today">
    <div class="vhead"><div><p class="kicker">${dl[0].toUpperCase()+dl.slice(1)}</p><h2 class="vt">QUÊTES DU JOUR</h2></div>
      <button class="streak ${g.today?"":"dim"}" data-gamehelp aria-label="Série de ${g.streak} jours, niveau ${g.level}. Voir les règles">${FLAME}<b>${g.streak}</b></button></div>
    ${examBanner()}
    ${L.length&&!off?`<div class="dayprog2"><div class="segs" role="progressbar" aria-valuenow="${fin.length}" aria-valuemin="0" aria-valuemax="${L.length}" aria-label="${fin.length} quêtes sur ${L.length}">${L.map((o,i)=>`<i class="${i<fin.length?"on":""}"></i>`).join("")}</div><p class="small muted"><b>${fin.length}/${L.length}</b> ${fin.length>1?"faites":"faite"}${todo.length&&!off?` · encore ${fmt(left)}`:""}</p></div>`:""}
    <div class="tgrid"><div class="tcol">
    ${resumeCard()}
    ${todo.length?`<h3 class="sec">À faire maintenant</h3>${sessCard(todo[0])}`:off?`<div class="win"><b>Joker posé aujourd'hui.</b><span>Repose-toi : ta série est protégée et les chapitres reviennent demain.</span></div>`:L.length?`<div class="win"><b>Tout est fait pour aujourd'hui.</b><span>${errs?"S'il te reste de l'énergie, tes erreurs t'attendent juste en dessous.":"Tu peux souffler."}</span></div>`:chaps().length?`<div class="empty">Pas de quête aujourd'hui.</div>`:`<div class="win"><b>On commence ?</b><span>Ajoute tes matières, puis tes chapitres : ton planning se fait tout seul.</span><button class="btn primary big" style="margin-top:10px" data-sub="matieres" data-totab="reglages">AJOUTER MES MATIÈRES</button></div>`}
    </div><div class="tcol">
    ${off?"":memoCard()}
    ${todo.length>1?`<h3 class="sec">Ma journée</h3>${famList(todo,fin.filter(o=>famOf(o.x)===0).length)}<p class="muted small">Touche une ligne pour la faire passer en premier.</p>`:""}
    ${frHome()}
    ${errs}
    ${fin.length?`<details class="donebox"><summary><h3 class="sec">Terminées (${fin.length})</h3></summary><div class="qrs">${fin.map(o=>questRow(o.x)).join("")}</div></details>`:""}
    ${!off&&todo.length&&jokerLeft()?`<button class="jokerbtn" data-joker><b>Poser mon joker du jour</b><small>1 par semaine, sans casser ta série</small></button>`:""}
    ${tmr.length&&!todo.length&&!off&&L.length?`<details class="donebox"><summary><h3 class="sec">Prendre de l'avance sur demain</h3></summary><div class="qrs">${tmr.slice(0,4).map((o,i,A)=>questRow(o.x,{go:true,again:isNext(A,i)})).join("")}</div></details>`:tmr.length?`<p class="muted small tomorrow">Demain : ${[...new Set(tmr.map(o=>short(subj(o.x.subjId).name)))].slice(0,4).map(esc).join(", ")}</p>`:""}
    </div></div>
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
      ${isO?`${qcmChaps(s.id).length||pxAvail(s.id)?`<div class="row-2 sjc-go">${qcmChaps(s.id).length?`<button class="btn" data-qcm="${s.id}">QCM</button>`:""}${pxAvail(s.id)?`<button class="btn" data-partiel="${s.id}">Partiel</button>`:""}</div>`:""}<div class="sjc-list">${csAll.map(c=>{const t=tri(c),n=nextTxt(c);return c.hold?`<button class="chr t-gris held" data-opench="${c.id}"><i class="chr-d"></i><span class="chr-n">${esc(c.name)}</span><span class="chr-x">de côté</span></button>`:`<button class="chr t-${t}" data-opench="${c.id}"><i class="chr-d" aria-label="${LBL[t]}"></i><span class="chr-n">${esc(c.name)}</span>${n?`<span class="chr-x ${n==="aujourd'hui"?"now":""}">${n==="plus tard"?"":n}</span>`:""}</button>`}).join("")}
        <div class="chadd"><input id="nc-${s.id}" placeholder="Nouveau chapitre" aria-label="Nouveau chapitre en ${esc(short(s.name))}"><button class="btn" data-addch="${s.id}">Ajouter</button></div></div>`:""}
    </div>`};
  return `<section class="chv">
    <div class="vhead"><div><p class="kicker">${cnt.vert} acquis sur ${cs0.length}</p><h2 class="vt">MES CHAPITRES</h2></div></div>
    <div class="chv-tot" aria-hidden="true">${bar(cs0)}</div>
    <p class="chv-leg"><span class="t-vert"><i></i>${cnt.vert} acquis</span><span class="t-orange"><i></i>${cnt.orange} en cours</span><span class="t-rouge"><i></i>${cnt.rouge} à consolider</span><span class="t-gris"><i></i>${cnt.gris} pas vus</span></p>
    <div class="sjcs">${all.map(card).join("")}</div>
    <details class="mini how"><summary><b>Comment un chapitre change de couleur</b></summary>
      <p class="small">La date à droite est celle de la prochaine révision.</p>
      <p class="small"><b>À consolider</b> : vu, mais moins de 60 % retrouvé.</p>
      <p class="small"><b>En cours</b> : 60 à 80 % retrouvé, ou 60 % de ses cartes tenues une semaine.</p>
      <p class="small"><b>Acquis</b> : 80 % ou plus retrouvé, ou 80 % de ses cartes tenues une semaine. L'essentiel est su : tu passes à la suite, les détails se reprennent avant les partiels.</p>
    </details>
  </section>`;
},
reglages(){
  const V=volumes(),B=budget(),placed=Object.values(V).reduce((a,v)=>a+v.mins,0);
  const row=(k,sub)=>`<button class="setrow" data-sub="${k}"><span><b>${SUBS[k]}</b><small>${sub}</small></span><span aria-hidden="true">›</span></button>`;
  return `<section class="plus">
    <div class="vhead"><div><p class="kicker">Bilan, cartes et réglages</p><h2 class="vt">PLUS</h2></div></div>
    <div class="setlist">
      <button class="setrow" data-tab="bilan"><span><b>Mon bilan</b><small>Niveau, série, temps de travail, succès</small></span><span aria-hidden="true">›</span></button>
      <button class="setrow" data-tab="cartes"><span><b>Mes cartes</b><small>${(()=>{const q=CK.queue(cards(),cstats()).counts,n=q.n+q.l+q.r;return n?`${n} à réviser si tu veux`:`${cards().length} cartes`})()}</small></span><span aria-hidden="true">›</span></button>
      <button class="setrow" data-method><span><b>Ma méthode</b><small>Quoi faire à chaque étape d'un chapitre</small></span><span aria-hidden="true">›</span></button>
    </div>
    <h3 class="sec">Mon planning</h3>
    <div class="setlist">
      ${row("matieres",`${S.subjects.filter(s=>s.name.trim()).length} matières`)}
      ${row("contraintes",`${S.constraints.length} contrainte${S.constraints.length>1?"s":""}`)}
      ${row("temps",`${fmt(B)} par semaine`)}
      ${row("repartition",`${fmt(placed)} réparties`)}
    </div>
    <div class="setlist">
      <label class="setrow col2" for="examStart"><span><b>Partiels</b><small>Premier jour de la semaine d'examens</small></span><input type="date" id="examStart" data-examstart value="${esc(S.examStart||EXAM_DEFAULT)}"></label>
      <label class="setrow col2" for="coursesEnd"><span><b>Fin des cours</b><small>Jusque-là, de nouveaux chapitres arrivent ; ensuite, le plan passe en révision</small></span><input type="date" id="coursesEnd" data-coursesend value="${esc(S.coursesEnd||P.COURSES_END_DEFAULT)}"></label>
      <button class="setrow" data-ankion><span><b>Cartes du jour chaque matin</b><small>${S.anki===false?"désactivé":"activé"}</small></span><span class="sw ${S.anki===false?"":"on"}" aria-hidden="true"><i></i></span></button>
      <button class="setrow" data-spguide><span><b>Musique Spotify pendant le travail</b><small>${SP.connected()?"Connecté sur cet ordinateur":"Pas connecté"} · ordinateur seulement</small></span><span aria-hidden="true">›</span></button>
      <button class="setrow" data-cal><span><b>Calendrier</b><small>Ajouter ton planning à ton calendrier</small></span><span aria-hidden="true">›</span></button>
    </div>
    <div class="setlist"><button class="setrow" data-newweek><span><b>Recalculer ma semaine</b><small>Efface les quêtes cochées de la semaine et refait le planning</small></span></button></div>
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
    <p class="muted small">Ce qui ne bouge pas : cours, trajets, travail, sport, famille. Tes quêtes se placent dans ce qui reste.</p>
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
    <p class="muted small">Le temps que tu peux vraiment travailler chaque jour, pas le temps idéal.</p>
    ${S.availExample?`<p class="example">Valeurs d'exemple (celles de la vidéo). Remplace-les par les tiennes.</p>`:""}
    <div class="days">${DAYS.map((d,i)=>`<div class="day">
      <b>${d}</b>
      <span class="hint">${S.constraints.length?`${fmt(free[i])} libres au total`:""}</span>
      <div class="stepper"><button data-av="${i}" data-dv="-15" aria-label="Moins 15 minutes">−</button><output class="mono">${fmt(S.avail[i])}</output><button data-av="${i}" data-dv="15" aria-label="Plus 15 minutes">+</button></div>
    </div>`).join("")}</div>
    <div class="total"><b>Total hebdomadaire</b><span class="mono">${fmt(budget())}</span></div>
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
  return `<section class="weekview">
    <div class="vhead"><div><p class="kicker">${finN} quête${finN>1?"s":""} sur ${placed.length} · ${fmt(work)} de travail</p><h2 class="vt">LA SEMAINE</h2></div></div>
    <div class="days7" role="tablist" aria-label="Jours">${DAYS.map((d,i)=>{const xs=placed.filter(x=>x.day===i),f=xs.filter(x=>x.status!=="todo").length,ask=isPast(i)&&xs.some(x=>x.status==="todo");
      return `<button role="tab" class="d7 ${i===sel?"on":""} ${i===today?"is-today":""}" aria-selected="${i===sel}" data-wday="${i}"><span>${d.slice(0,3)}</span><b>${dd(i).getDate()}</b><small class="${ask?"ask":""}">${xs.length?`${f}/${xs.length}`:"–"}</small></button>`}).join("")}</div>
    <div class="dayhead"><h3>${DAYS[sel]} ${dd(sel).getDate()}${sel===today?" · aujourd'hui":""}</h3><span class="muted small">${L.length?fmt(L.filter(o=>o.x.status==="todo").reduce((a,o)=>a+qInfo(o.x).m,0)||tot):""}</span></div>
    ${L.length?`<div class="qrs">${L.slice().sort((a,b)=>(a.x.status==="todo"?0:1)-(b.x.status==="todo"?0:1)||famOf(a.x)-famOf(b.x)).map((o,i,A)=>questRow(o.x,{go:sel===today,past:isPast(sel),again:o.x.status==="todo"&&isNext(A,i)})).join("")}</div>`:`<div class="empty">Pas de quête ce jour-là.</div>`}
    ${unplaced.length?`<div class="warn">Pas assez de place pour : ${unplaced.map(x=>esc(subj(x.subjId).name)+" ("+fmt(x.mins)+")").join(", ")}. Ajoute du temps dans Réglages › Temps réel.</div>`:""}
    <details class="mini how"><summary><b>Comment ta semaine est calculée</b></summary>
      <p class="small">Les quêtes sont dans l'ordre conseillé, sans horaire : c'est toi qui choisis l'heure.</p>
      <p class="small">Aujourd'hui est figé. Les jours suivants se recalculent tout seuls selon ce que tu as fait et le niveau de chaque chapitre. Une matière sans chapitre n'est pas planifiée.</p>
    </details>
  </section>`;
},
cartes(){
  const q=CK.queue(cards(),cstats()), due=q.counts.n+q.counts.l+q.counts.r, all=cards();
  const mature=all.filter(k=>k.type===CK.REVIEW&&k.ivl>=21).length, young=all.filter(k=>k.type===CK.REVIEW&&k.ivl<21).length, fresh=all.filter(k=>k.type===CK.NEW).length;
  const subs=S.subjects.filter(s=>s.name.trim());
  return `<section class="cardsview">
    <div class="vhead"><div><p class="kicker">${all.length} cartes en tout</p><h2 class="vt">CARTES</h2></div></div>
    <div class="cbox">
      <div class="rv-counts big"><span class="n" title="Nouvelles">${q.counts.n}<small>nouvelles</small></span><span class="l" title="À apprendre">${q.counts.l}<small>à apprendre</small></span><span class="r" title="À revoir">${q.counts.r}<small>à revoir</small></span></div>
      ${due?`<button class="btn primary big" data-crev="all">RÉVISER · ${due} CARTE${due>1?"S":""}</button>`:`<p class="muted small">${all.length?(q.nextAhead?"Prochaine carte dans quelques minutes.":"Rien à réviser pour l'instant. Reviens demain."):"Pas encore de carte. Ajoute-les par chapitre ci-dessous, ou colle celles du tuteur à la fin d'une séance."}</p>`}
      <p class="muted small">Aujourd'hui : ${cstats().r} réponse${cstats().r>1?"s":""} · ${cstats().n}/${CK.CFG.newPerDay} nouvelles</p>
    </div>
    <h3 class="sec">Tes paquets</h3>
    ${subs.map(s=>{const cs=chaps().filter(c=>c.subjId===s.id);if(!cs.length)return"";
      return `<details class="dsub"><summary><b>${sdot(s.id)}${esc(short(s.name))}</b><span class="muted small">${cards().filter(k=>k.subjId===s.id).length} cartes</span></summary>
        <div class="qrows">${cs.map(c=>{const ks=cards().filter(k=>k.chapId===c.id),qq=CK.queue(cards(),cstats(),{filter:k=>k.chapId===c.id}),dd=qq.counts.n+qq.counts.l+qq.counts.r;
          return `<button class="deckrow" data-deck="${c.id}"><span class="dname">${esc(c.name)}</span><span class="dc">${ks.length?`${dd?`<i class="dot"></i>${dd} à voir · `:""}${ks.length}`:"+ ajouter"}</span></button>`}).join("")}</div></details>`}).join("")}
    <details class="mini how"><summary><b>Comment ça marche</b></summary>
      <p class="small">Même logique qu'Anki : une nouvelle carte passe par 1 min puis 10 min, puis revient le lendemain. Ensuite, chaque « Correct » allonge l'intervalle (×2,5 environ), « Difficile » le rallonge peu, « Facile » beaucoup, « À revoir » la fait réapprendre.</p>
      <p class="small">Les nouvelles cartes arrivent dans l'ordre où elles ont été créées (${CK.CFG.newPerDay} par jour au maximum) : aucune ne reste bloquée, et un cours a ses cartes dès le lendemain. La quête « Cartes du jour » ouvre directement ta révision chaque matin.</p>
      <p class="small">À la fin d'une séance, le message pour ton tuteur demande aussi des cartes sur ce que tu as raté : colle-les dans la fenêtre de fin de séance, elles sont rangées dans le bon chapitre.</p>
    </details>
  </section>`;
},
examen(){
  const E=S.exams||{},td=todayISO(),last=sid=>(S.qcmHist||[]).filter(h=>h.sid===sid&&h.partiel&&!h.cid).slice(-1)[0],nx=nextExam();
  const subs=S.subjects.filter(s=>s.name.trim()&&(PARTIELS[s.id]||E[s.id])).sort((a,b)=>{const x=E[a.id],y=E[b.id];return (x?x.d+String(x.m).padStart(4,"0"):"z")<(y?y.d+String(y.m).padStart(4,"0"):"z")?-1:1});
  const card=s=>{const P0=PARTIELS[s.id],e=E[s.id],past=e&&e.d<td,ok=new Set(chaps().filter(c=>c.subjId===s.id&&c.status!=="pas"&&!c.hold).map(c=>c.id)),pool=P0?P0.items.filter(q=>ok.has(q.cid)).length:0,L=last(s.id),n=e?P.dayGap(td,e.d):null;
    return `<article class="exc ${past?"past":""}" style="--sc:${scol(s.id)}"><div class="exc-h"><div><h3>${esc(short(s.name))}</h3>${e?`<p class="exc-d">${dayFr(e.d)}, ${esc(e.h)}</p>`:""}</div>${e?`<b class="exc-j">${past?"Passé":n?"J-"+n:"Aujourd'hui"}</b>`:""}</div>
      ${P0?`<p class="muted small">${P0.n} questions · ${EXFMT[P0.fmt]||""} · ${EXBAR(P0)}${L?` · dernier essai : <b>${String(Math.round(L.g/L.n*200)/10).replace(".",",")}/20</b>`:""}</p>
      ${past?"":`${rdView(s.id)}<button class="btn" data-partiel="${s.id}" ${pool?"":"disabled"}>${pool?"M'entraîner":"Découvre d'abord un chapitre"}</button>`}`:""}</article>`};
  return `<section class="examen">
    <div class="vhead"><div><p class="kicker">${nx?`Prochaine épreuve dans ${P.dayGap(td,nx.d)} jour${P.dayGap(td,nx.d)>1?"s":""}`:"Partiels"}</p><h2 class="vt">EXAMENS</h2></div></div>
    <div class="excs">${subs.map(card).join("")}</div>
    ${redacView()}${progView()}</section>`;
},
bilan(){
  const Pl=(S.plan?S.plan.sessions:[]).filter(x=>subj(x.subjId));
  const done=Pl.filter(x=>x.status==="done").length, part=Pl.filter(x=>(x.status==="partial"||x.status==="skipped")&&x.kind!=="anki"), todo=Pl.filter(x=>x.status==="todo").length;
  const over=Pl.length&&part.length/Pl.length>=.3, g=game(), ws=S.plan?S.plan.weekStart:mondayISO();
  const wxp=gameLog().filter(e=>e.d>=ws).reduce((t,e)=>t+(e.m||0),0);
  const cs=chaps(), cnt=k=>cs.filter(c=>c.status===k).length;
  const lv=[["pas","Pas vus","t-none"],["decouverte","À comprendre","sg-decouverte"],["arevoir","À consolider","sg-arevoir"],["apprentissage","En cours","sg-apprentissage"],["maitrise","Acquis","sg-maitrise"]];
  return `<section class="bilanview">
    <div class="vhead"><div><p class="kicker">Niveau ${g.level} · encore ${LVL-g.inLvl} XP pour le suivant</p><h2 class="vt">BILAN</h2></div></div>
    <div class="tiles">
      <div class="tile"><b>${wxp}</b><span>XP cette semaine</span></div>
      <div class="tile"><b>${g.level}</b><span>niveau · ${g.inLvl}/${LVL} XP</span></div>
      <div class="tile"><b class="cream">${g.streak} j</b><span>série en cours</span></div>
      <div class="tile"><b class="rose">${done}</b><span>quêtes faites</span></div>
      <div class="tile"><b>${part.length}</b><span>pas finies ou pas faites</span></div>
      <div class="tile"><b>${todo}</b><span>à venir</span></div>
    </div>
    ${bossBar(false)}
    ${(()=>{const b=boss();return b.days>0&&b.todo&&!S.schedule?`<p class="pace ${b.pace>2?"hot":""}">Il reste <b>${b.todo} chapitre${b.todo>1?"s":""}</b> à commencer et <b>${b.weeks} semaine${b.weeks>1?"s":""}</b> avant les partiels : vise <b>${b.pace} nouveau${b.pace>1?"x":""} chapitre${b.pace>1?"s":""} par semaine</b> pour tout voir et garder la dernière semaine pour réviser.</p>`:""})()}
    ${over?`<div class="warn">Beaucoup de quêtes pas finies : l'objectif était trop ambitieux, ce n'est pas un manque de discipline. Baisse ton temps réel la semaine prochaine (Réglages › Temps réel).</div>`:""}
    ${progress()}
    <h3 class="sec">Succès · ${Object.keys(S.ach||{}).length}/${ACH.length}</h3>
    <div class="achs">${ACH.map(a=>{const on=S.ach&&S.ach[a.id];return `<div class="ach ${on?"on":""}" title="${esc(a.h)}"><span class="ach-i" aria-hidden="true">${on?'<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24" width="16" height="16"><rect x="6" y="11" width="12" height="9" rx="2" fill="currentColor"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>'}</span><b>${esc(a.t)}</b><small>${on?"débloqué le "+frDate(on):esc(a.h)}</small></div>`}).join("")}</div>
    <h3 class="sec">Niveau de tes chapitres</h3>
    <div class="lvls">${cs.length?lv.map(([k,t,c])=>{const n=cnt(k);return `<div class="lvrow"><span class="lvname">${t}</span><div class="lvtrack"><i class="${c}" style="width:${cs.length?n/cs.length*100:0}%"></i></div><b>${n}</b></div>`}).join(""):`<p class="muted small">Pas encore de chapitres.</p>`}</div>
    ${part.length?`<details class="donebox"><summary><h3 class="sec">Pas finies cette semaine (${part.length})</h3></summary><p class="muted small">Elles reviennent toutes seules dans ton planning. Tu peux aussi en poser une à un jour précis.</p><div class="redo">${part.map(x=>`<div class="redo-c"><b>${esc(subj(x.subjId).name)}</b><small>${DAYS[x.day]??""} · ${x.status==="skipped"?"pas fait":"pas fini"}${x.note?" · "+esc(x.note):""}</small>
      <div class="redo-a"><select id="rd-${x.id}" aria-label="Jour du rattrapage">${DAYS.map((d,i)=>`<option value="${i}">${d}</option>`).join("")}</select><select id="rm-${x.id}" aria-label="Durée"><option value="30">30 min</option><option value="45">45 min</option><option value="60" selected>1 h</option></select><button class="btn" data-extra="${x.id}">Rattraper</button></div></div>`).join("")}</div></details>`:""}
    <details class="mini how"><summary><b>Les règles du jeu</b></summary>
      <p class="small"><b>À la fin d'une quête</b> : arrête la matière, passe à la suivante, note ce qui n'est pas fini, et prévois un rattrapage séparé si besoin.</p>
      <p class="small"><b>À éviter</b> : décaler toute la semaine, laisser une matière déborder sur la suivante, refaire un planning plus ambitieux pour rattraper.</p>
      <p class="small"><b>XP</b> : 1 minute travaillée = 1 XP. Un niveau tous les ${LVL} XP. Journée parfaite (toutes les quêtes du jour faites) : +25 XP. La série compte les jours d'affilée avec au moins une quête faite.</p>
      <p class="small"><b>Boss des partiels</b> : 4 PV par chapitre. Chaque niveau gagné sur un chapitre (À comprendre → À consolider → En cours → Acquis) lui retire 1 PV. Le but : l'amener le plus bas possible avant la semaine d'examens.</p>
    </details>
  </section>`;
}
};

let lastView="", lastDay=todayISO();
function renderTabs(){
  const nav=document.getElementById("tabs"); if(!nav)return;
  nav.innerHTML=TABS.map(t=>`<button class="tab" data-tab="${t.k}" ${S.tab===t.k||(t.k==="reglages"&&INPLUS.includes(S.tab))?'aria-current="page"':""}><svg viewBox="0 0 24 24" aria-hidden="true">${t.i}</svg><span>${t.t}</span></button>`).join("");
}
function render(){
  chaps().forEach(c=>{if(c.status==="encours")c.status="apprentissage"});
  if(!S.tab||!(TABS.some(t=>t.k===S.tab)||INPLUS.includes(S.tab)))S.tab="today";
  const key=S.tab+"/"+(S.tab==="reglages"?(S.sub||""):"");
  const y=window.scrollY;lastDay=todayISO();
  document.documentElement.classList.toggle("exam",!!S.examMode);
  renderTabs();renderBudget();
  const a=document.activeElement, aid=a&&a.id, sel=a&&a.selectionStart;
  const v=S.tab==="reglages"&&S.sub&&views[S.sub]?views[S.sub]():views[S.tab]();
  const main=document.getElementById("main");
  main.innerHTML=(S.tab==="reglages"&&S.sub||INPLUS.includes(S.tab)?`<button class="backbtn" ${S.sub?'data-sub=""':'data-tab="reglages"'}>‹ Plus</button>`:"")+v;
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
/* PAUSES : on compte le travail enchaîné (cours, QCM, partiels, exercices), avec ou sans minuteur.
   S.focusRun = {d, m: minutes depuis la dernière grande pause, p: minutes depuis la dernière pause, at: fin de la dernière activité}.
   25 min enchaînées → 5 min ; 45 min → 10 min ; 100 min → 20 min. Une vraie coupure remet le compteur à zéro. */
let PAUSE_ASK=false;
function runNext(min){const now=Date.now(),d=todayISO(),R=S.focusRun&&S.focusRun.d===d?{p:0,...S.focusRun}:{d,m:0,p:0,at:now-min*60000},idle=(now-R.at)/60000-min;
  if(idle>=30)R.m=0;if(idle>=12)R.p=0;R.m+=min;R.p+=min;R.at=now;return R}
function runAdd(min){S.focusRun=runNext(min);PAUSE_ASK=true}
const breakLen=(R,base)=>!R||R.d!==todayISO()?base||0:R.m>=100?P.BIG_PAUSE:Math.max(base||0,R.p>=45?10:R.p>=25?5:0);
function breakReset(pm){const R=S.focusRun;if(pm&&R){R.p=0;if(pm>=P.BIG_PAUSE)R.m=0}}
function startBreak(pm){breakReset(pm);PAUSE_ASK=false;S.timer={phase:"pause",endAt:Date.now()+pm*60000,total:pm*60000,big:pm>=P.BIG_PAUSE};timerMin=false}
// séance cochée sans minuteur : on ne la compte que si le temps a vraiment pu passer (plusieurs séances cochées d'un coup → une seule)
const realDone=x=>{const R=S.focusRun;return !R||R.d!==todayISO()||Date.now()-R.at>=workOf(x.mins)*30000};
const endPeek=x=>(S.timer?S.timer.sid===x.id:realDone(x))?breakLen(runNext(workOf(x.mins)),P.endPauseOf(x.mins)):0;
function endPause(x){runAdd(workOf(x.mins));const pm=breakLen(S.focusRun,P.endPauseOf(x.mins));breakReset(pm);PAUSE_ASK=false;return pm}
// pause à venir en quittant un résultat de QCM ou de partiel
const nextBreak=()=>S.timer||!nextQuest()?0:Math.max(S.pauseDue?S.pauseDue.m:0,PAUSE_ASK?breakLen(S.focusRun,0):0);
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
    <p class="kicker">${sdot(x.subjId)}${esc(subj(x.subjId).name)}</p><h2 id="rtT">${esc(c?c.name:"Avant de commencer")}</h2>
    <button class="rt-step" data-rphone aria-pressed="false"><span class="rt-n">1</span><span><b>Téléphone hors de portée</b><small>Ou en mode « Ne pas déranger ».</small></span><span class="rt-ok" aria-hidden="true">✓</span></button>
    <div class="rt-step static"><span class="rt-n">2</span><label for="rGoal"><b>Mon objectif pour cette séance</b><small>${prev?"Dernière fois : "+esc(prev):"Une chose précise et faisable en "+workOf(x.mins)+" min."}</small>
      <input id="rGoal" maxlength="90" value="${esc(x.goal||"")}" placeholder="ex : finir la partie 2"></label></div>
    <div class="rt-step static" id="rtBreath"><span class="rt-n">3</span><span><b>1 minute de respiration</b><small>Facultatif, pour te poser.</small></span><button class="btn" data-rbreath>Respirer</button></div>
    <details class="rt-method"><summary>Ta séance, étape par étape</summary>${methodList(x.kind)}</details>
    <button class="btn primary big" data-rgo="${x.id}">C'EST PARTI</button>
    <p class="muted small" style="text-align:center">${P.segsOf(workOf(x.mins)).length>1?P.segsOf(workOf(x.mins)).length+" Pomodoros de 25 min, 5 min de pause entre les deux":workOf(x.mins)+" min de concentration"}</p>
  </div>`;
  m.hidden=false;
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
        <span class="kicker">${paused?"EN PAUSE":T.big?"GRANDE PAUSE":mini?"PETITE PAUSE":pause?"PAUSE":nseg>1?`POMODORO ${(T.seg||0)+1}/${nseg} · CONCENTRATION`:"CONCENTRATION"}</span>
        <button class="focus-min" data-minimize aria-label="Réduire le minuteur" title="Réduire"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
      <div class="ring"><svg viewBox="0 0 240 240" aria-hidden="true"><circle class="ring-bg" cx="120" cy="120" r="${R}"/><circle class="ring-fg" cx="120" cy="120" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-frac)}"/></svg>
        <div class="ring-t"><span class="clock ${paused?"blink":""}">${clock}</span>${T.phase==="work"&&!T.segEnd?`<span class="tadj" aria-label="Ajuster le temps restant"><button data-tadj="-5" aria-label="Retirer 5 minutes">−5</button><button data-tadj="-1" aria-label="Retirer 1 minute">−1</button><button data-tadj="1" aria-label="Ajouter 1 minute">+1</button><button data-tadj="5" aria-label="Ajouter 5 minutes">+5</button></span>`:""}<small>${T.segEnd?(mini?"Pause terminée · temps en plus":"Pomodoro terminé · temps en plus"):paused?"en pause":pause?"avant la reprise":`+${workOf(x.mins)} XP à la fin`}</small></div></div>
      ${mini?`<h2>Petite pause</h2><p class="focus-c">Ensuite : Pomodoro ${(T.seg||0)+2}/${nseg} · ${esc(subj(x.subjId).name)}</p>`:pause?`<h2>${T.big?"Marche, mange, lâche l'écran":"Lève-toi, bois de l'eau"}</h2>${nextUp?`<p class="focus-c">Ensuite : ${esc(nextUp)}</p>`:""}`:`<h2>${sdot(x.subjId)}${esc(subj(x.subjId).name)}</h2>${c?`<p class="focus-c">${esc(c.name)}</p>`:""}${x.goal?`<p class="focus-goal">Objectif : ${esc(x.goal)}</p>`:""}`}
      <div class="pills">${paused||T.segEnd?"":`<span class="pill">${pause?"Reprise à "+fmtT(Math.round((T.endAt-new Date().setHours(0,0,0,0))/60000)):"Fin à "+fmtT(Math.round((T.endAt-new Date().setHours(0,0,0,0))/60000))}</span>`}${!pause&&notionUrl(subj(x.subjId))?`<a class="pill" href="${esc(notionUrl(subj(x.subjId)))}" target="_blank" rel="noopener">Ouvrir mon cours</a>`:""}</div>
      ${mini?`<button class="btn primary big" data-skipmini>${T.segEnd?`REPRENDRE · POMODORO ${(T.seg||0)+2}/${nseg}`:"Reprendre maintenant"}</button>`:pause?`<button class="btn primary big" data-skippause>PASSER À LA SUITE</button>`:T.segEnd&&!mini?`<div class="kw-box"><b>${mkind(x.kind)==="disc"?"Cours fermé : écris tes 5 mots clés":"Cours fermé : redis 3 choses de mémoire"}</b><small>${mkind(x.kind)==="disc"?"Ceux de la partie que tu viens de voir, avec une demi-ligne chacun. 3 min, puis pause.":"Ce que tu viens de revoir, sans regarder. Puis pause."}</small></div><button class="btn primary big" data-startmini>C'EST FAIT · LANCER LA PAUSE</button>`:`<div class="focus-acts"><button class="btn big" data-${paused?"tresume":"tpause"}>${paused?"▶ REPRENDRE":"❚❚ PAUSE"}</button><button class="btn primary big" data-endnow>J'AI FINI</button></div><button class="btn ghost restart" data-trestart>↺ Remettre à zéro</button>`}
      ${!pause&&x&&mkind(x.kind)!=="anki"?stepList(x):""}
    </div>`;
  }
  // une fois le temps écoulé (T.rang), plus de tic-tac : la fenêtre de fin s'ouvre une seule fois
  if(!tick&&!T.rang)tick=setInterval(()=>{if(S.timer&&S.timer.pausedLeft==null&&!S.timer.rang&&!S.timer.segEnd&&Date.now()>=S.timer.endAt){clearInterval(tick);tick=null;beep();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}if(S.timer.phase==="pause"){S.timer=null;commit();toast("Pause terminée, on y retourne")}else if(S.timer.phase==="mini"){S.timer.segEnd=true;save();renderTimer()}else if(S.timer.segs&&S.timer.seg<S.timer.segs.length-1){S.timer.segEnd=true;save();renderTimer()}else{S.timer.rang=true;timerMin=true;save();renderTimer();openEnd(S.timer.sid,true)}}else renderTimer()},1000);
}
function openEnd(sid,rang){
  const x=S.plan.sessions.find(s=>s.id===sid); if(!x)return;
  const m=document.getElementById("modal");
  const c=x.chapId&&chaps().find(c=>c.id===x.chapId), cur=c?(c.status==="pas"?"decouverte":c.status):"";
  const fromTimer=S.timer&&S.timer.sid===sid, g=game(), isDisc=mkind(x.kind)==="disc", td=todayISO();
  const more=c&&(S.plan.sessions.some(y=>y!==x&&y.chapId===c.id&&y.status==="todo"&&mkind(y.kind)==="disc")||Object.keys(S.schedule||{}).some(k=>k>td&&S.schedule[k].includes(c.id)));
  m.innerHTML=`<div class="sheet game" role="dialog" aria-modal="true" aria-labelledby="endT">
    <div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">${rang?"Temps écoulé":`+${workOf(x.mins)} XP · série de ${g.today?g.streak:g.streak+1} j`}</p>
    <h2 id="endT" class="vt">BIEN JOUÉ</h2>
    ${c?`<label class="endchap"><span>${sdot(x.subjId)}${esc(subj(x.subjId).name)}</span>
      <select id="endChap" data-sid="${sid}" data-rang="${rang?1:""}">${chaps().filter(k=>k.subjId===x.subjId).map(k=>`<option value="${k.id}" ${k.id===c.id?"selected":""}>${esc(k.name)}</option>`).join("")}</select>
      </label>`:`<p class="muted">${esc(subj(x.subjId).name)}</p>`}
    ${c&&isDisc?`<div class="defi"><b>Tu as fini ce chapitre ?</b><div class="stagebox opts two" role="radiogroup" aria-label="Chapitre fini ?">
        <button type="button" class="opt ${more?"":"on"}" data-cst="apprentissage" role="radio" aria-checked="${!more}"><b>Oui, en entier</b><span>place au QCM</span></button>
        <button type="button" class="opt ${more?"on":""}" data-cst="decouverte" role="radio" aria-checked="${!!more}"><b>Pas encore</b><span>la suite à la prochaine séance</span></button></div></div>`
    :c?`<div class="defi"><b>Ce que tu as retrouvé</b>${mkind(x.kind)==="exo"?`<p>Compte seulement les exercices réussis seule, après correction.</p>`:mkind(x.kind)==="review"&&chTest(x)?`<p>Pas encore fait le test ? Il règle ça tout seul.</p>${chTest(x,"")}`:""}${stageBox(cur)}</div>`:""}
    ${c&&S.anki!==false?`<details class="defi"><summary><b>Coller les cartes de ton tuteur</b> <span class="muted small">(${cards().filter(k=>k.chapId===c.id).length} dans ce chapitre)</span></summary>
      <p>Colle ici les cartes données par ton tuteur (une par ligne, « Question :: Réponse »), ou écris-les toi-même.</p>
      <textarea id="endCards" rows="4" placeholder="Qui a proposé le modèle écologique ? :: Bronfenbrenner"></textarea></details>`:""}
    ${c&&P.segsOf(workOf(x.mins)).length>1?(()=>{const cs=chaps().filter(k=>k.subjId===x.subjId&&k.id!==c.id),all=chaps().filter(k=>k.subjId===x.subjId),i=all.findIndex(k=>k.id===c.id),guess=(all[i+1]&&all[i+1].id!==c.id?all[i+1]:cs[0]);return cs.length?`<details class="defi" id="end2"><summary><b>Le 2e Pomodoro portait sur un autre chapitre</b></summary>
      <label class="endchap"><span>Chapitre du 2e Pomodoro</span><select id="endChap2">${cs.map(k=>`<option value="${k.id}" ${guess&&k.id===guess.id?"selected":""}>${esc(k.name)}</option>`).join("")}</select></label>
      <p>Et sur ce chapitre-là, tu retrouves…</p>${stageBox("decouverte")}</details>`:""})():""}
    <label class="check" ${c&&isDisc?"hidden":""}><input type="checkbox" id="notDone"> <span>Je n'ai pas fini</span></label>
    <textarea id="endNote" ${c&&isDisc?"data-disc":""} placeholder="${c&&isDisc?"Où tu t'es arrêtée (facultatif)":"Ce qui reste à faire (ex. exercices 4 à 6)"}" ${c&&isDisc&&more?"":"hidden"}>${esc(x.note||"")}</textarea>
    <div class="sheet-acts">${c&&isDisc&&(QCM[c.id]||[]).length?`<button class="btn primary big" id="finQ" data-finish="${sid}" data-thenqcm="${c.id}" ${more?"hidden":""}>VALIDER ET FAIRE LE QCM<small class="lb-sub">${QCM[c.id].length} questions · environ ${qcmMin(c.subjId,QCM[c.id].length)} min</small></button>`:""}<button class="btn ${c&&isDisc&&(QCM[c.id]||[]).length&&!more?"":"primary "}big" id="finV" data-finish="${sid}">${endPeek(x)>0?`VALIDER · PAUSE ${endPeek(x)} MIN`:"VALIDER"}</button>${fromTimer?"":`<button class="btn ghost" data-closemodal>Annuler</button>`}</div>
  </div>`;
  m.hidden=false;
}
document.addEventListener("change",e=>{if(e.target.id!=="endChap")return;const x=S.plan.sessions.find(s=>s.id===e.target.dataset.sid);if(!x)return;x.chapId=e.target.value;save();openEnd(x.id,!!e.target.dataset.rang)});
function openChap(id){
  const c=chaps().find(c=>c.id===id); if(!c)return;
  const m=document.getElementById("modal");
  m.innerHTML=`<div class="sheet game" role="dialog" aria-modal="true" aria-labelledby="chT">
    <div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">${esc(subj(c.subjId).name)}</p>
    <h2 id="chT">${esc(c.name)}</h2>
    <p class="chst"><em class="st-${c.status}">${c.hold?"Mis de côté":CST[c.status].t}</em><span class="muted small">${c.last?`Vu le ${frDate(c.last)}`:""}${c.next&&c.status!=="pas"?`${c.last?" · ":""}à revoir le ${frDate(c.next)}`:""}</span></p>
    <div class="picks">${(()=>{const go=(at,t,s)=>`<button class="pickrow" ${at}><span><b>${t}</b><small>${s}</small></span><i aria-hidden="true">›</i></button>`,nq=(QCM[c.id]||[]).length,np=PARTIELS[c.subjId]?pxCount(c.subjId,c.id):{n:0},pas=c.status==="pas",n=notionUrl(subj(c.subjId));
      return `${n?`<a class="pickrow" href="${esc(n)}" target="_blank" rel="noopener"><span><b>Ouvrir mon cours</b><small>dans Notion</small></span><i aria-hidden="true">›</i></a>`:""}${nq?go(`data-qcmgo="${c.subjId}" data-cid="${c.id}"`,"QCM de compréhension",`${nq} questions${pas?" · à faire après le cours":""}`):""}${frRow(c.id)}${gdRow(c.id)}${np.n?go(`data-partielgo="${c.subjId}" data-cid="${c.id}"`,"Entraînement partiel",`${np.n} question${np.n>1?"s":""}${pas?" · à faire après le QCM":` · ${rdTxt(rdOf(c.subjId,c.id))}`}`):""}`})()}</div>
    <details class="defi"><summary><b>Changer son niveau</b></summary>${stageBox(c.status==="pas"?"":c.status)}
      <button type="button" class="opt wide ${c.status==="pas"?"on":""}" data-cst="pas"><b>Pas vu</b><span>le chapitre attend son tour</span></button>
      <button class="btn primary big" data-chsave="${c.id}">ENREGISTRER</button></details>
    <details class="defi"><summary><b>Autres actions</b></summary>
      <button class="btn" data-deck="${c.id}">Cartes du chapitre (${cards().filter(k=>k.chapId===c.id).length})</button>
      <button class="btn" data-tutor="${c.id}" data-kind="${c.status==="pas"||c.status==="decouverte"?"disc":"review"}">Copier un message pour mon tuteur</button>
      <div class="row-2"><button class="btn" data-chmove="${c.id}" data-dir="-1" ${chaps().filter(x=>x.subjId===c.subjId)[0]===c?"disabled":""}>↑ Monter</button><button class="btn" data-chmove="${c.id}" data-dir="1" ${chaps().filter(x=>x.subjId===c.subjId).slice(-1)[0]===c?"disabled":""}>↓ Descendre</button></div>
      <button class="btn" data-hold="${c.id}">${c.hold?"Remettre au programme":"Mettre de côté"}</button>
      <button class="btn ghost danger" data-delch="${c.id}">Supprimer le chapitre</button></details>
  </div>`;
  m.hidden=false;
}
function openSkip(sid){
  const x=S.plan.sessions.find(s=>s.id===sid); if(!x)return;
  const m=document.getElementById("modal");
  m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="skT"><div class="grab" aria-hidden="true"></div><button class="sheet-x" data-closemodal aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <p class="kicker">${esc(subj(x.subjId).name)}</p><h2 id="skT">Pas fait ?</h2>
    <p class="muted">Pas grave : ce qui manque revient tout seul les jours suivants.</p>
    <label for="skNote" class="small">Pourquoi ? (facultatif)</label>
    <textarea id="skNote" placeholder="ex. trop fatiguée, rendez-vous, j'ai pris du retard le matin">${esc(x.note||"")}</textarea>
    <div class="sheet-acts"><button class="btn primary big" data-skipok="${sid}">NOTER PAS FAIT</button></div>
    <details class="defi skip-alt"><summary><b>J'ai fait autre chose à la place</b></summary>
      <select id="skSubj" data-sksubj aria-label="Matière faite">${S.subjects.filter(s=>s.name.trim()).map(s=>`<option value="${s.id}" ${s.id===x.subjId?"selected":""}>${esc(s.name)}</option>`).join("")}</select>
      <select id="skChap" aria-label="Chapitre">${chapOpts(x.subjId)}</select>
      ${stageBox("apprentissage")}
      <button class="btn" data-skipswap="${sid}">Enregistrer ce que j'ai fait</button>
    </details>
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
  t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>{t.classList.remove("show");undoSnap=null},undo?6000:2800);
}
const snap=()=>JSON.stringify(S);
// pause gardée de côté pendant le QCM lancé juste après un cours : elle démarre quand on quitte le QCM
function duePause(){if(S.pauseDue&&Date.now()-S.pauseDue.at>90*60000)delete S.pauseDue;if(!S.pauseDue&&!PAUSE_ASK)return;const pm=nextBreak();delete S.pauseDue;PAUSE_ASK=false;if(pm)startBreak(pm);commit()}
function closeModal(){pauseRun();duePause();clearInterval(brTick);brTick=null;clearInterval(pxTick);pxTick=null;const m=document.getElementById("modal");m.classList.add("closing");const s=m.firstElementChild;setTimeout(()=>{m.classList.remove("closing");if(m.firstElementChild!==s)return;m.hidden=true;m.classList.remove("full");m.innerHTML=""},180)}
/* ---------- events ---------- */
document.addEventListener("click",e=>{
  if(e.target.id==="modal"){closeModal();return}
  {const pk=!e.target.closest("button")&&e.target.closest("[data-pick]");if(pk){PICK=pk.dataset.pick;render();window.scrollTo({top:0,behavior:"smooth"});return}}
  const b=e.target.closest("button")||e.target.closest(".flip[data-rvshow]")||e.target.closest("tr[data-opench]"); if(!b)return;
  const d=b.dataset;
  if(d.home!=null){closeModal();S.tab="today";commit();window.scrollTo(0,0);return}
  if(d.redac){S.tab="examen";commit();const z=document.querySelector(`[data-rd="${d.redac}-${d.rdi||0}"]`);if(z){z.open=true;z.scrollIntoView({block:"start"})}return}
  if(d.resume){const [k,sid,cid,er]=d.resume.split("|");PX=null;QZ=null;if(k==="px")startPartiel(sid,cid||null,!!er);else startQcm(sid,true,cid||null);return}
  if(d.dropdraft){const k=d.dropdraft,v=getDraft(k);putDraft(k,null);render();toast("Abandonné");return}
  if(d.tab){if(!document.getElementById("modal").hidden)closeModal();S.tab=d.tab;if(d.tab!=="reglages")S.sub=null;if(d.tab==="semaine")S.weekDay=null;commit();return}
  if(d.wday!=null){S.weekDay=+d.wday;commit();return}
  if(d.sub!=null){if(d.totab)S.tab=d.totab;S.sub=d.sub||null;commit();return}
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
    {const en=document.getElementById("endNote");x.note=en&&!en.hidden?en.value.trim():""}
    logDrop(x.id);const wasT0=S.timer&&S.timer.sid===x.id&&(S.timer.phase==="work"||S.timer.phase==="mini");logAdd(x,wasT0&&S.timer.total?Math.min(workOf(x.mins),Math.round(((S.timer.done||0)+(S.timer.phase==="work"?S.timer.total-(S.timer.pausedLeft??Math.max(0,S.timer.endAt-Date.now())):0))/60000)) || workOf(x.mins):workOf(x.mins));
    const wasTimer=S.timer&&S.timer.sid===x.id;
    let due=0;if(wasTimer||(!S.timer&&realDone(x))){let pm=endPause(x);S.timer=null;timerMin=false;if(d.thenqcm)due=pm;else if(pm>0&&nextQuest())startBreak(pm)}
    if(d.thenqcm&&c){closeModal();if(due)S.pauseDue={m:due,at:Date.now()};commit();QZ=null;startQcm(c.subjId,true,c.id);return}
    closeModal();commit();toast((c&&on?`+${workOf(x.mins)} XP · tu le revois le ${frDate(c.next)}`:`+${workOf(x.mins)} XP`)+(newC?` · +${newC} carte${newC>1?"s":""}`:""),before);return}
  if(d.diff){subj(d.diff).diff=b.dataset.d;commit();return}
  if(d.addsub!=null){const s={id:uid(),name:"",diff:"y",coef:"",manual:null,exam:false};S.subjects.push(s);commit();document.getElementById("n-"+s.id)?.focus();return}
  if(d.delsub){const before=snap();S.subjects=S.subjects.filter(s=>s.id!==d.delsub);commit();toast("Matière supprimée",before);return}
  if(d.delc){const before=snap();S.constraints=S.constraints.filter(c=>c.id!==d.delc);commit();toast("Contrainte supprimée",before);return}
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
  if(d.done){const g=S.plan.sessions.find(s=>s.id===d.done);if(g&&g.kind==="guide"){const before=snap();g.status="done";commit();toast("Quête faite",before);return}openEnd(d.done);return}
  if(d.closemodal!=null){closeModal();return}
  if(d.cst){(b.closest(".defi")||b.closest(".stagebox")).querySelectorAll("[data-cst]").forEach(z=>{z.classList.toggle("on",z===b);z.setAttribute("aria-checked",z===b)});const en=document.getElementById("endNote");if(en&&en.dataset.disc!=null){const no=d.cst==="decouverte",fq=document.getElementById("finQ");en.hidden=!no;if(fq){fq.hidden=!no?false:true;document.getElementById("finV").classList.toggle("primary",no)}}return}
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
    if(j>=0&&j<A.length){[A[i],A[j]]=[A[j],A[i]];commit();openChap(c.id);const z=document.querySelector("#modal [data-chmove]");if(z)z.closest("details").open=true}return}
  if(d.chk!=null){const x=S.plan&&S.plan.sessions.find(s=>s.id===d.chk);if(x){const i=+d.i;x.chk=x.chk||[];x.chk[i]=!x.chk[i];const li=b.closest(".stp");li.classList.toggle("on",x.chk[i]);b.setAttribute("aria-pressed",x.chk[i]);b.querySelector(".stp-n").textContent=x.chk[i]?"✓":i+1;save()}return}
  if(d.parts){const x=S.plan&&S.plan.sessions.find(s=>s.id===d.parts);if(x){x.parts=(x.parts||0)+1;const n=b.closest(".stp-c").querySelector("[data-partsn]");if(n)n.textContent=x.parts;save()}return}
  if(d.mapsubj){const mk=d.mapsubj;setTimeout(()=>{const h=document.querySelector(`[data-mapsubj="${mk}"]`);if(h&&(h.getBoundingClientRect().top<8||h.getBoundingClientRect().top>innerHeight*.6))h.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},30);if(S.tab==="chapitres"&&S.chFilter&&S.mapSubj===d.mapsubj)S.chFilter=false;else{S.mapSubj=d.mapsubj;S.chFilter=true}commit();return}
  if(d.chall!=null){S.chFilter=false;commit();return}
  if(d.chsave){const before=snap(),c=chaps().find(c=>c.id===d.chsave),on=document.querySelector("#modal [data-cst].on");
    if(c&&on&&on.dataset.cst!==c.status){const k=on.dataset.cst;c.status=k;if(k==="pas"){c.next=null}else{c.last=todayISO();c.next=addDays(todayISO(),CST[k].d)}}
    closeModal();commit();toast(c?`Niveau : ${CST[c.status].t.toLowerCase()}`:"Enregistré",before);return}
  if(d.guess){const box=b.closest(".stagebox");box.querySelectorAll("[data-cst]").forEach(z=>z.classList.toggle("on",z.dataset.cst===d.guess));box.querySelectorAll("[data-guess]").forEach(z=>z.classList.toggle("on",z===b));return}
  if(d.addch){const inp=document.getElementById("nc-"+d.addch),n=inp.value.trim();if(!n)return;chaps().push({id:uid(),subjId:d.addch,name:n,status:"pas",last:null,next:null,revs:0});commit();toast("Chapitre ajouté");document.getElementById("nc-"+d.addch)?.focus();return}
  if(d.partiel){openPartielChoice(d.partiel);return}
  if(d.partielgo){PX=null;startPartiel(d.partielgo,d.cid||null,!!d.errs);if(PX&&d.pxsess)PX.sess=d.pxsess;else if(!PX&&d.errs&&d.pxsess&&S.plan){const x=S.plan.sessions.find(s=>s.id===d.pxsess);if(x&&x.status==="todo"){x.status="done";commit()}}return}
  if(d.pxtog&&PX&&!PX.done){const cur=PX.ans[PX.i]||"",L=d.pxtog;PX.ans[PX.i]=("abcde".split("").filter(x=>x===L?!cur.includes(x):cur.includes(x))).join("")||undefined;renderPartiel();return}
  if(d.pxans&&PX&&!PX.done){const q0=PX.qs[PX.i];if(q0.v!==undefined&&PX.ans[PX.i])return;PX.ans[PX.i]=d.pxans;renderPartiel();
    if(q0.v===undefined&&PX.i+1<PX.qs.length){const run=PX,i=PX.i;clearTimeout(pxGo);pxGo=setTimeout(()=>{if(PX===run&&!PX.done&&PX.i===i&&document.querySelector("#modal .px-run")){qLeave(PX,true);PX.i++;renderPartiel()}},320)}return}
  if(b.hasAttribute("data-pxnext")&&PX){clearTimeout(pxGo);qLeave(PX,!!PX.ans[PX.i]);PX.i++;renderPartiel();return}
  if(b.hasAttribute("data-pxprev")&&PX){clearTimeout(pxGo);qLeave(PX,!!PX.ans[PX.i]);PX.i=Math.max(0,PX.i-1);renderPartiel();return}
  if(b.hasAttribute("data-pxsubmit")&&PX){clearTimeout(pxGo);const left=PX.qs.length-PX.ans.filter(Boolean).length;if(left&&pxTimed()&&(!b.dataset.sure||Date.now()-b.dataset.sure<1200)){if(!b.dataset.sure){b.dataset.sure=Date.now();b.classList.add("danger");b.textContent=`${left} question${left>1?"s":""} sans réponse : appuie encore pour rendre`;setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.classList.remove("danger");b.textContent="Rendre ma copie maintenant"}},5000)}return}PX.done=true;pxFinish();renderPartiel();return}
  if(b.hasAttribute("data-pxapply")&&PX){pxApply();return}
  if(b.hasAttribute("data-pxcards")&&PX){pxCards();return}
  if(d.pxredo){const c=PX&&PX.cid,e=PX&&PX.errs;PX=null;startPartiel(d.pxredo,c,e);return}
  if(d.light){openLight(d.light);return}
  if(d.lightqcm){const x=S.plan.sessions.find(s=>s.id===d.lightqcm);if(x){lightConvert(x,{lite:"app",chapId:null});commit();startQcm(x.subjId,true);QZ.sess=x.id}return}
  if(d.lightquiz){const x=S.plan.sessions.find(s=>s.id===d.lightquiz);if(x){lightConvert(x,{lite:"tuteur",chapId:d.ch});closeModal();commit();toast("Séance remplacée par un quiz de 25 min")}return}
  if(d.lightcards){const x=S.plan.sessions.find(s=>s.id===d.lightcards);if(x){const sj=x.subjId;lightConvert(x,{lite:"cartes",chapId:null,mins:25});commit();RV=null;openReview({sid:x.id});RV.filter=k=>k.subjId===sj;renderReview()}return}
  if(d.memo!=null){startMemo();return}
  if(d.qcm){if(d.qzsess){startQcm(d.qcm,false,d.qzcid||undefined);if(QZ)QZ.sess=d.qzsess}else openQcmChoice(d.qcm);return}
  if(d.guide){startGuide(d.guide,d.gdsess);return}
  if(b.hasAttribute("data-gdstep")&&GD){GD.n++;renderGuide();return}
  if(b.hasAttribute("data-gdgo")&&GD){GD.ex=false;renderGuide();return}
  if(b.hasAttribute("data-gdhelp")&&GD){GD.help=true;renderGuide();return}
  if(d.gda!=null&&GD&&GD.a==null){GD.a=+d.gda;renderGuide();return}
  if(b.hasAttribute("data-gdnext")&&GD&&GD.a!=null){gdNext();return}
  if(d.frise){openFrise(d.frise);return}
  if(d.frgo){startFrise(d.frgo,+d.bl);return}
  if(b.hasAttribute("data-frhide")&&FR){FR.look=false;renderFrise();return}
  if(d.frans&&FR&&FR.a==null){FR.a=d.frans;renderFrise();return}
  if(b.hasAttribute("data-frnext")&&FR&&FR.a!=null){frNext();return}
  if(d.qcmgo){startQcm(d.qcmgo,true,d.cid||null);return}
  if(d.qzans!=null&&QZ){if(QZ.ans[QZ.i]==null){QZ.ans[QZ.i]=+d.qzans;renderQcm()}return}
  if(b.hasAttribute("data-qznext")&&QZ){qLeave(QZ,true);if(QZ.i+1<QZ.qs.length)QZ.i++;else{QZ.done=true;paceAdd("qcm:"+QZ.sid,QZ);qcmSessDone();qcmErrs();memoApply();qcmAuto()}renderQcm();return}
  if(b.hasAttribute("data-qzstop")&&QZ){QZ.done=true;paceAdd("qcm:"+QZ.sid,QZ);qcmSessDone();qcmErrs();memoApply();qcmAuto();renderQcm();return}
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
  if(d.newweek!=null){const before=snap();S.timer=null;generatePlan(true);S.tab="today";commit();toast("Semaine recalculée",before);return}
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
  }
  const run=document.querySelector("#modal:not([hidden]) .px-run,#modal:not([hidden]) .qz-run");
  if(run&&!e.metaKey&&!e.ctrlKey&&!e.altKey){const k=e.key.toLowerCase(),O=[...run.querySelectorAll(".qz-o:not(:disabled)")],vf=!!run.querySelector(".qz-opts.vf"),i=vf&&(k==="v"||k==="f")?(k==="v"?0:1):/^[1-9]$/.test(k)?+k-1:/^[a-e]$/.test(k)&&!vf?"abcde".indexOf(k):-1;
    if(i>=0&&O[i]){e.preventDefault();O[i].click();return}
    if((k==="enter"&&(e.target.tagName||"")!=="BUTTON")||k==="arrowright"){const nx=run.querySelector("[data-qznext],[data-pxnext],.run-nav [data-pxsubmit]");if(nx&&(k==="enter"||!nx.hasAttribute("data-pxsubmit"))){e.preventDefault();nx.click()}return}
    if(k==="arrowleft"){run.querySelector("[data-pxprev]")?.click();return}}
  if(e.key==="Enter"&&e.target.id&&e.target.id.startsWith("nc-")){e.preventDefault();document.querySelector(`[data-addch="${e.target.id.slice(3)}"]`)?.click();return}if(e.key==="Escape"){if(!document.getElementById("modal").hidden)closeModal();else if(S.timer&&!timerMin){timerMin=true;renderTimer()}}});


/* fenêtres : la page derrière ne défile plus ; le focus entre dans la fenêtre et revient à sa place en sortant */
{const m=document.getElementById("modal");let back=null,open=false;
  new MutationObserver(()=>{const o=!m.hidden;if(o===open)return;open=o;document.documentElement.classList.toggle("lock",o);
    if(o){document.getElementById("toast")?.classList.remove("show");back=document.activeElement;const s=m.querySelector(".sheet");if(s){s.tabIndex=-1;s.focus({preventScroll:true})}m.scrollTop=0}else{delete m.dataset.q;if(back&&back.isConnected)back.focus({preventScroll:true})}}).observe(m,{attributes:true,attributeFilter:["hidden"]});
  m.addEventListener("keydown",e=>{if(e.key!=="Tab")return;const F=[...m.querySelectorAll("button:not(:disabled),a[href],input,select,textarea,summary")].filter(x=>x.offsetParent);if(!F.length)return;const a=document.activeElement;if(e.shiftKey&&(a===F[0]||!F.includes(a))){e.preventDefault();F[F.length-1].focus()}else if(!e.shiftKey&&a===F[F.length-1]){e.preventDefault();F[0].focus()}})}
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

setInterval(()=>{if(document.visibilityState==="visible"&&document.getElementById("modal").hidden&&!(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))&&lastDay!==todayISO())render()},60000);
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
