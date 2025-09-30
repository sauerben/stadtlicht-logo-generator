import React from 'react';
import { hexToHsl, toHex, type HslColor } from '../utils/colors';

type Props = {
  idx: number;
  label: string;
  color: HslColor;
  onChange: (i: number, c: HslColor) => void;
};

export default function ColorRow({ idx, label, color, onChange }: Props) {
  const hex = toHex(color);
  const handleHexInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value.trim();
    if (/^#?[0-9a-fA-F]{6}$/.test(v)) {
      const hsl = hexToHsl(v.startsWith('#') ? v : `#${v}`);
      onChange(idx, hsl);
    }
  };
  const handlePicker = (e: React.ChangeEvent<HTMLInputElement>) => {
    const hsl = hexToHsl(e.target.value);
    onChange(idx, hsl);
  };
  return (
    <div className="grid grid-cols-[28px_1fr] items-center gap-2">
      <input aria-label={`${label} Farbe`} type="color" value={hex} onChange={handlePicker} className="w-7 h-7 p-0 border-0 bg-transparent" />
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 min-w-[48px]">{label}</span>
          <input type="text" value={hex} onChange={handleHexInput} maxLength={7} className="w-28 text-xs font-mono px-2 py-1 rounded border border-slate-700 bg-slate-900/60 text-slate-100" />
        </div>
      </div>
    </div>
  );
}

