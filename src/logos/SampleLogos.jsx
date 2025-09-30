import React from 'react';

export function LogoRings({ colors, text, size = 512 }) {
  const c = colors;
  const stroke = '#00000010';
  return (
    <svg viewBox="0 0 512 512" width={size} height={size} role="img">
      <defs>
        <filter id="soft" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.15" />
        </filter>
      </defs>
      <rect width="512" height="512" rx="24" fill="#ffffff" />
      <g filter="url(#soft)">
        <circle cx="180" cy="220" r="110" fill={c[0]} stroke={stroke} />
        <circle cx="330" cy="220" r="110" fill={c[1]} stroke={stroke} />
        <circle cx="255" cy="320" r="110" fill={c[2]} stroke={stroke} />
        <circle cx="255" cy="160" r="110" fill={c[3]} stroke={stroke} />
      </g>
      <text x="50%" y="478" textAnchor="middle" fontFamily="Inter, ui-sans-serif, system-ui" fontSize="42" fontWeight="700" fill={text}>
        COLOR LOGO
      </text>
    </svg>
  );
}

export function LogoGrid({ colors, text, size = 512 }) {
  const s = size;
  const pad = 24;
  const r = 18;
  const tile = (x, y, fill) => (
    <rect key={`${x}-${y}`} x={x} y={y} width={s / 2 - pad * 1.5} height={s / 2 - pad * 1.5} rx={r} ry={r} fill={fill} />
  );
  return (
    <svg viewBox="0 0 512 512" width={size} height={size} role="img">
      <rect width="512" height="512" rx="24" fill="#ffffff" />
      {tile(pad, pad, colors[0])}
      {tile(512 / 2 + pad / 2, pad, colors[1])}
      {tile(pad, 512 / 2 + pad / 2, colors[2])}
      {tile(512 / 2 + pad / 2, 512 / 2 + pad / 2, colors[3])}
      <text x="50%" y="478" textAnchor="middle" fontFamily="Inter, ui-sans-serif, system-ui" fontSize="42" fontWeight="700" fill={text}>
        COLOR LOGO
      </text>
    </svg>
  );
}

export function LogoWaves({ colors, text, size = 512 }) {
  return (
    <svg viewBox="0 0 512 512" width={size} height={size} role="img">
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f6f7fb" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="24" fill="url(#grad)" />
      <path d="M0,220 C120,140 220,180 340,160 C420,148 460,128 512,120 L512,280 L0,280 Z" fill={colors[0]} />
      <path d="M0,280 C130,240 220,260 350,240 C420,232 480,210 512,200 L512,340 L0,340 Z" fill={colors[1]} />
      <path d="M0,340 C140,320 240,320 360,300 C430,290 480,270 512,260 L512,400 L0,400 Z" fill={colors[2]} />
      <path d="M0,400 C150,400 260,380 380,360 C440,350 490,330 512,320 L512,460 L0,460 Z" fill={colors[3]} />
      <text x="50%" y="478" textAnchor="middle" fontFamily="Inter, ui-sans-serif, system-ui" fontSize="42" fontWeight="700" fill={text}>
        COLOR LOGO
      </text>
    </svg>
  );
}

export const LOGOS = {
  rings: { name: 'Overlapping Rings', component: LogoRings },
  grid: { name: 'Rounded Grid', component: LogoGrid },
  waves: { name: 'Layered Waves', component: LogoWaves },
};

