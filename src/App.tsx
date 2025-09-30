import React, { useEffect, useMemo, useRef, useState } from "react";
import { LOGOS, LogoKey } from "./logos/SampleLogos";
import {
  ensureTextDarkest,
  generatePalette,
  toHex,
  type HslColor,
} from "./utils/colors";
import { exportSvgAsPng } from "./utils/download";
import ColorRow from "./components/ColorRow";
import LogoChooser from "./components/LogoChooser";
import PresetSelector from "./components/PresetSelector";
import SvgExportAnchor from "./components/SvgExportAnchor";

export default function App() {
  const [logoKey, setLogoKey] = useState<LogoKey>("rings");
  const [colors, setColors] = useState<HslColor[]>(() =>
    ensureTextDarkest(generatePalette())
  );
  const svgRef = useRef<SVGSVGElement | null>(null);

  const textIndex = 4;
  const logoColors = useMemo(() => colors.slice(0, 4).map(toHex), [colors]);
  const textColor = useMemo(() => toHex(colors[textIndex]), [colors]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        handleShuffle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleShuffle = () => {
    const next = ensureTextDarkest(generatePalette(Math.random() * 360));
    setColors(next);
  };

  const onChangeColor = (i: number, c: HslColor) => {
    const next = [...colors];
    next[i] = c;
    const darkestIdx = next.reduce(
      (d, x, idx, arr) => (x.l < arr[d].l ? idx : d),
      0
    );
    if (darkestIdx !== textIndex) {
      [next[textIndex], next[darkestIdx]] = [next[darkestIdx], next[textIndex]];
    }
    setColors(next);
  };

  const SelectedLogo = LOGOS[logoKey].component;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="grid grid-cols-1 md:grid-cols-[340px_1fr] gap-3 p-4">
        <aside className="space-y-3">
          <h1 className="text-xl font-bold">Farblogo-Generator</h1>

          <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-3">
            <div className="text-xs text-slate-400 mb-2">Logo auswählen</div>
            <div className="max-h-56 overflow-auto pr-1">
              <LogoChooser
                value={logoKey}
                onChange={setLogoKey}
                colors={logoColors}
                text={textColor}
              />
            </div>
          </section>

          <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-3">
            <div className="text-xs text-slate-400 mb-2">
              Vorgefertigte Paletten
            </div>
            <div className="max-h-56 overflow-auto pr-1">
              <PresetSelector onPick={setColors} />
            </div>
          </section>

          <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Palette (Leertaste für Zufall)
              </span>
              <div className="flex gap-2">
                <button
                  className="px-2 py-1 rounded bg-slate-800 border border-slate-700"
                  onClick={handleShuffle}
                >
                  Zufall
                </button>
                <button
                  className="px-2 py-1 rounded bg-slate-800 border border-slate-700"
                  onClick={() => {
                    setColors(ensureTextDarkest(generatePalette()));
                  }}
                >
                  Zurücksetzen
                </button>
              </div>
            </div>
            {colors.slice(0, 4).map((c, i) => (
              <ColorRow
                key={i}
                idx={i}
                label={`Farbe ${i + 1}`}
                color={c}
                onChange={onChangeColor}
              />
            ))}
            <div className="my-2 border-t border-slate-800" />
            <ColorRow
              idx={textIndex}
              label="Text"
              color={colors[textIndex]}
              onChange={onChangeColor}
            />
          </section>
        </aside>

        <main className="relative">
          <div className="flex justify-end mb-2">
            <button
              className="px-3 py-2 rounded bg-sky-500 text-slate-900 font-medium"
              onClick={() =>
                svgRef.current &&
                exportSvgAsPng(svgRef.current, {
                  width: 1024,
                  height: 1024,
                  scale: 1,
                  filename: "color-logo.png",
                  background: null,
                })
              }
            >
              PNG herunterladen
            </button>
          </div>
          <div className="preview-root grid place-items-center rounded-xl border border-slate-800 bg-slate-900/40 p-6">
            <SelectedLogo colors={logoColors} text={textColor} size={512} />
          </div>
          <SvgExportAnchor onReady={(node) => (svgRef.current = node)} />
        </main>
      </div>
    </div>
  );
}
