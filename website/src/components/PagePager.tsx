import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { PageRoute } from '../data/siteConfig';

interface PageLink {
  route: PageRoute;
  label: string;
  hint: string;
}

interface PagePagerProps {
  prev?: PageLink;
  next?: PageLink;
  onNavigate: (route: PageRoute) => void;
}

export function PagePager({ prev, next, onNavigate }: PagePagerProps) {
  return (
    <div className="border-t border-[var(--cFFC0D8)]/10 bg-[var(--c120B16)] py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate(prev.route)}
            className="group flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-[var(--cFFC0D8)]/12 bg-[var(--c1A1021)]/80 px-5 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--cFFA8C8)]/40 hover:bg-[var(--c25162E)]"
          >
            <div className="flex items-center gap-3.5">
              <ArrowLeft
                className="h-5 w-5 shrink-0 text-[var(--cB9A3B5)] transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-[var(--cFFA8C8)]"
                strokeWidth={1.85}
              />
              <div>
                <p className="text-[11px] font-medium text-[var(--cB9A3B5)]">
                  Previous · {prev.hint}
                </p>
                <p className="text-base font-semibold text-[var(--cF9F0F4)]">
                  {prev.label}
                </p>
              </div>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next && (
          <button
            type="button"
            onClick={() => onNavigate(next.route)}
            className="group flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-[var(--cF26C9C)]/30 bg-[#1F1228] px-5 py-4 text-right transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--cFFA8C8)]/55 hover:bg-[#2A1836]"
          >
            <div className="ml-auto flex items-center gap-3.5">
              <div>
                <p className="text-[11px] font-medium text-[var(--cFFA8C8)]">
                  Next · {next.hint}
                </p>
                <p className="text-base font-semibold text-[var(--cF9F0F4)]">
                  {next.label}
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 text-[var(--cFFA8C8)] transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.85}
              />
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
