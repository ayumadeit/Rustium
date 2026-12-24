import { PageExtras } from '../components/PageExtras';
import type { PageRoute } from '../data/siteConfig';
import { GameplayGallery } from '../components/GameplayGallery';
import { PagePager } from '../components/PagePager';

interface GalleryPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  return (
    <div className="animate-page-in pt-16">
      <GameplayGallery />
      <PageExtras page="gallery" />
      <PagePager
        prev={{ route: 'home', label: 'Home', hint: 'Overview' }}
        next={{ route: 'technology', label: 'Technology', hint: 'Architecture' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
