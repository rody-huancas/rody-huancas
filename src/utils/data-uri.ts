import { readFileSync } from "node:fs";
import { join } from "node:path";

import { ROOT } from "@/config/paths";

export const pngDataUri = (path: string): string =>
  `data:image/png;base64,${readFileSync(join(ROOT, path)).toString("base64")}`;
