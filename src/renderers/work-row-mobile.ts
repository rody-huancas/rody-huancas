import { CARD } from "@/config/sizes";
import { CARD_FONT } from "@/config/theme";
import { PAD_Y, leftBlock, rowLabel, rowRule, rowTop, type WorkRowOptions } from "@/renderers/work-row-parts";
import { joinLines, svgDocument } from "@/svg/document";
import { textLines } from "@/svg/text";
import { wrapText } from "@/utils/wrap-text";

const LAYOUT = {
  descSize   : 15,
  lineHeight : 22,
};

export const workRowMobile = (options: WorkRowOptions): string => {
  const { job, palette, first, last } = options;

  const width  = CARD.compactWidth;
  const lines  = wrapText({ text: job.description, fontSize: LAYOUT.descSize, maxWidth: width });
  const top    = rowTop(first);
  const left   = leftBlock({ job, palette, nameY: top });
  const descY  = top + left.below + 23;
  const height = Math.ceil(descY + (lines.length - 1) * LAYOUT.lineHeight + 5 + PAD_Y);

  const body = joinLines([
    left.markup,
    textLines({ lines, x: 0, y: descY, size: LAYOUT.descSize, lineHeight: LAYOUT.lineHeight, fill: palette.soft }),
    last ? "" : rowRule(height, width, palette),
  ]);

  return svgDocument({ width, height, title: job.name, label: rowLabel(job), body, fontFamily: CARD_FONT });
};
