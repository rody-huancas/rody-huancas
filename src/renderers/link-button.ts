import { linkLabel } from "@/config/typography";
import { capHeight, measureText } from "@/fonts/text-path";
import { joinLines, svgDocument } from "@/svg/document";
import { icon } from "@/svg/icon";
import { filledText } from "@/svg/outfit-text";
import type { Icon } from "@/types/link";
import type { Palette } from "@/types/theme";

interface LinkButtonOptions {
  label   : string;
  shape   : Icon;
  palette : Palette;
}

// Each image carries this much space on both sides, so two links sit 24 px apart.
const SIDE      = 12;
const DIAMETER  = 36;
const HEIGHT    = 40;
const ICON_SIZE = 16;

export const linkButton = (options: LinkButtonOptions): string => {
  const { label, shape, palette } = options;

  const cx    = SIDE + DIAMETER / 2;
  const cy    = HEIGHT / 2;
  const textX = SIDE + DIAMETER + 12;
  const width = Math.ceil(textX + measureText(label, linkLabel) + SIDE);

  const body = joinLines([
    `<circle cx="${cx}" cy="${cy}" r="${DIAMETER / 2 - 0.5}" fill="none" stroke="${palette.ring}"/>`,
    icon({ icon: shape, x: cx - ICON_SIZE / 2, y: cy - ICON_SIZE / 2, size: ICON_SIZE, color: palette.accent }),
    filledText({ text: label, x: textX, y: cy + capHeight(linkLabel) / 2, style: linkLabel, fill: palette.soft }),
  ]);

  return svgDocument({ width, height: HEIGHT, title: label, label, body });
};
