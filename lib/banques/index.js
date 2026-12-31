// Rassemble les banques des derniers chapitres et les met au format des QCM et des partiels.
import * as psya from "./psya.js";
import * as mot from "./motricite.js";
import * as dm from "./dev-methodo.js";
import * as neuro from "./neuro.js";
import * as stats from "./stats.js";
import { soc, cog, neuroPlus, met } from "./annales-autres.js";
import { prof as devProf, annales as devAnn } from "./annales-dev.js";
const v = (t) => t[0] === "+", s = (t) => t.slice(1);
const vfA = (o) => Object.entries(o).flatMap(([cid, l]) => l.map(([t, x, k]) => ({ cid, s: s(t), v: v(t), x, ...(k ? {} : { src: "annale" }) })));
export const QCM_PLUS = { ...psya.qcm, ...mot.qcm, ...dm.qcm, ...neuro.qcm, ...stats.qcm };
export const PX_PLUS = {
  [psya.sid]: Object.entries(psya.px).flatMap(([c, l]) => l.map((p) => [c, p])).map(([cid, [q, m, x]]) => ({ cid, s: q, m: m.map(s), ok: m.map(v), x })),
  [mot.sid]: [...Object.entries(mot.px).flatMap(([cid, l]) => l.map(([t, x]) => ({ cid, s: s(t), v: v(t), x }))), ...vfA(cog)],
  [neuro.sid]: [...Object.entries(neuro.px), ...Object.entries(neuroPlus)].flatMap(([cid, l]) => l.map(([q, a, b, c, d, x]) => ({ cid, s: q, o: [a, b, c, d], c: 0, t: 1, x }))),
  [stats.sid]: Object.entries(stats.px).flatMap(([cid, l]) => l.map(([q, a, b, c, d, x]) => ({ cid, s: q, o: [a, b, c, d], c: 0, t: -1, x }))),
  "v7bujfw": vfA(soc),
  "2k4cj4o": vfA(met),
  "2sr2k7u": [...Object.entries(devProf).map(([c, l]) => [c, l, "prof"]), ...Object.entries(devAnn).map(([c, l]) => [c, l, "annale"]), ["tdi2", dm.tdi2], ["tdi3", dm.tdi3]]
    .flatMap(([cid, l, src]) => l.map(([q, a, b, x]) => ({ cid, s: q, a: s(a), b: s(b), va: v(a), vb: v(b), x, ...(src ? { src } : {}) }))),
};
