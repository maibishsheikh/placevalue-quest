// src/config/worlds.config.js
export const WORLDS = [
  { id: 0, name: 'Digit Detective Town', emoji: '🔍', accent: '#ff6f61',
    description: 'Find which place a digit lives in',
    skillFocus: 'placeValueIdentify',
    boss: { name: 'Detective Boss', emoji: '🕵️', reward: 'Detective Badge 🔍' } },
  { id: 1, name: 'Value Village',       emoji: '💰', accent: '#ab47bc',
    description: "Discover what a digit is really worth",
    skillFocus: 'digitValue',
    boss: { name: 'Vault Boss',     emoji: '🏦', reward: 'Value Champ Badge 💰' } },
  { id: 2, name: 'Expando City',        emoji: '📈', accent: '#ec407a',
    description: 'Build numbers from expanded form',
    skillFocus: 'expandedToStandard',
    boss: { name: 'Builder Boss',   emoji: '🏗️', reward: 'Expando Badge 📈' } },
  { id: 3, name: 'Blank Bridge',        emoji: '🌉', accent: '#ffa726',
    description: 'Fill in the missing part of an expanded number',
    skillFocus: 'standardToExpandedBlank',
    boss: { name: 'Bridge Boss',    emoji: '🧩', reward: 'Bridge Badge 🌉' } },
  { id: 4, name: 'Word Wizard Woods',   emoji: '📝', accent: '#66bb6a',
    description: 'Turn number words into numerals',
    skillFocus: 'wordsToStandard',
    boss: { name: 'Wizard Boss',    emoji: '🧙', reward: 'Wordsmith Badge 📝' } },
  { id: 5, name: 'Storyteller Studio',  emoji: '📖', accent: '#29b6f6',
    description: 'Turn numerals into number words',
    skillFocus: 'standardToWords',
    boss: { name: 'Author Boss',    emoji: '🖋️', reward: 'Storyteller Badge 📖' } },
  { id: 6, name: 'Compare Canyon',      emoji: '⚖️', accent: '#c0ca33',
    description: 'Which number is greater, less, or equal?',
    skillFocus: 'compareNumbers',
    boss: { name: 'Canyon Boss',    emoji: '🦅', reward: 'Comparison Badge ⚖️' } },
  { id: 7, name: 'Order Islands',       emoji: '🏝️', accent: '#5c6bc0',
    description: 'Spot the greatest or the smallest number',
    skillFocus: 'orderNumbers',
    boss: { name: 'Island Boss',    emoji: '🐚', reward: 'Order Badge 🏝️' } },
  { id: 8, name: 'Round-About Park',    emoji: '🎡', accent: '#283593',
    description: 'Round numbers to the nearest 10, 100 or 1,000',
    skillFocus: 'roundingNumbers',
    boss: { name: 'Round Boss',     emoji: '🎢', reward: 'Rounding Badge 🎡' } },
  { id: 9, name: 'Digit Kingdom Castle', emoji: '🏰', accent: '#00bcd4',
    description: 'Master every place-value skill at the castle',
    skillFocus: 'mixed-all',
    boss: { name: 'Digit King',     emoji: '👑', reward: 'Place Value Master Badge 👑' } },
];

// ── Play modes (within each world) ──
export const PLAY_MODES = [
  {
    id: 'guided',
    name: 'Guided Practice',
    icon: '🧭',
    desc: '5 questions with hints, no time pressure',
    questionCount: 5,
    hints: true,
    timed: false,
    lives: false,
  },
  {
    id: 'independent',
    name: 'Independent Practice',
    icon: '✍️',
    desc: '10 questions, no hints, full XP',
    questionCount: 10,
    hints: false,
    timed: false,
    lives: false,
  },
  {
    id: 'timed',
    name: 'Timed Challenge',
    icon: '⏱️',
    desc: '8 questions in 60 seconds, bonus XP',
    questionCount: 8,
    hints: false,
    timed: true,
    timeLimit: 60,
    lives: false,
  },
  {
    id: 'boss',
    name: 'Boss Battle',
    icon: '👑',
    desc: '5 questions, 3 lives — defeat the boss!',
    questionCount: 5,
    hints: false,
    timed: false,
    lives: true,
  },
];

// ── Badges ──
export const BADGES = [
  { id: 'first_build',       name: 'First Build',         icon: '🏅', desc: 'First correct place-value answer' },
  { id: 'hot_streak',        name: 'Hot Streak',          icon: '🔥', desc: '5 consecutive correct' },
  { id: 'place_value_star',  name: 'Place Value Star',    icon: '🥈', desc: 'Completed Simulate' },
  { id: 'number_master',     name: 'Number Master',       icon: '🥇', desc: '80%+ correct overall' },
  { id: 'perfect_number',    name: 'Perfect Score',       icon: '💎', desc: 'A perfect world score' },
  { id: 'boss_slayer',       name: 'Boss Slayer',         icon: '👑', desc: 'Defeated a boss battle' },
  { id: 'full_journey',      name: 'Full Journey',        icon: '🌟', desc: 'Completed every phase' },
];

// ── XP economy ──
export const XP_REWARDS = {
  CORRECT: 10,
  STREAK_BONUS: 15, // on 5+ streak (replaces base)
  STATION_COMPLETE: 20,
  WORLD_COMPLETE: 50,
  BOSS_WIN: 100,
};

// ── Place value structure for this module (MOE P4 scope: whole numbers to 100,000) ──
// Index 0 = ten thousands (largest) … index 4 = ones (smallest), matching the
// left-to-right digit order of a 5-digit number.
export const PLACE_NAMES  = ['ten thousands', 'thousands', 'hundreds', 'tens', 'ones'];
export const PLACE_SHORT  = ['TTh', 'Th', 'H', 'T', 'O'];
export const PLACE_VALUES = [10000, 1000, 100, 10, 1];

// Working range for randomly generated numbers (5-digit numbers; 100,000 is
// introduced explicitly in rounding/boundary questions).
export const NUMBER_MIN = 10000;
export const NUMBER_MAX = 99999;
