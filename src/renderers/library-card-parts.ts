import { MIN_MONTHLY_DOWNLOADS } from "@/config/limits";
import { text } from "@/svg/text";
import type { PackageStats } from "@/types/card";
import type { Project } from "@/types/project";
import type { Palette } from "@/types/theme";
import { escapeXml } from "@/utils/escape-xml";
import { formatDownloads } from "@/utils/format-downloads";

interface TypeLineOptions {
  project : Project;
  palette : Palette;
  x       : number;
  y       : number;
}

export interface LibraryCardOptions {
  project : Project;
  stats   : PackageStats;
  palette : Palette;
  id      : string;
  height  : number;
}

export const showDownloads = (stats: PackageStats): boolean => stats.monthlyDownloads >= MIN_MONTHLY_DOWNLOADS;

export const cardLabel = (project: Project, stats: PackageStats): string => {
  const downloads = showDownloads(stats) ? `, ${formatDownloads(stats.monthlyDownloads)}` : "";
  return `${project.name}: ${project.type}. v${stats.version}${downloads}.`;
};

export const typeLine = (options: TypeLineOptions): string => {
  const { project, palette, x, y } = options;
  const suffix = `<tspan fill="${palette.muted}" font-weight="500" letter-spacing="0.3">  ·  ${escapeXml(project.stack)}</tspan>`;

  return text({
    x,
    y,
    size          : 12,
    weight        : 700,
    letterSpacing : 1.3,
    fill          : palette.accentText,
    value         : project.type.toUpperCase(),
    suffix,
  });
};
