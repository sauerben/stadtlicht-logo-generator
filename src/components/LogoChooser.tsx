import React from 'react';
import { LOGOS, type LogoKey } from '../logos/SampleLogos';

export default function LogoChooser({ value, onChange, colors, text }: { value: LogoKey; onChange: (k: LogoKey) => void; colors: string[]; text: string }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(110px,1fr))] gap-2">
      {Object.entries(LOGOS).map(([k, v]) => {
        const Selected = v.component;
        const active = value === (k as LogoKey);
        return (
          <button key={k} className={`block w-full rounded-lg p-1 border ${active ? 'border-sky-500' : 'border-slate-300 dark:border-slate-700'} bg-transparent`} onClick={() => onChange(k as LogoKey)} title={v.name}>
            <div className="w-full aspect-square grid place-items-center overflow-hidden">
              <Selected colors={colors} text={text} size={88} />
            </div>
            <div className="text-center text-xs text-slate-600 dark:text-slate-400 truncate mt-1">{v.name}</div>
          </button>
        );
      })}
    </div>
  );
}
