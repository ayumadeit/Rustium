import { PageExtras } from '../components/PageExtras';
import type { PageRoute } from '../data/siteConfig';
import { ProjectOrigin } from '../components/ProjectOrigin';
import { Community } from '../components/Community';
import { PagePager } from '../components/PagePager';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="animate-page-in pt-16">
      <ProjectOrigin />
      <Community onNavigate={onNavigate} />
      <PageExtras page="about" />
      <PagePager
        prev={{ route: 'mobs', label: 'Mob Sanctuary', hint: 'Interactive' }}
        next={{ route: 'download', label: 'Download', hint: 'Releases' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
