import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LOGOS, LogoKey } from './logos/SampleLogos';
import { ensureTextDarkest, generatePalette, hexToHsl, hslToHex, toHex, type HslColor } from './utils/colors';
import { exportSvgAsPng } from './utils/download';
import { PRESETS, presetToPalette } from './utils/presets';

type ColorRowProps = {
  idx: number;
  label: string;
  color: HslColor;
  onChange: (i: number, c: HslColor) => void;
};

function ColorRow({ idx, label, color, onChange }: ColorRowProps) {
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
    <div className="palette-row">
      <input aria-label={`${label} color`} type="color" value={hex} onChange={handlePicker} style={{ width: 28, height: 28, border: 'none', background: 'transparent' }} />
      <div className="col">
        <div className="row" style={{ gap: 8 }}>
          <span className="label" style={{ minWidth: 48 }}>{label}</span>
          <input type="text" value={hex} onChange={handleHexInput} maxLength={7} />
        </div>
      </div>
      <span className="label">HEX</span>
    </div>
  );
}

function LogoChooser({ value, onChange, colors, text }: { value: LogoKey; onChange: (k: LogoKey) => void; colors: string[]; text: string }) {
  return (
    <div className="logo-grid">
      {Object.entries(LOGOS).map(([k, v]) => {
        const Selected = v.component;
        const active = value === (k as LogoKey);
        return (
          <button key={k} className={`logo-tile${active ? ' active' : ''}`} onClick={() => onChange(k as LogoKey)} title={v.name}>
            <div className="logo-tile-preview">
              <Selected colors={colors} text={text} size={120} />
            </div>
            <div className="label logo-tile-name">{v.name}</div>
          </button>
        );
      })}
    </div>
  );
}

function PresetSelector({ onPick }: { onPick: (colors: HslColor[]) => void }) {
  return (
    <div className="preset-grid">
      {PRESETS.map((p) => (
        <button key={p.key} className="preset-tile" onClick={() => onPick(presetToPalette(p))} title={p.name}>
          <div className="preset-swatches">
            {p.colors.map((c, i) => (
              <span key={i} className="swatch" style={{ background: c, width: 20, height: 20 }} />
            ))}
          </div>
          <div className="label preset-name">{p.name}</div>
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [logoKey, setLogoKey] = useState<LogoKey>('rings');
  const [colors, setColors] = useState<HslColor[]>(() => ensureTextDarkest(generatePalette()));
  const svgRef = useRef<SVGSVGElement | null>(null);

  const textIndex = 4;
  const logoColors = useMemo(() => colors.slice(0, 4).map(toHex), [colors]);
  const textColor = useMemo(() => toHex(colors[textIndex]), [colors]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space') { e.preventDefault(); handleShuffle(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleShuffle = () => {
    const next = ensureTextDarkest(generatePalette(Math.random() * 360));
    setColors(next);
  };

  const onChangeColor = (i: number, c: HslColor) => {
    const next = [...colors];
    next[i] = c;
    const darkestIdx = next.reduce((d, x, idx, arr) => (x.l < arr[d].l ? idx : d), 0);
    if (darkestIdx !== textIndex) {
      [next[textIndex], next[darkestIdx]] = [next[darkestIdx], next[textIndex]];
    }
    setColors(next);
  };

  const SelectedLogo = LOGOS[logoKey].component;

  return (
    <div className="app">
      <aside className="sidebar">
        <h1 className="title">Color Logo Maker</h1>
        <div className="section">
          <div className="label" style={{ marginBottom: 8 }}>Select a logo</div>
          <LogoChooser value={logoKey} onChange={setLogoKey} colors={logoColors} text={textColor} />
        </div>

        <div className="section">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
            <span className="label">Vorgefertigte Paletten</span>
          </div>
          <PresetSelector onPick={setColors} />
        </div>

        <div className="section">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
            <span className="label">Palette (Space to shuffle)</span>
            <div className="row" style={{ gap: 6 }}>
              <button className="ghost" onClick={handleShuffle}>Shuffle</button>
              <button className="ghost" onClick={() => { setColors(ensureTextDarkest(generatePalette())); }}>Reset</button>
            </div>
          </div>

          {colors.slice(0, 4).map((c, i) => (
            <ColorRow key={i} idx={i} label={`Color ${i + 1}`} color={c} onChange={onChangeColor} />
          ))}
          <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '12px 0' }} />
          <ColorRow idx={textIndex} label="Text" color={colors[textIndex]} onChange={onChangeColor} />
        </div>

        <div className="section footer">
          <button className="primary" onClick={() => svgRef.current && exportSvgAsPng(svgRef.current, { width: 1024, height: 1024, scale: 1, filename: 'color-logo.png', background: null })}>Download PNG</button>
          <button onClick={handleShuffle}>Generate Palette</button>
        </div>
      </aside>

      <main className="content">
        <div className="preview-card">
          <div className="canvas-wrap" style={{ background: 'transparent' }}>
            <div style={{ display: 'grid', placeItems: 'center' }}>
              <SelectedLogo colors={logoColors} text={textColor} size={512} />
            </div>
          </div>
        </div>
        <SvgExportAnchor onReady={(node) => (svgRef.current = node)} />
      </main>
    </div>
  );
}

function SvgExportAnchor({ onReady }: { onReady: (node: SVGSVGElement) => void }) {
  useEffect(() => {
    const root = document.querySelector('.preview-card');
    if (!root) return;
    const pick = () => {
      const svg = root.querySelector('svg');
      if (svg) onReady(svg as SVGSVGElement);
    };
    pick();
    const ob = new MutationObserver(pick);
    ob.observe(root, { childList: true, subtree: true });
    return () => ob.disconnect();
  }, [onReady]);
  return null;
}
