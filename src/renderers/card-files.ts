import { ASSETS } from "@/config/paths";
import { palettes } from "@/config/theme";
import { featuredCard } from "@/renderers/featured-card";
import { featuredCardCompact } from "@/renderers/featured-card-compact";
import { libraryCard } from "@/renderers/library-card";
import { libraryCardCompact } from "@/renderers/library-card-compact";
import type { PackageStats } from "@/types/card";
import type { Featured } from "@/types/featured";
import type { OutputFile } from "@/types/file";
import type { Project } from "@/types/project";
import type { Layout } from "@/types/theme";
import { variantFiles } from "@/utils/variant-files";

interface LibraryFilesOptions {
  project : Project;
  stats   : PackageStats;
  heights : Record<Layout, number>;
}

interface FeaturedFilesOptions {
  featured : Featured;
  version  : string;
  logo     : string;
}

export const libraryCardFiles = (options: LibraryFilesOptions): OutputFile[] => {
  const { project, stats, heights } = options;

  return variantFiles({
    dir    : ASSETS.cards,
    slug   : project.npm,
    render : (layout, mode) => {
      const card = layout === "wide" ? libraryCard : libraryCardCompact;
      return card({ project, stats, palette: palettes[mode], id: `${project.npm}-${layout}-${mode}`, height: heights[layout] });
    },
  });
};

export const featuredCardFiles = (options: FeaturedFilesOptions): OutputFile[] => {
  const { featured, version, logo } = options;

  return variantFiles({
    dir    : ASSETS.cards,
    slug   : featured.slug,
    render : (layout, mode) => {
      const card = layout === "wide" ? featuredCard : featuredCardCompact;
      return card({ featured, version, palette: palettes[mode], id: `${featured.slug}-${layout}-${mode}`, logo });
    },
  });
};
