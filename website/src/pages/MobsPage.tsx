import { PageExtras } from '../components/PageExtras';
import type { PageRoute } from '../data/siteConfig';
import { MobMeadow } from '../components/MobMeadow';
import { PagePager } from '../components/PagePager';
import { DitheredMagmaBackdrop } from '../components/DitheredMagmaBackdrop';
import { Reveal } from '../components/Reveal';

interface MobsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function MobsPage({ onNavigate }: MobsPageProps) {
  return (
    <div className="animate-page-in pt-16">
      <section className="relative overflow-hidden bg-[var(--c120B16)] py-16 sm:py-20 lg:py-24">
        <DitheredMagmaBackdrop intensity="soft" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
                Interactive Sanctuary
              </p>
              <h1 className="mt-3 text-[clamp(2rem,4.5vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--cF9F0F4)]">
                Meet the reef mobs.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--cB9A3B5)] sm:text-lg">
                Tap any little buddy to make it hop and send out hearts, sparkles, notes, or cherry petals. Feed everyone treats or toggle the glowing garden lanterns below.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 sm:mt-12">
            <MobMeadow />
          </div>
        </div>
      </section>

      <PageExtras page="mobs" />
      <PagePager
        prev={{ route: 'technology', label: 'Technology', hint: 'Architecture' }}
        next={{ route: 'about', label: 'About', hint: 'Project Origin' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
