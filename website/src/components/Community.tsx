import { ArrowUpRight, Compass, Github, Linkedin, MessageSquarePlus, ShieldCheck, Smartphone } from 'lucide-react';
import { type PageRoute, SITE_CONFIG } from '../data/siteConfig';
import { DitheredMagmaBackdrop } from './DitheredMagmaBackdrop';
import { Reveal } from './Reveal';

interface CommunityProps {
  onNavigate?: (page: PageRoute) => void;
}

export function Community({ onNavigate }: CommunityProps) {
  return (
    <section
      id="community"
      className="relative overflow-hidden border-t border-[var(--cFFC0D8)]/8 bg-[var(--c120B16)] py-20 sm:py-24 lg:py-28"
    >
      {/* Flowing sakura rose, plum magenta & lantern gold halftone waves */}
      <DitheredMagmaBackdrop intensity="strong" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
              Community
            </p>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--cF9F0F4)]">
              Built in the open.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--cB9A3B5)] sm:text-lg">
              Follow the development, explore the source and connect with the people behind Rustium.
            </p>
          </div>
        </Reveal>

        {/* High-contrast editorial action quartet */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* LinkedIn — Luminous Sakura Blossom Card */}
          <Reveal delayMs={40}>
            <a
              href={SITE_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-[168px] flex-col justify-between rounded-2xl bg-[var(--cF26C9C)] p-6 text-[var(--c120B16)] shadow-[0_14px_40px_rgba(var(--rF26C9C),0.3)] transition-all duration-200 hover:-translate-y-1 hover:brightness-110"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-lg font-bold tracking-[-0.015em]">
                  <Linkedin className="h-5 w-5" strokeWidth={2} />
                  <span>Creator’s LinkedIn</span>
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <p className="mt-5 text-sm font-medium leading-relaxed text-[var(--c120B16)]/85">
                Connect directly and follow engineering milestones behind Rustium.
              </p>
            </a>
          </Reveal>

          {/* Horizon Origin — Smoked Plum Glass */}
          <Reveal delayMs={80}>
            <a
              href={SITE_CONFIG.links.horizonSite}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-[168px] flex-col justify-between rounded-2xl border border-[var(--cFFC0D8)]/16 bg-[var(--c1C1224)]/80 p-6 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-[var(--cFFA8C8)]/45 hover:bg-[var(--c25162E)]/90"
            >
              <div className="flex items-center justify-between text-[var(--cF9F0F4)]">
                <span className="inline-flex items-center gap-2 text-lg font-semibold tracking-[-0.015em]">
                  <Compass className="h-5 w-5 text-[#FFC978]" strokeWidth={1.85} />
                  <span>Horizon</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--cB9A3B5)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--cFFA8C8)]" />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[var(--cB9A3B5)]">
                Visit the Rust-based PC Minecraft project that inspired Rustium’s direction.
              </p>
            </a>
          </Reveal>

          {/* GitHub — Crisp Pearl-White Contrast Card */}
          <Reveal delayMs={120}>
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-[168px] flex-col justify-between rounded-2xl bg-[var(--cF9F0F4)] p-6 text-[var(--c120B16)] shadow-[0_14px_40px_rgba(var(--r0B070E),0.4)] transition-all duration-200 hover:-translate-y-1 hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-lg font-bold tracking-[-0.015em]">
                  <Github className="h-5 w-5" strokeWidth={2} />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <p className="mt-5 text-sm font-medium leading-relaxed text-[var(--c120B16)]/75">
                Explore the source profile, follow updates, and contribute as builds land.
              </p>
            </a>
          </Reveal>

          {/* Transparency — Smoked Plum Glass */}
          <Reveal delayMs={160}>
            <button
              type="button"
              onClick={() => onNavigate?.('technology')}
              className="group flex h-full min-h-[168px] w-full flex-col justify-between rounded-2xl border border-[var(--cFFC0D8)]/16 bg-[var(--c1C1224)]/80 p-6 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-[var(--cFFA8C8)]/45 hover:bg-[var(--c25162E)]/90"
            >
              <div className="flex w-full items-center justify-between text-[var(--cF9F0F4)]">
                <span className="inline-flex items-center gap-2 text-lg font-semibold tracking-[-0.015em]">
                  <ShieldCheck className="h-5 w-5 text-[var(--cFFA8C8)]" strokeWidth={1.85} />
                  <span>How it’s built</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--cB9A3B5)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--cFFA8C8)]" />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[var(--cB9A3B5)]">
                Honest architecture targets with zero fabricated benchmarks or fake APK links.
              </p>
            </button>
          </Reveal>
        </div>

        {/* Frosted Sakura-Twilight Overview Banner */}
        <Reveal delayMs={200}>
          <div className="mt-5 rounded-2xl border border-[var(--cFFC0D8)]/16 bg-[var(--c1C1224)]/78 p-6 backdrop-blur-md sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--cB9A3B5)]">
                  <img
                    src={SITE_CONFIG.assets.squareLogo}
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="h-5 w-5 rounded object-cover"
                  />
                  <span>Rustium for Android</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#FFC978]">In Development</span>
                </div>
                <h3 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-[var(--cF9F0F4)]">
                  Java roots. Rust core. Mobile freedom.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--cB9A3B5)] sm:text-[15px]">
                  Bringing the familiar block-building experience to handheld screens, with touch layouts and builds for ARM and x86 devices.
                </p>
              </div>

              <div className="flex w-full items-center justify-between gap-4 rounded-xl border border-[var(--cFFC0D8)]/14 bg-[var(--c120B16)]/82 p-4 lg:w-auto lg:min-w-[300px]">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[var(--cB9A3B5)]">
                    Target Platform
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-medium text-[var(--cF9F0F4)]">
                    Android · ARM and x86
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate?.('download')}
                  className="sakura-btn-sheen inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg bg-[var(--cF26C9C)] px-4 text-xs font-semibold text-[var(--c120B16)] transition-all duration-200 hover:brightness-110"
                >
                  <Smartphone className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Status</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
        {/* Frosted Feedback & Contributions Strip */}
        <Reveal delayMs={240}>
          <div className="mt-4 flex flex-col gap-5 rounded-2xl border border-[var(--cF26C9C)]/28 bg-[var(--c1C1224)]/82 p-6 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--cFFA8C8)]">
                <MessageSquarePlus className="h-4 w-4" strokeWidth={1.85} />
                <span>Suggestions · Contributions · Bug Reports</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-[var(--cF9F0F4)] sm:text-xl">
                Help shape Rustium.
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--cB9A3B5)]">
                Have a feature idea, want to contribute or beta test, or hit a bug without a GitHub account? Send it through the quick feedback form.
              </p>
            </div>
            <a
              href={SITE_CONFIG.links.feedbackForm}
              target="_blank"
              rel="noopener noreferrer"
              className="sakura-btn-sheen inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--cF26C9C)] px-5 text-sm font-semibold text-[var(--c120B16)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98]"
            >
              <span>Open Feedback Form</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
