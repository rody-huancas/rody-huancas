import { getJson, packagePath } from "@/services/http";

export const fetchMonthlyDownloads = async (name: string): Promise<number | null> => {
  try {
    const data  = await getJson(`https://api.npmjs.org/downloads/point/last-month/${packagePath(name)}`);
    const count = (data as { downloads?: unknown }).downloads;

    if (typeof count !== "number" || !Number.isFinite(count)) {
      throw new Error(`unexpected downloads: ${String(count)}`);
    }
    return count;
  } catch (error) {
    console.warn(`! ${name}: no downloads from npm (${error})`);
    return null;
  }
};
