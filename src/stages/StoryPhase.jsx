import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { CodeBox } from '../components/CodeBox.jsx';
import { STORY_SLIDES } from '../data/pythonData.js';
import { playMappedAudio, playCheer, playEncourage, stopNarration } from '../utils/narration.js';

export function StoryPhase({ muted, onDone, onSlideChange }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [testChoice, setTestChoice] = useState(null);
  const slide = STORY_SLIDES[slideIdx];

  useEffect(() => {
    setTestChoice(null);
    if (onSlideChange) {
      onSlideChange(slideIdx + 1, STORY_SLIDES.length);
    }
  }, [slideIdx, onSlideChange]);

  useEffect(() => {
    playMappedAudio(slide.audioKey, muted);
    return () => stopNarration();
  }, [slide.audioKey, muted]);

  const goNext = () => {
    if (slideIdx < STORY_SLIDES.length - 1) {
      setSlideIdx(i => i + 1);
    } else {
      onDone();
    }
  };

  const goPrev = () => {
    if (slideIdx > 0) setSlideIdx(i => i - 1);
  };

  const handleMicroTest = (idx, opt) => {
    setTestChoice(idx);
    if (opt.valid) playCheer('Nice catch!', muted);
    else playEncourage('Watch out for that Python rule!', muted);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative select-none z-10">
      <BgSymbols />

      {/* Main Story Card */}
      <div className="w-full max-w-5xl bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-7 shadow-2xl backdrop-blur-md grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 items-center fade-in-up z-20 my-auto">
        {/* Left Column: Illustration + Optional Code Peek */}
        <div className="flex flex-col gap-3 items-center justify-center w-full">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 h-60 sm:h-72 lg:h-[340px] w-full bg-[#0c0524] flex items-center justify-center shrink-0">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover rounded-3xl hover:scale-105 transition-transform duration-500"
            />
          </div>

          {slide.codePeek && (
            <CodeBox lines={slide.codePeek} title={`pod_${slide.id}.py`} compact />
          )}
        </div>

        {/* Right Column: Typography, Pull-Quote, Micro-Test & Mascot Bubble */}
        <div className="flex flex-col items-start text-left justify-center gap-3.5 py-1">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-amber-400 leading-tight drop-shadow-md">
            {slide.title}
          </h2>

          <p className="font-body text-slate-100 text-base sm:text-lg lg:text-xl leading-relaxed font-bold drop-shadow-sm">
            {slide.body}
          </p>

          {/* Pull-Quote Sparkle Pill */}
          <div className="w-full bg-[#1e0e45] border-2 border-amber-400/60 rounded-2xl px-4 py-2.5 text-center text-amber-300 font-body font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg">
            <span className="shrink-0 text-lg">✨</span>
            <span className="leading-snug">&ldquo;{slide.quote}&rdquo;</span>
            <span className="shrink-0 text-lg">✨</span>
          </div>

          {/* Interactive Story Micro-Check on Key Slides */}
          {slide.interactiveTest && (
            <div className="w-full bg-[#0f0628] border border-cyan-400/40 rounded-2xl p-3 flex flex-col gap-2">
              <span className="text-xs font-black text-cyan-300">{slide.interactiveTest.prompt}</span>
              <div className="flex flex-wrap gap-2">
                {slide.interactiveTest.options.map((opt, idx) => {
                  const active = testChoice === idx;
                  return (
                    <button
                      key={opt.label}
                      onClick={() => handleMicroTest(idx, opt)}
                      className={`font-mono font-bold text-xs sm:text-sm px-3 py-1.5 rounded-xl border cursor-pointer transition ${
                        active
                          ? opt.valid
                            ? 'bg-emerald-600/80 border-emerald-300 text-white'
                            : 'bg-rose-700/80 border-rose-300 text-white'
                          : 'bg-[#1a0d3c] border-purple-400/40 text-slate-100 hover:border-cyan-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {testChoice !== null && (
                <p className="text-xs font-extrabold text-amber-200 fade-in-up">
                  {slide.interactiveTest.options[testChoice].msg}
                </p>
              )}
            </div>
          )}

          {/* Mascot Speech Bubble Pill */}
          <div className="flex items-center gap-3 w-full mt-1">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-400 flex items-center justify-center text-2xl sm:text-3xl shadow-lg shrink-0">
              🤖
            </div>
            <div className="bg-white text-[#0c031d] rounded-2xl px-5 py-2.5 font-body font-extrabold text-sm sm:text-base shadow-xl flex-1 text-left leading-snug">
              {slide.bubble}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Row: Back, Dots, Next */}
      <div className="w-full max-w-4xl flex items-center justify-between gap-2 mt-3 z-20 shrink-0">
        <button
          onClick={goPrev}
          disabled={slideIdx === 0}
          className="bg-[#1c0d3a]/90 hover:bg-[#2c1859] border-2 border-white/30 text-white font-display font-bold text-sm sm:text-lg px-5 sm:px-8 py-2.5 sm:py-3 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-xl hover:scale-105"
        >
          ← Back
        </button>

        {/* Dots Indicator */}
        <div className="flex items-center gap-2 sm:gap-3">
          {STORY_SLIDES.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setSlideIdx(i)}
              className={`rounded-full transition-all cursor-pointer ${
                i === slideIdx
                  ? 'w-4 h-4 bg-amber-400 shadow-[0_0_18px_rgba(250,204,21,0.9)]'
                  : 'w-3 h-3 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          className="btn-gold text-sm sm:text-lg px-6 sm:px-9 py-2.5 sm:py-3 font-black flex items-center gap-2 shadow-[0_0_35px_rgba(250,204,21,0.85)] hover:scale-105"
        >
          <span>{slideIdx === STORY_SLIDES.length - 1 ? 'Enter Lab 🧪' : 'Next'}</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
