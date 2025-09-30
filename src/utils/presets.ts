import { hexToHsl, ensureTextDarkest, type HslColor } from './colors';

export type Preset = { key: string; name: string; colors: string[] };

export const PRESETS: Preset[] = [
  { key: 'waldgruen', name: 'Waldgrün', colors: ['#E3F5E8', '#9ED7B7', '#4FAE86', '#1F6F52', '#0C3B2C'] },
  { key: 'sonnenaufgang', name: 'Sonnenaufgang', colors: ['#FFF1E6', '#FFD6A5', '#FFAD60', '#FF6F59', '#7A2E2E'] },
  { key: 'pink-funk', name: 'Pink-Funk', colors: ['#FFE4F1', '#FFB3DA', '#FF6FC7', '#ED3BA0', '#5B1E4E'] },
  { key: 'nordsee', name: 'Nordsee', colors: ['#E6F2FF', '#B7DAFF', '#6FAFE8', '#2D6FB8', '#123A63'] },
  { key: 'herbstlaub', name: 'Herbstlaub', colors: ['#FBF0E1', '#F2C48B', '#D98D3A', '#9C4F1E', '#3E2412'] },
  { key: 'lavendelwind', name: 'Lavendelwind', colors: ['#F4EEFF', '#D6C6FF', '#A996FF', '#6C63FF', '#2B2A75'] },
  { key: 'eisblau', name: 'Eisblau', colors: ['#F0FBFF', '#C9EEF7', '#95D7EA', '#5BAFCC', '#1F5061'] },
  { key: 'kupferglanz', name: 'Kupferglanz', colors: ['#FFF3EC', '#FFD8C2', '#F2A97D', '#C1723A', '#4B2B16'] },
  { key: 'moos-stein', name: 'Moos & Stein', colors: ['#EEF3E5', '#C8D1B3', '#91A07B', '#5E6B5A', '#2B2F2A'] },
];

export function presetToPalette(preset: Preset): HslColor[] {
  const hsl = preset.colors.map(hexToHsl);
  return ensureTextDarkest(hsl);
}

