import { CheckCircle2, Cpu, HardDrive, Layers, Monitor, Smartphone, Wifi } from 'lucide-react';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

const MINIMUM_REQUIREMENTS = [
  {
    icon: Smartphone,
    component: 'OS',
    requirement: 'Android 9.0 (Pie) or newer',
  },
  {
    icon: Cpu,
    component: 'Processor',
    requirement: 'ARM64 recommended; other supported ABIs depend on build',
  },
  {
    icon: Layers,
    component: 'RAM',
    requirement: '3 GB minimum system RAM',
  },
  {
    icon: Monitor,
    component: 'Graphics',
    requirement: 'OpenGL ES 3.0 compatible GPU',
  },
  {
    icon: Monitor,
    component: 'Vulkan',
    requirement: 'Vulkan 1.0 supported, not mandatory',
  },
  {
    icon: HardDrive,
    component: 'Storage',
    requirement: '2.5 GB free storage (APK, assets, and world data)',
  },
  {
    icon: Wifi,
    component: 'Internet',
    requirement: 'Required for downloading game files and online features',
  },
];

const RECOMMENDED_SPECS = [
  'Android 12 or newer',
  'Snapdragon 6-series or equivalent processor',
  '6 GB RAM or more',
  'Vulkan-compatible GPU',
  '64-bit ARM processor',
];

export function SystemRequirements() {
  return (
    <section
      id="requirements"
      className="relative border-t border-[var(--cFFC0D8)]/8 bg-[var(--c120B16)] py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
              System Requirements
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.8vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--cF9F0F4)]">
              Check if your device is ready.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--cB9A3B5)] sm:text-base">
              Minimum hardware requirements to run Rustium on Android, plus what we recommend for a smoother experience.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-12">
          {/* Minimum Requirements Table */}
          <Reveal delayMs={40} className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[var(--cFFC0D8)]/15 bg-[var(--c1A1021)]/90">
              <div className="border-b border-[var(--cFFC0D8)]/10 px-5 py-4 sm:px-6">
                <h3 className="text-base font-semibold text-[var(--cF9F0F4)] sm:text-lg">
                  Minimum System Requirements
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--cFFC0D8)]/10 bg-[var(--c120B16)]/45 text-xs uppercase tracking-wider text-[var(--cB9A3B5)]">
                      <th scope="col" className="px-5 py-3 font-medium sm:px-6">
                        Component
                      </th>
                      <th scope="col" className="px-5 py-3 font-medium sm:px-6">
                        Minimum requirement
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--cFFC0D8)]/10">
                    {MINIMUM_REQUIREMENTS.map(({ icon: Icon, component, requirement }) => (
                      <tr
                        key={component}
                        className="transition-colors duration-150 hover:bg-[var(--c25162E)]/45"
                      >
                        <th
                          scope="row"
                          className="whitespace-nowrap px-5 py-3.5 font-medium text-[var(--cF9F0F4)] sm:px-6"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Icon className="h-4 w-4 shrink-0 text-[var(--cFFA8C8)]" strokeWidth={1.75} />
                            <span>{component}</span>
                          </span>
                        </th>
                        <td className="px-5 py-3.5 leading-relaxed text-[var(--cB9A3B5)] sm:px-6">
                          {requirement}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          {/* Recommended Specs Card */}
          <Reveal delayMs={100} className="lg:col-span-4">
            <SpotlightCard className="flex h-full flex-col rounded-2xl border border-[var(--cF26C9C)]/35 bg-[var(--c25162E)]/90 p-6 sm:p-7">
              <div className="relative z-10 flex h-full flex-col">
                <p className="text-xs font-medium tracking-[0.06em] text-[#FFC978]">
                  Smoother Experience
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[var(--cF9F0F4)]">
                  Recommended
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--cB9A3B5)] sm:text-sm">
                  For steadier frame rates and longer sessions:
                </p>

                <ul className="mt-5 space-y-3 text-sm text-[var(--cF9F0F4)]/90">
                  {RECOMMENDED_SPECS.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cFFA8C8)]"
                        strokeWidth={2}
                      />
                      <span className="leading-snug">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
