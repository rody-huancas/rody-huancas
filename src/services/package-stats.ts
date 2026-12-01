import { fetchMonthlyDownloads } from "@/services/npm-downloads";
import { fetchLatestVersion } from "@/services/npm-registry";
import type { PackageStats } from "@/types/card";

export const fetchPackageStats = async (name: string): Promise<PackageStats | null> => {
  const [version, monthlyDownloads] = await Promise.all([fetchLatestVersion(name), fetchMonthlyDownloads(name)]);
  if (version === null || monthlyDownloads === null) return null;
  return { version, monthlyDownloads };
};
