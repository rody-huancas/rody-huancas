import type { Icon } from "@/types/link";

interface IconOptions {
  icon  : Icon;
  x     : number;
  y     : number;
  size  : number;
  color : string;
}

const iconPath = (icon: Icon, color: string): string =>
  icon.stroke
    ? `<path d="${icon.path}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<path fill="${color}" d="${icon.path}"/>`;

export const icon = (options: IconOptions): string => {
  const { icon: shape, x, y, size, color } = options;
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24">${iconPath(shape, color)}</svg>`;
};
