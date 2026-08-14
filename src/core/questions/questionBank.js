// src/core/questions/questionBank.js
// Procedural question generator — 100 questions, 10 types, 10 worlds
// Whole Numbers up to 100,000 using Place Value (PlaceValueQuest)
import { BADGES, PLACE_NAMES, PLACE_VALUES, NUMBER_MIN, NUMBER_MAX } from '../../config/worlds.config.js';

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// ── Formatting helpers ──────────────────────────────────────────────────────
function formatNumber(n) { return Number(n).toLocaleString('en-US'); }
function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

const ONES   = ['zero','one','two','three','four','five','six','seven','eight','nine'];
const TEENS  = ['ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS_W = ['zero','ten','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];

function twoDigitWords(n) {
  if (n === 0) return '';
  if (n < 10) return ONES[n];
  if (n < 20) return TEENS[n - 10];
  const t = Math.floor(n / 10), o = n % 10;
  return TENS_W[t] + (o ? `-${ONES[o]}` : '');
}
function threeDigitWords(n) {
  const h = Math.floor(n / 100), rest = n % 100;
  let str = '';
  if (h) str += `${ONES[h]} hundred`;
  if (rest) str += (str ? ' ' : '') + twoDigitWords(rest);
  return str;
}
// Converts 0–100,000 to words, Singapore-style (no "and"), e.g.
// "forty-seven thousand, three hundred eighty-two"
function numberToWords(n) {
  if (n === 0) return 'zero';
  if (n === 100000) return 'one hundred thousand';
  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;
  const parts = [];
  if (thousands) parts.push(`${threeDigitWords(thousands)} thousand`);
  if (rest) parts.push(threeDigitWords(rest));
  return parts.join(', ');
}

// ── Place-value core helpers ────────────────────────────────────────────────
// digits[0] = ten thousands … digits[4] = ones, matching PLACE_NAMES order.
function digitsOf5(n) { return String(n).padStart(5, '0').split('').map(Number); }

// diff 1 → friendly numbers (no zero digits, all digits distinct) — easiest to read.
// diff 2/3 → fully random across the working range.
function genPlaceValueNumber(diff = 2) {
  if (diff === 1) {
    let n, tries = 0;
    do {
      n = randInt(NUMBER_MIN, NUMBER_MAX);
      tries++;
    } while (tries < 30 && (String(n).includes('0') || new Set(String(n)).size < 5));
    return n;
  }
  return randInt(NUMBER_MIN, NUMBER_MAX);
}

// Place-value-aware wrong-number generator — digit-swap and off-by-one-digit
// errors are the exact misconceptions Grade 4 learners make, so distractors
// built this way are far more useful than pure random numbers.
function generateNumberDistractors(correct, count = 3) {
  const digits = digitsOf5(correct);
  const candidates = new Set();

  // Strategy A — nudge a single digit
  for (let tries = 0; tries < 24 && candidates.size < count; tries++) {
    const idx = randInt(0, 4);
    const nd = [...digits];
    let val = nd[idx] + pick([1, -1, 2, -2, 3, -3]);
    if (val < 0) val += 10;
    if (val > 9) val -= 10;
    if (idx === 0 && val === 0) val = randInt(1, 9);
    nd[idx] = val;
    const num = Number(nd.join(''));
    if (num !== correct && num >= NUMBER_MIN && num <= NUMBER_MAX) candidates.add(num);
  }
  // Strategy B — swap two adjacent digits (classic place-value mix-up)
  for (let tries = 0; tries < 12 && candidates.size < count; tries++) {
    const idx = randInt(0, 3);
    const nd = [...digits];
    [nd[idx], nd[idx + 1]] = [nd[idx + 1], nd[idx]];
    if (nd[0] === 0) continue;
    const num = Number(nd.join(''));
    if (num !== correct && num >= NUMBER_MIN && num <= NUMBER_MAX) candidates.add(num);
  }
  // Fallback — nearby round-number offsets
  let guard = 0;
  while (candidates.size < count && guard < 40) {
    guard++;
    const num = correct + pick([-1000, -100, -10, 10, 100, 1000]);
    if (num !== correct && num >= NUMBER_MIN && num <= NUMBER_MAX) candidates.add(num);
  }
  return shuffleArray([...candidates]).slice(0, count);
}

