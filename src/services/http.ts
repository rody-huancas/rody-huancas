import { REQUEST_TIMEOUT_MS } from "@/config/limits";

export const getJson = async (url: string, headers: Record<string, string> = {}): Promise<unknown> => {
  const response = await fetch(url, {
    headers : { accept: "application/json", "user-agent": "profile-cards", ...headers },
    signal  : AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) throw new Error(`${response.status} ${response.statusText} for ${url}`);
  return response.json();
};

export const packagePath = (name: string): string => encodeURIComponent(name).replace("%40", "@");
