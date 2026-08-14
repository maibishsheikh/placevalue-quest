// src/data/questionBank.js
// Procedural question generator — 100 questions, 10 types, 10 worlds
// Whole Numbers up to 100,000 using Place Value (PlaceValueQuest)

export const DISTRICTS = [
  { id: 0, name: 'Digit Detective Town', icon: '🔍', accent: '#ff6f61',
    description: 'Find which place a digit lives in',
    skillFocus: 'placeValueIdentify',
    boss: { name: 'Detective Boss', emoji: '🕵️', reward: 'Detective Badge 🔍' } },
  { id: 1, name: 'Value Village', icon: '💰', accent: '#ab47bc',
    description: "Discover what a digit is really worth",
    skillFocus: 'digitValue',
    boss: { name: 'Vault Boss', emoji: '🏦', reward: 'Value Champ Badge 💰' } },
  { id: 2, name: 'Expando City', icon: '📈', accent: '#ec407a',
    description: 'Build numbers from expanded form',
    skillFocus: 'expandedToStandard',
    boss: { name: 'Builder Boss', emoji: '🏗️', reward: 'Expando Badge 📈' } },
  { id: 3, name: 'Blank Bridge', icon: '🌉', accent: '#ffa726',
    description: 'Fill in the missing part of an expanded number',
    skillFocus: 'standardToExpandedBlank',
    boss: { name: 'Bridge Boss', emoji: '🧩', reward: 'Bridge Badge 🌉' } },
  { id: 4, name: 'Word Wizard Woods', icon: '📝', accent: '#66bb6a',
    description: 'Turn number words into numerals',
    skillFocus: 'wordsToStandard',
    boss: { name: 'Wizard Boss', emoji: '🧙', reward: 'Wordsmith Badge 📝' } },
  { id: 5, name: 'Storyteller Studio', icon: '📖', accent: '#29b6f6',
    description: 'Turn numerals into number words',
    skillFocus: 'standardToWords',
    boss: { name: 'Author Boss', emoji: '🖋️', reward: 'Storyteller Badge 📖' } },
  { id: 6, name: 'Compare Canyon', icon: '⚖️', accent: '#c0ca33',
    description: 'Which number is greater, less, or equal?',
    skillFocus: 'compareNumbers',
    boss: { name: 'Canyon Boss', emoji: '🦅', reward: 'Comparison Badge ⚖️' } },
  { id: 7, name: 'Order Islands', icon: '🏝️', accent: '#5c6bc0',
    description: 'Spot the greatest or the smallest number',
    skillFocus: 'orderNumbers',
    boss: { name: 'Island Boss', emoji: '🐚', reward: 'Order Badge 🏝️' } },
  { id: 8, name: 'Round-About Park', icon: '🎡', accent: '#283593',
    description: 'Round numbers to the nearest 10, 100 or 1,000',
    skillFocus: 'roundingNumbers',
    boss: { name: 'Round Boss', emoji: '🎢', reward: 'Rounding Badge 🎡' } },
  { id: 9, name: 'Digit Kingdom Castle', icon: '🏰', accent: '#00bcd4',
    description: 'Master every place-value skill at the castle',
    skillFocus: 'mixed-all',
    boss: { name: 'Digit King', emoji: '👑', reward: 'Place Value Master Badge 👑' } },
];

export const PLACE_NAMES  = ['ten thousands', 'thousands', 'hundreds', 'tens', 'ones'];
export const PLACE_SHORT  = ['TTh', 'Th', 'H', 'T', 'O'];
export const PLACE_VALUES = [10000, 1000, 100, 10, 1];
export const NUMBER_MIN   = 10000;
export const NUMBER_MAX   = 99999;

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

export function formatNumber(n) { return Number(n).toLocaleString('en-US'); }
export function capitalize(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }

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

export function numberToWords(n) {
  if (n === 0) return 'zero';
  if (n === 100000) return 'one hundred thousand';
  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;
  const parts = [];
  if (thousands) parts.push(`${threeDigitWords(thousands)} thousand`);
  if (rest) parts.push(threeDigitWords(rest));
  return parts.join(', ');
}

export function digitsOf5(n) { return String(n).padStart(5, '0').split('').map(Number); }

