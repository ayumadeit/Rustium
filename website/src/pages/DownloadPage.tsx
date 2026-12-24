import { CheckCircle2, Download, Shield } from 'lucide-react';
import { type PageRoute, SITE_CONFIG } from '../data/siteConfig';
import { DeviceSelector } from '../components/DeviceSelector';
import { SystemRequirements } from '../components/SystemRequirements';
import { PagePager } from '../components/PagePager';
import { Reveal } from '../components/Reveal';

interface DownloadPageProps {
  onNavigate: (page: PageRoute) => void;
}

const RELEASE_NOTES = [
  {
    icon: Download,
    title: 'Built on GitHub',
    body: 'Download Android APK builds directly from the official GitHub repository — always check there for the latest device builds.',
  },
  {
    icon: CheckCircle2,
    title: 'Supported chips',
    body: 'Builds for ARM64, ARMv7, x86 and x86_64 devices.',
  },
  {
    icon: Shield,
    title: 'Open source first',
    body: 'Follow progress directly on GitHub rather than trusting unofficial reuploads or third-party mirrors.',
  },
];

export function DownloadPage({ onNavigate }: DownloadPageProps) {
  return (
    <div className="animate-page-in pt-16">
      <DeviceSelector />
      <SystemRequirements />

      {/* Release Expectations Section */}
      <section className="relative border-t border-[var(--cFFC0D8)]/10 bg-[var(--c120B16)] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
              {RELEASE_NOTES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[var(--cFFC0D8)]/12 bg-[var(--c1A1021)]/90 p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--c25162E)] text-[#FFC978]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[var(--cF9F0F4)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--cB9A3B5)]">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 rounded-2xl border border-[var(--cFFC0D8)]/10 bg-[var(--c1A1021)]/70 p-6 text-center text-sm text-[var(--cB9A3B5)]">
              <span>Looking for the full story behind Rustium? </span>
              <a
                href={SITE_CONFIG.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--cFFA8C8)] underline decoration-[var(--cF26C9C)]/50 underline-offset-4 hover:text-[var(--cF9F0F4)]"
              >
                Visit github.com/ayumadeit/Rustium
              </a>
              <span> or check out the </span>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="font-medium text-[#FFC978] underline decoration-[#FFC978]/50 underline-offset-4 hover:text-[var(--cF9F0F4)]"
              >
                About page
              </button>
              <span>.</span>
            </div>
          </Reveal>
        </div>
      </section>

      <PagePager
        prev={{ route: 'about', label: 'About', hint: 'Project Origin' }}
        next={{ route: 'home', label: 'Home', hint: 'Back to start' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
