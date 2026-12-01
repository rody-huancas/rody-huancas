import { joinLines } from "@/svg/document";
import { text } from "@/svg/text";
import type { Palette } from "@/types/theme";

interface StatOptions {
  palette : Palette;
  x       : number;
  y       : number;
  name    : string;
  value   : string;
  size   ?: number;
}

export const stat = (options: StatOptions): string => {
  const { palette, x, y, name, value, size = 20 } = options;

  return joinLines([
    text({ x, y, size: 11, weight: 600, letterSpacing: 1, fill: palette.muted, value: name }),
    text({ x, y: y + 25, size, weight: 700, fill: palette.text, value }),
  ]);
};
