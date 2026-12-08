// Static plan data: training program, phase defaults, quotes.

// Exercise: reps = target reps per set, sets = number of sets,
// start = starting weight in lb (0 = bodyweight / empty machine), inc = progression step.
// Old 4-day powerbuilding split (Oct-Dec 2026). Kept so sessions logged on it still show in history.
const LEGACY_PROGRAM = {
  L1: {
    name: 'Lower 1', focus: 'Squat focus', ex: [
      { id: 'squat', name: 'Back Squat', reps: 4, sets: 4, rpe: 8, main: true, start: 130, inc: 5 },
      { id: 'rdl', name: 'Romanian Deadlift', reps: 8, sets: 3, start: 95, inc: 5 },
      { id: 'bss', name: 'Bulgarian Split Squat', reps: 10, sets: 3, perLeg: true, start: 0, inc: 5 },
      { id: 'legcurl', name: 'Leg Curl', reps: 12, sets: 3, start: 50, inc: 5 },
      { id: 'scalf', name: 'Standing Calf Raise', reps: 12, sets: 4, start: 25, inc: 5 },
      { id: 'declinesit', name: 'Weighted Decline Sit-Up', reps: 12, sets: 3, start: 0, inc: 5 },
    ],
  },
  U1: {
    name: 'Upper 1', focus: 'Bench focus', ex: [
      { id: 'bench', name: 'Bench Press', reps: 4, sets: 4, rpe: 8, main: true, start: 135, inc: 5 },
      { id: 'wpullup', name: 'Weighted Pull-Up', reps: 6, sets: 4, start: 65, inc: 5, note: 'added weight' },
      { id: 'inclinemach', name: 'Incline Machine Press', reps: 10, sets: 3, start: 5, inc: 5, note: 'seat 13, IC 5' },
      { id: 'csrow', name: 'Chest-Supported Row', reps: 12, sets: 3, start: 55, inc: 5, note: 'seat 1.5, chest 4, lower handles' },
      { id: 'lat1', name: 'Lateral Raise', reps: 15, sets: 4, start: 12.5, inc: 2.5 },
      { id: 'ohtri', name: 'Overhead Triceps Extension', reps: 12, sets: 3, start: 15, inc: 2.5 },
      { id: 'curl1', name: 'Incline or Seated DB Curl', reps: 12, sets: 3, start: 15, inc: 2.5 },
    ],
  },
  L2: {
    name: 'Lower 2', focus: 'Deadlift focus', ex: [
      { id: 'deadlift', name: 'Deadlift', reps: 3, sets: 3, rpe: 8, main: true, start: 135, inc: 10 },
      { id: 'frontsq', name: 'Front Squat or Hack Squat', reps: 8, sets: 3, start: 0, inc: 5 },
      { id: 'hipthrust', name: 'Hip Thrust', reps: 10, sets: 3, start: 95, inc: 10 },
      { id: 'legext', name: 'Leg Extension', reps: 15, sets: 3, start: 55, inc: 5 },
      { id: 'secalf', name: 'Seated Calf Raise', reps: 15, sets: 4, start: 10, inc: 5 },
      { id: 'hlr', name: 'Hanging Leg Raise', reps: 10, sets: 3, start: 0, inc: 5 },
    ],
  },
  U2: {
    name: 'Upper 2', focus: 'Press focus', ex: [
      { id: 'ohp', name: 'Overhead Press', reps: 5, sets: 4, rpe: 8, main: true, start: 90, inc: 5 },
      { id: 'row', name: 'Barbell or DB Row', reps: 8, sets: 3, start: 30, inc: 5 },
      { id: 'cgb', name: 'Close-Grip Bench or Dip', reps: 10, sets: 3, start: 45, inc: 5 },
      { id: 'pulldown', name: 'Lat Pulldown', reps: 12, sets: 3, start: 85, inc: 5 },
      { id: 'fly', name: 'Cable Fly or Pec Deck', reps: 15, sets: 3, start: 55, inc: 5 },
      { id: 'lat2', name: 'Unilateral Lateral Raise', reps: 15, sets: 4, start: 10, inc: 2.5 },
      { id: 'reardelt', name: 'Rear Delt Fly', reps: 20, sets: 3, start: 15, inc: 2.5 },
      { id: 'curl2', name: 'Incline DB Curl', reps: 12, sets: 4, start: 15, inc: 2.5 },
    ],
  },
};
// Current program: 3 full-body days a week (since 2026-12-08), e.g. Mon/Wed/Fri.
// Exercise ids are the same as the old split's, so weights and progression carry over.
// Each of the four main lifts gets one heavy day a week; about 5 exercises, ~60 min a session.
export const PROGRAM = {
  A: {
    name: 'Full Body A', focus: 'Squat + Bench', ex: [
      { id: 'squat', name: 'Back Squat', reps: 4, sets: 4, rpe: 8, main: true, start: 130, inc: 5 },
      { id: 'bench', name: 'Bench Press', reps: 4, sets: 4, rpe: 8, main: true, start: 135, inc: 5 },
      { id: 'csrow', name: 'Chest-Supported Row', reps: 12, sets: 3, start: 55, inc: 5, note: 'seat 1.5, chest 4, lower handles' },
      { id: 'legcurl', name: 'Leg Curl', reps: 12, sets: 3, start: 50, inc: 5 },
      { id: 'lat1', name: 'Lateral Raise', reps: 15, sets: 3, start: 12.5, inc: 2.5 },
    ],
  },
  B: {
    name: 'Full Body B', focus: 'Deadlift + Press', ex: [
      { id: 'deadlift', name: 'Deadlift', reps: 3, sets: 3, rpe: 8, main: true, start: 135, inc: 10 },
      { id: 'ohp', name: 'Overhead Press', reps: 5, sets: 4, rpe: 8, main: true, start: 90, inc: 5 },
      { id: 'wpullup', name: 'Weighted Pull-Up', reps: 6, sets: 3, start: 65, inc: 5, note: 'added weight' },
      { id: 'bss', name: 'Bulgarian Split Squat', reps: 10, sets: 3, perLeg: true, start: 0, inc: 5 },
      { id: 'curl2', name: 'Incline DB Curl', reps: 12, sets: 3, start: 15, inc: 2.5 },
    ],
  },
  C: {
    name: 'Full Body C', focus: 'Volume day', ex: [
      { id: 'frontsq', name: 'Front Squat or Hack Squat', reps: 8, sets: 3, start: 0, inc: 5 },
      { id: 'inclinemach', name: 'Incline Machine Press', reps: 10, sets: 3, start: 5, inc: 5, note: 'seat 13, IC 5' },
      { id: 'pulldown', name: 'Lat Pulldown', reps: 12, sets: 3, start: 85, inc: 5 },
      { id: 'hipthrust', name: 'Hip Thrust', reps: 10, sets: 3, start: 95, inc: 10 },
      { id: 'ohtri', name: 'Overhead Triceps Extension', reps: 12, sets: 3, start: 15, inc: 2.5 },
    ],
  },
};
export const ROTATION = ['A', 'B', 'C'];
// Old days stay readable for logged history, but are not in the rotation.
for (const [k, v] of Object.entries(LEGACY_PROGRAM)) PROGRAM[k] = { ...v, legacy: true };
export const MAIN_LIFTS = [['squat', 'Squat'], ['bench', 'Bench'], ['deadlift', 'Deadlift'], ['ohp', 'OHP']];
export const DELOAD_WEEKS = [8, 16, 24, 32, 40, 48];

