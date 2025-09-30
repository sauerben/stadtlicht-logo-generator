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
  { key: 'abendrot', name: 'Abendrot', colors: ['#FFEDE8', '#FFC2B3', '#FF8F70', '#E4572E', '#5A2A1A'] },
  { key: 'schiefergrau', name: 'Schiefergrau', colors: ['#F3F4F6', '#D1D5DB', '#9CA3AF', '#4B5563', '#111827'] },
  { key: 'fruehlingswiese', name: 'Frühlingswiese', colors: ['#ECFDF5', '#A7F3D0', '#34D399', '#059669', '#064E3B'] },
  { key: 'kaffeebohne', name: 'Kaffeebohne', colors: ['#F5EFEA', '#E2C9B6', '#B08968', '#7F5539', '#3D281B'] },
  { key: 'blaubeere', name: 'Blaubeere', colors: ['#EEF2FF', '#C7D2FE', '#818CF8', '#4F46E5', '#1E1B4B'] },
  { key: 'sonnenblume', name: 'Sonnenblume', colors: ['#FFFBEA', '#FEF08A', '#FACC15', '#D97706', '#78350F'] },
  { key: 'waldsee', name: 'Waldsee', colors: ['#E6FFFA', '#99F6E4', '#34D399', '#10B981', '#064E3B'] },
  { key: 'alpenluft', name: 'Alpenluft', colors: ['#F0F9FF', '#BAE6FD', '#60A5FA', '#2563EB', '#0F172A'] },
  { key: 'nebelgrau', name: 'Nebelgrau', colors: ['#F9FAFB', '#E5E7EB', '#A1A1AA', '#52525B', '#18181B'] },
  { key: 'tiefsee', name: 'Tiefsee', colors: ['#ECFEFF', '#A5F3FC', '#38BDF8', '#0EA5E9', '#0B1221'] },
];

export function presetToPalette(preset: Preset): HslColor[] {
  const hsl = preset.colors.map(hexToHsl);
  return ensureTextDarkest(hsl);
}
