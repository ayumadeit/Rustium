import { Benchmark } from '../components/Benchmark';
import { PageExtras } from '../components/PageExtras';
import type { PageRoute } from '../data/siteConfig';
import { Technology } from '../components/Technology';
import { Features } from '../components/Features';
import { Capabilities } from '../components/Capabilities';
import { Compatibility } from '../components/Compatibility';
import { SystemRequirements } from '../components/SystemRequirements';
import { PagePager } from '../components/PagePager';

interface TechnologyPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function TechnologyPage({ onNavigate }: TechnologyPageProps) {
  return (
    <div className="animate-page-in pt-16">
      <Technology />
      <Features />
      <Capabilities />
      <Compatibility />
      <SystemRequirements />
      <Benchmark />
      <PageExtras page="technology" />
      <PagePager
        prev={{ route: 'gallery', label: 'Gallery', hint: 'Screenshots' }}
        next={{ route: 'mobs', label: 'Mob Sanctuary', hint: 'Interactive' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
