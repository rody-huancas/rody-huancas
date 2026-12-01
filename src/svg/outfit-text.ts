import { textPath } from "@/fonts/text-path";
import type { TextStyle } from "@/types/font";

interface OutfitTextOptions {
  text  : string;
  x     : number;
  y     : number;
  style : TextStyle;
}

interface FilledOptions extends OutfitTextOptions {
  fill : string;
}

interface OutlinedOptions extends OutfitTextOptions {
  stroke      : string;
  strokeWidth : number;
}

export const filledText = (options: FilledOptions): string => {
  const { fill, ...rest } = options;
  return `<path fill="${fill}" d="${textPath(rest)}"/>`;
};

export const outlinedText = (options: OutlinedOptions): string => {
  const { stroke, strokeWidth, ...rest } = options;
  return `<path d="${textPath(rest)}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
};
