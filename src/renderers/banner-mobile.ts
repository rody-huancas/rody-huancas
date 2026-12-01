import { bannerLabel, bannerName, bannerSubtitle } from "@/config/typography";
import { capHeight, measureText } from "@/fonts/text-path";
import { bannerBackground } from "@/svg/banner-background";
import { joinLines, svgDocument } from "@/svg/document";
import { dashLabel } from "@/svg/label";
import { filledText, outlinedText } from "@/svg/outfit-text";
import type { Banner } from "@/types/banner";
import type { TextStyle } from "@/types/font";
import type { Mode, Palette } from "@/types/theme";

interface BannerOptions {
  banner  : Banner;
  palette : Palette;
  mode    : Mode;
}

const WIDTH = 640;
const CELL  = 32;

// Drawn at 640 wide so that on a 390 px phone the small lines stay around 10-11 px.
export const bannerMobile = (options: BannerOptions): string => {
  const { banner, palette, mode } = options;

  const x        = CELL + 32;
  const label    : TextStyle = { ...bannerLabel, size: 21 };
  const subtitle : TextStyle = { ...bannerSubtitle, size: 23 };
  const maxNameW = WIDTH - x - CELL - 32;
  const nameSize = Math.min(120, Math.floor((120 * maxNameW) / measureText(banner.last, { ...bannerName, size: 120 })));
  const name     : TextStyle = { ...bannerName, size: nameSize };

  const labelCap = capHeight(label);
  const nameCap  = capHeight(name);
  const subCap   = capHeight(subtitle);
  const lineGap  = Math.round(name.size * 0.16);
  const block    = labelCap + 30 + nameCap + lineGap + nameCap + 32 + subCap;
  const height   = Math.ceil((block + CELL * 2 + 64) / CELL) * CELL;
  const top      = height / 2 - block / 2;
  const labelY   = top + labelCap;
  const firstY   = labelY + 30 + nameCap;
  const lastY    = firstY + lineGap + nameCap;
  const subY     = lastY + 32 + subCap;

  const body = joinLines([
    bannerBackground({ id: `banner-m-${mode}`, palette, width: WIDTH, height, cell: CELL }),
    dashLabel({ palette, text: banner.role, x, baseline: labelY, style: label }),
    outlinedText({ text: banner.first, x, y: firstY, style: name, stroke: palette.text, strokeWidth: 3 }),
    outlinedText({ text: banner.last, x, y: lastY, style: name, stroke: palette.accent, strokeWidth: 3 }),
    filledText({ text: banner.subtitle, x, y: subY, style: subtitle, fill: palette.muted }),
  ]);

  return svgDocument({ width: WIDTH, height, title: banner.title, label: banner.label, body });
};
