import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Github, Menu, Moon, Waves, X } from 'lucide-react';
import { type PageRoute, SITE_CONFIG } from '../data/siteConfig';

const HINTS: Record<string, string> = {
  home: 'Overview, benchmark and questions',
  gallery: 'Screenshots from Android',
  technology: 'Rust core and performance',
  mobs: 'Meet the creatures',
  docs: 'Guides, controls and troubleshooting',
  about: 'The story behind Rustium',
  download: 'Pick the build for your chip',
};

interface NavbarProps {
  theme: string;
  onToggleTheme: () => void;
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export function Navbar({ currentPage, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
      rafId = 0;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [currentPage]);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const go = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[var(--cFFC0D8)]/12 bg-[var(--c120B16)]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[var(--c120B16)]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-5 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => go('home')}
          className="flex shrink-0 items-center py-2 transition-opacity duration-200 hover:opacity-90"
          aria-label="Rustium home"
        >
          <img
            src={SITE_CONFIG.assets.wordmarkLogo}
            alt="RUSTIUM"
            width={132}
            height={44}
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="h-8 w-auto select-none object-contain sm:h-9"
          />
        </button>

        {/* Desktop Multipage Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {SITE_CONFIG.navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--cF9F0F4)]'
                    : 'text-[var(--cB9A3B5)] hover:text-[var(--cF9F0F4)]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[var(--cF26C9C)] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'ocean' ? 'Switch to twilight theme' : 'Switch to ocean theme'}
            title={theme === 'ocean' ? 'Twilight theme' : 'Ocean theme'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[var(--cF9F0F4)] hover:bg-[var(--cFFC0D8)]/10"
          >
            {theme === 'ocean' ? <Moon className="h-5 w-5" /> : <Waves className="h-5 w-5" />}
          </button>
          <a
            href={SITE_CONFIG.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 text-sm font-medium text-[var(--cB9A3B5)] transition-colors duration-200 hover:bg-[var(--cFFC0D8)]/8 hover:text-[var(--cF9F0F4)]"
          >
            <Github className="h-4 w-4" strokeWidth={1.75} />
            <span>GitHub</span>
          </a>
          <button
            type="button"
            onClick={() => go('download')}
            className="sakura-btn-sheen inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--cF26C9C)] px-4 text-sm font-semibold text-[var(--c120B16)] shadow-[0_6px_22px_rgba(var(--rF26C9C),0.28)] transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
          >
            <Download className="h-4 w-4" strokeWidth={2} />
            <span>Download</span>
          </button>
        </div>

        {/* Mobile GitHub + Menu */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'ocean' ? 'Switch to twilight theme' : 'Switch to ocean theme'}
            title={theme === 'ocean' ? 'Twilight theme' : 'Ocean theme'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[var(--cF9F0F4)] hover:bg-[var(--cFFC0D8)]/10"
          >
            {theme === 'ocean' ? <Moon className="h-5 w-5" /> : <Waves className="h-5 w-5" />}
          </button>
          <a
            href={SITE_CONFIG.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Rustium GitHub repository"
            title="GitHub"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-[var(--cF9F0F4)] transition-colors duration-200 hover:bg-[var(--cFFC0D8)]/8 hover:text-[var(--cFFA8C8)] active:scale-[0.96]"
          >
            <Github className="h-5 w-5" strokeWidth={1.85} />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-[var(--cF9F0F4)] transition-colors duration-200 hover:bg-[var(--cFFC0D8)]/8 active:scale-[0.96]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.85} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.85} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`overflow-hidden border-b border-[var(--cFFC0D8)]/12 bg-[var(--c1A1021)]/95 backdrop-blur-xl transition-all duration-200 lg:hidden ${
          mobileOpen
            ? 'max-h-[calc(100dvh-4rem)] !overflow-y-auto opacity-100'
            : 'pointer-events-none max-h-0 opacity-0 border-b-0'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex max-w-7xl flex-col px-5 pb-6 pt-2 sm:px-6"
        >
          <ul className="divide-y divide-[var(--cFFC0D8)]/10">
            {SITE_CONFIG.navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[48px] w-full items-center justify-between text-base font-medium transition-colors duration-200 ${
                      isActive ? 'text-[var(--cFFA8C8)]' : 'text-[var(--cF9F0F4)]/90 hover:text-[var(--cFFA8C8)]'
                    }`}
                  >
                    <span className="py-2 text-left">
                      {item.label}
                      <span className="block text-xs font-normal text-[var(--cB9A3B5)]">{HINTS[item.id]}</span>
                    </span>
                    {isActive && (
                      <span className="text-xs font-medium text-[#FFC978]">
                        Viewing
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--cFFC0D8)]/15 bg-[var(--c1A1021)] px-4 text-sm font-semibold text-[var(--cF9F0F4)] transition-colors duration-200 hover:border-[var(--cFFA8C8)]/35 active:scale-[0.98]"
            >
              <Github className="h-4 w-4" strokeWidth={1.75} />
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--cB9A3B5)]" />
            </a>
            <button
              type="button"
              onClick={() => go('download')}
              className="sakura-btn-sheen inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--cF26C9C)] px-4 text-sm font-semibold text-[var(--c120B16)] transition-colors duration-200 hover:brightness-110 active:scale-[0.98]"
            >
              <Download className="h-4 w-4" strokeWidth={2} />
              <span>Download Rustium</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Hairline sakura-to-lantern reading progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[var(--cF26C9C)] via-[var(--cFFA8C8)] to-[#FFC978]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
}
