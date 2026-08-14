// scripts/clean_audio.js
// Removes any orphan .mp3 files not referenced in src/utils/audioMap.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { audioMap } from '../src/utils/audioMap.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');

if (fs.existsSync(AUDIO_DIR)) {
  const referenced = new Set(Object.values(audioMap).map(p => path.basename(p)));
  const files = fs.readdirSync(AUDIO_DIR);
  let removed = 0;

  files.forEach(f => {
    if (f.endsWith('.mp3') && !referenced.has(f)) {
      fs.unlinkSync(path.join(AUDIO_DIR, f));
      console.log(`🗑 Removed orphan: ${f}`);
      removed++;
    }
  });

  console.log(`✅ Audio directory clean. Removed ${removed} orphaned files.`);
} else {
  console.log('ℹ️ Audio directory does not exist yet.');
}
