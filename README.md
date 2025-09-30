## Color Logo Maker (TypeScript)

Client-only React + TypeScript app to pick from sample SVG logos, generate/adjust harmonious color palettes (4 logo colors + 1 text color), and download a transparent PNG. UI styled with Tailwind (CDN).

### Quick start

1. Install: `npm install`
2. Develop: `npm run dev` (open the printed URL)
3. Build: `npm run build` → `dist/`
4. Preview: `npm run preview`

### Features

- Three selectable SVG logos (Rings, Grid, Waves) with preview grid
- Palette generator (spacebar to shuffle), color pickers + hex input
- Preset palettes with German names (z. B. „Waldgrün“, „Sonnenaufgang“, „Pink-Funk“)
- Ensures text color remains the darkest
- One-click export to transparent PNG (client-side)

# Description

Whit this App the user can select different svg but they cannot upload, they can just select form some examples.
Then they can change the color of the logo.
There are beautiful palletes that are generated to suggest colors but they can also be adjustet. similar to https://coolors.co/
The SVG/Logo where the colors are changed is special becasue it just has 4 colors. To we need 4 colors for the logo and one for the text. the text should mostly be the darkest.
In the end it should be able to download the image ans png.
The app should be only client side in modern React
