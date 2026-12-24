import { ArrowRight, ArrowUpRight, Box, Clock, Cpu, Download, Smartphone } from 'lucide-react';
import { type PageRoute, SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onNavigate: (page: PageRoute) => void;
}

export function Hero({ onNavigate }: HeroProps) {

  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-[var(--c120B16)] pb-24 pt-24 sm:pb-28 sm:pt-28 lg:pb-36 lg:pt-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left-Aligned Editorial Hero Column */}
          <div className="flex flex-col items-start text-left lg:col-span-6">
            {/* Stacked metadata lines matching clean mobile hierarchy */}
            <div
              className="hero-enter flex flex-col gap-1.5 text-xs font-medium text-[var(--cB9A3B5)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1 sm:text-sm"
              style={{ animationDelay: '40ms' }}
            >
              <span className="inline-flex items-center gap-2 text-[var(--cF9F0F4)]/90">
                <Box className="h-4 w-4 shrink-0 text-[#FFC978]" strokeWidth={1.8} />
                <span>Minecraft: Java Edition</span>
              </span>
              <span aria-hidden="true" className="hidden text-[var(--cB9A3B5)]/45 sm:inline">
                ·
              </span>
              <span className="inline-flex items-center gap-2">
                <Cpu className="h-4 w-4 shrink-0 text-[var(--cFFA8C8)]" strokeWidth={1.8} />
                <span>
                  Powered by <span className="text-[var(--cF9F0F4)] underline decoration-[var(--cF26C9C)]/60 underline-offset-4">Rust</span>
                </span>
              </span>
            </div>

            {/* Bold Left-Aligned Headline */}
            <h1
              className="hero-enter mt-5 text-[clamp(2.25rem,8vw,4.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--cF9F0F4)] sm:mt-6"
              style={{ animationDelay: '110ms' }}
            >
              Minecraft Java for PC,{' '}
              <span className="animate-sakura-text bg-gradient-to-r from-[var(--cFFA8C8)] via-[#FFC978] to-[var(--cF26C9C)] bg-clip-text text-transparent">
                Now On Android!
              </span>
            </h1>

            {/* Official Description */}
            <p
              className="hero-enter mt-5 max-w-xl text-base leading-[1.6] text-[var(--cB9A3B5)] sm:mt-6 sm:text-[17px]"
              style={{ animationDelay: '180ms' }}
            >
              {SITE_CONFIG.description}
            </p>

            {/* Full-width stacked buttons on mobile, crisp side-by-side on sm+/desktop */}
            <div
              className="hero-enter mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5"
              style={{ animationDelay: '260ms' }}
            >
                <button
                  type="button"
                  onClick={() => onNavigate('download')}
                  className="sakura-btn-sheen inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[var(--cF26C9C)] px-6 text-[15px] font-semibold text-[var(--c120B16)] shadow-[0_8px_32px_rgba(var(--rF26C9C),0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] sm:min-h-[48px] sm:w-auto sm:text-sm"
                >
                  <Download className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                  <span>Download Rustium</span>
                </button>

              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border border-[var(--cFFC0D8)]/16 bg-[var(--c1C1224)]/92 px-6 text-[15px] font-semibold text-[var(--cF9F0F4)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--cFFA8C8)]/45 hover:bg-[var(--c25162E)] active:scale-[0.98] sm:min-h-[48px] sm:w-auto sm:text-sm"
              >
                <span>Explore Rustium</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--cFFA8C8)]" strokeWidth={2} />
              </button>
            </div>

            {/* Quiet aligned platform & release details */}
            <div
              className="hero-enter mt-6 flex flex-col gap-2 text-xs text-[var(--cB9A3B5)] sm:text-sm"
              style={{ animationDelay: '320ms' }}
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-medium text-[var(--cF9F0F4)]/85">
                <span className="inline-flex items-center gap-1.5">
                  <Smartphone className="h-3.5 w-3.5 text-[var(--cFFA8C8)]" strokeWidth={1.8} />
                  <span>Android</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-[#FFC978]" strokeWidth={1.8} />
                  <span>ARM64 · ARMv7 · x86 · x86_64</span>
                </span>
              </div>
              <p className="text-xs text-[var(--cB9A3B5)]">
                {SITE_CONFIG.tagline}{' '}
                <span aria-hidden="true" className="mx-1 text-[var(--cB9A3B5)]/45">·</span>
                <span>
                  {SITE_CONFIG.release.available
                    ? SITE_CONFIG.release.version
                      ? `APK ${SITE_CONFIG.release.version}`
                      : 'APKs available on GitHub'
                    : 'APKs on GitHub'}
                </span>
              </p>
            </div>

            {/* Aligned status / source horizontal card strip */}
            <div
              className="hero-enter mt-6 flex w-full max-w-lg items-center justify-between gap-4 rounded-xl border border-[var(--cFFC0D8)]/14 bg-[var(--c1A1021)]/82 px-4 py-3 backdrop-blur-md"
              style={{ animationDelay: '380ms' }}
            >
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--cB9A3B5)]">
                  <Clock className="h-3 w-3 text-[#FFC978]" strokeWidth={1.8} />
                  <span>Source & Progress</span>
                </p>
                <p className="mt-0.5 truncate font-mono text-xs text-[var(--cF9F0F4)] sm:text-[13px]">
                  github.com/ayumadeit/Rustium
                </p>
              </div>
              <a
                href={SITE_CONFIG.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--cFFC0D8)]/18 bg-[var(--c25162E)] px-3.5 text-xs font-semibold text-[var(--cF9F0F4)] transition-colors duration-200 hover:border-[var(--cFFA8C8)]/45 hover:text-[var(--cFFA8C8)] active:scale-[0.97]"
              >
                <span>Open</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
              </a>
            </div>
          </div>

          {/* Right / Lower Framed Twilight Sunset Card floating above the horizon */}
          <div
            className="relative w-full lg:col-span-6"
          >
            <div
              className="relative"
            >
              <div className="relative aspect-[1522/730]">
                <SafeImage
                  src={SITE_CONFIG.assets.heroSunset}
                  alt="Rustium title screen on an Android phone"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  fallbackLabel="Rustium Preview"
                  imgClassName="h-full w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
                />
              </div>

              {/* Clean bottom strip inside hero card aligning with mobile card rhythm */}
              <div className="flex items-center justify-between gap-3 px-2.5 pb-1 pt-3 text-xs text-[var(--cB9A3B5)]">
                <span className="truncate font-medium text-[var(--cF9F0F4)]/85">
                  Rustium Preview
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--cFFA8C8)] transition-colors duration-200 hover:text-[#FFC978]"
                >
                  <span>See all shots</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
