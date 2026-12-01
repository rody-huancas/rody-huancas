import { CARD } from "@/config/sizes";
import type { Point } from "@/types/svg";
import type { Palette } from "@/types/theme";

export const corners = (palette: Palette, points: Point[]): string => {
  const size = CARD.corner;
  const half = size / 2;

  return points
    .map(([x, y]) => `<rect x="${x - half}" y="${y - half}" width="${size}" height="${size}" fill="${palette.accent}"/>`)
    .join("\n  ");
};
