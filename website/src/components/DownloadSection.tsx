import { ArrowUpRight, Clock, Download, Github } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { DitheredMagmaBackdrop } from './DitheredMagmaBackdrop';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function DownloadSection() {
  const { release } = SITE_CONFIG;

  return (
    <section
      id="download"
      className="relative overflow-hidden border-t border-[var(--cFFC0D8)]/10 bg-[var(--c1A1021)] py-20 sm:py-24 lg:py-28"
    >
      <DitheredMagmaBackdrop intensity="soft" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-[var(--cFFC0D8)]/16 bg-[var(--c120B16)]/88 p-7 text-center shadow-[0_24px_80px_rgba(var(--r0B070E),0.65)] backdrop-blur-md sm:p-12 lg:p-14">
            {/* Square emblem with soft glowing sakura-gold halo */}
            <div className="relative mx-auto mb-7 h-20 w-20 sm:h-24 sm:w-24">
              <div
                aria-hidden="true"
                className="animate-glow-breathe pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br from-[var(--cF26C9C)]/35 via-[var(--cC84A8B)]/20 to-[#FFC978]/25 blur-xl"
              />
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--cFFC0D8)]/30 bg-[var(--c1A1021)] shadow-[0_10px_32px_rgba(var(--rF26C9C),0.22)]">
                <SafeImage
                  src={SITE_CONFIG.assets.squareLogo}
                  alt="Rustium square stone and magma emblem"
                  fallbackLabel="RUSTIUM"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>

            <p className="text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
              Android Release
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,4.5vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--cF9F0F4)]">
              Your next world awaits.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[var(--cB9A3B5)] sm:text-lg">
              Bringing the Minecraft Java Edition experience to Android.
            </p>

            {/* Primary CTA Buttons — never fakes a download when unavailable */}
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              {release.available && release.apkUrl ? (
                <a
                  href={release.apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sakura-btn-sheen inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--cF26C9C)] px-6 text-sm font-semibold text-[var(--c120B16)] transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" strokeWidth={2} />
                  <span>
                    {release.version
                      ? `Download Rustium (${release.version})`
                      : 'Download APK on GitHub'}
                  </span>
                </a>
              ) : (
                <div
                  aria-disabled="true"
                  className="inline-flex min-h-[48px] select-none items-center justify-center gap-2 rounded-xl border border-[var(--cF26C9C)]/35 bg-[var(--cF26C9C)]/12 px-6 text-sm font-semibold text-[var(--cFFA8C8)]"
                >
                  <Clock className="h-4 w-4 text-[#FFC978]" strokeWidth={1.85} />
                  <span>Download on GitHub</span>
                </div>
              )}

              <a
                href={SITE_CONFIG.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--cFFC0D8)]/16 bg-[var(--c1A1021)] px-6 text-sm font-semibold text-[var(--cF9F0F4)] transition-all duration-200 hover:border-[var(--cFFA8C8)]/40 hover:bg-[var(--c25162E)] active:scale-[0.98]"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
                <span>View Source Code</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--cB9A3B5)]" strokeWidth={1.75} />
              </a>
            </div>

            {/* Honest release metadata line */}
            <div className="mt-8 border-t border-[var(--cFFC0D8)]/10 pt-6 text-xs leading-relaxed text-[var(--cB9A3B5)] sm:text-sm">
              {release.available ? (
                <p>
                  {release.version ? (
                    <>
                      Current version:{' '}
                      <span className="font-mono text-[var(--cF9F0F4)]">{release.version}</span>
                    </>
                  ) : (
                    <>Android APK builds are already available for devices on GitHub.</>
                  )}
                  {release.verifiedArchitectures.length > 0 && (
                    <>
                      {' '}
                      <span aria-hidden="true">·</span> Verified:{' '}
                      <span className="font-mono text-[var(--cF9F0F4)]">
                        {release.verifiedArchitectures.join(', ')}
                      </span>
                    </>
                  )}
                </p>
              ) : (
                <p>
                  Get Android builds from the GitHub repository.
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
