import { CARD } from "@/config/sizes";
import { CARD_FONT } from "@/config/theme";
import { PAD_Y, leftBlock, rowLabel, rowRule, rowTop, type WorkRowOptions } from "@/renderers/work-row-parts";
import { joinLines, svgDocument } from "@/svg/document";
import { textLines } from "@/svg/text";
import { wrapText } from "@/utils/wrap-text";

const LAYOUT = {
  left       : 190,
  gap        : 24,
  descSize   : 14.5,
  lineHeight : 22,
};

export const workRow = (options: WorkRowOptions): string => {
  const { job, palette, first, last } = options;

  const width   = CARD.wideWidth;
  const descX   = LAYOUT.left + LAYOUT.gap;
  const lines   = wrapText({ text: job.description, fontSize: LAYOUT.descSize, maxWidth: width - LAYOUT.left - LAYOUT.gap });
  const top     = rowTop(first);
  const left    = leftBlock({ job, palette, nameY: top });
  const content = Math.max(left.below, (lines.length - 1) * LAYOUT.lineHeight + 5);
  const height  = Math.ceil(top + content + PAD_Y);

  const body = joinLines([
    left.markup,
    textLines({ lines, x: descX, y: top, size: LAYOUT.descSize, lineHeight: LAYOUT.lineHeight, fill: palette.soft }),
    last ? "" : rowRule(height, width, palette),
  ]);

  return svgDocument({ width, height, title: job.name, label: rowLabel(job), body, fontFamily: CARD_FONT });
};
