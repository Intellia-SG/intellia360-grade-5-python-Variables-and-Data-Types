import React, { useState } from 'react';
import { SORT_VALUE_ROUNDS } from '../../data/pythonData.js';
import { TYPE_META } from '../CodeBox.jsx';
import { PodIconSvg } from '../PodIllustration.jsx';

const BUCKETS = ['int', 'float', 'str', 'bool'];

export function SortValuesActivity({ onCheer, onEncourage, onHintToggle }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [sortedMap, setSortedMap] = useState({});
  const [solvedRounds, setSolvedRounds] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const round = SORT_VALUE_ROUNDS[roundIdx];
  const unsorted = round.items.filter(item => !sortedMap[item.id]);
  const allSorted = unsorted.length === 0;

  const trySort = (bucketType, itemId) => {
    const id = itemId || dragId || selectedId;
    if (!id) return;
    const item = round.items.find(x => x.id === id);
    if (!item || sortedMap[item.id]) return;

    setSelectedId(null);
    setDragId(null);

    if (item.type === bucketType) {
      const next = { ...sortedMap, [item.id]: bucketType };
      setSortedMap(next);
      setFeedback({ ok: true, text: `✅ Correct! ${item.reason}` });
      if (Object.keys(next).length === round.items.length) {
        setSolvedRounds(prev => ({ ...prev, [round.id]: true }));
        onCheer?.(`All ${round.items.length} values sorted! Awesome Python sorting!`);
      } else {
        onCheer?.('Spot on!');
      }
    } else {
      setFeedback({
        ok: false,
        text: `Oops! ${item.display} does not belong in ${bucketType}. Look closely at quotes or decimal dots!`
      });
      onEncourage?.('Look closely for quotes or a decimal point and try another pod!');
    }
  };

  const switchRound = (idx) => {
    setRoundIdx(idx);
    setSortedMap({});
    setSelectedId(null);
    setDragId(null);
    setFeedback(null);
    setShowHint(false);
  };

  const resetRound = () => {
    setSortedMap({});
    setSelectedId(null);
    setDragId(null);
    setFeedback(null);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <div>
          <span className="text-xs font-black uppercase text-cyan-300">{round.level}</span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">{round.title}</h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-black text-amber-300 bg-amber-400/10 border border-amber-400/30 px-3 py-1 rounded-full">
            {round.items.length - unsorted.length} / {round.items.length} Sorted
          </span>
          {SORT_VALUE_ROUNDS.map((r, i) => (
            <button
              key={r.id}
              onClick={() => switchRound(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === roundIdx
                  ? 'bg-amber-400 text-slate-950'
                  : solvedRounds[r.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              R{i + 1}{solvedRounds[r.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Unsorted Value Cards Tray */}
      <div className="bg-[#120729] border border-purple-400/30 rounded-2xl p-3 flex flex-col items-center gap-2">
        <span className="text-xs font-extrabold text-slate-300 text-center">
          {unsorted.length > 0
            ? 'Drag each value into its visual Data Type Pod below (or tap card, then tap pod):'
            : '🎉 Every value is in its matching Memory Pod!'}
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2 min-h-[46px]">
          {unsorted.map(item => {
            const isPicked = selectedId === item.id;
            return (
              <button
                key={item.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', item.id);
                  setDragId(item.id);
                }}
                onDragEnd={() => setDragId(null)}
                onClick={() => setSelectedId(isPicked ? null : item.id)}
                className={`font-mono font-extrabold text-sm sm:text-base px-3.5 py-2 rounded-xl border-2 cursor-grab active:cursor-grabbing transition select-none min-h-[44px] ${
                  isPicked
                    ? 'bg-amber-400 text-slate-950 border-white scale-105 shadow-[0_0_16px_rgba(250,204,21,0.75)]'
                    : 'bg-[#1e1244] text-white border-purple-400/50 hover:border-cyan-300 hover:scale-105'
                }`}
              >
                {item.display}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Visual Illustrated Data Type Pod Buckets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {BUCKETS.map(typeKey => {
          const meta = TYPE_META[typeKey];
          const itemsInPod = round.items.filter(it => sortedMap[it.id] === typeKey);

          return (
            <div
              key={typeKey}
              onDragOver={e => e.preventDefault()}
              onDrop={e => {
                e.preventDefault();
                const dt = e.dataTransfer?.getData('text/plain');
                trySort(typeKey, dt || dragId);
              }}
              onClick={() => selectedId && trySort(typeKey, selectedId)}
              className={`rounded-2xl border-2 p-3 min-h-[155px] flex flex-col items-center text-center transition ${
                selectedId || dragId
                  ? `bg-[#1b1240] border-dashed cursor-pointer hover:scale-[1.02] ${meta.badgeClass}`
                  : `bg-[#100826] ${meta.badgeClass}`
              }`}
            >
              <PodIconSvg type={typeKey} size={46} active={itemsInPod.length > 0} />

              <div className="flex items-center gap-1 font-display font-bold text-sm sm:text-base mt-1">
                <span>{meta.label}</span>
                <span className="text-[11px] opacity-80">({itemsInPod.length})</span>
              </div>
              <span className="text-[11px] font-bold text-slate-300 mb-2">{meta.shortDesc}</span>

              <div className="flex flex-wrap items-center justify-center gap-1.5 mt-auto">
                {itemsInPod.map(it => (
                  <span
                    key={it.id}
                    className="font-mono text-xs font-extrabold bg-[#090418] text-white px-2.5 py-1 rounded-lg border border-white/20 animate-pop-in"
                  >
                    {it.display}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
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

          {Object.keys(sortedMap).length > 0 && (
            <button
              onClick={resetRound}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-slate-200 font-display font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl cursor-pointer transition min-h-[40px]"
            >
              🔄 Reset
            </button>
          )}
        </div>

        {allSorted && roundIdx < SORT_VALUE_ROUNDS.length - 1 && (
          <button
            onClick={() => switchRound(roundIdx + 1)}
            className="btn-gold text-xs sm:text-sm px-5 py-2"
          >
            Try Round 2 (Tricky Traps!) →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {round.hint}
        </div>
      )}

      {feedback && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            feedback.ok
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  );
}
