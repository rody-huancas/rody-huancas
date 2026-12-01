import { CARD } from "@/config/sizes";
import { CARD_FONT } from "@/config/theme";
import { COMPACT, compactLines } from "@/renderers/library-card-layout";
import { cardLabel, showDownloads, typeLine, type LibraryCardOptions } from "@/renderers/library-card-parts";
import { line } from "@/svg/divider";
import { joinGroups, joinLines, svgDocument } from "@/svg/document";
import { cardFrame } from "@/svg/frame";
import { stat } from "@/svg/stat";
import { text, textLines } from "@/svg/text";
import { formatDownloads } from "@/utils/format-downloads";

export const libraryCardCompact = (options: LibraryCardOptions): string => {
  const { project, stats, palette, id, height: h } = options;

  const width    = CARD.compactWidth;
  const inset    = CARD.inset;
  const pad      = COMPACT.pad;
  const dividerY = h - 82;
  const labelY   = dividerY + 28;
  const column2  = width / 2 + 6;
  const stroke   = palette.frame;
  const version  = stat({ palette, x: pad, y: labelY, name: "VERSION", value: `v${stats.version}` });

  const numbers = showDownloads(stats)
    ? [
      version,
      line({ x1: column2 - 18.5, y1: dividerY + 18, x2: column2 - 18.5, y2: h - inset - 18, stroke }),
      stat({ palette, x: column2, y: labelY, name: "DOWNLOADS", value: formatDownloads(stats.monthlyDownloads) }),
    ]
    : [version];

  const body = joinGroups([
    [
      cardFrame({ id, palette, width, height: h }),
      line({ x1: inset, y1: dividerY + 0.5, x2: width - inset, y2: dividerY + 0.5, stroke }),
    ],
    [
      typeLine({ project, palette, x: pad, y: 46 }),
      text({ x: pad, y: 82, size: 24, weight: 700, letterSpacing: -0.4, fill: palette.text, value: project.name }),
    ],
    [textLines({ lines: compactLines(project), x: pad, y: COMPACT.descTop, size: COMPACT.descSize, lineHeight: COMPACT.lineHeight, fill: palette.muted })],
    [joinLines(numbers)],
  ]);

  return svgDocument({ width, height: h, title: project.name, label: cardLabel(project, stats), body, fontFamily: CARD_FONT });
};
