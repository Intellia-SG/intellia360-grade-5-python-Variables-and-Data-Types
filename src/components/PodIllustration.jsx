import React from 'react';

/**
 * High-craft custom SVG Memory Pod & Scanner illustrations matching the
 * BitBot Workshop aesthetic for interactive selection activities.
 */
export function PodIconSvg({ type, size = 54, active = false }) {
  if (type === 'int') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={active ? 'drop-shadow-[0_0_12px_rgba(56,189,248,0.8)]' : ''}>
        <defs>
          <linearGradient id="podInt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <polygon points="32,6 54,18 54,44 32,56 10,44 10,18" fill="url(#podInt)" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="2.5" />
        <rect x="20" y="22" width="10" height="10" rx="2" fill="#38bdf8" />
        <rect x="34" y="22" width="10" height="10" rx="2" fill="#7dd3fc" />
        <rect x="27" y="34" width="10" height="10" rx="2" fill="#facc15" />
        <text x="32" y="18" fill="#e0f2fe" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="monospace">123</text>
      </svg>
    );
  }

  if (type === 'float') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={active ? 'drop-shadow-[0_0_12px_rgba(192,132,252,0.8)]' : ''}>
        <rect x="14" y="8" width="36" height="48" rx="12" fill="#581c87" fillOpacity="0.4" stroke="#c084fc" strokeWidth="2.5" />
        <circle cx="32" cy="27" r="11" fill="#1e103c" stroke="#c084fc" strokeWidth="2" />
        <path d="M24 29 A9 9 0 0 1 40 29" fill="none" stroke="#facc15" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="32" y1="29" x2="38" y2="22" stroke="#facc15" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="32" cy="45" r="3" fill="#facc15" />
        <text x="23" y="48" fill="#e9d5ff" fontSize="10" fontWeight="900" fontFamily="monospace">3</text>
        <text x="41" y="48" fill="#e9d5ff" fontSize="10" fontWeight="900" fontFamily="monospace">5</text>
      </svg>
    );
  }

  if (type === 'str') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={active ? 'drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]' : ''}>
        <rect x="10" y="12" width="44" height="40" rx="14" fill="#78350f" fillOpacity="0.35" stroke="#facc15" strokeWidth="2.5" />
        <text x="19" y="39" fill="#fde047" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="serif">&ldquo;</text>
        <rect x="24" y="24" width="16" height="16" rx="4" fill="#facc15" fillOpacity="0.25" stroke="#fde047" strokeWidth="1.5" />
        <text x="32" y="35" fill="#ffffff" fontSize="10" fontWeight="900" textAnchor="middle" fontFamily="monospace">Abc</text>
        <text x="45" y="41" fill="#fde047" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="serif">&rdquo;</text>
      </svg>
    );
  }

  // bool
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={active ? 'drop-shadow-[0_0_12px_rgba(74,222,128,0.8)]' : ''}>
      <rect x="14" y="8" width="36" height="48" rx="12" fill="#064e3b" fillOpacity="0.4" stroke="#4ade80" strokeWidth="2.5" />
      <rect x="24" y="16" width="16" height="32" rx="8" fill="#022c22" stroke="#4ade80" strokeWidth="2" />
      <circle cx="32" cy="24" r="6" fill="#4ade80" />
      <text x="32" y="44" fill="#a7f3d0" fontSize="7" fontWeight="900" textAnchor="middle" fontFamily="monospace">T / F</text>
    </svg>
  );
}

export function DetectiveScannerSvg({ suspect, solved, answerType }) {
  const beamColor = solved
    ? answerType === 'int'
      ? '#38bdf8'
      : answerType === 'float'
        ? '#c084fc'
        : answerType === 'str'
          ? '#facc15'
          : '#4ade80'
    : '#38bdf8';

  return (
    <svg viewBox="0 0 320 110" className="w-full max-w-sm h-24 sm:h-28 mx-auto drop-shadow-[0_0_16px_rgba(56,189,248,0.3)]">
      {/* Workbench glass surface */}
      <rect x="12" y="82" width="296" height="16" rx="6" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1.5" />
      {/* Scanner Beam */}
      <polygon points="95,32 215,18 215,82 95,68" fill={beamColor} fillOpacity="0.14" />
      {/* Magnifying type() Lens */}
      <circle cx="72" cy="48" r="24" fill="#1e103c" stroke="#38bdf8" strokeWidth="3.5" />
      <line x1="54" y1="66" x2="36" y2="84" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
      <text x="72" y="52" fill="#e0f2fe" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="monospace">type()</text>

      {/* Suspect Value Pod */}
      <rect x="168" y="20" width="118" height="58" rx="14" fill="#14082e" stroke={beamColor} strokeWidth="2.5" />
      <text x="227" y="45" fill="#ffffff" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="monospace">
        {suspect}
      </text>
      <text x="227" y="66" fill={beamColor} fontSize="10" fontWeight="900" textAnchor="middle" fontFamily="monospace">
        {solved ? `TYPE: ${answerType}` : 'SCANNING...'}
      </text>
    </svg>
  );
}
