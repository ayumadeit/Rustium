import { ArrowDown, ArrowRight, Box, Cpu, Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

const STAGE_ICONS = [Box, Cpu, Smartphone];

export function Technology() {
  return (
    <section
      id="technology"
      className="relative overflow-hidden border-t border-[var(--cFFC0D8)]/8 bg-[var(--c1A1021)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="animate-glow-breathe pointer-events-none absolute inset-x-0 top-1/2 h-80 -translate-y-1/2 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(var(--rF26C9C),0.16),rgba(255,201,120,0.05)_48%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-left lg:text-center">
            <p className="text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
              Architecture
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--cF9F0F4)]">
              From Rust to Android.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--cB9A3B5)] sm:text-lg">
              A clear three-stage path connecting classic Java Edition foundations with native Rust implementation and mobile adaptation.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col items-stretch lg:mt-14 lg:flex-row lg:items-stretch lg:gap-0">
          {SITE_CONFIG.architectureStages.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx] ?? Box;
            const isCenter = idx === 1;
            const isLast = idx === SITE_CONFIG.architectureStages.length - 1;

            return (
              <div
                key={stage.id}
                className="flex flex-1 flex-col items-center lg:flex-row"
              >
                <Reveal delayMs={idx * 85} className="w-full flex-1">
                  <SpotlightCard
                    className={`group flex h-full flex-col rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1 sm:p-7 ${
                      isCenter
                        ? 'border-[var(--cF26C9C)]/45 bg-[var(--c25162E)] shadow-[0_12px_40px_rgba(var(--rF26C9C),0.14)] hover:border-[var(--cFFA8C8)]/65'
                        : 'border-[var(--cFFC0D8)]/12 bg-[var(--c120B16)]/90 hover:border-[var(--cF26C9C)]/40'
                    }`}
                  >
                    <div className="relative z-10 flex h-full flex-col">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                            isCenter
                              ? 'bg-[var(--cF26C9C)]/20 text-[var(--cFFA8C8)]'
                              : 'bg-[var(--c2C1A38)] text-[#FFC978]'
                          }`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.7} />
                        </div>
                        <span className="font-mono text-xs text-[var(--cB9A3B5)]/80 tabular-nums">
                          {stage.step} · {stage.label}
                        </span>
                      </div>

                      <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em] text-[var(--cF9F0F4)]">
                        {stage.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--cB9A3B5)] sm:text-[15px]">
                        {stage.summary}
                      </p>

                      <ul className="mt-6 space-y-2 border-t border-[var(--cFFC0D8)]/10 pt-4 text-xs text-[var(--cF9F0F4)]/82 sm:text-sm">
                        {stage.details.map((item) => (
                          <li key={item} className="flex items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[var(--cF26C9C)]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                </Reveal>

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center py-2 lg:px-2 lg:py-0"
                  >
                    {/* Mobile vertical glowing energy flow */}
                    <div className="flex flex-col items-center lg:hidden">
                      <div className="relative h-7 w-[2px] overflow-hidden rounded-full bg-[var(--c2C1A38)]">
                        <div className="animate-flow-y absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-[var(--cFFA8C8)] to-[#FFC978]" />
                      </div>
                      <ArrowDown className="h-4 w-4 text-[var(--cFFA8C8)]" strokeWidth={1.75} />
                    </div>
                    {/* Desktop horizontal glowing energy flow */}
                    <div className="hidden items-center lg:flex">
                      <div className="relative h-[2px] w-8 overflow-hidden rounded-full bg-[var(--c2C1A38)]">
                        <div
                          className="animate-flow-x absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-transparent via-[var(--cFFA8C8)] to-[#FFC978]"
                          style={{ animationDelay: `${idx * 0.7}s` }}
                        />
                      </div>
                      <ArrowRight className="h-4 w-4 -ml-1 text-[var(--cFFA8C8)]" strokeWidth={1.75} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
