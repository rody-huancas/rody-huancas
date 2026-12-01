import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import opentype from "opentype.js";

import type { FontWeight } from "@/types/font";

const require = createRequire(import.meta.url);
const cache   = new Map<FontWeight, opentype.Font>();

export const loadOutfit = (weight: FontWeight): opentype.Font => {
  const cached = cache.get(weight);
  if (cached) return cached;

  const file   = require.resolve(`@fontsource/outfit/files/outfit-latin-${weight}-normal.woff`);
  const buffer = readFileSync(file);
  const font   = opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));

  cache.set(weight, font);
  return font;
};
