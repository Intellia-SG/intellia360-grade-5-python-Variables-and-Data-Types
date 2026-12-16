import { AUDIO_MAP } from './audioMap.js';
import { narrate, cheer, instruct, stopNarration } from './audio.js';

export function playMappedAudio(key, muted) {
  if (muted) {
    stopNarration();
    return;
  }
  const entry = AUDIO_MAP[key];
  if (entry) {
    narrate(entry, true);
  } else {
    stopNarration();
  }
}

export function playCheer(text, muted) {
  if (muted) return;
  narrate(AUDIO_MAP.cue_correct || cheer(text), true);
}

export function playEncourage(text, muted) {
  if (muted) return;
  narrate(AUDIO_MAP.cue_try_again || instruct(text), true);
}

export { stopNarration };
