import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Download,
  Github,
  Keyboard,
  MessageSquarePlus,
  Package,
  Search,
  Wrench,
} from 'lucide-react';
import { type PageRoute, SITE_CONFIG } from '../data/siteConfig';
import { PagePager } from '../components/PagePager';
import { Reveal } from '../components/Reveal';

interface DocsPageProps {
  onNavigate: (page: PageRoute) => void;
}

interface DocItem {
  heading: string;
  body: string;
  points?: string[];
  code?: string;
}

interface DocSection {
  id: string;
  title: string;
  eyebrow: string;
  icon: typeof BookOpen;
  summary: string;
  items: DocItem[];
}

const DOC_SECTIONS: DocSection[] = [
  {
    id: 'getting-started',
    title: 'Getting Started & Install',
    eyebrow: 'Setup',
    icon: Download,
    summary:
      'Choose the right build for your device architecture, verify requirements, and complete first-time setup cleanly.',
    items: [
      {
        heading: '1. Check your processor type & requirements',
        body: 'Before installing, check your device’s processor/ABI using CPU-Z or simply search Google for your phone model. Rustium targets Android 9.0 (Pie) or newer with at least 3 GB system RAM, 2.5 GB free storage, and an OpenGL ES 3.0 compatible GPU (Vulkan 1.0 supported but not mandatory).',
        points: [
          'ARM64 (arm64-v8a): Recommended for almost all modern 64-bit phones and tablets.',
          'ARMv7 (armeabi-v7a): For older 32-bit ARM devices.',
          'x86 / x86_64: For Intel/AMD-based Android devices, Chromebooks, and emulators.',
        ],
      },
      {
        heading: '2. Install the Rustium launcher & download Minecraft Java',
        body: 'Always download builds from the official GitHub repository (github.com/ayumadeit/Rustium). Avoid third-party mirrors or reuploads.',
        points: [
          'Open the downloaded APK from your browser or file manager and grant "Install unknown apps" when prompted.',
          'Once the Rustium launcher is installed, you will be redirected to the Horizon platform.',
          'Download Minecraft: Java Edition there (requires an active internet connection and 2.5 GB free space).',
          'Once the download finishes, launch it from Rustium and start playing!',
        ],
      },
      {
        heading: '3. Recommended baseline for smoother play',
        body: 'For steadier frame rates and shader headroom, we recommend Android 12+, a Snapdragon 6-series (or equivalent) processor, 6 GB RAM or more, a 64-bit ARM chip, and a Vulkan-compatible GPU.',
      },
    ],
  },
  {
    id: 'controls',
    title: 'Controls & Input',
    eyebrow: 'Input',
    icon: Keyboard,
    summary:
      'Play using customizable touch controls, desktop-class USB/Bluetooth HID keyboard and mouse, or standard Android gamepads.',
    items: [
      {
        heading: 'Touch controls',
        body: 'Switch between joystick and directional pad (D-pad) movement styles with dedicated on-screen actions for jump, sneak, attack, chat, pause, and settings along with the 9-slot Java Edition hotbar.',
      },
      {
        heading: 'Keyboard & mouse (HID)',
        body: 'Connect a wired USB/OTG or Bluetooth keyboard and mouse for desktop-style control. Rustium supports HID keybinds and pointer capture for smooth camera look and combat.',
        points: [
          'Pair via Bluetooth or plug in via USB-OTG before or during play.',
          'Standard WASD movement, Space jump, Shift sneak, and mouse look work out of the box.',
          'Adjust sensitivity and keybindings inside the game/launcher settings.',
        ],
      },
      {
        heading: 'Gamepads / controllers',
        body: 'Wired USB and Bluetooth controllers that expose standard Android InputDevice mappings are supported for handheld or docked setups.',
      },
    ],
  },
  {
    id: 'mods-shaders',
    title: 'Mods, Shaders & Packs',
    eyebrow: 'Launcher',
    icon: Package,
    summary:
      'Install and manage mods, shader packs, and resource packs directly inside the Rustium launcher — no manual folder shuffling required.',
    items: [
      {
        heading: 'In-launcher mod management',
        body: 'Browse, download, enable, and disable mods straight from the launcher UI. Keeping management inside the launcher prevents version mismatches and makes toggling problematic mods simple.',
      },
      {
        heading: 'Shader packs & graphics backends',
        body: 'Shader packs can be installed and switched within the launcher. Compatibility depends on your GPU driver and selected rendering path:',
        points: [
          'OpenGL ES 3.0: Broadest compatibility across older and mid-range Android GPUs.',
          'Vulkan 1.0 (optional): Recommended on supported GPUs for lower overhead and smoother frame pacing.',
        ],
      },
      {
        heading: 'Resource & texture packs',
        body: 'Install and organize resource packs, textures, and asset overrides directly inside the launcher. Lower-resolution packs are recommended on devices near the 3 GB RAM minimum.',
      },
    ],
  },
  {
    id: 'performance',
    title: 'Performance & Troubleshooting',
    eyebrow: 'Diagnostics',
    icon: Wrench,
    summary:
      'Use the built-in telemetry overlay to spot bottlenecks and apply quick fixes for common mobile issues.',
    items: [
      {
        heading: 'Reading the telemetry overlay',
        body: 'Enable the on-screen performance overlay to monitor real-time frame pacing:',
        points: [
          'FPS: Frames rendered per second — higher feels smoother.',
          'Frame time (ms): Time per frame plus recent peak. Sudden spikes cause visible stutter.',
          'CPU vs. GPU time: The higher number is usually your bottleneck.',
        ],
      },
      {
        heading: 'Quick fixes for common issues',
        body: 'If you run into crashes, black screens, or frame drops, check these first:',
        points: [
          'Stutter / low FPS: Lower render distance first, disable heavy shaders, and close background apps.',
          'Vulkan issues or glitches: Switch back to the OpenGL ES 3.0 rendering backend.',
          'Install or asset download failure: Confirm at least 2.5 GB of free storage and a stable internet connection.',
          'Multiplayer timeouts: Verify the server accepts your Java Edition version and check network connectivity.',
        ],
      },
    ],
  },
  {
    id: 'contributing',
    title: 'Contributing & Bug Reports',
    eyebrow: 'Community',
    icon: Activity,
    summary:
      'Rustium is built in the open. Bug reports, suggestions, testing feedback, and pull requests all help move the project forward.',
    items: [
      {
        heading: 'What to include in a bug report',
        body: 'When opening an issue on GitHub (or submitting via the feedback form), share these details so we can reproduce the problem quickly:',
        code: `Device model:   (e.g. Poco X5 Pro)
Android ver.:   (e.g. Android 13)
CPU ABI:        (ARM64 / ARMv7 / x86 / x86_64)
Graphics:       (OpenGL ES 3.0 / Vulkan 1.0)
Mods/Shaders:   (None or list active packs)
Steps:          (What happened right before the issue)`,
      },
      {
        heading: 'Where to reach out',
        body: 'Use GitHub Issues for reproducible bugs and code contributions, or the quick Google Form if you prefer not to use GitHub (for suggestions, beta testing interest, or bug reports).',
      },
    ],
  },
];