// Daily cut meal plan (2026-12-08): shake, tikka bowl, Fage cup, tikka bowl part 2 = ~1,720 kcal,
// 173 g protein, 191 g carbs, 29 g fat. Olive oil and veg are the optional extras (no nuts: almond allergy).
export const DIET_MEALS = [
  { name: 'Shake', kcal: 260, protein: 39 },
  { name: 'Tikka bowl', kcal: 660, protein: 59 },
  { name: 'Fage + blueberries', kcal: 140, protein: 15 },
  { name: 'Olive oil 2 tsp', kcal: 80, protein: 0 },
  { name: 'Veg cup', kcal: 30, protein: 3 },
];
export const DIET_PLAN_VERSION = 3;

export const DEFAULT_SETTINGS = {
  programStart: '2026-10-19', // diet phases (cut / reverse / bulk) count from here
  liftStart: '2026-12-07', // lifting week 1 (restarted for the 3-day plan); deload weeks count from here
  startWeight: 203.8,
  // Cut until abs are visible or ~12% body fat (re-planned 2026-12-08 at 189 lb, ~20% from photos).
  cutFrom: { date: '2026-12-08', weight: 189 },
  cutTo: 165, // Scott's stop weight (2026-12-08); est. 12% body fat is ~172 (189 x 0.80 lean / 0.88)
  cutRate: 1.5, // planned lb/wk; the app flags losing faster than 1% of bodyweight a week
  cutEnded: null, // date you marked abs visible / ended the cut
  bfEst: { date: '2026-12-08', weight: 189, pct: 20 },
  bfGoal: 12,
  cutOld: { kcal: 2400, protein: 180 }, // cut targets before 2026-12-08
  reverseWeeks: 6,
  reverseRebound: 4,
  bulkRate: 0.4,
  phases: {
    cut: { kcal: 1800, protein: 170 }, // meal plan is ~1,720 kcal / 173 g
    reverse: { kcal: 2900, protein: 180 },
    bulk: { kcal: 3200, protein: 180 },
  },
  meals: DIET_MEALS,
  theme: 'dark',
};

