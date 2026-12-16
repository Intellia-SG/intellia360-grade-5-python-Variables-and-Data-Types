/* =========================================================================
   AUDIO ENGINE (ElevenLabs "Alice" pipeline architecture)
   Voice: Alice (Clear, Engaging Educator) — Voice ID: Xb7hH8MSUJpSbSDYk0k2
   Model: eleven_multilingual_v2
   Guarantees:
   - Strictly ONE audio instance active at any time (zero overlap)
   - Immediate cancellation on phase/slide/activity/question skip or mute
   - Pre-generated static .mp3 playback first, graceful fallback if missing
   ========================================================================= */
export const VOICE_ID = "Xb7hH8MSUJpSbSDYk0k2";

export const STYLE_SETTINGS = {
  celebration: {
    stability: 0.12,
    similarity_boost: 0.45,
    style: 0.75,
    rate: 1.06,
    pitch: 1.15
  },
  encouragement: {
    stability: 0.16,
    similarity_boost: 0.50,
    style: 0.65,
    rate: 1.0,
    pitch: 1.06
  },
  question: {
    stability: 0.20,
    similarity_boost: 0.55,
    style: 0.55,
    rate: 0.98,
    pitch: 1.05
  },
  emphasis: {
    stability: 0.16,
    similarity_boost: 0.50,
    style: 0.60,
    rate: 0.96,
    pitch: 1.03
  },
  thinking: {
    stability: 0.24,
    similarity_boost: 0.60,
    style: 0.35,
    rate: 0.94,
    pitch: 0.98
  },
  statement: {
    stability: 0.20,
    similarity_boost: 0.55,
    style: 0.50,
    rate: 1.0,
    pitch: 1.0
  }
};

export let audioMuted = false;
let ttsVoice = null;
let currentAudioElement = null;
let currentQueue = 0;

function pickVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  return (
    voices.find(v => /female|alice|zira|samantha|victoria|google us english/i.test(v.name)) ||
    voices.find(v => v.lang && v.lang.startsWith('en')) ||
    voices[0]
  );
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    ttsVoice = pickVoice();
  };
  ttsVoice = pickVoice();
}

function disposeAudioElement(el) {
  if (!el) return;
  try {
    el.onended = null;
    el.onerror = null;
    el.pause();
    el.removeAttribute('src');
    el.load();
  } catch {
    // ignore cleanup errors
  }
}

export function stopNarration() {
  currentQueue += 1;
  if (currentAudioElement) {
    disposeAudioElement(currentAudioElement);
    currentAudioElement = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function setMuted(m) {
  audioMuted = m;
  if (m) stopNarration();
}

function fallbackSpeech(seg, myQueue) {
  return new Promise((resolve) => {
    if (
      myQueue !== currentQueue ||
      audioMuted ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      !seg?.text
    ) {
      return resolve();
    }
    window.speechSynthesis.cancel();
    const cfg = STYLE_SETTINGS[seg.style] || STYLE_SETTINGS.statement;
    const utter = new SpeechSynthesisUtterance(seg.text);
    if (ttsVoice) utter.voice = ttsVoice;
    utter.rate = cfg.rate;
    utter.pitch = cfg.pitch;
    utter.volume = 1;
    utter.onend = resolve;
    utter.onerror = resolve;
    if (myQueue !== currentQueue || audioMuted) return resolve();
    window.speechSynthesis.speak(utter);
  });
}

export function speakSegment(seg, myQueue) {
  return new Promise((resolve) => {
    if (myQueue !== currentQueue || audioMuted || !seg || !seg.text) {
      return resolve();
    }

    if (seg.file) {
      try {
        if (currentAudioElement) {
          disposeAudioElement(currentAudioElement);
          currentAudioElement = null;
        }
        const audio = new Audio(seg.file);
        currentAudioElement = audio;

        const finish = () => {
          if (currentAudioElement === audio) {
            currentAudioElement = null;
          }
          resolve();
        };

        audio.onended = finish;
        audio.onerror = () => {
          disposeAudioElement(audio);
          if (currentAudioElement === audio) currentAudioElement = null;
          if (myQueue !== currentQueue || audioMuted) return resolve();
          fallbackSpeech(seg, myQueue).then(resolve);
        };

        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              // If user skipped phase or muted while play() was resolving, immediately silence!
              if (myQueue !== currentQueue || audioMuted) {
                disposeAudioElement(audio);
                if (currentAudioElement === audio) currentAudioElement = null;
                resolve();
              }
            })
            .catch(() => {
              disposeAudioElement(audio);
              if (currentAudioElement === audio) currentAudioElement = null;
              if (myQueue !== currentQueue || audioMuted) return resolve();
              fallbackSpeech(seg, myQueue).then(resolve);
            });
        }
        return;
      } catch {
        // Fallback below
      }
    }

    fallbackSpeech(seg, myQueue).then(resolve);
  });
}

export async function narrate(segments, autoplay = true) {
  stopNarration();
  if (!autoplay || audioMuted) return;
  const myQueue = currentQueue;
  const segList = Array.isArray(segments) ? segments : [segments];
  for (let i = 0; i < segList.length; i++) {
    if (myQueue !== currentQueue || audioMuted) return;
    await speakSegment(segList[i], myQueue);
  }
}

export const say = text => ({ text, style: 'statement' });
export const ask = text => ({ text, style: 'question' });
export const cheer = text => ({ text, style: 'celebration' });
export const emphasize = text => ({ text, style: 'emphasis' });
export const think = text => ({ text, style: 'thinking' });
export const celebrate = text => ({ text, style: 'celebration' });
export const instruct = text => ({ text, style: 'encouragement' });
