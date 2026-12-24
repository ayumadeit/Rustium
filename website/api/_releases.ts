export type ArchId = 'arm64' | 'armv7' | 'x86' | 'x86_64';

export interface ReleaseAssetInfo {
  name: string;
  size: number;
  url: string;
}

export interface ReleaseInfo {
  version: string;
  name: string;
  publishedAt: string | null;
  notesUrl: string;
  assets: Partial<Record<ArchId, ReleaseAssetInfo>>;
}

export const GITHUB_REPO = 'ayumadeit/Rustium';
export const RELEASES_PAGE_URL = `https://github.com/${GITHUB_REPO}/releases`;
export const LATEST_RELEASE_API = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;

// Fallback release data so downloads still work if GitHub API rate-limits.
export const FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v1.0.0',
  name: 'Rustium v1.0.0',
  publishedAt: null,
  notesUrl: `https://github.com/${GITHUB_REPO}/releases/tag/v1.0.0`,
  assets: {
    arm64: {
      name: 'rustium-android-arm64-v8a.apk',
      size: 40072098,
      url: `https://github.com/${GITHUB_REPO}/releases/download/v1.0.0/rustium-android-arm64-v8a.apk`,
    },
    armv7: {
      name: 'rustium-android-armeabi-v7a.apk',
      size: 34851404,
      url: `https://github.com/${GITHUB_REPO}/releases/download/v1.0.0/rustium-android-armeabi-v7a.apk`,
    },
    x86: {
      name: 'rustium-android-x86.apk',
      size: 41075924,
      url: `https://github.com/${GITHUB_REPO}/releases/download/v1.0.0/rustium-android-x86.apk`,
    },
    x86_64: {
      name: 'rustium-android-x86_64.apk',
      size: 43421679,
      url: `https://github.com/${GITHUB_REPO}/releases/download/v1.0.0/rustium-android-x86_64.apk`,
    },
  },
};

interface GitHubAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubRelease {
  tag_name?: string;
  name?: string;
  published_at?: string;
  html_url?: string;
  assets?: GitHubAsset[];
}

export function matchArchFromAssetName(name: string): ArchId | null {
  const lower = name.toLowerCase();
  if (!lower.endsWith('.apk')) return null;
  if (lower.includes('arm64') || lower.includes('aarch64')) return 'arm64';
  if (lower.includes('armeabi-v7a') || lower.includes('armv7') || lower.includes('arm-v7')) {
    return 'armv7';
  }
  if (lower.includes('x86_64') || lower.includes('amd64')) return 'x86_64';
  if (lower.includes('x86') || lower.includes('i686') || lower.includes('i386')) return 'x86';
  return null;
}

export function detectArchFromHeaders(headers: Record<string, string | string[] | undefined>): ArchId {
  const get = (key: string) => {
    const val = headers[key] ?? headers[key.toLowerCase()];
    return Array.isArray(val) ? val.join(' ') : (val ?? '');
  };

  const chArch = get('sec-ch-ua-arch').toLowerCase().replace(/"/g, '');
  const chBitness = get('sec-ch-ua-bitness').toLowerCase().replace(/"/g, '');
  const ua = get('user-agent').toLowerCase();

  if (chArch.includes('arm')) {
    return chBitness === '32' ? 'armv7' : 'arm64';
  }
  if (chArch.includes('x86')) {
    return chBitness === '32' ? 'x86' : 'x86_64';
  }

  if (ua.includes('arm64') || ua.includes('aarch64')) return 'arm64';
  if (ua.includes('armv7') || ua.includes('armeabi-v7a')) return 'armv7';
  if (ua.includes('x86_64') || ua.includes('amd64')) return 'x86_64';
  if (ua.includes('i686') || ua.includes('i386') || ua.includes('x86')) return 'x86';

  // Most modern Android devices run arm64-v8a.
  return 'arm64';
}

export async function fetchLatestRelease(): Promise<ReleaseInfo> {
  try {
    const res = await fetch(LATEST_RELEASE_API, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'rustium-vercel-backend',
      },
    });
    if (!res.ok) {
      return FALLBACK_RELEASE;
    }

    const data = (await res.json()) as GitHubRelease;
    const assets: Partial<Record<ArchId, ReleaseAssetInfo>> = {};

    for (const asset of data.assets ?? []) {
      const arch = matchArchFromAssetName(asset.name);
      if (arch && !assets[arch]) {
        assets[arch] = {
          name: asset.name,
          size: asset.size,
          url: asset.browser_download_url,
        };
      }
    }

    if (Object.keys(assets).length === 0) {
      return FALLBACK_RELEASE;
    }

    return {
      version: data.tag_name ?? FALLBACK_RELEASE.version,
      name: data.name ?? data.tag_name ?? FALLBACK_RELEASE.name,
      publishedAt: data.published_at ?? null,
      notesUrl: data.html_url ?? RELEASES_PAGE_URL,
      assets,
    };
  } catch {
    return FALLBACK_RELEASE;
  }
}
