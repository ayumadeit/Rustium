import { Box, Cpu, GitBranch, Smartphone } from 'lucide-react';
import { type FeatureItem, SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

function FeatureIcon({ icon }: { icon: FeatureItem['icon'] }) {
  const iconClass = 'h-5 w-5 text-[var(--cFFA8C8)]';
  switch (icon) {
    case 'rust':
      return <Cpu className={iconClass} strokeWidth={1.65} />;
    case 'java':
      return <Box className="h-5 w-5 text-[#FFC978]" strokeWidth={1.65} />;
    case 'android':
      return <Smartphone className={iconClass} strokeWidth={1.65} />;
    case 'open':
      return <GitBranch className="h-5 w-5 text-[#FFC978]" strokeWidth={1.65} />;
  }
}

export function Features() {
  return (
    <section
      id="features"
      className="relative border-t border-[var(--cFFC0D8)]/8 bg-[var(--c120B16)] py-20 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
              Core Direction
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--cF9F0F4)]">
              Built on familiar foundations.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--cB9A3B5)] sm:text-lg">
              Combining the world players know with a modern systems language and a mobile-first focus.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-2 md:gap-5">
          {SITE_CONFIG.features.map((feature, idx) => (
            <Reveal key={feature.id} delayMs={idx * 65}>
              <SpotlightCard className="group h-full rounded-2xl border border-[var(--cFFC0D8)]/12 bg-[var(--c1A1021)]/90 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--cF26C9C)]/45 hover:bg-[var(--c25162E)]">
                <article className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--cFFC0D8)]/20 bg-[var(--c25162E)]/90 transition-all duration-200 group-hover:scale-105 group-hover:border-[var(--cF26C9C)]/50">
                        <FeatureIcon icon={feature.icon} />
                      </div>
                      <span className="font-mono text-xs font-medium text-[var(--cB9A3B5)]/75 tabular-nums">
                        {feature.index}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em] text-[var(--cF9F0F4)] sm:text-[1.35rem]">
                      {feature.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--cB9A3B5)] sm:text-base">
                      {feature.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-[var(--cFFC0D8)]/10 pt-4 text-xs font-medium text-[var(--cF9F0F4)]/75">
                    {feature.detail}
                  </p>
                </article>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
