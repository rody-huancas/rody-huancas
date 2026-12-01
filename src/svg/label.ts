import { capHeight, measureText } from "@/fonts/text-path";
import { joinLines } from "@/svg/document";
import { filledText } from "@/svg/outfit-text";
import type { TextStyle } from "@/types/font";
import type { Palette } from "@/types/theme";

interface LabelOptions {
  palette  : Palette;
  text     : string;
  x        : number;
  baseline : number;
  style    : TextStyle;
}

const dashWidth = (style: TextStyle): number => Math.round(style.size * 1.6);
const dashGap   = (style: TextStyle): number => Math.round(style.size * 0.65);

export const labelWidth = (text: string, style: TextStyle): number =>
  dashWidth(style) + dashGap(style) + measureText(text, style);

export const dashLabel = (options: LabelOptions): string => {
  const { palette, text, x, baseline, style } = options;

  const dash    = dashWidth(style);
  const centerY = baseline - capHeight(style) / 2;

  return joinLines([
    `<rect x="${x}" y="${(centerY - 1).toFixed(2)}" width="${dash}" height="2" fill="${palette.accent}"/>`,
    filledText({ text, x: x + dash + dashGap(style), y: baseline, style, fill: palette.accentText }),
  ]);
};
