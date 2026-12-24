import { Benchmark } from '../components/Benchmark';
import { HomeExtras } from '../components/HomeExtras';
import { ArrowRight, Cpu, Images, Sparkles } from 'lucide-react';
import { type PageRoute } from '../data/siteConfig';
import { Hero } from '../components/Hero';
import { MobMeadow } from '../components/MobMeadow';
import { Community } from '../components/Community';
import { Reveal } from '../components/Reveal';
import { SpotlightCard } from '../components/SpotlightCard';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

const DESTINATIONS: {
  route: PageRoute;
  title: string;
  eyebrow: string;
  summary: string;
  icon: typeof Images;
  accent: string;
}[] = [
  {
    route: 'gallery',
    eyebrow: '6 Visuals',
    title: 'Gameplay Gallery',
    summary: 'Browse forests, deserts, snow and multiplayer shots from Android.',
    icon: Images,
    accent: 'text-[var(--cFFA8C8)]',
  },
  {
    route: 'technology',
    eyebrow: 'Architecture',
    title: 'Rust to Android',
    summary: 'Explore the Java Edition → Rust → Android pipeline, core pillars, and CPU targets.',
    icon: Cpu,
    accent: 'text-[#FFC978]',
  },
  {
    route: 'mobs',
    eyebrow: 'Interactive',
    title: 'Mob Sanctuary',
    summary: 'Meet six cute voxel buddies, drop cherry petals, feed treats, and toggle lanterns.',
    icon: Sparkles,
    accent: 'text-[#D8B4FE]',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="animate-page-in">
      <Hero onNavigate={onNavigate} />

      {/* Explore the Pages Trio */}
      <section className="relative border-t border-[var(--cFFC0D8)]/8 bg-[var(--c1A1021)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
                Explore Rustium
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3.6vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--cF9F0F4)]">
                Every piece has its own space.
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 md:grid-cols-3 md:gap-5">
            {DESTINATIONS.map((dest, idx) => {
              const Icon = dest.icon;
              return (
                <Reveal key={dest.route} delayMs={idx * 65}>
                  <SpotlightCard className="group h-full rounded-2xl border border-[var(--cFFC0D8)]/12 bg-[var(--c120B16)]/90 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--cF26C9C)]/45">
                    <button
                      type="button"
                      onClick={() => onNavigate(dest.route)}
                      className="relative z-10 flex h-full w-full flex-col justify-between p-6 text-left sm:p-7"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--cFFC0D8)]/16 bg-[var(--c25162E)]">
                            <Icon className={`h-5 w-5 ${dest.accent}`} strokeWidth={1.75} />
                          </div>
                          <span className="text-xs font-medium text-[var(--cB9A3B5)]">
                            {dest.eyebrow}
                          </span>
                        </div>
                        <h3 className="mt-5 text-xl font-semibold text-[var(--cF9F0F4)]">
                          {dest.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--cB9A3B5)]">
                          {dest.summary}
                        </p>
                      </div>

                      <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--cFFA8C8)]">
                        <span>Open page</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </button>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>

          {/* Interactive Mini Mob Meadow right on Home */}
          <div className="mt-12 sm:mt-16">
            <Reveal delayMs={100}>
              <MobMeadow compact onExploreMobs={() => onNavigate('mobs')} />
            </Reveal>
          </div>
        </div>
      </section>

      <Community onNavigate={onNavigate} />
      <Benchmark />
      <HomeExtras />
    </div>
  );
}
