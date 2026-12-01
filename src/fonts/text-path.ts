import { glyphOutline } from "@/fonts/glyph-outline";
import { loadOutfit } from "@/fonts/outfit";
import type { TextStyle } from "@/types/font";

interface TextPathOptions {
  text  : string;
  x     : number;
  y     : number;
  style : TextStyle;
}

interface TextLayout {
  d     : string;
  width : number;
}

const layoutText = (options: TextPathOptions): TextLayout => {
  const { text, x, y, style } = options;

  const font     = loadOutfit(style.weight);
  const scale    = style.size / font.unitsPerEm;
  const tracking = (style.tracking ?? 0) * style.size;
  // One glyph per character, no shaping: opentype.js can't read every GSUB table in Outfit.
  const glyphs   = Array.from(text, (char) => font.charToGlyph(char));

  let cursor = x;
  let d      = "";

  glyphs.forEach((glyph, index) => {
    d      += glyphOutline({ glyph, x: cursor, y, scale });
    cursor += (glyph.advanceWidth ?? 0) * scale;

    const next = glyphs[index + 1];
    if (next) cursor += font.getKerningValue(glyph, next) * scale + tracking;
  });

  return { d, width: cursor - x };
};

export const textPath = (options: TextPathOptions): string => layoutText(options).d;

export const measureText = (text: string, style: TextStyle): number =>
  layoutText({ text, x: 0, y: 0, style }).width;

export const capHeight = (style: TextStyle): number => {
  const font = loadOutfit(style.weight);
  const os2  = font.tables.os2 as { sCapHeight?: number } | undefined;
  const cap  = os2?.sCapHeight ?? font.unitsPerEm * 0.7;
  return (cap / font.unitsPerEm) * style.size;
};
