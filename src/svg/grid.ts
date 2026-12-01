import type { Box } from "@/types/svg";
import type { Palette } from "@/types/theme";

interface GridOptions {
  id      : string;
  palette : Palette;
  box     : Box;
  size    : number;
}

export const grid = (options: GridOptions): string => {
  const { id, palette, box, size } = options;

  return `
  <defs>
    <pattern id="${id}-pattern" width="${size}" height="${size}" patternUnits="userSpaceOnUse" x="${box.x}" y="${box.y}">
      <path d="M ${size} 0 L 0 0 0 ${size}" fill="none" stroke="${palette.grid}" stroke-width="1"/>
    </pattern>
    <radialGradient id="${id}-fade" cx="50%" cy="50%" r="65%">
      <stop offset="0%" stop-color="#fff" stop-opacity="1"/>
      <stop offset="55%" stop-color="#fff" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="${id}-mask">
      <rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" fill="url(#${id}-fade)"/>
    </mask>
  </defs>
  <rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" fill="url(#${id}-pattern)" mask="url(#${id}-mask)"/>`;
};
