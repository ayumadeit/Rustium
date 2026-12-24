import {
  Activity,
  Gamepad2,
  Globe,
  Keyboard,
  Layers,
  Package,
  Sparkles,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

const CAPABILITIES = [
  {
    icon: Keyboard,
    tag: 'Input',
    title: 'Keyboard & Mouse (HID)',
    description:
      'Full USB/OTG and Bluetooth HID keyboard and mouse support with pointer capture and desktop-style keybinds, alongside customizable touch controls.',
  },
  {
    icon: Package,
    tag: 'Launcher',
    title: 'In-Launcher Mod Support',
    description:
      'Browse, install, enable, and manage mods directly from the Rustium launcher without manually editing game directories or external file managers.',
  },
  {
    icon: Sparkles,
    tag: 'Rendering',
    title: 'Shader Packs',
    description:
      'Install and switch shader packs inside the launcher, running on OpenGL ES 3.0 or optional Vulkan 1.0 rendering backends depending on your GPU.',
  },
  {
    icon: Layers,
    tag: 'Assets',
    title: 'Resource & Texture Packs',
    description:
      'Manage resource packs, textures, and asset overrides natively within the launcher with isolated per-instance organization.',
  },
  {
    icon: Gamepad2,
    tag: 'Input',
    title: 'Controller / Gamepad Ready',
    description:
      'Supports Bluetooth and wired USB gamepads via standard Android InputDevice mapping for handheld and docked play.',
  },
  {
    icon: Globe,
    tag: 'Networking',
    title: 'Multiplayer & Live Telemetry',
    description:
      'Connect directly to Java Edition servers with real-time HUD telemetry tracking FPS, frame times, and CPU/GPU load.',
  },
];

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative border-t border-[var(--cFFC0D8)]/8 bg-[var(--c1A1021)] py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
              <Activity className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Input &amp; Launcher Capabilities</span>
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.8vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--cF9F0F4)]">
              Desktop-class control and extensibility.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--cB9A3B5)] sm:text-base">
              Built around native Android APIs so peripherals, mods, shaders, and resource packs work seamlessly from one unified launcher.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {CAPABILITIES.map(({ icon: Icon, tag, title, description }, idx) => (
            <Reveal key={title} delayMs={idx * 55}>
              <SpotlightCard className="group h-full rounded-2xl border border-[var(--cFFC0D8)]/12 bg-[var(--c120B16)]/90 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--cF26C9C)]/45 sm:p-7">
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--cFFC0D8)]/18 bg-[var(--c25162E)]/90 transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-5 w-5 text-[var(--cFFA8C8)]" strokeWidth={1.75} />
                    </div>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#FFC978]">
                      {tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-[var(--cF9F0F4)]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--cB9A3B5)]">
                    {description}
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
