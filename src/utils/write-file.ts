import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { ROOT } from "@/config/paths";
import type { OutputFile } from "@/types/file";

const absolute = (path: string): string => join(ROOT, path);

export const fileExists = (path: string): boolean => existsSync(absolute(path));

export const writeOutput = (file: OutputFile): void => {
  const target = absolute(file.path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, file.content);
  console.log(`wrote ${file.path}`);
};

export const writeIfChanged = (file: OutputFile): boolean => {
  const target = absolute(file.path);
  if (existsSync(target) && readFileSync(target, "utf8") === file.content) return false;

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, file.content);
  return true;
};
