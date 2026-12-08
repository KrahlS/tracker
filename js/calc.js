// Pure helpers: dates, phases and targets, lifting progression.
import { PROGRAM, ROTATION, DELOAD_WEEKS, DEFAULT_SETTINGS } from './data.js';
import * as store from './store.js';

// ---- dates (local calendar days as YYYY-MM-DD) ----
export const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const today = () => iso(new Date());
export const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
export const diffDays = (a, b) => Math.round((parse(a) - parse(b)) / 864e5);
export const fmtDate = (s, opts = { weekday: 'short', month: 'short', day: 'numeric' }) => parse(s).toLocaleDateString('en-US', opts);
export const dayOfYear = s => diffDays(s, s.slice(0, 4) + '-01-01');
export const mondayOf = s => addDays(s, -((parse(s).getDay() + 6) % 7));

export function settings() {
  const s = store.get('settings', {});
  return { ...DEFAULT_SETTINGS, ...s, phases: { ...DEFAULT_SETTINGS.phases, ...(s.phases || {}) }, meals: s.meals || DEFAULT_SETTINGS.meals };
}
export const dayDoc = date => store.get('day:' + date, {});
export function patchDay(date, patch) { store.set('day:' + date, { ...dayDoc(date), ...patch }); }

// ---- phases ----
export function programWeek(date, s = settings()) { return Math.floor(diffDays(date, s.programStart) / 7) + 1; }
export function liftWeek(date, s = settings()) { return Math.floor(diffDays(date, s.liftStart || s.programStart) / 7) + 1; }
// The cut has no fixed length: it runs until you mark abs visible (cutEnded) or the 7-day
// average reaches the goal weight and you end it. The plan line is linear from the start to
// the re-plan point (cutFrom), then drops cutRate lb/wk to the goal. Until the cut is ended,
// reverse and bulk are projected from the date the plan line reaches the goal.
let cpMemo = null;
store.onChange(() => { cpMemo = null; });
export function cutPlan(s = settings()) {
  const key = JSON.stringify([s.cutFrom, s.cutTo, s.cutRate, s.cutEnded, s.programStart, s.startWeight, today()]);
  if (cpMemo && cpMemo.key === key) return cpMemo.v;
  const v = cutPlanRaw(s);
  cpMemo = { key, v };
  return v;
}
function cutPlanRaw(s) {
  const from = s.cutFrom || { date: s.programStart, weight: s.startWeight };
  const weeks = Math.max(0, (from.weight - s.cutTo) / s.cutRate);
  const projected = addDays(from.date, Math.ceil(weeks * 7));
  const t = today();
  const end = s.cutEnded || (projected > t ? projected : addDays(t, 1));
  const endW = s.cutEnded ? (avg7(addDays(s.cutEnded, -1)) ?? s.cutTo) : s.cutTo;
  return { from, projected, end, endW, ended: !!s.cutEnded };
}
function cutTarget(date, s, cp) {
  const { from } = cp;
  if (date <= from.date) {
    const span = diffDays(from.date, s.programStart) || 1;
    return s.startWeight + (from.weight - s.startWeight) * Math.max(0, diffDays(date, s.programStart)) / span;
  }
  return Math.max(s.cutTo, from.weight - s.cutRate * diffDays(date, from.date) / 7);
}
export function phaseInfo(date, s = settings(), cp = cutPlan(s)) {
  const wk = programWeek(date, s);
  const sinceEnd = diffDays(date, cp.end); // >= 0 once the cut is over
  const endW = cp.endW;
  let phase, target, kcal, protein;
  if (sinceEnd < 0) {
    phase = 'cut';
    target = cutTarget(date, s, cp);
    // days before the re-plan keep the old targets so past logs still read right
    ({ kcal, protein } = date < cp.from.date && s.cutOld ? s.cutOld : s.phases.cut);
  } else if (sinceEnd < s.reverseWeeks * 7) {
    phase = 'reverse';
    const into = Math.floor(sinceEnd / 7) + 1; // 1..reverseWeeks
    target = endW + s.reverseRebound * sinceEnd / 7 / s.reverseWeeks;
    kcal = Math.round(s.phases.cut.kcal + (s.phases.reverse.kcal - s.phases.cut.kcal) * into / s.reverseWeeks);
    protein = s.phases.reverse.protein;
  } else {
    phase = 'bulk';
    target = endW + s.reverseRebound + s.bulkRate * (sinceEnd / 7 - s.reverseWeeks);
    ({ kcal, protein } = s.phases.bulk);
  }
  const override = store.get('targets:' + date);
  if (override) ({ kcal = kcal, protein = protein } = override);
  // week of the current phase: the cut counts from the diet start, reverse and bulk from their own start
  const phaseWeek = phase === 'cut' ? wk : phase === 'reverse' ? Math.floor(sinceEnd / 7) + 1 : Math.floor(sinceEnd / 7) - s.reverseWeeks + 1;
  const lw = liftWeek(date, s);
  return { week: wk, phaseWeek, liftWeek: lw, phase, target, kcal, protein, deload: DELOAD_WEEKS.includes(lw) };
}
// Rough body fat from one photo-based estimate, assuming lean mass holds. Shown as an estimate only.
export function bodyFat(weight, s = settings()) {
  if (weight == null || !s.bfEst) return null;
  const lean = s.bfEst.weight * (1 - s.bfEst.pct / 100);
  return Math.max(0, (1 - lean / weight) * 100);
}
export const goalFromBf = (s = settings()) => s.bfEst ? s.bfEst.weight * (1 - s.bfEst.pct / 100) / (1 - s.bfGoal / 100) : null;
export const PHASE_LABEL = { cut: 'Cut', reverse: 'Reverse', bulk: 'Lean bulk' };

