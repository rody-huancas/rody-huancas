import { headingLabel } from "@/config/typography";
import { capHeight } from "@/fonts/text-path";
import { svgDocument } from "@/svg/document";
import { dashLabel, labelWidth } from "@/svg/label";
import type { Palette } from "@/types/theme";

const HEIGHT = 32;

export const sectionHeading = (label: string, palette: Palette): string => {
  const width    = Math.ceil(labelWidth(label, headingLabel)) + 2;
  const baseline = HEIGHT / 2 + capHeight(headingLabel) / 2;
  const body     = dashLabel({ palette, text: label, x: 0, baseline, style: headingLabel });

  return svgDocument({ width, height: HEIGHT, title: label, label, body });
};
