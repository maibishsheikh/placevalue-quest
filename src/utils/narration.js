// src/utils/narration.js
// Narration script generators with 1:1 strict parity with on-screen text

import { STORY_PANELS } from '../data/storyContent.js';

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });

// ─── WONDER ──────────────────────────────────────────────────────────────
export function wonderNarration() {
  return [
    cheer("The Big Mystery! If 47,382 people visit a fun fair, what is the value of each digit?"),
    think("Let's investigate how place value gives every digit its power!"),
  ];
}

// ─── STORY ───────────────────────────────────────────────────────────────
export function storyNarration(panelIndex) {
  const panel = STORY_PANELS[panelIndex];
  if (!panel) return [];
  return [
    say(panel.text),
    think(panel.highlight),
  ];
}

// ─── SIMULATE ────────────────────────────────────────────────────────────
const SIM_INTROS = [
  [instruct("Station A: Place Value Manipulatives Lab! Tap plus to place chips into each column and see how 10 chips bundle and regroup into the next column. Let's build!")],
  [instruct("Station B: The 10 times Multiplier Gear! Move digits across place columns to see their value multiply by 10 with each step left. Try shifting now!")],
  [instruct("Station C: Number Accordion Lab! Pull apart standard numbers into expanded form cards and solve the missing place-value puzzle tiles.")],
  [instruct("Station D: Number Line Rounding Coaster! Launch the coaster cart up the hill to see if it rolls up or down based on the place-value rounding law.")],
];

export function simStationIntro(stationIdx) {
  return SIM_INTROS[stationIdx] || [];
}

// ─── PRACTICE / PLAY ──────────────────────────────────────────────────────
export function playQuestionNarration(qText) {
  if (!qText) return [];
  return [ask(qText)];
}

export function playCorrectNarration(streak = 1) {
  if (streak >= 5) {
    return [celebrate(`Incredible streak of ${streak}! You are a true Place Value Master!`)];
  }
  if (streak >= 3) {
    return [cheer("Awesome streak! Keep the fire going!")];
  }
  const lines = [
    "Spot on! Brilliant work!",
    "Correct! You placed it perfectly!",
    "Great job! That's exactly right!",
  ];
  return [cheer(lines[Math.floor(Math.random() * lines.length)])];
}

export function playWrongNarration() {
  const lines = [
    "Not quite, but you're getting closer! Review the place columns.",
    "Good try! Look at which column that digit sits in.",
  ];
  return [think(lines[Math.floor(Math.random() * lines.length)])];
}

export function playHint1Narration() {
  return [think("Here is a hint: check the place value chart columns from left to right.")];
}

export function playHint2Narration() {
  return [think("Key clue: each place to the left is worth 10 times more than the place to its right.")];
}

export function districtCompleteNarration() {
  return [celebrate("District complete! Level up! You've unlocked new worlds on the kingdom map!")];
}

export function bossStartNarration() {
  return [emphasize("Boss Battle! Answer questions correctly to defeat the District Boss and claim your badge!")];
}

export function bossWinNarration() {
  return [celebrate("Victory! You conquered the Boss Battle and earned the champion badge!")];
}

// ─── REFLECT ─────────────────────────────────────────────────────────────
export function reflectNarration() {
  return [
    say("Welcome to the Reflection phase! Let's review the key place-value concepts you mastered today."),
  ];
}

export function reflectCompleteNarration() {
  return [
    celebrate("Congratulations! You completed Place Value Quest and earned the Grand Master trophy!"),
  ];
}
