import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

export const ASSETS = {
  banner   : "assets/banner",
  cards    : "assets/cards",
  headings : "assets/headings",
  links    : "assets/links",
  work     : "assets/work",
};
