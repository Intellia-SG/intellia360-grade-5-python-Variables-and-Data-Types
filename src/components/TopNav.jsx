import React from 'react';

export function BgSymbols() {
  const symbols = [
    { text: "score = 10", top: "10%", left: "6%", size: "30px" },
    { text: "3.14", top: "24%", left: "84%", size: "36px" },
    { text: '"Python"', top: "72%", left: "10%", size: "28px" },
    { text: "True", top: "79%", left: "76%", size: "38px" },
    { text: "int", top: "45%", left: "90%", size: "30px" },
    { text: "float", top: "16%", left: "44%", size: "28px" },
    { text: "print()", top: "63%", left: "52%", size: "28px" },
    { text: "bool", top: "88%", left: "36%", size: "32px" }
  ];

  return (
    <div className="floating-bg-container">
      {symbols.map((s, idx) => (
        <span
          key={idx}
          className="floating-bg-item"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${idx * 2.2}s`
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}

export function TopNav({ phase, completed = {}, muted, onToggleMute, onHome, onGoPhase, slideInfo }) {
  const phases = [
    { num: '01', key: 'wonder', label: 'Wonder', icon: '🔍' },
    { num: '02', key: 'story', label: 'Story', icon: '📖' },
    { num: '03', key: 'simulate', label: 'Simulate', icon: '🧪' },
    { num: '04', key: 'practice', label: 'Practice', icon: '🎮' },
    { num: '05', key: 'reflect', label: 'Reflect', icon: '📝' }
  ];

  return (
    <header className="w-full sticky top-0 left-0 right-0 px-3 sm:px-5 py-2.5 sm:py-3 flex flex-col items-center z-50 shrink-0 pointer-events-none bg-gradient-to-b from-[#0d0626]/90 via-[#0d0626]/60 to-transparent">
      <div className="w-full flex items-center justify-between gap-2 pointer-events-none">
        {/* Top Left: Home Button Pill */}
        <button
          onClick={onHome}
          aria-label="Home"
          className="pointer-events-auto bg-[#180c3c]/90 hover:bg-[#25145b] border border-white/25 text-white font-display font-bold text-xs sm:text-sm px-3 sm:px-4 py-2 rounded-full shadow-lg backdrop-blur-md flex items-center gap-1.5 sm:gap-2 cursor-pointer transition-all duration-200 hover:scale-105 shrink-0"
        >
          <span className="text-base">🏠</span>
          <span className="hidden sm:inline">Home</span>
        </button>

        {/* Top Center: Capsule Progress Bar */}
        <nav
          aria-label="Lesson phases"
          className="pointer-events-auto bg-[#160a36]/95 border border-white/20 rounded-full px-1.5 sm:px-3 py-1 sm:py-1.5 shadow-2xl backdrop-blur-md flex items-center gap-0.5 sm:gap-2"
        >
          {phases.map((p, idx) => {
            const isActive = phase === p.key;
            const isDone = Boolean(completed[p.key]) && !isActive;

            return (
              <React.Fragment key={p.key}>
                {idx > 0 && <span className="hidden md:inline-block w-2 lg:w-3.5 h-[1.5px] bg-white/25 shrink-0" />}

                <button
                  onClick={() => onGoPhase(p.key)}
                  title={p.label}
                  className={`px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-full font-display font-semibold text-xs sm:text-sm flex items-center gap-1 sm:gap-1.5 transition-all duration-200 cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#3b1c8c] text-white border-2 border-white shadow-[0_0_16px_rgba(255,255,255,0.45)]'
                      : 'bg-transparent text-slate-300 hover:text-white border border-transparent hover:border-white/10'
                  }`}
                >
                  <span
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full text-[10px] sm:text-xs font-extrabold flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-amber-400 text-slate-950 shadow-sm'
                        : isDone
                          ? 'bg-emerald-500 text-slate-950 shadow-sm'
                          : 'bg-white/15 text-slate-200'
                    }`}
                  >
                    {isDone ? '✓' : p.num}
                  </span>

                  <span className="hidden sm:inline text-sm">{p.icon}</span>
                  <span className="hidden md:inline text-xs sm:text-sm tracking-tight">{p.label}</span>
                </button>
              </React.Fragment>
            );
          })}

          <span className="hidden md:inline-block w-2 lg:w-3.5 h-[1.5px] bg-white/25 shrink-0" />

          {/* Audio Mute/Unmute Pill */}
          <button
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className={`px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-full font-display font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-all duration-200 cursor-pointer border shrink-0 ${
              muted
                ? 'bg-rose-950/85 border-rose-400/50 text-rose-300'
                : 'bg-emerald-950/85 border-emerald-400/50 text-emerald-300'
            }`}
          >
            <span className="text-sm">{muted ? '🔇' : '🔊'}</span>
            <span className="hidden lg:inline text-xs sm:text-sm">{muted ? 'Muted' : 'Unmuted'}</span>
          </button>
        </nav>

        {/* Top Right: Close (X) Button */}
        <button
          onClick={onHome}
          title="Return to Intro"
          aria-label="Close"
          className="pointer-events-auto w-9 h-9 rounded-xl bg-[#3b82f6] hover:bg-blue-600 text-white font-bold text-base flex items-center justify-center shadow-lg transition-all duration-200 cursor-pointer hover:scale-105 shrink-0"
        >
          ✕
        </button>
      </div>

      {/* Centered Slide Progress Track Bar (Appears below Navbar Capsule during Story Phase) */}
      {slideInfo && (
        <div className="pointer-events-auto mt-2.5 w-full max-w-xl flex items-center gap-3 fade-in-up px-2">
          <div className="flex-1 bg-white/15 h-2.5 rounded-full overflow-hidden shadow-inner border border-white/10">
            <div
              className="bg-amber-400 h-full rounded-full transition-all duration-300 shadow-[0_0_12px_rgba(250,204,21,0.8)]"
              style={{ width: `${(slideInfo.current / slideInfo.total) * 100}%` }}
            />
          </div>
          <span className="font-display font-bold text-xs sm:text-sm text-white shrink-0">
            {slideInfo.current} / {slideInfo.total}
          </span>
        </div>
      )}
    </header>
  );
}