export function DocsPage({ onNavigate }: DocsPageProps) {
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(DOC_SECTIONS[0].id);

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOC_SECTIONS;
    return DOC_SECTIONS.filter((section) => {
      if (
        section.title.toLowerCase().includes(q) ||
        section.summary.toLowerCase().includes(q) ||
        section.eyebrow.toLowerCase().includes(q)
      ) {
        return true;
      }
      return section.items.some(
        (item) =>
          item.heading.toLowerCase().includes(q) ||
          item.body.toLowerCase().includes(q) ||
          item.points?.some((p) => p.toLowerCase().includes(q)) ||
          item.code?.toLowerCase().includes(q)
      );
    });
  }, [query]);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(`doc-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="animate-page-in pt-16">
      <section className="relative py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
                <BookOpen className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Documentation</span>
              </p>
              <h1 className="mt-3 text-[clamp(2rem,4.5vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--cF9F0F4)]">
                Rustium Docs
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--cB9A3B5)] sm:text-lg">
                Everything you need to install Rustium, set up keyboard/mouse or gamepads, manage mods and shaders inside the launcher, and troubleshoot performance.
              </p>
            </div>
          </Reveal>

          {/* Search bar */}
          <div className="mt-8 max-w-md">
            <label htmlFor="docs-search" className="sr-only">
              Search documentation
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--cB9A3B5)]"
                strokeWidth={2}
              />
              <input
                id="docs-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search docs (e.g. Vulkan, mods, ARM64)..."
                className="w-full rounded-xl border border-[var(--cFFC0D8)]/18 bg-[var(--c1A1021)]/90 py-3 pl-10 pr-4 text-sm text-[var(--cF9F0F4)] placeholder:text-[var(--cB9A3B5)]/70 focus:border-[var(--cF26C9C)]/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Sticky sidebar index */}
            <aside className="lg:col-span-3">
              <nav
                aria-label="Documentation sections"
                className="lg:sticky lg:top-24"
              >
                <p className="mb-3 hidden text-xs font-medium uppercase tracking-wider text-[var(--cB9A3B5)] lg:block">
                  On this page
                </p>
                <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                  {DOC_SECTIONS.map(({ id, title, icon: Icon }) => {
                    const isActive = activeId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => scrollToSection(id)}
                        className={`inline-flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-150 lg:w-full ${
                          isActive
                            ? 'border-[var(--cF26C9C)]/45 bg-[var(--c25162E)] text-[var(--cF9F0F4)]'
                            : 'border-[var(--cFFC0D8)]/12 bg-[var(--c1A1021)]/75 text-[var(--cB9A3B5)] hover:border-[var(--cFFA8C8)]/35 hover:text-[var(--cF9F0F4)]'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0 text-[var(--cFFA8C8)]" strokeWidth={1.75} />
                        <span className="whitespace-nowrap lg:whitespace-normal">{title}</span>
                      </button>
                    );
                  })}
                </div>
              </nav>
            </aside>

            {/* Content area */}
            <div className="space-y-8 lg:col-span-9">
              {filteredSections.length === 0 ? (
                <div className="rounded-2xl border border-[var(--cFFC0D8)]/15 bg-[var(--c1A1021)]/90 p-8 text-center">
                  <p className="text-base font-medium text-[var(--cF9F0F4)]">
                    No matching docs sections found.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-[var(--cF26C9C)] px-4 text-xs font-semibold text-[var(--c120B16)] hover:brightness-110"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                filteredSections.map(({ id, title, eyebrow, icon: Icon, summary, items }) => (
                  <article
                    key={id}
                    id={`doc-${id}`}
                    className="scroll-mt-24 rounded-2xl border border-[var(--cFFC0D8)]/15 bg-[var(--c1A1021)]/90 p-6 sm:p-8"
                  >
                    <div className="flex items-start gap-3.5 border-b border-[var(--cFFC0D8)]/10 pb-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--cFFC0D8)]/18 bg-[var(--c25162E)]">
                        <Icon className="h-5 w-5 text-[var(--cFFA8C8)]" strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#FFC978]">
                          {eyebrow}
                        </p>
                        <h2 className="mt-0.5 text-2xl font-bold tracking-[-0.02em] text-[var(--cF9F0F4)]">
                          {title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--cB9A3B5)] sm:text-[15px]">
                          {summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-6">
                      {items.map((item) => (
                        <div key={item.heading}>
                          <h3 className="text-base font-semibold text-[var(--cF9F0F4)] sm:text-lg">
                            {item.heading}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--cB9A3B5)]">
                            {item.body}
                          </p>
                          {item.points && (
                            <ul className="mt-3 space-y-2 text-sm text-[var(--cF9F0F4)]/90">
                              {item.points.map((point) => (
                                <li key={point} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[var(--cF26C9C)]"
                                  />
                                  <span className="leading-relaxed">{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {item.code && (
                            <pre className="mt-3 overflow-x-auto rounded-xl border border-[var(--cFFC0D8)]/14 bg-[var(--c120B16)]/90 p-4 font-mono text-xs leading-relaxed text-[var(--cF9F0F4)]/90">
                              <code>{item.code}</code>
                            </pre>
                          )}
                        </div>
                      ))}
                    </div>

                    {id === 'contributing' && (
                      <div className="mt-7 flex flex-wrap gap-3 border-t border-[var(--cFFC0D8)]/10 pt-5">
                        <a
                          href={SITE_CONFIG.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--cFFC0D8)]/20 bg-[var(--c25162E)] px-4 text-sm font-semibold text-[var(--cF9F0F4)] transition-colors duration-200 hover:border-[var(--cFFA8C8)]/45"
                        >
                          <Github className="h-4 w-4" strokeWidth={1.85} />
                          <span>Open GitHub Repo</span>
                          <ArrowUpRight className="h-4 w-4 text-[var(--cB9A3B5)]" />
                        </a>
                        <a
                          href={SITE_CONFIG.links.feedbackForm}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sakura-btn-sheen inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--cF26C9C)] px-4 text-sm font-semibold text-[var(--c120B16)] transition-all duration-200 hover:brightness-110"
                        >
                          <MessageSquarePlus className="h-4 w-4" strokeWidth={2} />
                          <span>Open Feedback Form</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    )}
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      <PagePager
        prev={{ route: 'technology', label: 'Technology', hint: 'Architecture' }}
        next={{ route: 'download', label: 'Download', hint: 'Releases' }}
        onNavigate={onNavigate}
      />
    </div>
  );
}
