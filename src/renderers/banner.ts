import { bannerLabel, bannerName, bannerSubtitle } from "@/config/typography";
import { capHeight, measureText } from "@/fonts/text-path";
import { bannerBackground } from "@/svg/banner-background";
import { joinLines, svgDocument } from "@/svg/document";
import { dashLabel } from "@/svg/label";
import { filledText, outlinedText } from "@/svg/outfit-text";
import type { Banner } from "@/types/banner";
import type { Mode, Palette } from "@/types/theme";

interface BannerOptions {
  banner  : Banner;
  palette : Palette;
  mode    : Mode;
}

const WIDTH  = 1280;
const HEIGHT = 320;
const CELL   = 40;

export const bannerWide = (options: BannerOptions): string => {
  const { banner, palette, mode } = options;

  const x        = CELL * 2 + 8;
  const labelCap = capHeight(bannerLabel);
  const nameCap  = capHeight(bannerName);
  const subCap   = capHeight(bannerSubtitle);
  const block    = labelCap + 30 + nameCap + 32 + subCap;
  const top      = HEIGHT / 2 - block / 2;
  const labelY   = top + labelCap;
  const nameY    = labelY + 30 + nameCap;
  const subY     = nameY + 32 + subCap;
  const space    = measureText("R R", bannerName) - measureText("RR", bannerName);
  const lastX    = x + measureText(banner.first, bannerName) + space;

  if (lastX + measureText(banner.last, bannerName) > WIDTH - CELL - 24) throw new Error("banner name too wide");

  const body = joinLines([
    bannerBackground({ id: `banner-${mode}`, palette, width: WIDTH, height: HEIGHT, cell: CELL }),
    dashLabel({ palette, text: banner.role, x, baseline: labelY, style: bannerLabel }),
    outlinedText({ text: banner.first, x, y: nameY, style: bannerName, stroke: palette.text, strokeWidth: 2.5 }),
    outlinedText({ text: banner.last, x: lastX, y: nameY, style: bannerName, stroke: palette.accent, strokeWidth: 2.5 }),
    filledText({ text: banner.subtitle, x, y: subY, style: bannerSubtitle, fill: palette.muted }),
  ]);

  return svgDocument({ width: WIDTH, height: HEIGHT, title: banner.title, label: banner.label, body });
};
