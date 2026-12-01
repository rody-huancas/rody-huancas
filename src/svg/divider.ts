interface LineOptions {
  x1     : number;
  y1     : number;
  x2     : number;
  y2     : number;
  stroke : string;
}

export const line = (options: LineOptions): string => {
  const { x1, y1, x2, y2, stroke } = options;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}"/>`;
};
