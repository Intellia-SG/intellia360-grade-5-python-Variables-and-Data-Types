import React, { useState } from 'react';
import { OUTPUT_PREDICT_CHALLENGES } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function GuessOutputActivity({ onCheer, onEncourage, onHintToggle }) {
  const [traceIdx, setTraceIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState(null);
  const [solvedTraces, setSolvedTraces] = useState({});
  const [showHint, setShowHint] = useState(false);

  const item = OUTPUT_PREDICT_CHALLENGES[traceIdx];
  const hasAnswered = pickedIdx !== null;
  const isCorrect = pickedIdx === item.correctIndex;

  const chooseOption = (idx) => {
    setPickedIdx(idx);
    if (idx === item.correctIndex) {
      setSolvedTraces(prev => ({ ...prev, [item.id]: true }));
      onCheer?.(`Spot on! Terminal prints ${item.terminalOutput}!`);
    } else {
      onEncourage?.('Check how each variable updates line by line!');
    }
  };

  const selectTrace = (idx) => {
    setTraceIdx(idx);
    setPickedIdx(null);
    setShowHint(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <div>
          <span className="text-xs font-black uppercase text-cyan-300">{item.difficulty}</span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">
            💻 What will Python print in the terminal?
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          {OUTPUT_PREDICT_CHALLENGES.map((t, i) => (
            <button
              key={t.id}
              onClick={() => selectTrace(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === traceIdx
                  ? 'bg-amber-400 text-slate-950'
                  : solvedTraces[t.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              T{i + 1}{solvedTraces[t.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Python Code + Simulated Terminal Output after answering */}
      <CodeBox
        lines={item.code}
        output={isCorrect ? item.terminalOutput : null}
        title={`trace_${traceIdx + 1}.py`}
        compact
      />

      {/* 4 Prediction Buttons */}
      <div className="grid grid-cols-2 gap-2.5">
        {item.options.map((opt, idx) => {
          const isPicked = pickedIdx === idx;
          let cls = 'bg-[#14082e] border-purple-400/35 text-white hover:border-cyan-300';
          if (isPicked) {
            cls = idx === item.correctIndex
              ? 'bg-emerald-600/85 border-emerald-300 text-white shadow-[0_0_18px_rgba(74,222,128,0.5)]'
              : 'bg-rose-700/85 border-rose-300 text-white animate-shake';
          }
          return (
            <button
              key={opt}
              onClick={() => chooseOption(idx)}
              className={`font-mono font-extrabold text-sm sm:text-base px-4 py-3 rounded-xl border-2 cursor-pointer transition min-h-[48px] ${cls}`}
            >
              {opt}
            </button>
          );
        })}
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

        {isCorrect && traceIdx < OUTPUT_PREDICT_CHALLENGES.length - 1 && (
          <button
            onClick={() => selectTrace(traceIdx + 1)}
            className="btn-gold text-xs sm:text-sm px-5 py-2"
          >
            Next Output Puzzle →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {item.hint}
        </div>
      )}

      {hasAnswered && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            isCorrect
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {isCorrect
            ? `🎉 Exact Match! ${item.explanation}`
            : `Not ${item.options[pickedIdx]}! Try tracing each line again—use Hint if needed!`}
        </div>
      )}
    </div>
  );
}
