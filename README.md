# PlaceValueQuest — Whole Numbers up to 100,000

A gamified, narrated Grade 4 math module teaching place value (ten
thousands, thousands, hundreds, tens, ones), built on the Numberbound
five-phase architecture (Wonder → Story → Simulate → Play → Reflect).
Aligned to the Singapore MOE Primary 4 Mathematics syllabus.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build       # production build → dist/
npm run preview     # preview the production build locally
```

## What's in this module

- **Wonder** — 5 curiosity-hook questions about big numbers and place value,
  one shown per visit.
- **Story** — "The Fun Fair Countdown," a 4-slide narrated story introducing
  place value through Leo, Maya, and Pip the Owl. No artwork exists yet; each
  slide renders a placeholder frame (`src/assets/story/` is intentionally
  empty — see that folder's README for the exact art spec/size when it's
  ready).
- **Simulate** — three hands-on stations: Place Value Builder (tap-to-place
  digits into chart columns), Flip the Value (know it → find it → see the
  full expanded-form reveal), Expanded Form (fill-in-the-blank, number pad).
- **Play** — 100 procedurally generated questions across 10 question types
  (place value ID, digit value, expanded ↔ standard form, number words,
  compare, order, rounding, mixed word problems), spread over 10 themed
  worlds (10 questions each), in 4 play modes (Guided, Independent, Timed,
  Boss Battle).
- **Reflect** — a 5-question recap quiz, a confidence check-in, and a summary
  of key takeaways.

## Font sizes

Per the module spec, font sizes were only enlarged in the **Simulate** and
**Play** (games) phases for maximum readability of big 5-digit numbers during
active practice — see the "LARGE FONT OVERRIDES" section near the bottom of
`src/styles/globals.css`. The Story phase's typography and image frame size
are untouched and match the reference module exactly.

## Audio pipeline

This module uses the same ElevenLabs-only narration pipeline as the
reference module (Alice voice, no browser-TTS fallback). `src/utils/audioMap.js`
ships **intentionally empty** — no audio has been generated yet — and
narration silently skips when a phrase has no matching file; the app works
perfectly fine without it.

To generate real narration audio:

1. Add `VITE_ELEVENLABS_API_KEY=your_key_here` to a `.env.local` file in the
   project root.
2. Run `npm run generate-audio`. This hits the ElevenLabs API for every
   phrase in `scripts/generate_audio.js`, saves `.mp3` files to
   `public/assets/audio/`, and rewrites `src/utils/audioMap.js`.
3. If you ever edit narration text in `src/utils/narration.js`, update the
   matching entry in `scripts/generate_audio.js`'s `phrases` array, re-run
   the generator, then optionally run `npm run clean-audio` to delete any
   now-orphaned `.mp3` files.

## Project structure

```
src/
  components/        Shared UI: Button, NumberPad, PlaceValueChart, ...
  config/             characters.config.js, worlds.config.js, audio.config.js
  core/
    audio/            useAudio.js — playback hook
    hooks/            useKeyboard.js, useViewport.js
    questions/        questionBank.js (100-question generator), questionFactory.js
  features/
    wonder/  story/  simulate/  play/  reflect/      One folder per phase
  styles/             design-tokens.css, globals.css, themes/
  utils/              audio.js (playback engine), narration.js, audioMap.js
scripts/              generate_audio.js, clean_audio.js
```

## Deployment

Deploys cleanly to Vercel (or any static host) — `vite.config.js` uses
`base: '/'` for a root deploy. Run `npm run build` and upload `dist/`.
