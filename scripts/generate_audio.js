// scripts/generate_audio.js
// Pre-generates all static audio files into public/assets/audio/ and updates src/utils/audioMap.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const [key, ...vals] = line.split('=');
    if (key && !process.env[key.trim()]) {
      process.env[key.trim()] = vals.join('=').trim();
    }
  }
}
loadEnv();

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const VOICE_MODEL = 'eleven_multilingual_v2';
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH  = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

const VOICE_SETTINGS = {
  celebration:   { stability: 0.45, similarity_boost: 0.85, style: 0.80 },
  encouragement: { stability: 0.50, similarity_boost: 0.85, style: 0.60 },
  question:      { stability: 0.55, similarity_boost: 0.75, style: 0.50 },
  emphasis:      { stability: 0.75, similarity_boost: 0.90, style: 0.20 },
  thinking:      { stability: 0.70, similarity_boost: 0.78, style: 0.40 },
  statement:     { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
  instruction:   { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
};

const phrases = [
  // INTRO
  { text: "Hi! I'm Pip the Owl. Ready to unlock the power of digits, expanded forms, and 10 times place shifts?", style: 'encouragement' },

  // WONDER
  { text: "The Big Mystery! If 47,382 people visit a fun fair, what is the value of each digit?", style: 'encouragement' },
  { text: "Let's investigate how place value gives every digit its power!", style: 'thinking' },

  // STORY
  { text: "Leo is running the ticket booth at the Sunnyville Fun Fair, and the old digital counter just flashed a huge number of tickets sold today — but the digits are all bunched together and Leo can't tell what it actually says! He knows it has a 4, a 7, a 3, an 8, and a 2 on the display, in that order.", style: 'statement' },
  { text: "🤔 What number is really on the counter?", style: 'thinking' },
  { text: "Maya grabs a place value chart and lines up the digits under their columns — Ten Thousands, Thousands, Hundreds, Tens, Ones. \"Easy!\" she says. \"That's forty-seven thousand, three hundred eighty-two — 47,382 tickets!\"", style: 'statement' },
  { text: "🔢 47,382 = 40,000 + 7,000 + 300 + 80 + 2", style: 'thinking' },
  { text: "Pip the Owl swoops onto the counter. \"Here's the secret — the very same digit is worth something different depending on where it sits! That 7 isn't just 'seven' — sitting in the thousands place, it's really worth seven thousand!\"", style: 'statement' },
  { text: "🧩 Same digit, different spot, different value!", style: 'thinking' },
  { text: "Leo beams and announces the total to the fair manager: \"47,382 tickets sold today!\" He high-fives Maya and thanks Pip. \"Now I'll always check the place value chart before reading a big number!\"", style: 'statement' },
  { text: "🚀 Start from the biggest place — then read the rest!", style: 'thinking' },

  // SIMULATE
  { text: "Station A: Place Value Manipulatives Lab! Tap plus to place chips into each column and see how 10 chips bundle and regroup into the next column. Let's build!", style: 'instruction' },
  { text: "Station B: The 10 times Multiplier Gear! Move digits across place columns to see their value multiply by 10 with each step left. Try shifting now!", style: 'instruction' },
  { text: "Station C: Number Accordion Lab! Pull apart standard numbers into expanded form cards and solve the missing place-value puzzle tiles.", style: 'instruction' },
  { text: "Station D: Number Line Rounding Coaster! Launch the coaster cart up the hill to see if it rolls up or down based on the place-value rounding law.", style: 'instruction' },

  // PRACTICE FEEDBACK
  { text: "Spot on! Brilliant work!", style: 'encouragement' },
  { text: "Correct! You placed it perfectly!", style: 'encouragement' },
  { text: "Great job! That's exactly right!", style: 'encouragement' },
  { text: "Awesome streak! Keep the fire going!", style: 'encouragement' },
  { text: "Incredible streak! You are a true Place Value Master!", style: 'celebration' },
  { text: "Not quite, but you're getting closer! Review the place columns.", style: 'thinking' },
  { text: "Good try! Look at which column that digit sits in.", style: 'thinking' },
  { text: "Here is a hint: check the place value chart columns from left to right.", style: 'thinking' },
  { text: "Key clue: each place to the left is worth 10 times more than the place to its right.", style: 'thinking' },
  { text: "District complete! Level up! You've unlocked new worlds on the kingdom map!", style: 'celebration' },
  { text: "Boss Battle! Answer questions correctly to defeat the District Boss and claim your badge!", style: 'emphasis' },
  { text: "Victory! You conquered the Boss Battle and earned the champion badge!", style: 'celebration' },

  // REFLECT
  { text: "Welcome to the Reflection phase! Let's review the key place-value concepts you mastered today.", style: 'statement' },
  { text: "Congratulations! You completed Place Value Quest and earned the Grand Master trophy!", style: 'celebration' },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 55);
}

async function generateAudio(text, style) {
  if (!API_KEY) throw new Error('VITE_ELEVENLABS_API_KEY not found');
  const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'xi-api-key': API_KEY },
    body: JSON.stringify({ text, model_id: VOICE_MODEL, voice_settings: settings }),
  });
  if (!res.ok) throw new Error(`ElevenLabs error ${res.status}: ${await res.text()}`);
  const buf = await res.arrayBuffer();
  return Buffer.from(buf);
}

(async () => {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
  const audioMapEntries = [];
  let generated = 0;

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const filename = `audio_${slugify(text)}_${i}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    const assetPath = `/assets/audio/${filename}`;

    audioMapEntries.push([text, assetPath]);

    if (fs.existsSync(filePath)) {
      continue;
    }

    if (!API_KEY) {
      continue;
    }

    try {
      process.stdout.write(`🎙 Generating [${i + 1}/${phrases.length}] ${style}: "${text.slice(0, 40)}…" `);
      const buf = await generateAudio(text, style);
      fs.writeFileSync(filePath, buf);
      console.log(`✓ ${filename}`);
      generated++;
      await new Promise((r) => setTimeout(r, 400));
    } catch (err) {
      console.error(`\n❌ Failed: ${err.message}`);
    }
  }

  const mapContent = `// src/utils/audioMap.js
// AUTO-GENERATED by scripts/generate_audio.js — do not edit by hand.
// Maps exact spoken strings to pre-generated static .mp3 asset paths.

export const audioMap = {
${audioMapEntries.map(([text, p]) => `  ${JSON.stringify(text)}: ${JSON.stringify(p)}`).join(',\n')}
};

export default audioMap;
`;
  fs.writeFileSync(MAP_PATH, mapContent);
  console.log(`\n✅ Done. Generated ${generated} new files. audioMap.js updated (${audioMapEntries.length} entries).`);
})();
