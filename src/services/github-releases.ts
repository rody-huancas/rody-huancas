import { getJson } from "@/services/http";

export const fetchLatestRelease = async (repo: string): Promise<string | null> => {
  try {
    const token = process.env.GITHUB_TOKEN;
    const data  = await getJson(`https://api.github.com/repos/${repo}/releases/latest`, {
      accept : "application/vnd.github+json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    });
    const tag   = (data as { tag_name?: unknown }).tag_name;

    if (typeof tag !== "string" || !/^v?\d+\.\d+\.\d+/.test(tag)) {
      throw new Error(`unexpected release tag: ${String(tag)}`);
    }
    return tag.replace(/^v/, "");
  } catch (error) {
    console.warn(`! ${repo}: no release from GitHub (${error})`);
    return null;
  }
};
