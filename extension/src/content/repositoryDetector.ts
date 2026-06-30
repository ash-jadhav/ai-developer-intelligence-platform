import type { RepoInfo } from "../utils/types";

export function detectCurrentRepository(): RepoInfo {
  const url = window.location.href;
  const defaultResult: RepoInfo = {
    owner: "",
    name: "",
    url,
    isRepo: false,
  };

  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes("github.com")) return defaultResult;

    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length >= 2) {
      return {
        owner: parts[0],
        name: parts[1],
        url,
        isRepo: true,
      };
    }
  } catch {
    return defaultResult;
  }

  return defaultResult;
}
