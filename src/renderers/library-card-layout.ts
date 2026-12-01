import { CARD } from "@/config/sizes";
import type { Project } from "@/types/project";
import type { Layout } from "@/types/theme";
import { wrapText } from "@/utils/wrap-text";

export const WIDE = {
  descX      : 300,
  descWidth  : 348,
  descSize   : 14.5,
  lineHeight : 22,
  divider1   : 276,
  divider2   : 672,
  statsX     : 696,
};

export const COMPACT = {
  pad        : 28,
  descSize   : 15,
  lineHeight : 23,
  descTop    : 116,
};

export const wideLines = (project: Project): string[] =>
  wrapText({ text: project.description, fontSize: WIDE.descSize, maxWidth: WIDE.descWidth });

export const compactLines = (project: Project): string[] =>
  wrapText({ text: project.description, fontSize: COMPACT.descSize, maxWidth: CARD.compactWidth - COMPACT.pad * 2 });

const wideHeight = (maxLines: number): number =>
  Math.max(150, (maxLines - 1) * WIDE.lineHeight + WIDE.descSize + 72);

const compactHeight = (maxLines: number): number =>
  COMPACT.descTop + (maxLines - 1) * COMPACT.lineHeight + 30 + 76;

const maxLines = (projects: Project[], lines: (project: Project) => string[]): number =>
  Math.max(...projects.map((project) => lines(project).length));

export const cardHeights = (projects: Project[]): Record<Layout, number> => ({
  wide    : wideHeight(maxLines(projects, wideLines)),
  compact : compactHeight(maxLines(projects, compactLines)),
});
