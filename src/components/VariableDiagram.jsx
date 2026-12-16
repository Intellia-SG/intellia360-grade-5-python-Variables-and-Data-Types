import React from 'react';
import { CodeBox, TYPE_META } from './CodeBox.jsx';

/**
 * Visualizes a Python variable as BitBot's labelled Memory Pod + Code snippet
 * inside the Practice Quiz and simulation cards.
 */
export function VariableDiagram({ diagramData }) {
  if (!diagramData) return null;

  const {
    varName,
    valueDisplay,
    dataType,
    codeLines,
    hideTypeBadge = true,
    showBox = true,
    isInvalid = false
  } = diagramData;

  const meta = TYPE_META[dataType] || null;

  return (
    <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 my-2">
      {showBox && varName && (
        <div
          className={`flex flex-col items-center justify-center px-5 py-3 rounded-2xl border-2 min-w-[180px] transition-all ${
            isInvalid
              ? 'bg-rose-950/60 border-rose-400/70 shadow-[0_0_18px_rgba(244,63,94,0.3)]'
              : meta && !hideTypeBadge
                ? `bg-[#140a33] ${meta.badgeClass} ${meta.glowClass}`
                : 'bg-[#140a33] border-purple-400/45 shadow-[0_0_20px_rgba(139,92,246,0.3)]'
          }`}
        >
          {/* Sticky Name-Tag Label cleanly inside top of box */}
          <div className="bg-amber-400 text-slate-950 font-mono font-extrabold text-xs px-3 py-0.5 rounded-full shadow-sm mb-2 border border-amber-200">
            📌 {varName}
          </div>

          <div className="font-mono font-extrabold text-xl sm:text-2xl text-white tracking-tight">
            {valueDisplay}
          </div>

          {!hideTypeBadge && meta && (
            <span className={`mt-2 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${meta.badgeClass}`}>
              {meta.icon} {meta.label}
            </span>
          )}
          {hideTypeBadge && !isInvalid && (
            <span className="mt-1.5 text-[11px] font-bold text-slate-300/80 uppercase tracking-wider">
              Memory Pod
            </span>
          )}
          {isInvalid && (
            <span className="mt-1.5 text-[11px] font-bold text-rose-300 uppercase tracking-wider">
              ⚠️ Syntax Glitch
            </span>
          )}
        </div>
      )}

      {codeLines && codeLines.length > 0 && (
        <div className="w-full max-w-md">
          <CodeBox lines={codeLines} compact />
        </div>
      )}
    </div>
  );
}
