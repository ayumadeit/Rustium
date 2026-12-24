import { type PageRoute, SITE_CONFIG } from '../data/siteConfig';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--cFFC0D8)]/10 bg-[var(--c0B070E)] pb-12 pt-14 sm:pb-14 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* Brand summary */}
          <div className="max-w-md">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-block"
              aria-label="Go to Home page"
            >
              <img
                src={SITE_CONFIG.assets.wordmarkLogo}
                alt="RUSTIUM"
                width={150}
                height={50}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-9 w-auto object-contain"
              />
            </button>
            <p className="mt-4 text-sm font-medium text-[var(--cF9F0F4)]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--cB9A3B5)]">
              {SITE_CONFIG.description}
            </p>
          </div>

          {/* Multipage links */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-3 lg:gap-x-12"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[36px] text-left text-sm text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cF9F0F4)]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="min-h-[36px] text-left text-sm text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cF9F0F4)]"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => onNavigate('technology')}
              className="min-h-[36px] text-left text-sm text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cF9F0F4)]"
            >
              Technology
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mobs')}
              className="min-h-[36px] text-left text-sm text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cFFA8C8)]"
            >
              Mobs
            </button>
            <button
              type="button"
              onClick={() => onNavigate('docs')}
              className="min-h-[36px] text-left text-sm text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cFFA8C8)]"
            >
              Docs
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="min-h-[36px] text-left text-sm text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cF9F0F4)]"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate('download')}
              className="min-h-[36px] text-left text-sm text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cFFA8C8)]"
            >
              Download
            </button>
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] text-left text-sm text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cFFA8C8)]"
            >
              GitHub
            </a>
            <a
              href={SITE_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] text-left text-sm text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cFFA8C8)]"
            >
              Creator’s LinkedIn
            </a>
            <a
              href={SITE_CONFIG.links.feedbackForm}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] text-left text-sm text-[var(--cB9A3B5)] transition-colors duration-200 hover:text-[var(--cFFA8C8)]"
            >
              Feedback Form
            </a>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--cFFC0D8)]/10 pt-8 text-xs leading-relaxed text-[var(--cB9A3B5)]/80 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-3xl">
            Rustium is an independent community project and is not affiliated with, endorsed by, or associated with Mojang Studios or Microsoft. Minecraft is a trademark of Microsoft Corporation.
          </p>
          <p className="shrink-0 text-[var(--cB9A3B5)]/75">
            © {year} Rustium <span aria-hidden="true">·</span> Made by{' '}
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--cFFA8C8)] transition-colors duration-200 hover:text-[var(--cF9F0F4)]"
            >
              ayumadeit
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