export function genPlaceValueNumber(diff = 2) {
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

export function generateNumberDistractors(correct, count = 3) {
  const digits = digitsOf5(correct);
  const candidates = new Set();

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

  for (let tries = 0; tries < 12 && candidates.size < count; tries++) {
    const idx = randInt(0, 3);
    const nd = [...digits];
    [nd[idx], nd[idx + 1]] = [nd[idx + 1], nd[idx]];
    if (nd[0] === 0) continue;
    const num = Number(nd.join(''));
    if (num !== correct && num >= NUMBER_MIN && num <= NUMBER_MAX) candidates.add(num);
  }

  let guard = 0;
  while (candidates.size < count && guard < 40) {
    guard++;
    const num = correct + pick([-1000, -100, -10, 10, 100, 1000]);
    if (num !== correct && num >= NUMBER_MIN && num <= NUMBER_MAX) candidates.add(num);
  }
  return shuffle([...candidates]).slice(0, count);
}

const englishNames = ['Emma', 'James', 'Oliver', 'Sophie', 'Lucas', 'Mia', 'Noah',
  'Ava', 'Ethan', 'Grace', 'Henry', 'Lily', 'Jack', 'Chloe', 'Ryan', 'Ella'];

const FAIR_CONTEXTS = [
  { place: 'ticket booth', item: 'tickets sold' },
  { place: 'game stall',   item: 'tokens collected' },
  { place: 'food court',   item: 'snacks sold' },
  { place: 'car park',     item: 'cars counted' },
  { place: 'gift shop',    item: 'souvenirs bought' },
];

// Q1: Place value identification
function genQ1(id, diff) {
  const n = genPlaceValueNumber(diff);
  const digits = digitsOf5(n);
  const placeIdx = randInt(0, 4);
  const correctAnswer = digits[placeIdx];
  const placeName = PLACE_NAMES[placeIdx];
  const otherDigits = shuffle([...new Set(digits.filter((d, i) => i !== placeIdx && d !== correctAnswer))]);
  const distractors = [...otherDigits];
  while (distractors.length < 3) {
    const d = randInt(0, 9);
    if (d !== correctAnswer && !distractors.includes(d)) distractors.push(d);
  }
  const options = shuffle([correctAnswer, ...distractors.slice(0, 3)]);
  return {
    id, category: 'DIGIT DETECTIVE', type: 'placeValueIdentify', world: 0,
    number: n, digits, placeIdx,
    questionText: `In the number ${formatNumber(n)}, which digit is in the ${placeName} place?`,
    visual: 'chart',
    visualData: { digits, highlightIndex: placeIdx, number: n },
    hint1: `Read the columns left to right: Ten Thousands, Thousands, Hundreds, Tens, Ones.`,
    hint2: `Count columns from right to left: Ones is #1, Tens is #2, Hundreds is #3, Thousands is #4, Ten Thousands is #5.`,
    explanation: `In ${formatNumber(n)}, the digit in the ${placeName} place is ${correctAnswer}.`,
    options: options.map(String), correctAnswer: String(correctAnswer),
  };
}

// Q2: Digit value
function genQ2(id, diff) {
  const n = genPlaceValueNumber(diff);
  const digits = digitsOf5(n);
  const candidates = digits.map((d, i) => ({ d, i })).filter(x => x.d !== 0);
  const { d: digit, i: placeIdx } = pick(candidates);
  const correctAnswer = digit * PLACE_VALUES[placeIdx];
  const distractors = PLACE_VALUES
    .filter((_, i) => i !== placeIdx)
    .map(pv => digit * pv);
  const options = shuffle([correctAnswer, ...shuffle(distractors).slice(0, 3)]);
  return {
    id, category: 'VALUE VILLAGE', type: 'digitValue', world: 1,
    number: n, digits, placeIdx,
    questionText: `In ${formatNumber(n)}, what is the value of the digit ${digit}?`,
    visual: 'chart',
    visualData: { digits, highlightIndex: placeIdx, number: n },
    hint1: `The digit ${digit} sits in the ${PLACE_NAMES[placeIdx]} place.`,
    hint2: `Multiply the digit by its place value: ${digit} × ${formatNumber(PLACE_VALUES[placeIdx])}.`,
    explanation: `The digit ${digit} is in the ${PLACE_NAMES[placeIdx]} place, so its value is ${digit} × ${formatNumber(PLACE_VALUES[placeIdx])} = ${formatNumber(correctAnswer)}.`,
    options: options.map(formatNumber), correctAnswer: formatNumber(correctAnswer),
  };
}

// Q3: Expanded form → standard form
function genQ3(id, diff) {
  const n = genPlaceValueNumber(diff);
  const digits = digitsOf5(n);
  const terms = digits.map((d, i) => d * PLACE_VALUES[i]).filter(v => v > 0);
  const expandedStr = terms.map(formatNumber).join(' + ');
  const distractors = generateNumberDistractors(n, 3);
  const options = shuffle([n, ...distractors]);
  return {
    id, category: 'EXPANDO CITY', type: 'expandedToStandard', world: 2,
    number: n, digits,
    questionText: `What number is equal to ${expandedStr}?`,
    visual: 'expanded',
    visualData: { terms, number: n },
    hint1: `Combine all the place-value parts together, starting with the largest place.`,
    hint2: `Look at the first digits of each part: ${digits.join('')}.`,
    explanation: `${expandedStr} = ${formatNumber(n)}.`,
    options: options.map(formatNumber), correctAnswer: formatNumber(n),
  };
}

// Q4: Standard form → expanded form with blank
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
  const distractors = shuffle(
    PLACE_VALUES.filter((_, i) => i !== placeIdx).map(pv => digit * pv)
  ).slice(0, 3);
  const options = shuffle([correctAnswer, ...distractors]);
  return {
    id, category: 'BLANK BRIDGE', type: 'standardToExpandedBlank', world: 3,
    number: n, digits, placeIdx,
    questionText: `Find the missing value: ${sentence}`,
    visual: 'expanded',
    visualData: { digits, blankIndex: placeIdx, number: n },
    hint1: `Which column in the place value chart is missing from the addition sentence?`,
    hint2: `The digit ${digit} is in the ${PLACE_NAMES[placeIdx]} place, so it is worth ${digit} × ${formatNumber(PLACE_VALUES[placeIdx])}.`,
    explanation: `The missing term is ${digit} × ${formatNumber(PLACE_VALUES[placeIdx])} = ${formatNumber(correctAnswer)}.`,
    options: options.map(formatNumber), correctAnswer: formatNumber(correctAnswer),
  };
}

