import { joinLines } from "@/svg/document";
import { text } from "@/svg/text";
import type { Featured } from "@/types/featured";
import type { Palette } from "@/types/theme";

interface HeaderOptions {
  featured : Featured;
  palette  : Palette;
  logo     : string;
  x        : number;
  top      : number;
  logoSize : number;
  nameSize : number;
}

export interface FeaturedCardOptions {
  featured : Featured;
  version  : string;
  palette  : Palette;
  id       : string;
  logo     : string;
}

// Height / width of assets/glup/logo.png.
const LOGO_RATIO = 214 / 224;

export const featuredLabel = (featured: Featured, version: string): string =>
  `${featured.name}: ${featured.platform}, v${version}.`;

export const headerHeight = (logoSize: number): number => 22 + Math.round(logoSize * LOGO_RATIO) + 30;

export const featuredHeader = (options: HeaderOptions): string => {
  const { featured, palette, logo, x, top, logoSize, nameSize } = options;

  const logoHeight = Math.round(logoSize * LOGO_RATIO);
  const logoY      = top + 22;
  const nameY      = logoY + logoHeight / 2 + nameSize * 0.35;

  return joinLines([
    text({ x, y: top, size: 12, weight: 700, letterSpacing: 1.3, fill: palette.accentText, value: featured.label }),
    `<image x="${x}" y="${logoY}" width="${logoSize}" height="${logoHeight}" href="${logo}"/>`,
    text({ x: x + logoSize + 14, y: nameY, size: nameSize, weight: 700, letterSpacing: -0.4, fill: palette.text, value: featured.name }),
    text({ x, y: logoY + logoHeight + 30, size: 12.5, weight: 500, fill: palette.muted, value: featured.stack }),
  ]);
};
