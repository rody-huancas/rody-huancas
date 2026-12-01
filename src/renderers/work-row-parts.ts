import { joinLines } from "@/svg/document";
import { line } from "@/svg/divider";
import { text } from "@/svg/text";
import type { Palette } from "@/types/theme";
import type { Job } from "@/types/work";

interface LeftBlockOptions {
  job     : Job;
  palette : Palette;
  nameY   : number;
}

interface LeftBlock {
  markup : string;
  below  : number;
}

export interface WorkRowOptions {
  job     : Job;
  palette : Palette;
  first   : boolean;
  last    : boolean;
}

export const LINE_GAP = 22;
export const PAD_Y    = 20;
// The README stacks rows with <br>, which leaves 6 px under each image; taken off the top padding.
export const STACK_GAP = 6;

const domain = (href: string): string => new URL(href).hostname.replace(/^www\./, "");

export const rowLabel = (job: Job): string => `${job.name}, ${job.meta}: ${job.description}`;

export const rowTop = (first: boolean): number => (first ? 0 : PAD_Y - STACK_GAP) + 13;

export const rowRule = (height: number, width: number, palette: Palette): string =>
  line({ x1: 0, y1: height - 0.5, x2: width, y2: height - 0.5, stroke: palette.frame });

export const leftBlock = (options: LeftBlockOptions): LeftBlock => {
  const { job, palette, nameY } = options;

  const parts = [
    text({ x: 0, y: nameY, size: 17, weight: 700, fill: palette.text, value: job.name }),
    text({ x: 0, y: nameY + LINE_GAP, size: 13, fill: palette.muted, value: job.meta }),
  ];

  if (job.href) {
    parts.push(text({ x: 0, y: nameY + LINE_GAP * 2, size: 13, fill: palette.link, value: `${domain(job.href)} ↗` }));
  }

  return { markup: joinLines(parts), below: LINE_GAP + 3 + (job.href ? LINE_GAP : 0) };
};
