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
  pad        : 28,
  descSize   : 15,
  lineHeight : 23,
  logoSize   : 52,
  headTop    : 46,
};

export const featuredCardCompact = (options: FeaturedCardOptions): string => {
  const { featured, version, palette, id, logo } = options;

  const width    = CARD.compactWidth;
  const inset    = CARD.inset;
  const pad      = LAYOUT.pad;
  const lines    = wrapText({ text: featured.description, fontSize: LAYOUT.descSize, maxWidth: width - pad * 2 });
  const descTop  = LAYOUT.headTop + headerHeight(LAYOUT.logoSize) + 34;
  const dividerY = descTop + (lines.length - 1) * LAYOUT.lineHeight + 30;
  const h        = dividerY + 82;
  const labelY   = dividerY + 28;
  // Leaves room for "Windows 10/11" in the first column.
  const column2  = width / 2 + 40;
  const stroke   = palette.frame;

  const body = joinGroups([
    [
      cardFrame({ id, palette, width, height: h }),
      line({ x1: inset, y1: dividerY + 0.5, x2: width - inset, y2: dividerY + 0.5, stroke }),
    ],
    [featuredHeader({ featured, palette, logo, x: pad, top: LAYOUT.headTop, logoSize: LAYOUT.logoSize, nameSize: 26 })],
    [textLines({ lines, x: pad, y: descTop, size: LAYOUT.descSize, lineHeight: LAYOUT.lineHeight, fill: palette.muted })],
    [
      stat({ palette, x: pad, y: labelY, name: "PLATFORM", value: featured.platform, size: 18 }),
      line({ x1: column2 - 18.5, y1: dividerY + 18, x2: column2 - 18.5, y2: h - inset - 18, stroke }),
      stat({ palette, x: column2, y: labelY, name: "VERSION", value: `v${version}`, size: 18 }),
    ],
  ]);

  return svgDocument({ width, height: h, title: featured.name, label: featuredLabel(featured, version), body, fontFamily: CARD_FONT });
};
