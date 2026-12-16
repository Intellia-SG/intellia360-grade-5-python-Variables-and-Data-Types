import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { AUDIO_MAP } from '../src/utils/audioMap.js';
import { STYLE_SETTINGS, VOICE_ID } from '../src/utils/audio.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const AUDIO_OUT_DIR = path.join(ROOT_DIR, 'public', 'assets', 'audio');

function loadEnvLocal() {
  const envPath = path.join(ROOT_DIR, '.env.local');
  if (!fs.existsSync(envPath)) return {};
  const out = {};
  for (const rawLine of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq > 0) {
      const k = line.slice(0, eq).trim();
      const v = line.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
      out[k] = v;
    }
  }
  return out;
}

const envLocal = loadEnvLocal();
const API_KEY = process.env.ELEVENLABS_API_KEY || process.env.VITE_ELEVENLABS_API_KEY || envLocal.VITE_ELEVENLABS_API_KEY || envLocal.ELEVENLABS_API_KEY;
const DRY_RUN = process.argv.includes('--dry-run');
const FORCE = process.argv.includes('--force');

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function generateOne(key, entry) {
  const filename = path.basename(entry.file);
  const outPath = path.join(AUDIO_OUT_DIR, filename);

  if (!FORCE && fs.existsSync(outPath) && fs.statSync(outPath).size > 512) {
    return { status: 'skipped', key, filename };
  }

  const cfg = STYLE_SETTINGS[entry.style] || STYLE_SETTINGS.statement;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      text: entry.text,
      model_id: 'eleven_multilingual_v2',
      voice_settings: {
        stability: cfg.stability,
        similarity_boost: cfg.similarity_boost,
        style: cfg.style,
        use_speaker_boost: true
      }
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`HTTP ${res.status} for ${key}: ${errText}`);
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outPath, buffer);
  return { status: 'generated', key, filename, bytes: buffer.length };
}

async function main() {
  const rawEntries = Object.entries(AUDIO_MAP);
  const rank = (k) => (k.startsWith('pq_') ? 1 : k.startsWith('ph_') ? 2 : 0);
  const entries = rawEntries.sort((a, b) => rank(a[0]) - rank(b[0]));
  const totalChars = entries.reduce((sum, [, e]) => sum + (e.text?.length || 0), 0);

  console.log(`Audio entries in AUDIO_MAP: ${entries.length}`);
  console.log(`Total characters across all entries: ${totalChars}`);

  if (DRY_RUN) {
    console.log('Dry run complete. No API requests were made.');
    return;
  }

  if (!API_KEY) {
    console.error('Missing ELEVENLABS_API_KEY or VITE_ELEVENLABS_API_KEY (set in environment or .env.local).');
    process.exit(1);
  }

  fs.mkdirSync(AUDIO_OUT_DIR, { recursive: true });

  let generated = 0;
  let skipped = 0;

  for (let i = 0; i < entries.length; i++) {
    const [key, entry] = entries[i];
    const result = await generateOne(key, entry);
    if (result.status === 'skipped') {
      skipped++;
    } else {
      generated++;
      console.log(`[${i + 1}/${entries.length}] Generated ${result.filename} (${result.bytes} bytes)`);
      await sleep(500);
    }
  }

  console.log(`Done! Generated: ${generated}, Skipped existing: ${skipped}`);
}

main().catch(err => {
  console.error(err.message || err);
  process.exit(1);
});
