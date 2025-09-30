import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LOGOS } from './logos/SampleLogos.jsx';
import { ensureTextDarkest, generatePalette, hexToHsl, hslToHex, isDark, toHex } from './utils/colors.js';
import { exportSvgAsPng } from './utils/download.js';

function ColorRow({ idx, label, color, locked, onChange, onToggleLock }) {
  const hex = toHex(color);
  const handleHex = (e) => {
    const v = e.target.value.trim();
    if (/^#?[0-9a-fA-F]{6}$/.test(v)) {
      const hsl = hexToHsl(v.startsWith('#') ? v : `#${v}`);
      onChange(idx, hsl);
    }
  };
  return (
    <div className="palette-row">
      <div className="swatch" style={{ background: hex }} />
      <div className="col">
        <div className="row" style={{ gap: 8 }}>
          <span className="label" style={{ minWidth: 48 }}>{label}</span>
          <input type="text" value={hex} onChange={handleHex} maxLength={7} />
        </div>
        <div className="row" style={{ gap: 8 }}>
          <input className="slider" type="range" min="0" max="360" value={color.h} onChange={(e) => onChange(idx, { ...color, h: Number(e.target.value) })} />
          <input className="slider" type="range" min="0" max="100" value={color.s} onChange={(e) => onChange(idx, { ...color, s: Number(e.target.value) })} />
          <input className="slider" type="range" min="0" max="100" value={color.l} onChange={(e) => onChange(idx, { ...color, l: Number(e.target.value) })} />
        </div>
      </div>
      <span className="label" title="H / S / L">HSL</span>
      <button className="lock" data-locked={locked} onClick={() => onToggleLock(idx)} title={locked ? 'Unlock' : 'Lock'}>
        {locked ? '🔒' : '🔓'}
      </button>
    </div>
  );
}

export default function App() {
  const [logoKey, setLogoKey] = useState('rings');
  const [colors, setColors] = useState(() => ensureTextDarkest(generatePalette()));
  const [locks, setLocks] = useState([false, false, false, false, true]); // text locked by default
  const svgRef = useRef(null);

  const textIndex = 4; // darkest text color position
  const logoColors = useMemo(() => colors.slice(0, 4).map(toHex), [colors]);
  const textColor = useMemo(() => toHex(colors[textIndex]), [colors, textIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleShuffle();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [locks]);

  const handleShuffle = () => {
    const next = ensureTextDarkest(generatePalette(Math.random() * 360));
    const merged = next.map((c, i) => (locks[i] ? colors[i] : c));
    // Ensure darkest stays at textIndex by swapping if needed
    const darkestIdx = merged.reduce((d, c, i, arr) => (c.l < arr[d].l ? i : d), 0);
    if (darkestIdx !== textIndex && !locks[textIndex]) {
      const swap = [...merged];
      [swap[textIndex], swap[darkestIdx]] = [swap[darkestIdx], swap[textIndex]];
      setColors(swap);
    } else {
      setColors(merged);
    }
  };

  const onChangeColor = (i, c) => {
    const next = [...colors];
    next[i] = c;
    // Keep text as the darkest: if changed color is darker than text, swap
    const darkestIdx = next.reduce((d, x, idx, arr) => (x.l < arr[d].l ? idx : d), 0);
    if (darkestIdx !== textIndex && !locks[textIndex]) {
      [next[textIndex], next[darkestIdx]] = [next[darkestIdx], next[textIndex]];
    }
    setColors(next);
  };

  const toggleLock = (i) => setLocks((p) => p.map((v, idx) => (idx === i ? !v : v)));

  const SelectedLogo = LOGOS[logoKey].component;

  const contrastBg = useMemo(() => (isDark(colors[textIndex]) ? '#ffffff' : '#0b0c0f'), [colors, textIndex]);

  return (
    <div className="app">
      <aside className="sidebar">
        <h1 className="title">Color Logo Maker</h1>
        <div className="section">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <label className="label">Logo</label>
            <select value={logoKey} onChange={(e) => setLogoKey(e.target.value)}>
              {Object.entries(LOGOS).map(([k, v]) => (
                <option key={k} value={k}>{v.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="section">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
            <span className="label">Palette (Space to shuffle)</span>
            <div className="row" style={{ gap: 6 }}>
              <button className="ghost" onClick={handleShuffle}>Shuffle</button>
              <button className="ghost" onClick={() => { setColors(ensureTextDarkest(generatePalette())); setLocks([false, false, false, false, true]); }}>Reset</button>
            </div>
          </div>

          {colors.slice(0, 4).map((c, i) => (
            <ColorRow key={i} idx={i} label={`Color ${i + 1}`} color={c} locked={locks[i]} onChange={onChangeColor} onToggleLock={toggleLock} />
          ))}
          <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '12px 0' }} />
          <ColorRow idx={textIndex} label="Text" color={colors[textIndex]} locked={locks[textIndex]} onChange={onChangeColor} onToggleLock={toggleLock} />
        </div>

        <div className="section footer">
          <button className="primary" onClick={() => svgRef.current && exportSvgAsPng(svgRef.current, { width: 1024, height: 1024, scale: 1, filename: 'color-logo.png', background: '#ffffff' })}>Download PNG</button>
          <button onClick={handleShuffle}>Generate Palette</button>
        </div>
      </aside>

      <main className="content">
        <div className="preview-card">
          <div className="canvas-wrap" style={{ background: '#fff' }}>
            <div style={{ display: 'grid', placeItems: 'center' }}>
              <SelectedLogo colors={logoColors} text={textColor} size={512} />
            </div>
          </div>
          <div style={{ position: 'absolute', left: -9999 }} aria-hidden>
            {/* Hidden SVG used for accurate export at native size */}
            <SelectedLogo colors={logoColors} text={textColor} size={1024} />
          </div>
        </div>
        {/* Attach ref to the visible SVG for export by querying below */}
        <SvgExportAnchor onReady={(node) => (svgRef.current = node)} />
      </main>
    </div>
  );
}

function SvgExportAnchor({ onReady }) {
  // Observes the rendered SVG in DOM and sets the ref to the first svg in preview
  useEffect(() => {
    const root = document.querySelector('.preview-card');
    if (!root) return;
    const pick = () => {
      const svg = root.querySelector('svg');
      if (svg) onReady(svg);
    };
    pick();
    const ob = new MutationObserver(pick);
    ob.observe(root, { childList: true, subtree: true });
    return () => ob.disconnect();
  }, [onReady]);
  return null;
}