// Q5: Number words → standard form
function genQ5(id, diff) {
  const n = genPlaceValueNumber(diff);
  const words = capitalize(numberToWords(n));
  const distractors = generateNumberDistractors(n, 3);
  const options = shuffle([n, ...distractors]);
  return {
    id, category: 'WORD WIZARD WOODS', type: 'wordsToStandard', world: 4,
    number: n,
    questionText: `Write "${words}" as a numeral:`,
    visual: 'chart',
    visualData: { number: n, digits: digitsOf5(n) },
    hint1: `Read the thousands part first, write the digits, then write the remaining hundreds, tens, and ones.`,
    hint2: `Check that your number has 5 digits.`,
    explanation: `"${words}" is written as ${formatNumber(n)}.`,
    options: options.map(formatNumber), correctAnswer: formatNumber(n),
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
  const options = shuffle([correctWords, ...distractorWords]);
  return {
    id, category: 'STORYTELLER STUDIO', type: 'standardToWords', world: 5,
    number: n,
    questionText: `Which is the correct word form for ${formatNumber(n)}?`,
    visual: 'chart',
    visualData: { number: n, digits: digitsOf5(n) },
    hint1: `Break ${formatNumber(n)} into thousands (${Math.floor(n/1000)} thousand) and the remainder (${n%1000}).`,
    hint2: `Read the digits carefully from left to right.`,
    explanation: `${formatNumber(n)} in words is "${correctWords}".`,
    options, correctAnswer: correctWords,
  };
}

// Q7: Compare numbers (>, <, =)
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
    id, category: 'COMPARE CANYON', type: 'compareNumbers', world: 6,
    numberA: a, numberB: b,
    questionText: `Which symbol makes this statement true?  ${formatNumber(a)}  ___  ${formatNumber(b)}`,
    visual: 'compare',
    visualData: { numA: a, numB: b },
    hint1: `Compare the digits starting from the ten thousands place on the left.`,
    hint2: `Find the first place where the digits are different to decide which is larger.`,
    explanation: `${formatNumber(a)} is ${a > b ? 'greater than' : 'less than'} ${formatNumber(b)}, so ${formatNumber(a)} ${correctAnswer} ${formatNumber(b)}.`,
    options: ['>', '<', '='], correctAnswer,
  };
}

// Q8: Order numbers (greatest / smallest)
function genQ8(id, diff) {
  const nums = new Set();
  while (nums.size < 4) nums.add(genPlaceValueNumber(diff));
  const options = shuffle([...nums]);
  const askGreatest = Math.random() > 0.5;
  const correctAnswer = askGreatest ? Math.max(...options) : Math.min(...options);
  return {
    id, category: 'ORDER ISLANDS', type: 'orderNumbers', world: 7,
    numbers: options,
    questionText: `Which of these numbers is the ${askGreatest ? 'GREATEST' : 'SMALLEST'}?`,
    visual: 'compare',
    visualData: { numbers: options },
    hint1: `Look at the ten thousands digits first.`,
    hint2: `If the ten thousands digits are equal, compare the thousands digits next.`,
    explanation: `${formatNumber(correctAnswer)} is the ${askGreatest ? 'greatest' : 'smallest'} of the four numbers.`,
    options: options.map(formatNumber), correctAnswer: formatNumber(correctAnswer),
  };
}

