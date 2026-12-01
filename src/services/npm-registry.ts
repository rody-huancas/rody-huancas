import { getJson, packagePath } from "@/services/http";

export const fetchLatestVersion = async (name: string): Promise<string | null> => {
  try {
    const data    = await getJson(`https://registry.npmjs.org/${packagePath(name)}/latest`);
    const version = (data as { version?: unknown }).version;

    if (typeof version !== "string" || !/^\d+\.\d+\.\d+/.test(version)) {
      throw new Error(`unexpected version: ${String(version)}`);
    }
    return version;
  } catch (error) {
    console.warn(`! ${name}: no version from npm (${error})`);
    return null;
  }
};
