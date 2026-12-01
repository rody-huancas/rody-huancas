import { modes } from "@/config/theme";
import type { OutputFile } from "@/types/file";
import type { Layout, Mode } from "@/types/theme";

interface VariantOptions {
  dir    : string;
  slug   : string;
  render : (layout: Layout, mode: Mode) => string;
}

const layouts: Layout[] = ["wide", "compact"];

export const variantPath = (dir: string, slug: string) => (layout: Layout, mode: Mode): string =>
  layout === "wide" ? `${dir}/${slug}-${mode}.svg` : `${dir}/${slug}-mobile-${mode}.svg`;

export const variantPaths = (dir: string, slug: string): string[] => {
  const path = variantPath(dir, slug);
  return layouts.flatMap((layout) => modes.map((mode) => path(layout, mode)));
};

export const variantFiles = (options: VariantOptions): OutputFile[] => {
  const { dir, slug, render } = options;
  const path = variantPath(dir, slug);

  return layouts.flatMap((layout) =>
    modes.map((mode) => ({ path: path(layout, mode), content: render(layout, mode) })),
  );
};
