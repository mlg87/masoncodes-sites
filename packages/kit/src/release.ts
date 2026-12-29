export interface Release {
  // The tag without its prefix: "1.2.0" for "v1.2.0" or "menubar-v1.2.0".
  version: string;
  tag: string;
  // The matching asset when the lookup names one; the release's page otherwise.
  downloadUrl: string;
}

interface ReleaseResponse {
  tag_name: string;
  html_url: string;
  assets: { name: string; browser_download_url: string }[];
}

export function pickRelease(apiResponse: unknown, asset?: RegExp): Release {
  const { tag_name, html_url, assets } = apiResponse as ReleaseResponse;
  let downloadUrl = html_url;
  if (asset) {
    const match = assets.find(({ name }) => asset.test(name));
    if (!match) {
      throw new Error(`No asset matching ${asset} in release ${tag_name}`);
    }
    downloadUrl = match.browser_download_url;
  }
  return { version: tag_name.replace(/^\D*/, ""), tag: tag_name, downloadUrl };
}

export async function fetchLatestRelease(repo: string, asset?: RegExp): Promise<Release> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  // CI passes its token so builds share the authenticated rate limit, not the runner IP's.
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
  if (response.status !== 200) {
    throw new Error(`GitHub ${repo} releases/latest returned ${response.status}`);
  }
  return pickRelease(await response.json(), asset);
}
