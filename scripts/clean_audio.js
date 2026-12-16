import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { AUDIO_MAP } from '../src/utils/audioMap.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIO_DIR = path.resolve(__dirname, '..', 'public', 'assets', 'audio');

if (!fs.existsSync(AUDIO_DIR)) {
  console.log('No public/assets/audio directory found. Nothing to clean.');
  process.exit(0);
}

const validFiles = new Set(Object.values(AUDIO_MAP).map(e => path.basename(e.file)));
const existing = fs.readdirSync(AUDIO_DIR).filter(f => f.endsWith('.mp3'));

let removed = 0;
for (const file of existing) {
  if (!validFiles.has(file)) {
    fs.unlinkSync(path.join(AUDIO_DIR, file));
    removed++;
    console.log(`Removed orphaned audio file: ${file}`);
  }
}

console.log(`Audio cleanup complete. Removed ${removed} orphaned file(s).`);
