// Color utilities and palette generation (no external deps)

export function clamp(v, min = 0, max = 1) { return Math.min(max, Math.max(min, v)); }

export function hslToHex(h, s, l) {
  // h [0-360], s/l [0-100]
  h = ((h % 360) + 360) % 360;
  s = clamp(s / 100);
  l = clamp(l / 100);
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const to255 = (n) => Math.round(255 * (n + m));
  const toHex = (n) => n.toString(16).padStart(2, '0');
  return `#${toHex(to255(r))}${toHex(to255(g))}${toHex(to255(b))}`.toUpperCase();
}

export function hexToHsl(hex) {
  const m = hex.replace('#', '').match(/.{1,2}/g);
  if (!m) return { h: 0, s: 0, l: 0 };
  const [r, g, b] = m.map((x) => parseInt(x, 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  const d = max - min;
  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case r: h = ((g - b) / d) % 6; break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h = Math.round(h * 60);
  }
  return { h: (h + 360) % 360, s: Math.round(s * 100), l: Math.round(l * 100) };
}

export const toHex = (c) => hslToHex(c.h, c.s, c.l);

const GR = 0.6180339887; // golden ratio conjugate
function nextHue(h) { return (h + GR * 360) % 360; }

export function generatePalette(seedHue = Math.random() * 360) {
  // Returns 5 HSL colors; darkest assigned to text later
  let h = seedHue;
  const baseL = 50 + (Math.random() * 10 - 5);
  const baseS = 68 + (Math.random() * 10 - 5);
  const colors = [];
  for (let i = 0; i < 5; i++) {
    h = nextHue(h);
    const s = clamp(baseS + (i - 2) * 5, 35, 92);
    const l = clamp(baseL + (i - 2) * 6, 20, 80);
    colors.push({ h, s, l });
  }
  // Tweak one to be extra dark for text
  const idx = Math.floor(Math.random() * 5);
  colors[idx] = { ...colors[idx], l: clamp(colors[idx].l - 25, 10, 40) };
  return colors;
}

export function ensureTextDarkest(colors) {
  // Move darkest to index 4 (text); others first 4
  const sorted = [...colors].sort((a, b) => a.l - b.l);
  const darkest = sorted[0];
  const rest = sorted.slice(1).sort((a, b) => b.l - a.l); // balance visuals
  const logo = rest.slice(0, 4);
  return [...logo, darkest];
}

export function mix(a, b, t) {
  return {
    h: (a.h + (b.h - a.h) * t + 360) % 360,
    s: clamp(a.s + (b.s - a.s) * t, 0, 100),
    l: clamp(a.l + (b.l - a.l) * t, 0, 100),
  };
}

export function isDark(c) { return c.l < 45; }

