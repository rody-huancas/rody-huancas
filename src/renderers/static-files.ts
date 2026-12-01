import { ASSETS } from "@/config/paths";
import { modes, palettes } from "@/config/theme";
import { banner, headings, icons, jobs, links } from "@/data";
import { bannerWide } from "@/renderers/banner";
import { bannerMobile } from "@/renderers/banner-mobile";
import { linkButton } from "@/renderers/link-button";
import { sectionHeading } from "@/renderers/section-heading";
import { workRow } from "@/renderers/work-row";
import { workRowMobile } from "@/renderers/work-row-mobile";
import type { OutputFile } from "@/types/file";
import { variantFiles } from "@/utils/variant-files";

const bannerFiles = (): OutputFile[] =>
  variantFiles({
    dir    : ASSETS.banner,
    slug   : "banner",
    render : (layout, mode) => (layout === "wide" ? bannerWide : bannerMobile)({ banner, palette: palettes[mode], mode }),
  });

const linkFiles = (): OutputFile[] =>
  modes.flatMap((mode) =>
    links.map((link) => ({
      path    : `${ASSETS.links}/${link.file}-${mode}.svg`,
      content : linkButton({ label: link.text, shape: icons[link.icon], palette: palettes[mode] }),
    })),
  );

const headingFiles = (): OutputFile[] =>
  modes.flatMap((mode) =>
    headings.map((heading) => ({
      path    : `${ASSETS.headings}/${heading.slug}-${mode}.svg`,
      content : sectionHeading(heading.text, palettes[mode]),
    })),
  );

const workFiles = (): OutputFile[] =>
  jobs.flatMap((job, index) =>
    variantFiles({
      dir    : ASSETS.work,
      slug   : job.slug,
      render : (layout, mode) => {
        const row = layout === "wide" ? workRow : workRowMobile;
        return row({ job, palette: palettes[mode], first: index === 0, last: index === jobs.length - 1 });
      },
    }),
  );

export const staticFiles = (): OutputFile[] => [...bannerFiles(), ...linkFiles(), ...headingFiles(), ...workFiles()];
