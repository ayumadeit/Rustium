import { ArrowUpRight, Compass, Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';
import { VoxelHorizonBand } from './VoxelHorizonBand';

export function ProjectOrigin() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[var(--cFFC0D8)]/8 bg-[var(--c120B16)]"
    >
      {/* Shared rounded L-shaped voxel clipPath for desktop editorial visual */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="rustium-voxel-l-cut" clipPathUnits="objectBoundingBox">
            <path d="M 0.05 0 L 0.95 0 Q 1 0 1 0.075 L 1 0.925 Q 1 1 0.95 1 L 0.36 1 Q 0.31 1 0.31 0.925 L 0.31 0.56 Q 0.31 0.485 0.26 0.485 L 0.05 0.485 Q 0 0.485 0 0.41 L 0 0.075 Q 0 0 0.05 0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Lush dusk sakura skyline divider */}
      <VoxelHorizonBand variant="dusk" />

      <div className="relative z-10 bg-[var(--c120B16)] pb-20 pt-14 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editorial Story + Signature Stepped Voxel Cutout Frame */}
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
            <Reveal className="lg:col-span-6 lg:pr-6">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
                  <span>What it is</span>
                  <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-[1px] bg-[#FFC978]" />
                  <span>Project Origin</span>
                </p>
                <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--cF9F0F4)]">
                  Inspired by Rust.{' '}
                  <span className="text-[var(--cFFA8C8)]">Built for Android.</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--cB9A3B5)] sm:text-lg">
                  Rustium draws inspiration from{' '}
                  <a
                    href={SITE_CONFIG.links.horizonSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--cF9F0F4)] underline decoration-[var(--cF26C9C)]/65 underline-offset-4 transition-colors duration-200 hover:text-[var(--cFFA8C8)] hover:decoration-[var(--cFFA8C8)]"
                  >
                    Horizon
                  </a>
                  , a Rust-based reimplementation of Minecraft Java Edition. Building on that direction, Rustium focuses on bringing the experience to Android through mobile-oriented development and platform adaptation.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <a
                    href={SITE_CONFIG.links.horizonSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--cFFA8C8)] transition-colors duration-200 hover:text-[var(--cF9F0F4)]"
                  >
                    <span>Explore Horizon</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.85} />
                  </a>
                  <a
                    href={SITE_CONFIG.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cF9F0F4)]"
                  >
                    <span>Follow Rustium on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Desktop sculptural rounded L-cut moonlit cherry lantern garden */}
            <Reveal delayMs={80} className="lg:col-span-6">
              <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="animate-glow-breathe pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(ellipse_at_70%_40%,rgba(var(--rF26C9C),0.28),rgba(255,201,120,0.1)_48%,transparent_72%)] blur-2xl"
                />
                <div className="relative overflow-hidden rounded-2xl border border-[var(--cFFC0D8)]/16 bg-[var(--c1A1021)] lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent">
                  <div className="relative aspect-video w-full overflow-hidden lg:[clip-path:url(#rustium-voxel-l-cut)]">
                    <SafeImage
                      src={SITE_CONFIG.assets.moonlitGarden}
                      alt="Moonlit cherry blossom lantern garden with glowing golden lanterns and pink lotus reflecting on water"
                      fallbackLabel="Moonlit lantern garden"
                      imgClassName="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[var(--c120B16)]/45 via-transparent to-[#FFC978]/10"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Clear Upstream vs Independent Comparison Strip */}
          <div className="mt-14 grid grid-cols-1 gap-5 border-t border-[var(--cFFC0D8)]/10 pt-10 md:grid-cols-2 lg:mt-16 lg:gap-8">
            <Reveal delayMs={60}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--cFFC0D8)]/12 bg-[var(--c1A1021)]/90 p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--c25162E)] text-[#FFC978]">
                      <Compass className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--cF9F0F4)]">
                        Horizon (Upstream Inspiration)
                      </h3>
                      <p className="text-xs text-[var(--cB9A3B5)]">
                        Independent PC project
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--cB9A3B5)] sm:text-[15px]">
                    An open-source Rust reimplementation of Minecraft: Java Edition built for desktop platforms. Rustium references Horizon’s technical direction while remaining a separate effort.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[var(--cFFC0D8)]/10 pt-4">
                  <a
                    href={SITE_CONFIG.links.horizonSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--cF9F0F4)] transition-colors duration-200 hover:text-[var(--cFFA8C8)]"
                  >
                    <span>playhorizon.dev</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--cB9A3B5)]" strokeWidth={1.75} />
                  </a>
                  <a
                    href={SITE_CONFIG.links.horizonRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cF9F0F4)]"
                  >
                    <span>horizon-rust/horizon</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--cF26C9C)]/35 bg-[var(--c25162E)] p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--cF26C9C)]/20 text-[var(--cFFA8C8)]">
                      <Smartphone className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--cF9F0F4)]">
                        Rustium (This Project)
                      </h3>
                      <p className="text-xs text-[var(--cFFA8C8)]">
                        Independent Android-focused port
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--cB9A3B5)] sm:text-[15px]">
                    An independent community effort dedicated to mobile adaptation — not an official Horizon Android release, and not affiliated with Mojang Studios or Microsoft.
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-5 border-t border-[var(--cFFC0D8)]/10 pt-4">
                  <a
                    href={SITE_CONFIG.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--cFFA8C8)] transition-colors duration-200 hover:text-[var(--cF9F0F4)]"
                  >
                    <span>View project profile</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
