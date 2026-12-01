import { estimateTextWidth } from "@/utils/measure-text";

interface WrapOptions {
  text     : string;
  fontSize : number;
  maxWidth : number;
}

export const wrapText = (options: WrapOptions): string[] => {
  const { text, fontSize, maxWidth } = options;

  const lines: string[] = [];
  let line = "";

  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;

    if (line && estimateTextWidth(next, fontSize) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }

  if (line) lines.push(line);
  return lines;
};
