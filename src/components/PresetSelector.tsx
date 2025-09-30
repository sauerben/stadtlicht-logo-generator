import React from 'react';
import { PRESETS, presetToPalette } from '../utils/presets';
import type { HslColor } from '../utils/colors';

export default function PresetSelector({ onPick }: { onPick: (colors: HslColor[]) => void }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(110px,1fr))] gap-2">
      {PRESETS.map((p) => (
        <button key={p.key} className="block w-full rounded-lg p-2 border border-slate-300 dark:border-slate-700 bg-transparent text-left" onClick={() => onPick(presetToPalette(p))} title={p.name}>
          <div className="grid grid-cols-5 gap-1 mb-2">
            {p.colors.map((c, i) => (
              <span key={i} className="w-4 h-4 rounded border border-black/10" style={{ background: c }} />
            ))}
          </div>
          <div className="text-center text-xs text-slate-600 dark:text-slate-400">{p.name}</div>
        </button>
      ))}
    </div>
  );
}
