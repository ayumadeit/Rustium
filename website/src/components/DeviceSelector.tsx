import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Download, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

type ArchId = 'arm64' | 'armv7' | 'x86' | 'x86_64';

interface AssetInfo {
  name: string;
  size: number;
  url: string;
}

interface ReleasePayload {
  version: string;
  name: string;
  publishedAt: string | null;
  notesUrl: string;
  assets: Partial<Record<ArchId, AssetInfo>>;
}

// Direct v1.0.0 fallback URLs used when /api/releases is unavailable (e.g. local Vite dev server).
const FALLBACK_ASSETS: Record<ArchId, AssetInfo> = {
  arm64: {
    name: 'rustium-android-arm64-v8a.apk',
    size: 40072098,
    url: 'https://github.com/ayumadeit/Rustium/releases/download/v1.0.0/rustium-android-arm64-v8a.apk',
  },
  armv7: {
    name: 'rustium-android-armeabi-v7a.apk',
    size: 34851404,
    url: 'https://github.com/ayumadeit/Rustium/releases/download/v1.0.0/rustium-android-armeabi-v7a.apk',
  },
  x86: {
    name: 'rustium-android-x86.apk',
    size: 41075924,
    url: 'https://github.com/ayumadeit/Rustium/releases/download/v1.0.0/rustium-android-x86.apk',
  },
  x86_64: {
    name: 'rustium-android-x86_64.apk',
    size: 43421679,
    url: 'https://github.com/ayumadeit/Rustium/releases/download/v1.0.0/rustium-android-x86_64.apk',
  },
};

const PICK: Record<ArchId, string> = {
  arm64: 'Choose this for most phones and tablets from recent years. If you are unsure, check your chip first.',
  armv7: 'Choose this for older or entry-level phones that run a 32-bit version of Android.',
  x86: 'Choose this for 32-bit Intel devices and x86 emulators.',
  x86_64: 'Choose this for 64-bit Intel or AMD devices, such as some Chromebooks and PC emulators.',
};

const STEPS = [
  ['Check your processor type', 'Use a device info app like CPU-Z to check your supported ABI, or simply search Google for your phone model’s processor/ABI before picking an APK.'],
  ['Download the APK', 'Pick the matching chip tab above — your build downloads directly from the official GitHub release.'],
  ['Allow & install', 'Open the APK file. If Android asks, allow your browser or file manager to install unknown apps, then install the Rustium launcher.'],
  ['Download Java Edition & play', 'After installing the Rustium launcher, you’ll be redirected to the Horizon platform to download Minecraft: Java Edition. Once it finishes, launch it and play!'],
];

const card = 'rounded-2xl border border-[var(--cFFC0D8)]/15 bg-[var(--c1A1021)]/90 p-6';

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function detectArchFromUA(uaRaw: string): ArchId {
  const ua = uaRaw.toLowerCase();
  if (ua.includes('arm64') || ua.includes('aarch64')) return 'arm64';
  if (ua.includes('armv7') || ua.includes('armeabi-v7a')) return 'armv7';
  if (ua.includes('x86_64') || ua.includes('amd64')) return 'x86_64';
  if (ua.includes('i686') || ua.includes('i386') || ua.includes('x86')) return 'x86';
  return 'arm64';
}

async function detectDeviceArch(): Promise<ArchId> {
  try {
    const nav = navigator as Navigator & {
      userAgentData?: {
        getHighEntropyValues?: (hints: string[]) => Promise<{
          architecture?: string;
          bitness?: string;
        }>;
      };
    };
    const hints = await nav.userAgentData?.getHighEntropyValues?.(['architecture', 'bitness']);
    const arch = hints?.architecture?.toLowerCase() ?? '';
    const bitness = hints?.bitness?.toLowerCase() ?? '';
    if (arch.includes('arm')) {
      return bitness === '32' ? 'armv7' : 'arm64';
    }
    if (arch.includes('x86')) {
      return bitness === '32' ? 'x86' : 'x86_64';
    }
  } catch {
    // Fall back to user-agent string parsing.
  }
  return detectArchFromUA(navigator.userAgent);
}