const englishNames = ['Emma', 'James', 'Oliver', 'Sophie', 'Lucas', 'Mia', 'Noah',
  'Ava', 'Ethan', 'Grace', 'Henry', 'Lily', 'Jack', 'Chloe', 'Ryan', 'Ella'];
const femaleNames = ['Emma', 'Sophie', 'Mia', 'Ava', 'Grace', 'Lily', 'Chloe', 'Ella'];
function pronoun(name) { return femaleNames.includes(name) ? 'she' : 'he'; }

const FAIR_CONTEXTS = [
  { place: 'ticket booth', item: 'tickets sold' },
  { place: 'game stall',   item: 'tokens collected' },
  { place: 'food court',   item: 'snacks sold' },
  { place: 'car park',     item: 'cars counted' },
  { place: 'gift shop',    item: 'toys sold' },
];

// Q1: Place value identification — "Which digit is in the ___ place?"
function genQ1(id, diff) {
  const n = genPlaceValueNumber(diff);
  const digits = digitsOf5(n);
  const placeIdx = randInt(0, 4);
  const correctAnswer = digits[placeIdx];
  const placeName = PLACE_NAMES[placeIdx];
  const otherDigits = shuffleArray([...new Set(digits.filter((d, i) => i !== placeIdx && d !== correctAnswer))]);
  const distractors = [...otherDigits];
  while (distractors.length < 3) {
    const d = randInt(0, 9);
    if (d !== correctAnswer && !distractors.includes(d)) distractors.push(d);
  }
  const options = shuffleArray([correctAnswer, ...distractors.slice(0, 3)]);
  return {
    id, type: 'placeValueIdentify', world: 0, difficulty: diff,
    number: n, digits, placeIdx, missingSlot: 'none',
    questionText: `Look at the place value chart for ${formatNumber(n)}. Which digit is in the ${placeName} place?`,
    visual: 'chart', highlightIndex: placeIdx, chartMode: 'identify',
    hint1: `Read the columns left to right: ${PLACE_NAMES.join(' → ')}.`,
    hint2: `Point to each digit under ${formatNumber(n)} and count to the ${placeName} column.`,
    explanation: `In ${formatNumber(n)}, the digit in the ${placeName} place is ${correctAnswer}.`,
    options, correctAnswer,
  };
}

// Q2: Digit value — "What is the value of the digit ___?"
function genQ2(id, diff) {
  const n = genPlaceValueNumber(diff);
  const digits = digitsOf5(n);
  const candidates = digits.map((d, i) => ({ d, i })).filter(x => x.d !== 0);
  const { d: digit, i: placeIdx } = pick(candidates);
  const correctAnswer = digit * PLACE_VALUES[placeIdx];
  const distractors = PLACE_VALUES
    .filter((_, i) => i !== placeIdx)
    .map(pv => digit * pv);
  const options = shuffleArray([correctAnswer, ...shuffleArray(distractors).slice(0, 3)]);
  return {
    id, type: 'digitValue', world: 0, difficulty: diff,
    number: n, digits, placeIdx, missingSlot: 'none',
    questionText: `In the number ${formatNumber(n)}, what is the value of the digit ${digit}?`,
    visual: 'chart', highlightIndex: placeIdx, chartMode: 'value',
    hint1: `The digit ${digit} sits in the ${PLACE_NAMES[placeIdx]} place.`,
    hint2: `${digit} × ${formatNumber(PLACE_VALUES[placeIdx])} = ?`,
    explanation: `The digit ${digit} is in the ${PLACE_NAMES[placeIdx]} place, so it is worth ${digit} × ${formatNumber(PLACE_VALUES[placeIdx])} = ${formatNumber(correctAnswer)}.`,
    options, correctAnswer,
  };
}

