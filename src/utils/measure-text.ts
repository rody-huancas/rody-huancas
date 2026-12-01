// Rough glyph widths (em) for the cards' system font. Only used to wrap text, so it errs on the wide side.
const NARROW = new Set("ilj.,;:'|!() ".split(""));
const SEMI   = new Set("ftrI-".split(""));
const WIDE   = new Set("mwMW".split(""));

const charWidth = (char: string): number => {
  if (NARROW.has(char)) return 0.3;
  if (SEMI.has(char)) return 0.38;
  if (WIDE.has(char)) return 0.86;
  if (char >= "A" && char <= "Z") return 0.68;
  return 0.56;
};

export const estimateTextWidth = (text: string, fontSize: number): number => {
  let em = 0;
  for (const char of text) em += charWidth(char);
  return em * fontSize;
};
