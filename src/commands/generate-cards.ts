import { ASSETS } from "@/config/paths";
import { featured, projects } from "@/data";
import { featuredCardFiles, libraryCardFiles } from "@/renderers/card-files";
import { cardHeights } from "@/renderers/library-card-layout";
import { fetchLatestRelease } from "@/services/github-releases";
import { fetchPackageStats } from "@/services/package-stats";
import type { OutputFile } from "@/types/file";
import { pngDataUri } from "@/utils/data-uri";
import { variantPaths } from "@/utils/variant-files";
import { fileExists, writeIfChanged } from "@/utils/write-file";

const writeAll = (files: OutputFile[]): boolean => files.map(writeIfChanged).some(Boolean);

const updateLibraries = async (): Promise<void> => {
  const heights = cardHeights(projects);
  const results = await Promise.all(projects.map((project) => fetchPackageStats(project.npm)));

  results.forEach((stats, index) => {
    const project = projects[index];
    if (!stats) return console.warn(`! ${project.npm}: kept the existing cards`);

    const changed = writeAll(libraryCardFiles({ project, stats, heights }));
    console.log(`${changed ? "updated" : "same   "} ${project.npm}  v${stats.version}  ${stats.monthlyDownloads}/month`);
  });
};

const updateFeatured = async (): Promise<void> => {
  const release = await fetchLatestRelease(featured.repo);

  if (!release && variantPaths(ASSETS.cards, featured.slug).every(fileExists)) {
    return console.warn(`! ${featured.slug}: kept the existing cards`);
  }

  const version = release ?? featured.fallbackVersion;
  const changed = writeAll(featuredCardFiles({ featured, version, logo: pngDataUri(featured.logo) }));
  console.log(`${changed ? "updated" : "same   "} ${featured.slug}  v${version}`);
};

const main = async (): Promise<void> => {
  await updateLibraries();
  await updateFeatured();
};

main().catch((error) => console.warn("Card generation stopped:", error));
