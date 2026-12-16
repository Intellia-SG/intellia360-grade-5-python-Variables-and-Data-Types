import React, { useState } from 'react';
import { FIX_VARIABLE_CHALLENGES } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function FixVariableActivity({ onCheer, onEncourage, onHintToggle }) {
  const [bugIdx, setBugIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [solvedBugs, setSolvedBugs] = useState({});
  const [customFix, setCustomFix] = useState('');
  const [customResult, setCustomResult] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const challenge = FIX_VARIABLE_CHALLENGES[bugIdx];
  const chosen = selectedOpt != null ? challenge.options[selectedOpt] : null;
  const solved = Boolean(chosen?.correct || customResult?.ok);

  const normalizeCode = (s) => s.trim().replace(/\s*=\s*/g, ' = ').replace(/\s+/g, ' ');

  const pickOption = (idx) => {
    setSelectedOpt(idx);
    setCustomResult(null);
    const opt = challenge.options[idx];
    if (opt.correct) {
      setSolvedBugs(prev => ({ ...prev, [challenge.id]: true }));
      onCheer?.('Bug squashed! Great Python debugging!');
    } else {
      onEncourage?.('That line still has a Python bug. Check the hint!');
    }
  };

  const checkCustomCode = () => {
    const cleaned = normalizeCode(customFix);
    const validTarget = normalizeCode(challenge.options.find(o => o.correct)?.label || '');
    if (!cleaned) return;
    if (cleaned === validTarget || (challenge.id === 2 && /^robot\s*=\s*(['"])BitBot\1$/.test(cleaned))) {
      setSolvedBugs(prev => ({ ...prev, [challenge.id]: true }));
      setCustomResult({ ok: true, text: '✅ Your typed Python fix runs cleanly without errors!' });
      onCheer?.('Awesome! You typed the exact Python fix!');
    } else {
      setCustomResult({ ok: false, text: `Not quite right yet: "${customFix}". ${challenge.hint}` });
      onEncourage?.('Almost! Double check spacing, quotes, or capital letters.');
    }
  };

  const selectBug = (idx) => {
    setBugIdx(idx);
    setSelectedOpt(null);
    setCustomFix('');
    setCustomResult(null);
    setShowHint(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Bug Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <div>
          <span className="text-xs font-black uppercase text-rose-300">{challenge.difficulty}</span>
          <p className="text-xs sm:text-sm font-extrabold text-slate-100">{challenge.story}</p>
        </div>
        <div className="flex items-center gap-1.5">
          {FIX_VARIABLE_CHALLENGES.map((b, i) => (
            <button
              key={b.id}
              onClick={() => selectBug(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === bugIdx
                  ? 'bg-amber-400 text-slate-950'
                  : solvedBugs[b.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              B{i + 1}{solvedBugs[b.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Broken Code + Error Box */}
      <CodeBox
        lines={[challenge.brokenCode]}
        output={solved ? '✨ Code fixed! 0 errors!' : `❌ ${challenge.errorMsg}`}
        title="buggy_code.py"
        compact
      />

      {/* Quick Fix Options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {challenge.options.map((opt, idx) => {
          const isPicked = selectedOpt === idx;
          let cls = 'bg-[#14082e] border-purple-400/35 text-white hover:border-cyan-300';
          if (isPicked) {
            cls = opt.correct
              ? 'bg-emerald-600/80 border-emerald-300 text-white shadow-[0_0_18px_rgba(74,222,128,0.5)]'
              : 'bg-rose-700/80 border-rose-300 text-white animate-shake';
          }
          return (
            <button
              key={opt.label}
              onClick={() => pickOption(idx)}
              className={`font-mono font-bold text-sm px-3.5 py-3 rounded-xl border-2 cursor-pointer transition min-h-[48px] ${cls}`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Bonus: Type the Fix Yourself */}
      <div className="flex flex-wrap items-center gap-2 bg-[#110726] border border-purple-400/25 rounded-xl p-2.5">
        <input
          type="text"
          value={customFix}
          onChange={e => setCustomFix(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && checkCustomCode()}
          placeholder="Or type the fixed Python line here & press Enter…"
          className="flex-1 min-w-[180px] bg-[#090418] border border-cyan-400/40 rounded-lg px-3 py-2 text-white font-mono text-xs sm:text-sm outline-none focus:border-amber-400"
        />
        <button
          onClick={checkCustomCode}
          className="bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-display font-bold text-xs sm:text-sm px-4 py-2 rounded-lg cursor-pointer transition min-h-[40px]"
        >
          Test Typed Fix ▶
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => setShowHint(h => {
            const next = !h;
            onHintToggle?.(next);
            return next;
          })}
          className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-bold text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer transition min-h-[40px]"
        >
          💡 {showHint ? 'Hide Hint' : 'Hint'}
        </button>

        {solved && bugIdx < FIX_VARIABLE_CHALLENGES.length - 1 && (
          <button
            onClick={() => selectBug(bugIdx + 1)}
            className="btn-gold text-xs sm:text-sm px-5 py-2"
          >
            Next Bug →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {challenge.hint}
        </div>
      )}

      {(chosen || customResult) && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            solved
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {customResult ? customResult.text : `${chosen.correct ? '🐞 Bug Squashed! ' : 'Still broken! '}${chosen.why}`}
        </div>
      )}
    </div>
  );
}