// Old weigh-ins from the sheet, kept as history.
export const SEED_WEIGHTS = [['2026-09-23', 208.8], ['2026-09-24', 209.0], ['2026-09-25', 207.2], ['2026-09-26', 206.2], ['2026-10-19', 203.8]];

export const QUOTES = [
  'To become a star, you must burn.',
  'The price of progress is pain.',
  'Discipline is choosing what you want most over what you want now.',
  'The iron never lies.',
  'Comfort is the enemy of greatness.',
  'Bleed now. Shine later.',
  'You do not rise to the occasion. You fall to the level of your training.',
  'Pain is temporary. Quitting lasts forever.',
  'Nobody is coming. Save yourself.',
  'Every rep is a vote for who you are becoming.',
  'The obstacle is the way.',
  'Hunger is a weapon. Keep it sharp.',
  'Be the storm.',
  'Suffer the work or suffer the regret.',
  'Fire forges steel.',
  'Kill the version of you that wants to quit.',
  'Calm seas never made a skilled sailor.',
  'Show up. Especially when you do not want to.',
  'What stands in the way becomes the way.',
  'No one cares. Work harder.',
  'The dragon is slain one swing at a time.',
  'Earn the rest.',
  'Motivation fades. Discipline remains.',
  'Become the thing you fear.',
  'Small daily wins build empires.',
  'Embrace the grind. It is shaping you.',
  'Pressure makes diamonds.',
  'Out of the ashes, rise.',
  'You were not built to be average.',
  'Do it tired. Do it scared. Do it anyway.',
  'The mind quits before the body does.',
  'Sweat is the price of the crown.',
  'Iron sharpens iron.',
  'Through pain, wisdom.',
  'Be relentless.',
  'Hard choices, easy life. Easy choices, hard life.',
  'The cave you fear to enter holds the treasure you seek.',
  'Stay hungry. Stay dangerous.',
  'Win the morning, win the day.',
  'Darkness is where the light is forged.',
];