// Q9: Rounding numbers
function roundTo(n, place) { return Math.round(n / place) * place; }
function genQ9(id, diff) {
  const place = diff === 1 ? 10 : diff === 2 ? 100 : 1000;
  const placeLabel = place === 10 ? 'ten' : place === 100 ? 'hundred' : 'thousand';
  let n;
  if (diff === 3 && Math.random() < 0.25) {
    n = randInt(99500, 99999);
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
  const options = shuffle([correctAnswer, ...[...candidateSet].slice(0, 3)]);
  return {
    id, category: 'ROUND-ABOUT PARK', type: 'roundingNumbers', world: 8,
    number: n, roundPlace: place,
    questionText: `Round ${formatNumber(n)} to the nearest ${placeLabel}:`,
    visual: 'numberLine',
    visualData: { number: n, place, rounded: correctAnswer },
    hint1: `Look at the digit immediately to the right of the ${placeLabel}s place.`,
    hint2: `If that digit is 5 or greater, round up. If it is 4 or less, round down.`,
    explanation: `${formatNumber(n)} rounded to the nearest ${placeLabel} is ${formatNumber(correctAnswer)}.`,
    options: options.map(formatNumber), correctAnswer: formatNumber(correctAnswer),
  };
}

// Q10: Mixed Review / Fun Fair Boss Challenge
function genQ10(id, diff) {
  const variant = pick(['identify', 'value', 'compare', 'round']);
  const name = pick(englishNames);
  const ctx = pick(FAIR_CONTEXTS);

  if (variant === 'identify') {
    const base = genQ1(id, diff);
    return { ...base, category: 'DIGIT KINGDOM CASTLE', type: 'mixedReviewBoss', world: 9,
      questionText: `At the ${ctx.place}, ${name} recorded ${formatNumber(base.number)} ${ctx.item}. Which digit is in the ${PLACE_NAMES[base.placeIdx]} place?` };
  }
  if (variant === 'value') {
    const base = genQ2(id, diff);
    return { ...base, category: 'DIGIT KINGDOM CASTLE', type: 'mixedReviewBoss', world: 9,
      questionText: `${name} counted ${formatNumber(base.number)} ${ctx.item} at the ${ctx.place}. What is the value of the digit ${base.digits[base.placeIdx]}?` };
  }
  if (variant === 'compare') {
    const base = genQ7(id, diff);
    return { ...base, category: 'DIGIT KINGDOM CASTLE', type: 'mixedReviewBoss', world: 9,
      questionText: `Saturday's ${ctx.place} had ${formatNumber(base.numberA)} ${ctx.item}; Sunday had ${formatNumber(base.numberB)}. Which symbol compares Saturday ___ Sunday?` };
  }
  const base = genQ9(id, diff);
  const label = base.roundPlace === 10 ? 'ten' : base.roundPlace === 100 ? 'hundred' : 'thousand';
  return { ...base, category: 'DIGIT KINGDOM CASTLE', type: 'mixedReviewBoss', world: 9,
    questionText: `${name} rounds ${formatNumber(base.number)} ${ctx.item} to the nearest ${label} for the fair manager. What is the rounded number?` };
}

const GENERATORS = [
  genQ1, genQ2, genQ3, genQ4, genQ5,
  genQ6, genQ7, genQ8, genQ9, genQ10,
];

export function generateSessionQuestions() {
  const all = [];
  for (let distIdx = 0; distIdx < 10; distIdx++) {
    const genFn = GENERATORS[distIdx];
    // 10 questions per district: 4 easy (diff 1), 4 medium (diff 2), 2 hard (diff 3)
    const diffs = [1, 1, 1, 1, 2, 2, 2, 2, 3, 3];
    for (let qIdx = 0; qIdx < 10; qIdx++) {
      const q = genFn(`d${distIdx + 1}_q${qIdx + 1}`, diffs[qIdx]);
      q.districtIndex = distIdx;
      q.questionInDistrict = qIdx;
      all.push(q);
    }
  }
  return all;
}

export default generateSessionQuestions;
