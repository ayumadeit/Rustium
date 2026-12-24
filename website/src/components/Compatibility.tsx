import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function Compatibility() {
  return (
    <section
      id="compatibility"
      className="relative border-t border-[var(--cFFC0D8)]/8 bg-[var(--c120B16)] py-20 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <Reveal className="lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
                Hardware Direction
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--cF9F0F4)]">
                Engineered for mobile.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--cB9A3B5)]">
                Rustium brings the Rust-powered Minecraft Java Edition implementation to Android, with touch controls and layouts for different screen sizes.
              </p>
              <p className="mt-4 rounded-xl border border-[var(--cFFC0D8)]/14 bg-[var(--c1A1021)]/80 p-4 text-sm leading-relaxed text-[var(--cB9A3B5)]">
                <strong className="font-semibold text-[var(--cF9F0F4)]">Before installing:</strong>{' '}
                check your processor type (ABI) using <span className="text-[var(--cFFA8C8)]">CPU-Z</span> or simply search Google for your device model. Once the Rustium launcher is installed, you’ll be redirected to the <span className="text-[var(--cFFA8C8)]">Horizon</span> platform to download Minecraft: Java Edition — after that finishes, you can launch it and play.
              </p>
            </div>
          </Reveal>

          {/* Right Architecture Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SITE_CONFIG.architectures.map((arch, idx) => (
              <Reveal key={arch.id} delayMs={idx * 65}>
                <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-[var(--cFFC0D8)]/12 bg-[var(--c1A1021)]/90 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--cF26C9C)]/40 sm:p-6">
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-mono text-xl font-medium tracking-tight text-[var(--cF9F0F4)] tabular-nums">
                          {arch.code}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            arch.status === 'Supported'
                              ? 'text-[var(--cFFA8C8)]'
                              : 'text-[var(--cB9A3B5)]'
                          }`}
                        >
                          {arch.status}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-xs text-[var(--cB9A3B5)]/80">
                        {arch.name}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[var(--cB9A3B5)]">
                        {arch.notes}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
