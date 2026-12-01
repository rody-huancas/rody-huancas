import type { Glyph, PathCommand } from "opentype.js";

interface OutlineOptions {
  glyph : Glyph;
  x     : number;
  y     : number;
  scale : number;
}

// Font units have y going up; SVG has y going down.
export const glyphOutline = (options: OutlineOptions): string => {
  const { glyph, x, y, scale } = options;

  const toX = (value: number): number => +(x + value * scale).toFixed(2);
  const toY = (value: number): number => +(y - value * scale).toFixed(2);

  const command = (c: PathCommand): string => {
    switch (c.type) {
      case "M":
      case "L":
        return `${c.type}${toX(c.x)} ${toY(c.y)}`;
      case "Q":
        return `Q${toX(c.x1)} ${toY(c.y1)} ${toX(c.x)} ${toY(c.y)}`;
      case "C":
        return `C${toX(c.x1)} ${toY(c.y1)} ${toX(c.x2)} ${toY(c.y2)} ${toX(c.x)} ${toY(c.y)}`;
      case "Z":
        return "Z";
    }
  };

  return glyph.path.commands.map(command).join("");
};
