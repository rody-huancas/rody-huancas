import { CARD } from "@/config/sizes";
import { corners } from "@/svg/corners";
import { grid } from "@/svg/grid";
import type { Palette } from "@/types/theme";

interface FrameOptions {
  id      : string;
  palette : Palette;
  width   : number;
  height  : number;
}

export const cardFrame = (options: FrameOptions): string => {
  const { id, palette, width, height } = options;

  const inset = CARD.inset;
  const x1    = width - inset;
  const y1    = height - inset;
  const box   = { x: inset, y: inset, w: x1 - inset, h: y1 - inset };

  return `<rect x="${inset}" y="${inset}" width="${x1 - inset}" height="${y1 - inset}" fill="${palette.background}"/>
  ${grid({ id, palette, box, size: CARD.gridSize })}
  <rect x="${inset + 0.5}" y="${inset + 0.5}" width="${x1 - inset - 1}" height="${y1 - inset - 1}" fill="none" stroke="${palette.frame}"/>
  ${corners(palette, [[inset, inset], [x1, inset], [inset, y1], [x1, y1]])}`;
};