// Q3: Expanded form → standard form
function genQ3(id, diff) {
  const n = genPlaceValueNumber(diff);
  const digits = digitsOf5(n);
  const terms = digits.map((d, i) => d * PLACE_VALUES[i]).filter(v => v > 0);
  const expandedStr = terms.map(formatNumber).join(' + ');
  const distractors = generateNumberDistractors(n, 3);
  const options = shuffleArray([n, ...distractors]);
  return {
    id, type: 'expandedToStandard', world: 0, difficulty: diff,
    number: n, digits, missingSlot: 'none',
    questionText: `${expandedStr} = ?`,
    visual: 'expanded',
    hint1: `Add the place values together, starting from the largest.`,
    hint2: `The answer has ${String(n).length} digits.`,
    explanation: `${expandedStr} = ${formatNumber(n)}.`,
    options, correctAnswer: n,
  };
}

// Q4: Standard form → expanded form, one term blanked
function genQ4(id, diff) {
  const n = genPlaceValueNumber(diff);
  const digits = digitsOf5(n);
  const nonZero = digits.map((d, i) => ({ d, i })).filter(x => x.d !== 0);
  const { d: digit, i: placeIdx } = pick(nonZero);
  const correctAnswer = digit * PLACE_VALUES[placeIdx];
  const sentenceParts = digits
    .map((d, i) => (i === placeIdx ? '___' : (d > 0 ? formatNumber(d * PLACE_VALUES[i]) : null)))
    .filter(Boolean);
  const sentence = `${formatNumber(n)} = ${sentenceParts.join(' + ')}`;
  const distractors = shuffleArray(
    PLACE_VALUES.filter((_, i) => i !== placeIdx).map(pv => digit * pv)
  ).slice(0, 3);
  const options = shuffleArray([correctAnswer, ...distractors]);
  return {
    id, type: 'standardToExpandedBlank', world: 0, difficulty: diff,
    number: n, digits, placeIdx, missingSlot: 'blank',
    questionText: sentence,
    visual: 'expanded',
    hint1: `Which place is the blank standing in for?`,
    hint2: `The digit there is ${digit} — what is ${digit} worth in the ${PLACE_NAMES[placeIdx]} place?`,
    explanation: `The missing part is ${digit} × ${formatNumber(PLACE_VALUES[placeIdx])} = ${formatNumber(correctAnswer)}.`,
    options, correctAnswer,
  };
}

// Q5: Number words → standard form
function genQ5(id, diff) {
  const n = genPlaceValueNumber(diff);
  const words = capitalize(numberToWords(n));
  const distractors = generateNumberDistractors(n, 3);
  const options = shuffleArray([n, ...distractors]);
  return {
    id, type: 'wordsToStandard', world: 0, difficulty: diff,
    number: n, missingSlot: 'none',
    questionText: `${words} = ?`,
    visual: 'none',
    hint1: `Break the words into parts: the thousands part, then the rest.`,
    hint2: `Write the digits in order as you hear each part.`,
    explanation: `${words} is written as ${formatNumber(n)}.`,
    options, correctAnswer: n,
  };
}

// Q6: Standard form → number words
function genQ6(id, diff) {
  const n = genPlaceValueNumber(diff);
  const correctWords = capitalize(numberToWords(n));
  const distractorNums = generateNumberDistractors(n, 5);
  const seen = new Set([correctWords]);
  const distractorWords = [];
  for (const num of distractorNums) {
    const w = capitalize(numberToWords(num));
    if (!seen.has(w)) { seen.add(w); distractorWords.push(w); }
    if (distractorWords.length >= 3) break;
  }
  const options = shuffleArray([correctWords, ...distractorWords]);
  return {
    id, type: 'standardToWords', world: 0, difficulty: diff,
    number: n, missingSlot: 'none',
    questionText: `Which is the correct way to write ${formatNumber(n)} in words?`,
    visual: 'none',
    hint1: `Start with the thousands part, then the rest.`,
    hint2: `${formatNumber(n)} breaks into ${Math.floor(n / 1000)} thousand and ${n % 1000}.`,
    explanation: `${formatNumber(n)} is written as "${correctWords}".`,
    options, correctAnswer: correctWords,
  };
}

