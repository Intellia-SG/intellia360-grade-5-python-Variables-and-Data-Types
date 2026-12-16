import React, { useState } from 'react';
import { CodeBox, TYPE_META } from '../CodeBox.jsx';

export function BuildProfileActivity({ onCheer, onEncourage, onHintToggle }) {
  const [heroName, setHeroName] = useState('Maya');
  const [heroLevel, setHeroLevel] = useState(5);
  const [jetSpeed, setJetSpeed] = useState(7.5);
  const [shieldsUp, setShieldsUp] = useState(true);
  const [ranOutput, setRanOutput] = useState(null);
  const [isStale, setIsStale] = useState(false);
  const [missionIdx, setMissionIdx] = useState(0);
  const [solvedMissions, setSolvedMissions] = useState({});
  const [missionFeedback, setMissionFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const sanitizedName = heroName.replace(/["\\]/g, '');
  const safeName = sanitizedName.trim() || 'BitBot';

  const missions = [
    {
      title: 'Mission 1: Super Speed!',
      goal: 'Set jet_speed (float) above 8.0 and turn shields_up (bool) to True.',
      hint: 'Drag the decimal slider past 8.0 and click the shields_up toggle until it reads True.',
      check: () => jetSpeed > 8.0 && shieldsUp === true,
      successMsg: '🚀 Awesome! jet_speed is a float (> 8.0) and shields_up is True (bool)!'
    },
    {
      title: 'Mission 2: Power Boost!',
      goal: 'Set hero_level (int) to at least 10 and type a hero name (at least 2 letters).',
      hint: 'Click + on hero_level until it reaches 10 or more, and make sure hero_name has at least 2 characters.',
      check: () => heroLevel >= 10 && safeName.length >= 2,
      successMsg: '🌟 Profile upgraded! hero_level is an int >= 10 and hero_name is a str!'
    },
    {
      title: 'Mission 3: Stealth Mode!',
      goal: 'Set shields_up (bool) to False and jet_speed (float) under 4.0.',
      hint: 'Flip the Boolean switch to False and slide jet_speed below 4.0.',
      check: () => shieldsUp === false && jetSpeed < 4.0,
      successMsg: '🥷 Stealth mode active! All 4 variable types work together smoothly!'
    }
  ];

  const mission = missions[missionIdx];

  const codeLines = [
    `hero_name = "${safeName}"   # str`,
    `hero_level = ${heroLevel}         # int`,
    `jet_speed = ${jetSpeed.toFixed(1)}        # float`,
    `shields_up = ${shieldsUp ? 'True' : 'False'}      # bool`,
    `print(hero_name, hero_level, jet_speed)`
  ];

  const markUpdated = () => {
    if (ranOutput !== null) setIsStale(true);
  };

  const handleRunProfile = () => {
    const out = `${safeName} ${heroLevel} ${jetSpeed.toFixed(1)} ${shieldsUp ? 'True' : 'False'}`;
    setRanOutput(out);
    setIsStale(false);
    if (mission.check()) {
      setSolvedMissions(prev => ({ ...prev, [missionIdx]: true }));
      setMissionFeedback({ ok: true, text: mission.successMsg });
      onCheer?.('Profile code executed! Mission complete!');
    } else {
      setMissionFeedback({
        ok: false,
        text: `Code ran! Now adjust the controls to pass ${mission.title}: ${mission.goal}`
      });
      onEncourage?.('Code ran! Adjust your variables to complete the mission goal.');
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Mission Bar */}
      <div className="bg-[#14082c] border border-cyan-400/35 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-black text-amber-300 uppercase">{mission.title}</span>
          <p className="text-xs sm:text-sm font-extrabold text-slate-100">{mission.goal}</p>
        </div>
        <div className="flex items-center gap-1.5">
          {missions.map((m, i) => (
            <button
              key={m.title}
              onClick={() => {
                setMissionIdx(i);
                setMissionFeedback(null);
                setShowHint(false);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === missionIdx
                  ? 'bg-cyan-400 text-slate-950'
                  : solvedMissions[i]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              M{i + 1}{solvedMissions[i] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Variable Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className={`rounded-2xl border p-3 bg-[#120829] ${TYPE_META.str.badgeClass}`}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono font-bold text-xs text-amber-300">hero_name</span>
            <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40">🟡 str</span>
          </div>
          <input
            type="text"
            maxLength={14}
            value={heroName}
            onChange={e => {
              setHeroName(e.target.value);
              markUpdated();
            }}
            placeholder="Enter hero name"
            className="w-full bg-[#090418] border border-amber-400/50 rounded-xl px-3 py-2 text-white font-mono text-sm font-bold outline-none focus:border-amber-300"
          />
        </div>

        <div className={`rounded-2xl border p-3 bg-[#120829] ${TYPE_META.int.badgeClass}`}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono font-bold text-xs text-cyan-300">hero_level</span>
            <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40">🔵 int</span>
          </div>
          <div className="flex items-center justify-between bg-[#090418] border border-cyan-400/50 rounded-xl px-3 py-1.5">
            <button
              onClick={() => {
                setHeroLevel(l => Math.max(1, l - 1));
                markUpdated();
              }}
              className="w-9 h-9 rounded-lg bg-cyan-500/25 hover:bg-cyan-500/40 text-white font-black text-lg cursor-pointer"
            >
              −
            </button>
            <span className="font-mono font-extrabold text-lg text-white">{heroLevel}</span>
            <button
              onClick={() => {
                setHeroLevel(l => Math.min(99, l + 1));
                markUpdated();
              }}
              className="w-9 h-9 rounded-lg bg-cyan-500/25 hover:bg-cyan-500/40 text-white font-black text-lg cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        <div className={`rounded-2xl border p-3 bg-[#120829] ${TYPE_META.float.badgeClass}`}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono font-bold text-xs text-purple-300">jet_speed</span>
            <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/40">🟣 float</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="1.0"
              max="12.0"
              step="0.5"
              value={jetSpeed}
              onChange={e => {
                setJetSpeed(Number(e.target.value));
                markUpdated();
              }}
              className="flex-1 accent-purple-400 cursor-pointer"
            />
            <span className="font-mono font-extrabold text-base text-purple-200 bg-[#090418] px-2.5 py-1 rounded-lg border border-purple-400/40">
              {jetSpeed.toFixed(1)}
            </span>
          </div>
        </div>

        <div className={`rounded-2xl border p-3 bg-[#120829] ${TYPE_META.bool.badgeClass}`}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono font-bold text-xs text-emerald-300">shields_up</span>
            <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40">🟢 bool</span>
          </div>
          <button
            onClick={() => {
              setShieldsUp(s => !s);
              markUpdated();
            }}
            className={`w-full py-2 rounded-xl font-mono font-extrabold text-sm cursor-pointer transition border ${
              shieldsUp
                ? 'bg-emerald-500/30 border-emerald-300 text-emerald-100 shadow-[0_0_14px_rgba(74,222,128,0.4)]'
                : 'bg-rose-950/60 border-rose-400/50 text-rose-200'
            }`}
          >
            {shieldsUp ? '⚡ True (Shields ON)' : '🔌 False (Shields OFF)'}
          </button>
        </div>
      </div>

      {/* Live Code + Live Hero Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        <div className="lg:col-span-7">
          <CodeBox
            lines={codeLines}
            output={ranOutput ? (isStale ? `${ranOutput}\n(Code changed — click Run Profile to refresh!)` : ranOutput) : null}
            title="my_profile.py"
            compact
          />
        </div>
        <div className={`lg:col-span-5 bg-[#12082d] border-2 rounded-2xl p-3.5 flex flex-col justify-between transition-all ${
          shieldsUp ? 'border-emerald-400/60 shadow-[0_0_20px_rgba(74,222,128,0.2)]' : 'border-purple-400/40'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-2xl shrink-0 ${
              shieldsUp ? 'bg-emerald-500/20 border-emerald-300' : 'bg-amber-400/20 border-amber-400/60'
            }`}>
              {shieldsUp ? '🛡️' : '🥷'}
            </div>
            <div className="text-left min-w-0">
              <div className="font-display font-bold text-white text-base leading-tight truncate">{safeName}</div>
              <div className="text-xs font-bold text-cyan-300">Level {heroLevel} Python Coder</div>
            </div>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="bg-[#090418] rounded-lg px-2.5 py-1.5 text-purple-200">
              Speed: <span className="font-bold">{jetSpeed.toFixed(1)}</span>
            </div>
            <div className="bg-[#090418] rounded-lg px-2.5 py-1.5 text-emerald-200">
              Shield: <span className="font-bold">{shieldsUp ? 'True' : 'False'}</span>
            </div>
          </div>
        </div>
      </div>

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

        <button onClick={handleRunProfile} className="btn-gold text-xs sm:text-sm px-6 py-2.5">
          ▶ Run Profile &amp; Check Mission
        </button>
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {mission.hint}
        </div>
      )}

      {missionFeedback && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            missionFeedback.ok
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-sky-950/90 border-sky-400/60 text-sky-200'
          }`}
        >
          {missionFeedback.text}
        </div>
      )}
    </div>
  );
}
