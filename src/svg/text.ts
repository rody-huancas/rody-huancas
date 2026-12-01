import { escapeXml } from "@/utils/escape-xml";

interface TextOptions {
  x              : number;
  y              : number;
  size           : number;
  fill           : string;
  value          : string;
  weight        ?: number;
  letterSpacing ?: number;
  suffix        ?: string;
}

interface LinesOptions {
  lines      : string[];
  x          : number;
  y          : number;
  size       : number;
  lineHeight : number;
  fill       : string;
}

export const text = (options: TextOptions): string => {
  const { x, y, size, fill, value, weight, letterSpacing, suffix = "" } = options;

  const weightAttr  = weight === undefined ? "" : ` font-weight="${weight}"`;
  const spacingAttr = letterSpacing === undefined ? "" : ` letter-spacing="${letterSpacing}"`;

  return `<text x="${x}" y="${y}" font-size="${size}"${weightAttr}${spacingAttr} fill="${fill}">${escapeXml(value)}${suffix}</text>`;
};

export const textLines = (options: LinesOptions): string => {
  const { lines, x, y, size, lineHeight, fill } = options;

  return lines
    .map((value, index) => text({ x, y: y + index * lineHeight, size, fill, value }))
    .join("\n  ");
};