// Q7: Compare two numbers with >, <, =
function genQ7(id, diff) {
  const a = genPlaceValueNumber(diff);
  let b = genPlaceValueNumber(diff);
  if (diff >= 2 && Math.random() < 0.6) {
    const span = diff === 3 ? 9 : 90;
    b = a + pick([-1, 1]) * randInt(1, span);
    if (b < NUMBER_MIN || b > NUMBER_MAX) b = a + (a > (NUMBER_MIN + NUMBER_MAX) / 2 ? -span : span);
  }
  if (a === b) b = b + 1 <= NUMBER_MAX ? b + 1 : b - 1;
  const correctAnswer = a > b ? '>' : a < b ? '<' : '=';
  return {
    id, type: 'compareNumbers', world: 0, difficulty: diff,
    numberA: a, numberB: b, missingSlot: 'none',
    questionText: `Which symbol makes this true?   ${formatNumber(a)}   ___   ${formatNumber(b)}`,
    visual: 'compare',
    hint1: `Compare the digits from the left — start with the biggest place.`,
    hint2: `Find the first place, left to right, where the digits differ.`,
    explanation: `${formatNumber(a)} ${correctAnswer} ${formatNumber(b)}.`,
    options: ['>', '<', '='], correctAnswer,
  };
}

// Q8: Order numbers — pick the greatest or smallest of four
function genQ8(id, diff) {
  const nums = new Set();
  while (nums.size < 4) nums.add(genPlaceValueNumber(diff));
  const options = shuffleArray([...nums]);
  const askGreatest = Math.random() > 0.5;
  const correctAnswer = askGreatest ? Math.max(...options) : Math.min(...options);
  return {
    id, type: 'orderNumbers', world: 0, difficulty: diff,
    numbers: options, missingSlot: 'none',
    questionText: `Which of these numbers is the ${askGreatest ? 'greatest' : 'smallest'}?`,
    visual: 'none',
    hint1: `Compare the ten thousands digit of each number first.`,
    hint2: `If the biggest digits match, look at the next place to the right.`,
    explanation: `${formatNumber(correctAnswer)} is the ${askGreatest ? 'greatest' : 'smallest'} of the four numbers.`,
    options, correctAnswer,
  };
}

// Q9: Rounding to the nearest 10, 100, or 1,000
function roundTo(n, place) { return Math.round(n / place) * place; }
function genQ9(id, diff) {
  const place = diff === 1 ? 10 : diff === 2 ? 100 : 1000;
  const placeLabel = place === 10 ? 'ten' : place === 100 ? 'hundred' : 'thousand';
  let n;
  if (diff === 3 && Math.random() < 0.25) {
    n = randInt(99500, 99999); // boundary case — rounds up to 100,000
  } else {
    n = genPlaceValueNumber(diff);
  }
  const correctAnswer = roundTo(n, place);
  const candidateSet = new Set([
    correctAnswer + place,
    Math.max(0, correctAnswer - place),
    roundTo(n, Math.max(1, place / 10)),
  ]);
  candidateSet.delete(correctAnswer);
  let guard = 0;
  while (candidateSet.size < 3 && guard < 20) {
    guard++;
    const fake = correctAnswer + pick([-place, place, -2 * place, 2 * place]);
    if (fake !== correctAnswer && fake >= 0) candidateSet.add(fake);
  }
  const options = shuffleArray([correctAnswer, ...[...candidateSet].slice(0, 3)]);
  return {
    id, type: 'roundingNumbers', world: 0, difficulty: diff,
    number: n, roundPlace: place, missingSlot: 'none',
    questionText: `Round ${formatNumber(n)} to the nearest ${placeLabel}.`,
    visual: 'none',
    hint1: `Look at the digit just to the right of the ${placeLabel}s place.`,
    hint2: `5 or more rounds up, less than 5 rounds down.`,
    explanation: `${formatNumber(n)} rounded to the nearest ${placeLabel} is ${formatNumber(correctAnswer)}.`,
    options, correctAnswer,
  };
}

