import { CARD } from "@/config/sizes";
import { CARD_FONT } from "@/config/theme";
import { WIDE, wideLines } from "@/renderers/library-card-layout";
import { cardLabel, showDownloads, typeLine, type LibraryCardOptions } from "@/renderers/library-card-parts";
import { line } from "@/svg/divider";
import { joinGroups, joinLines, svgDocument } from "@/svg/document";
import { cardFrame } from "@/svg/frame";
import { stat } from "@/svg/stat";
import { text, textLines } from "@/svg/text";
import { formatDownloads } from "@/utils/format-downloads";

export const libraryCard = (options: LibraryCardOptions): string => {
  const { project, stats, palette, id, height: h } = options;

  const width   = CARD.wideWidth;
  const inset   = CARD.inset;
  const mid     = h / 2;
  const lines   = wideLines(project);
  const descTop = mid - ((lines.length - 1) * WIDE.lineHeight) / 2 + WIDE.descSize * 0.35;
  const stroke  = palette.frame;
  const version = `v${stats.version}`;

  const numbers = showDownloads(stats)
    ? [
      stat({ palette, x: WIDE.statsX, y: mid - 26, name: "VERSION", value: version }),
      stat({ palette, x: WIDE.statsX, y: mid + 22, name: "DOWNLOADS", value: formatDownloads(stats.monthlyDownloads) }),
    ]
    : [stat({ palette, x: WIDE.statsX, y: mid - 2, name: "VERSION", value: version })];

  const body = joinGroups([
    [
      cardFrame({ id, palette, width, height: h }),
      line({ x1: WIDE.divider1 + 0.5, y1: inset, x2: WIDE.divider1 + 0.5, y2: h - inset, stroke }),
      line({ x1: WIDE.divider2 + 0.5, y1: inset, x2: WIDE.divider2 + 0.5, y2: h - inset, stroke }),
    ],
    [
      typeLine({ project, palette, x: 32, y: mid - 12 }),
      text({ x: 32, y: mid + 22, size: 26, weight: 700, letterSpacing: -0.4, fill: palette.text, value: project.name }),
    ],
    [textLines({ lines, x: WIDE.descX, y: descTop, size: WIDE.descSize, lineHeight: WIDE.lineHeight, fill: palette.muted })],
    [joinLines(numbers)],
  ]);

  return svgDocument({ width, height: h, title: project.name, label: cardLabel(project, stats), body, fontFamily: CARD_FONT });
};
