import { SITE_CONFIG } from '../data/siteConfig';

const FEATURES = [
  ['Touch, keyboard & mouse', 'Play with a joystick or directional pad, USB/Bluetooth HID keyboard and mouse with pointer capture, or standard Android gamepads.'],
  ['In-launcher mods & shaders', 'Install and manage mods, shader packs, and resource packs directly inside the launcher with OpenGL ES 3.0 and optional Vulkan 1.0 support.'],
  ['Telemetry & multiplayer', 'Join Java Edition multiplayer servers from your phone while tracking live FPS, frame time, and CPU/GPU load on screen.'],
];

const FAQ = [
  ['Which version should I download?', 'It depends on your device’s chip. Most recent phones use ARM64. The download page explains how to check.'],
  ['Is this an official Minecraft app?', 'No. Rustium is an independent community project and is not affiliated with Mojang or Microsoft.'],
  ['Where do I get updates?', 'From the official GitHub page. Avoid reuploads from other sites.'],
  ['How do I report a bug or suggest a feature?', 'Open an issue on GitHub with your device model, chip and steps to reproduce — or use the feedback form in the Community section if you prefer not to use GitHub.'],
];

const card = 'rounded-2xl border border-[var(--cFFC0D8)]/15 bg-[var(--c1A1021)]/90 p-6';

export function HomeExtras() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h2 className="text-3xl font-bold text-[var(--cF9F0F4)]">Made for your phone</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {FEATURES.map(([title, body]) => (
          <div key={title} className={card}>
            <h3 className="font-semibold text-[var(--cF9F0F4)]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--cB9A3B5)]">{body}</p>
          </div>
        ))}
      </div>
      <h2 className="mt-14 text-3xl font-bold text-[var(--cF9F0F4)]">Questions</h2>
      <div className="mt-6 grid gap-3">
        {FAQ.map(([q, a]) => (
          <details key={q} className={card}>
            <summary className="cursor-pointer font-semibold text-[var(--cF9F0F4)]">{q}</summary>
            <p className="mt-3 text-sm leading-relaxed text-[var(--cB9A3B5)]">
              {a}
              {q.includes('report a bug') && (
                <>
                  {' '}
                  <a
                    href={SITE_CONFIG.links.feedbackForm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--cFFA8C8)] underline decoration-[var(--cF26C9C)]/50 underline-offset-4 hover:text-[var(--cF9F0F4)]"
                  >
                    Open Feedback Form
                  </a>
                </>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
