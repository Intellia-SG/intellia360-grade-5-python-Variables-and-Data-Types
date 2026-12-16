import React from 'react';

/**
 * Color metadata for each Python data type across the entire module.
 */
export const TYPE_META = {
  int: {
    label: 'int',
    fullName: 'Integer',
    shortDesc: 'Whole numbers (no dot)',
    colorClass: 'text-cyan-300',
    badgeClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/60',
    glowClass: 'shadow-[0_0_20px_rgba(56,189,248,0.35)]',
    icon: '🔵'
  },
  float: {
    label: 'float',
    fullName: 'Float',
    shortDesc: 'Decimal numbers (has .)',
    colorClass: 'text-purple-300',
    badgeClass: 'bg-purple-500/20 text-purple-200 border-purple-400/60',
    glowClass: 'shadow-[0_0_20px_rgba(192,132,252,0.35)]',
    icon: '🟣'
  },
  str: {
    label: 'str',
    fullName: 'String',
    shortDesc: 'Text inside quotes "..."',
    colorClass: 'text-amber-300',
    badgeClass: 'bg-amber-500/20 text-amber-200 border-amber-400/60',
    glowClass: 'shadow-[0_0_20px_rgba(250,204,21,0.35)]',
    icon: '🟡'
  },
  bool: {
    label: 'bool',
    fullName: 'Boolean',
    shortDesc: 'True or False switch',
    colorClass: 'text-emerald-300',
    badgeClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/60',
    glowClass: 'shadow-[0_0_20px_rgba(74,222,128,0.35)]',
    icon: '🟢'
  }
};

/**
 * Simple Python token highlighter for single or multi-line snippets.
 */
function highlightLine(line) {
  const trimmed = line.trim();
  if (trimmed.startsWith('#')) {
    return <span className="text-slate-400 italic">{line}</span>;
  }

  // Highlight print(...) / type(...) calls and assignment lines cleanly
  const assignMatch = line.match(/^(\s*)([a-zA-Z0-9_ ]+?)(\s*=\s*)(.+)$/);
  if (assignMatch) {
    const [, indent, lhs, eq, rhs] = assignMatch;
    return (
      <>
        <span>{indent}</span>
        <span className="text-sky-300 font-bold">{lhs}</span>
        <span className="text-pink-400 font-bold">{eq}</span>
        {highlightExpr(rhs)}
      </>
    );
  }

  return highlightExpr(line);
}

function highlightExpr(expr) {
  const parts = expr.split(/("[^"]*"|'[^']*'|\b(?:True|False|print|type)\b|-?\d+\.\d+|-?\d+)/g);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (/^["'].*["']$/.test(part)) {
      return <span key={idx} className="text-amber-300 font-bold">{part}</span>;
    }
    if (part === 'True' || part === 'False') {
      return <span key={idx} className="text-emerald-300 font-extrabold">{part}</span>;
    }
    if (part === 'print' || part === 'type') {
      return <span key={idx} className="text-violet-300 font-extrabold">{part}</span>;
    }
    if (/^-?\d+\.\d+$/.test(part)) {
      return <span key={idx} className="text-purple-300 font-bold">{part}</span>;
    }
    if (/^-?\d+$/.test(part)) {
      return <span key={idx} className="text-cyan-300 font-bold">{part}</span>;
    }
    return <span key={idx} className="text-slate-100">{part}</span>;
  });
}

export function CodeBox({ lines = [], title = 'main.py', output = null, compact = false }) {
  const lineList = Array.isArray(lines) ? lines : String(lines).split('\n');

  return (
    <div className="w-full rounded-2xl bg-[#090418] border border-purple-400/35 overflow-hidden shadow-xl text-left">
      <div className="flex items-center justify-between px-4 py-2 bg-[#140a30] border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-xs text-slate-300 font-bold">{title}</span>
        </div>
        <span className="font-mono text-[11px] text-cyan-300/90 font-bold">Python 3</span>
      </div>

      <div className={`font-mono ${compact ? 'px-3.5 py-2.5 text-xs sm:text-sm' : 'px-4 py-3 text-sm sm:text-base'} space-y-1 overflow-x-auto`}>
        {lineList.map((line, i) => (
          <div key={i} className="flex items-start gap-2.5 whitespace-pre-wrap break-words">
            <span className="text-slate-500 select-none text-xs pt-0.5 w-4 text-right shrink-0">{i + 1}</span>
            <code className="leading-relaxed min-w-0 flex-1">{highlightLine(line)}</code>
          </div>
        ))}
      </div>

      {output !== null && (
        <div className="border-t border-emerald-400/30 bg-[#051814] px-4 py-2.5 font-mono text-sm sm:text-base">
          <div className="text-[11px] uppercase tracking-wider text-emerald-400 font-bold mb-1">
            ▶ Terminal Output
          </div>
          <div className="text-emerald-200 font-bold whitespace-pre-wrap">{output}</div>
        </div>
      )}
    </div>
  );
}
