// Developer-supplied figures. The note below states they come from a side-by-side test on low-end devices.
const RESULTS = [
  { name: 'Rustium', fps: 91, color: 'var(--cF26C9C)' },
  { name: 'Winlator', fps: 29, color: '#FFC978' },
];

export function Benchmark() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-[var(--cFFC0D8)]/15 bg-[var(--c1A1021)]/90 p-5 text-[var(--cF9F0F4)] sm:p-8">
        <h2 className="text-2xl font-bold sm:text-3xl">3× the frame rate</h2>
        <p className="mt-2 text-sm text-[var(--cB9A3B5)]">Rustium compared with Winlator, a popular PC emulator for Android.</p>
        {RESULTS.map((r) => (
          <div key={r.name} className="mt-6">
            <div className="mb-2 flex items-baseline justify-between">
              <span className="font-semibold">{r.name}</span>
              <span className="text-3xl font-bold tabular-nums">{r.fps} <small className="text-sm font-normal">fps</small></span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-[var(--cFFC0D8)]/15">
              <div className="h-full rounded-full" style={{ width: `${(r.fps / RESULTS[0].fps) * 100}%`, background: r.color }} />
            </div>
          </div>
        ))}
        <p className="mt-6 text-xs text-[var(--cB9A3B5)]">
          Side-by-side comparison of Rustium and Winlator under standard gameplay conditions on low-end devices.
        </p>
      </div>
    </section>
  );
}