export function DeviceSelector() {
  const [id, setId] = useState<ArchId>('arm64');
  const [detectedArch, setDetectedArch] = useState<ArchId>('arm64');
  const [release, setRelease] = useState<ReleasePayload>({
    version: SITE_CONFIG.release.version ?? 'v1.0.0',
    name: `Rustium ${SITE_CONFIG.release.version ?? 'v1.0.0'}`,
    publishedAt: null,
    notesUrl: SITE_CONFIG.release.notesUrl ?? `${SITE_CONFIG.links.github}/releases`,
    assets: FALLBACK_ASSETS,
  });
  const [apiAvailable, setApiAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    detectDeviceArch().then((arch) => {
      if (!active) return;
      setDetectedArch(arch);
      setId(arch);
    });

    fetch('/api/releases')
      .then(async (res) => {
        if (!res.ok) return;
        const contentType = res.headers.get('content-type') ?? '';
        if (!contentType.includes('application/json')) return;
        const data = (await res.json()) as ReleasePayload;
        if (active && data?.assets && Object.keys(data.assets).length > 0) {
          setRelease(data);
          setApiAvailable(true);
        }
      })
      .catch(() => {
        // Fallback assets stay active locally.
      });

    return () => {
      active = false;
    };
  }, []);

  const architectures = SITE_CONFIG.architectures;
  const archIndex = Math.max(0, architectures.findIndex((a) => a.id === id));
  const arch = architectures[archIndex] ?? architectures[0];
  const currentArchId = arch.id as ArchId;
  const currentAsset = release.assets[currentArchId] ?? FALLBACK_ASSETS[currentArchId];

  const downloadHref = apiAvailable
    ? `/api/download?arch=${currentArchId}`
    : currentAsset.url;

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % architectures.length
        : (idx - 1 + architectures.length) % architectures.length;
    setId(architectures[nextIdx].id as ArchId);
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cF26C9C)]/35 bg-[var(--cF26C9C)]/12 px-3 py-1 font-mono text-xs font-medium text-[var(--cFFA8C8)]">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
          <span>Latest release · {release.version}</span>
        </span>
        {detectedArch === currentArchId && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cFFC0D8)]/20 bg-[var(--c1A1021)]/90 px-3 py-1 text-xs font-medium text-[#FFC978]">
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Matched to your device ({arch.code})</span>
          </span>
        )}
      </div>

      <h1 className="mt-4 text-4xl font-bold text-[var(--cF9F0F4)] sm:text-5xl">Select your version</h1>
      <p className="mt-3 text-[var(--cB9A3B5)]">
        We auto-selected the best match for your device, or pick another chip below to start downloading immediately.
      </p>

      <div role="tablist" aria-label="Device chip" className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {architectures.map((a, idx) => {
          const isSelected = a.id === id;
          const isDetected = a.id === detectedArch;
          return (
            <button
              key={a.id}
              id={`arch-tab-${a.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`arch-panel-${a.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setId(a.id as ArchId)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`min-h-[52px] rounded-xl border font-mono text-sm font-semibold transition-all duration-200 ${
                isSelected
                  ? 'border-transparent bg-[var(--cF26C9C)] text-[var(--c120B16)]'
                  : 'border-[var(--cFFC0D8)]/20 bg-[var(--c1A1021)]/90 text-[var(--cF9F0F4)] hover:border-[var(--cFFA8C8)]/45 hover:bg-[var(--c25162E)]'
              }`}
            >
              <span>{a.code}</span>
              {isDetected && (
                <span className={`ml-1.5 text-[10px] font-sans font-medium ${isSelected ? 'text-[var(--c120B16)]/75' : 'text-[#FFC978]'}`}>
                  • Auto
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        id={`arch-panel-${arch.id}`}
        role="tabpanel"
        aria-labelledby={`arch-tab-${arch.id}`}
        className={`${card} mt-3`}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[var(--cF9F0F4)]">{arch.name}</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--cB9A3B5)]">
              {PICK[currentArchId]}
            </p>
            <p className="mt-3 font-mono text-xs text-[var(--cB9A3B5)]/85">
              {currentAsset.name}
              {currentAsset.size > 0 && ` · ${formatBytes(currentAsset.size)}`}
              {release.publishedAt && ` · ${new Date(release.publishedAt).toLocaleDateString()}`}
            </p>
          </div>
          <span className="shrink-0 font-mono text-xs font-medium text-[var(--cFFA8C8)]">
            {release.version}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={downloadHref}
            className="sakura-btn-sheen inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[var(--cF26C9C)] px-6 text-sm font-semibold text-[var(--c120B16)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98]"
          >
            <Download className="h-4 w-4" />
            <span>
              Download {arch.code} APK
              {currentAsset.size > 0 ? ` (${formatBytes(currentAsset.size)})` : ''}
            </span>
          </a>
          <a
            href={release.notesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-1.5 rounded-xl border border-[var(--cFFC0D8)]/20 bg-[var(--c25162E)]/70 px-5 text-sm font-semibold text-[var(--cF9F0F4)] transition-colors duration-200 hover:border-[var(--cFFA8C8)]/45"
          >
            <span>Release notes</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--cB9A3B5)]" />
          </a>
        </div>
      </div>

      <h2 className="mt-14 text-2xl font-bold text-[var(--cF9F0F4)]">How to install</h2>
      <ol className="mt-5 grid gap-3 sm:grid-cols-2">
        {STEPS.map(([title, body], i) => (
          <li key={title} className={card}>
            <h3 className="font-semibold text-[var(--cF9F0F4)]">{i + 1}. {title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--cB9A3B5)]">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
