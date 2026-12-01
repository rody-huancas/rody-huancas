import { corners } from "@/svg/corners";
import { line } from "@/svg/divider";
import { joinLines } from "@/svg/document";
import { grid } from "@/svg/grid";
import type { Palette } from "@/types/theme";

interface BackgroundOptions {
  id      : string;
  palette : Palette;
  width   : number;
  height  : number;
  cell    : number;
}

export const bannerBackground = (options: BackgroundOptions): string => {
  const { id, palette, width: w, height: h, cell } = options;
  const stroke = palette.frame;

  return joinLines([
    `<rect width="${w}" height="${h}" fill="${palette.background}"/>`,
    grid({ id, palette, box: { x: 0, y: 0, w, h }, size: cell }),
    line({ x1: 0, y1: cell + 0.5, x2: w, y2: cell + 0.5, stroke }),
    line({ x1: 0, y1: h - cell - 0.5, x2: w, y2: h - cell - 0.5, stroke }),
    line({ x1: cell + 0.5, y1: 0, x2: cell + 0.5, y2: h, stroke }),
    line({ x1: w - cell - 0.5, y1: 0, x2: w - cell - 0.5, y2: h, stroke }),
    corners(palette, [[cell, cell], [w - cell, cell], [cell, h - cell], [w - cell, h - cell]]),
  ]);
};
