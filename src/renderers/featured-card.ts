import { CARD } from "@/config/sizes";
import { CARD_FONT } from "@/config/theme";
import { featuredHeader, featuredLabel, headerHeight, type FeaturedCardOptions } from "@/renderers/featured-card-parts";
import { line } from "@/svg/divider";
import { joinGroups, svgDocument } from "@/svg/document";
import { cardFrame } from "@/svg/frame";
import { stat } from "@/svg/stat";
import { textLines } from "@/svg/text";
import { wrapText } from "@/utils/wrap-text";

const LAYOUT = {
  descX      : 316,
  descWidth  : 312,
  descSize   : 14.5,
  lineHeight : 22,
  divider1   : 292,
  divider2   : 652,
  statsX     : 676,
  logoSize   : 56,
};

export const featuredCard = (options: FeaturedCardOptions): string => {
  const { featured, version, palette, id, logo } = options;

  const width   = CARD.wideWidth;
  const inset   = CARD.inset;
  const lines   = wrapText({ text: featured.description, fontSize: LAYOUT.descSize, maxWidth: LAYOUT.descWidth });
  const h       = Math.max(176, (lines.length - 1) * LAYOUT.lineHeight + LAYOUT.descSize + 72, headerHeight(LAYOUT.logoSize) + 12 + 64);
  const mid     = h / 2;
  const descTop = mid - ((lines.length - 1) * LAYOUT.lineHeight) / 2 + LAYOUT.descSize * 0.35;
  const headTop = mid - headerHeight(LAYOUT.logoSize) / 2 + 4;
  const stroke  = palette.frame;

  const body = joinGroups([
    [
      cardFrame({ id, palette, width, height: h }),
      line({ x1: LAYOUT.divider1 + 0.5, y1: inset, x2: LAYOUT.divider1 + 0.5, y2: h - inset, stroke }),
      line({ x1: LAYOUT.divider2 + 0.5, y1: inset, x2: LAYOUT.divider2 + 0.5, y2: h - inset, stroke }),
    ],
    [featuredHeader({ featured, palette, logo, x: 28, top: headTop, logoSize: LAYOUT.logoSize, nameSize: 28 })],
    [textLines({ lines, x: LAYOUT.descX, y: descTop, size: LAYOUT.descSize, lineHeight: LAYOUT.lineHeight, fill: palette.muted })],
    [
      stat({ palette, x: LAYOUT.statsX, y: mid - 26, name: "PLATFORM", value: featured.platform, size: 18 }),
      stat({ palette, x: LAYOUT.statsX, y: mid + 22, name: "VERSION", value: `v${version}`, size: 18 }),
    ],
  ]);

  return svgDocument({ width, height: h, title: featured.name, label: featuredLabel(featured, version), body, fontFamily: CARD_FONT });
};
