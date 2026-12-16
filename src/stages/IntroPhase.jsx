import React from 'react';
import { BgSymbols } from '../components/TopNav.jsx';

export function IntroModal({ onBegin }) {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-y-auto select-none z-10">
      <BgSymbols />

      <div className="relative w-full max-w-5xl flex flex-col items-center text-center fade-in-up z-20 my-auto justify-between py-2">
        {/* Pill Badge */}
        <div className="bg-[#1c0d38] border-2 border-amber-400/50 text-amber-300 text-sm sm:text-base lg:text-[clamp(0.95rem,1.9vh,1.25rem)] font-black px-5 py-1.5 rounded-full shadow-lg mb-2 tracking-wide shrink-0">
          🐍 Python Fundamentals · Grade 5
        </div>

        {/* Title */}
        <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[clamp(2.5rem,6.2vh,4.5rem)] text-white text-center leading-tight tracking-tight mb-2 shrink-0">
          Variables &amp;{" "}
          <span className="text-[#facc15] font-bold block drop-shadow-[0_0_28px_rgba(250,204,21,0.65)]">
            Data Types
          </span>
        </h1>

        {/* Mascot Avatar & Speech Pill */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-2.5 shrink-0">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#facc15] p-0.5 shadow-[0_0_22px_rgba(250,204,21,0.8)] flex items-center justify-center text-2xl sm:text-3xl shrink-0">
            🤖
          </div>
          <div className="bg-white rounded-full px-6 py-2 text-[#0c031d] font-body font-black text-sm sm:text-lg shadow-lg">
            Ready to reboot BitBot with Python? 🎉
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-slate-100 text-sm sm:text-base lg:text-[clamp(1rem,2.1vh,1.3rem)] max-w-3xl text-center leading-snug mb-3 font-extrabold drop-shadow-sm shrink-0 px-2">
          Join Maya and BitBot on a cosmic mission to pack labelled Python variable boxes and master <code className="font-mono text-cyan-300">int</code>, <code className="font-mono text-purple-300">float</code>, <code className="font-mono text-amber-300">str</code>, and <code className="font-mono text-emerald-300">bool</code>!
        </p>

        {/* YOUR LEARNING JOURNEY Flow Card */}
        <div className="w-full max-w-3xl bg-[#14082c]/95 border-2 border-purple-400/40 rounded-2xl p-3 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center mb-3 shrink-0">
          <p className="text-[#facc15] text-xs sm:text-sm font-display font-bold tracking-wider text-center mb-2.5">
            YOUR LEARNING JOURNEY
          </p>

          {/* Top Row: Wonder -> Story -> Simulate */}
          <div className="flex items-center justify-center gap-3 sm:gap-8 w-full mb-2.5">
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-purple-400 bg-purple-950/90 text-purple-200 flex items-center justify-center text-lg sm:text-2xl shadow-[0_0_16px_rgba(192,132,252,0.65)] mb-0.5">
                🔍
              </div>
              <p className="font-display font-bold text-white text-sm sm:text-lg leading-tight">Wonder</p>
              <p className="text-slate-200 text-[11px] sm:text-xs font-extrabold">Spark curiosity</p>
            </div>
            <span className="text-amber-400 font-black text-base sm:text-xl mb-3">→</span>

            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-amber-400 bg-amber-950/90 text-amber-200 flex items-center justify-center text-lg sm:text-2xl shadow-[0_0_16px_rgba(251,191,36,0.65)] mb-0.5">
                📖
              </div>
              <p className="font-display font-bold text-white text-sm sm:text-lg leading-tight">Story</p>
              <p className="text-slate-200 text-[11px] sm:text-xs font-extrabold">Hear the tale</p>
            </div>
            <span className="text-amber-400 font-black text-base sm:text-xl mb-3">→</span>

            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-teal-400 bg-teal-950/90 text-teal-200 flex items-center justify-center text-lg sm:text-2xl shadow-[0_0_16px_rgba(45,212,191,0.65)] mb-0.5">
                🧪
              </div>
              <p className="font-display font-bold text-white text-sm sm:text-lg leading-tight">Simulate</p>
              <p className="text-slate-200 text-[11px] sm:text-xs font-extrabold">Explore &amp; build</p>
            </div>
          </div>

          {/* Bottom Row: Practice -> Reflect */}
          <div className="flex items-center justify-center gap-6 sm:gap-12 w-full">
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-emerald-400 bg-emerald-950/90 text-emerald-200 flex items-center justify-center text-lg sm:text-2xl shadow-[0_0_16px_rgba(52,211,153,0.65)] mb-0.5">
                🎮
              </div>
              <p className="font-display font-bold text-white text-sm sm:text-lg leading-tight">Practice</p>
              <p className="text-slate-200 text-[11px] sm:text-xs font-extrabold">Test your skills</p>
            </div>
            <span className="text-amber-400 font-black text-base sm:text-xl mb-3">→</span>

            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-indigo-400 bg-indigo-950/90 text-indigo-200 flex items-center justify-center text-lg sm:text-2xl shadow-[0_0_16px_rgba(129,140,248,0.65)] mb-0.5">
                📝
              </div>
              <p className="font-display font-bold text-white text-sm sm:text-lg leading-tight">Reflect</p>
              <p className="text-slate-200 text-[11px] sm:text-xs font-extrabold">What did you learn?</p>
            </div>
          </div>
        </div>

        {/* Begin Button */}
        <button
          onClick={onBegin}
          className="btn-gold text-lg sm:text-2xl py-3.5 px-10 sm:px-14 mb-3 shadow-[0_0_35px_rgba(250,204,21,0.85)] hover:scale-105 transition cursor-pointer shrink-0"
        >
          🚀 Begin Your Journey!
        </button>

        {/* 3 Bottom Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-3xl shrink-0">
          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-center text-center w-full hover:border-purple-300 transition">
            <div className="w-9 h-9 rounded-lg bg-blue-500/30 text-blue-300 flex items-center justify-center text-lg mb-1 font-bold">
              📦
            </div>
            <span className="font-display font-bold text-white text-sm sm:text-base">Variable Boxes</span>
            <span className="text-slate-200 text-xs font-extrabold">int, float, str, bool</span>
          </div>

          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-center text-center w-full hover:border-purple-300 transition">
            <div className="w-9 h-9 rounded-lg bg-rose-500/30 text-rose-300 flex items-center justify-center text-lg mb-1 font-bold">
              🧪
            </div>
            <span className="font-display font-bold text-white text-sm sm:text-base">6 Interactive Labs</span>
            <span className="text-slate-200 text-xs font-extrabold">Drag, sort, debug &amp; code</span>
          </div>

          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-center text-center w-full hover:border-purple-300 transition">
            <div className="w-9 h-9 rounded-lg bg-amber-500/30 text-amber-300 flex items-center justify-center text-lg mb-1 font-bold">
              🏆
            </div>
            <span className="font-display font-bold text-white text-sm sm:text-base">10 Game Worlds</span>
            <span className="text-slate-200 text-xs font-extrabold">XP &amp; awards</span>
          </div>
        </div>
      </div>
    </div>
  );
}