// ---- weight ----
export function weights() {
  return store.keys('day:').map(k => [k.slice(4), store.get(k).weight]).filter(([, w]) => typeof w === 'number');
}
export function avg7(date, ws = weights()) {
  const from = addDays(date, -6);
  const vals = ws.filter(([d]) => d >= from && d <= date).map(([, w]) => w);
  return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
}

// ---- lifting ----
export const sessions = () => store.keys('lift:').map(k => ({ key: k, ...store.get(k) })).sort((a, b) => (a.date + a.day).localeCompare(b.date + b.day));
export function nextDay() {
  const done = sessions().filter(s => s.done);
  if (!done.length) return ROTATION[0];
  return ROTATION[(ROTATION.indexOf(done[done.length - 1].day) + 1) % ROTATION.length];
}
export function exWeights() { return store.get('exweights', {}); }
// Last finished set of results for an exercise (before `beforeDate` if given).
export function history(exId, beforeKey) {
  return sessions().filter(s => s.done && s.ex?.[exId] && (!beforeKey || s.key < beforeKey) && !s.deload).map(s => ({ date: s.date, ...s.ex[exId] }));
}
const round = (w, step) => Math.round(w / step) * step;
// Suggested working weight for the next session, following the sheet's progression rule:
// every set hit at target reps -> add one increment; missed twice at the same load -> drop 10%.
export function suggest(ex, beforeKey) {
  const h = history(ex.id, beforeKey);
  const base = exWeights()[ex.id] ?? ex.start;
  if (!h.length) return { w: base, why: 'Starting weight' };
  const last = h[h.length - 1];
  const hit = s => s.reps && s.reps.length >= ex.sets && s.reps.slice(0, ex.sets).every(r => r >= ex.reps);
  if (hit(last) && !last.hard) return { w: last.w + ex.inc, why: `Hit all sets at ${last.w}. Add ${ex.inc}.` };
  const prev = h[h.length - 2];
  if (prev && prev.w === last.w && !hit(prev) && !hit(last) && last.w > 0) return { w: round(last.w * 0.9, ex.inc), why: `Stalled twice at ${last.w}. Drop 10% and build back.` };
  return { w: last.w, why: hit(last) ? `Last time felt hard. Hold ${last.w}.` : `Hold ${last.w} until every set hits ${ex.reps}.` };
}
export function plannedSets(ex, deload) { return deload ? Math.ceil(ex.sets / 2) : ex.sets; }
export const deloadWeight = (w, ex) => round(w * 0.6, ex.inc);
export const e1rm = (w, r) => w * (1 + r / 30);

// ---- metrics ----
// Least-squares slope of weight in lb per week over the last `days` days (needs 4+ weigh-ins).
export function weightRate(date, days = 21, ws = weights()) {
  const from = addDays(date, -days);
  const pts = ws.filter(([d]) => d > from && d <= date).map(([d, w]) => [diffDays(d, date), w]);
  if (pts.length < 4) return null;
  const n = pts.length, mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
  const num = pts.reduce((a, [x, y]) => a + (x - mx) * (y - my), 0), den = pts.reduce((a, [x]) => a + (x - mx) ** 2, 0);
  return den ? num / den * 7 : null;
}
export function sessionE1rm(s, exId) {
  const r = s.ex?.[exId];
  if (!r || !r.reps?.length || !r.w) return 0;
  return Math.max(...r.reps.filter(x => x > 0).map(x => e1rm(r.w, x)), 0);
}
export function bestE1rm(exId, beforeKey) {
  return Math.max(0, ...sessions().filter(s => s.done && (!beforeKey || s.key < beforeKey)).map(s => sessionE1rm(s, exId)));
}
export function tonnage(s) {
  return Object.values(s.ex || {}).reduce((a, r) => a + (r.w || 0) * (r.reps || []).reduce((x, y) => x + (y || 0), 0), 0);
}
export function setsHit(s) {
  let hit = 0, tot = 0;
  for (const e of PROGRAM[s.day].ex) { const n = plannedSets(e, s.deload); tot += n; hit += (s.ex?.[e.id]?.reps || []).slice(0, n).filter(r => r >= e.reps).length; }
  return [hit, tot];
}
// Consecutive days, ending at `date` (or the day before if today is not done yet), where test(date) is true.
export function streak(date, test) {
  let d = test(date) ? date : addDays(date, -1), n = 0;
  while (test(d) && n < 999) { n++; d = addDays(d, -1); }
  return n;
}