// Q10: Mixed review — wraps another type in a Fun Fair word-problem context; fuels Boss Battle
function genQ10(id, diff) {
  const variant = pick(['identify', 'value', 'compare', 'round']);
  const name = pick(englishNames);
  const ctx = pick(FAIR_CONTEXTS);

  if (variant === 'identify') {
    const base = genQ1(id, diff);
    return { ...base, type: 'mixedReviewBoss', visual: 'mixed', mixedVisual: 'chart',
      questionText: `At the ${ctx.place}, ${name} counted ${formatNumber(base.number)} ${ctx.item}. Which digit is in the ${PLACE_NAMES[base.placeIdx]} place?` };
  }
  if (variant === 'value') {
    const base = genQ2(id, diff);
    return { ...base, type: 'mixedReviewBoss', visual: 'mixed', mixedVisual: 'chart',
      questionText: `${name} recorded ${formatNumber(base.number)} ${ctx.item} at the ${ctx.place}. What is the value of the digit ${base.digits[base.placeIdx]}?` };
  }
  if (variant === 'compare') {
    const base = genQ7(id, diff);
    return { ...base, type: 'mixedReviewBoss', visual: 'mixed', mixedVisual: 'compare',
      questionText: `Saturday's ${ctx.place} had ${formatNumber(base.numberA)} ${ctx.item}; Sunday had ${formatNumber(base.numberB)}. Which symbol compares Saturday ___ Sunday?` };
  }
  const base = genQ9(id, diff);
  const label = base.roundPlace === 10 ? 'ten' : base.roundPlace === 100 ? 'hundred' : 'thousand';
  return { ...base, type: 'mixedReviewBoss', visual: 'mixed', mixedVisual: 'none',
    questionText: `${name} rounds the ${ctx.item} count of ${formatNumber(base.number)} to the nearest ${label} for the fair report. What is the rounded number?` };
}

const DISTRIBUTION = [
  ['placeValueIdentify',       genQ1,  [5, 3, 2]],
  ['digitValue',               genQ2,  [4, 4, 2]],
  ['expandedToStandard',       genQ3,  [4, 4, 2]],
  ['standardToExpandedBlank',  genQ4,  [3, 4, 3]],
  ['wordsToStandard',          genQ5,  [3, 4, 3]],
  ['standardToWords',          genQ6,  [3, 4, 3]],
  ['compareNumbers',           genQ7,  [4, 4, 2]],
  ['orderNumbers',             genQ8,  [4, 4, 2]],
  ['roundingNumbers',          genQ9,  [3, 4, 3]],
  ['mixedReviewBoss',          genQ10, [2, 3, 5]],
];

export function generateSessionQuestions() {
  let all = [];
  let counter = 1;
  for (const [type, genFn, [e, m, h]] of DISTRIBUTION) {
    for (let i = 0; i < e; i++) all.push(genFn(`${type}_${counter++}`, 1));
    for (let i = 0; i < m; i++) all.push(genFn(`${type}_${counter++}`, 2));
    for (let i = 0; i < h; i++) all.push(genFn(`${type}_${counter++}`, 3));
  }
  all = shuffleArray(all);
  all.forEach((q, idx) => { q.world = Math.floor(idx / 10); });
  return all;
}

export const BADGE_TESTS = {
  first_build:         (s) => s.totalScore > 0,
  hot_streak:          (s) => s.maxStreak >= 5,
  place_value_star:    (s) => s.simulateDone,
  number_master:       (s) => s.totalQuestions > 0 && s.totalScore / s.totalQuestions >= 0.8,
  perfect_number:      (s) => s.worldResults.some(w => w && w.correct === w.total),
  boss_slayer:         (s) => s.bossWon,
  full_journey:        (s) => s.reflectDone,
};

export function checkBadges(sessionState) {
  return BADGES.filter(b => (BADGE_TESTS[b.id] ? BADGE_TESTS[b.id](sessionState) : false));
}

export function scoreAnswer({ isCorrect, isFirstTry, streak }) {
  if (!isCorrect) return { xp: 0, newStreak: 0 };
  let xp = isFirstTry ? 10 : 5;
  const newStreak = streak + 1;
  if (newStreak >= 5 && newStreak % 5 === 0) xp += 5;
  return { xp, newStreak };
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

export function isWorldUnlocked() {
  return true; // direct phase/world switching is allowed throughout
}

// exported for reuse by Simulate stations (Place Value Chart Builder,
// Flip the Value, Expanded Form Sentence)
export {
  genPlaceValueNumber, digitsOf5, generateNumberDistractors,
  numberToWords, formatNumber, capitalize,
  englishNames, pronoun, pick, randInt, shuffleArray,
  PLACE_NAMES, PLACE_VALUES,
};
