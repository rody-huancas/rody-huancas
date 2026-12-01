import { escapeXml } from "@/utils/escape-xml";

interface DocumentOptions {
  width       : number;
  height      : number;
  title       : string;
  label       : string;
  body        : string;
  fontFamily ?: string;
}

export const svgDocument = (options: DocumentOptions): string => {
  const { width, height, title, label, body, fontFamily } = options;
  const font = fontFamily ? ` font-family="${fontFamily}"` : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"${font} role="img" aria-label="${escapeXml(label)}">
  <title>${escapeXml(title)}</title>
  ${body}
</svg>
`;
};

export const joinLines = (parts: string[]): string => parts.join("\n  ");

export const joinGroups = (groups: string[][]): string => groups.map(joinLines).join("\n\n  ");
