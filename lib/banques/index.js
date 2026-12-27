// Rassemble les banques des derniers chapitres et les met au format des QCM et des partiels.
import * as psya from "./psya.js";
import * as mot from "./motricite.js";
import * as dm from "./dev-methodo.js";
import * as neuro from "./neuro.js";
import * as stats from "./stats.js";
const v = (t) => t[0] === "+", s = (t) => t.slice(1);
export const QCM_PLUS = { psya: psya.qcm, ...mot.qcm, ...dm.qcm, ...neuro.qcm };
export const PX_PLUS = {
  [psya.sid]: psya.px.map(([q, m, x]) => ({ cid: "psya", s: q, m: m.map(s), ok: m.map(v), x })),
  [mot.sid]: Object.entries(mot.px).flatMap(([cid, l]) => l.map(([t, x]) => ({ cid, s: s(t), v: v(t), x }))),
  [neuro.sid]: Object.entries(neuro.px).flatMap(([cid, l]) => l.map(([q, a, b, c, d, x]) => ({ cid, s: q, o: [a, b, c, d], c: 0, t: 1, x }))),
  [stats.sid]: Object.entries(stats.px).flatMap(([cid, l]) => l.map(([q, a, b, c, d, x]) => ({ cid, s: q, o: [a, b, c, d], c: 0, t: -1, x }))),
  "2sr2k7u": [["tdi2", dm.tdi2], ["tdi3", dm.tdi3]].flatMap(([cid, l]) => l.map(([q, a, b, x]) => ({ cid, s: q, a: s(a), b: s(b), va: v(a), vb: v(b), x }))),
};
