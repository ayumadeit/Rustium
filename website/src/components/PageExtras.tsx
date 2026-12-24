const CONTENT = {
  gallery: {
    title: 'What you’re seeing',
    items: [
      ['Biomes', 'Spruce forest, lakeside, desert and snowy plains, all captured in Rustium on Android.'],
      ['Controls', 'The shots show both movement styles, a joystick and a directional pad.'],
      ['Multiplayer', 'The lobby shot shows Rustium connected to the Hypixel server.'],
      ['On-screen buttons', 'Chat, pause and settings sit along the top of the screen.'],
      ['Hotbar', 'The nine-slot hotbar stays at the bottom, as in Java Edition.'],
      ['Full view', 'Tap any screenshot to open it full screen.'],
    ],
  },
  technology: {
    title: 'Reading the performance overlay',
    items: [
      ['FPS', 'Frames drawn each second. Higher means smoother movement.'],
      ['Frame time', 'Milliseconds spent on a frame, with the recent maximum. Spikes are felt as stutter.'],
      ['CPU and GPU', 'Time each processor spends per frame. The larger number is usually what limits you.'],
      ['Why Rust', 'Rust manages memory without a garbage collector and catches many memory errors at compile time.'],
      ['Based on Horizon', 'Rustium draws on Horizon, a Rust implementation of Minecraft Java Edition for PC.'],
      ['Lower your load', 'If frames drop, try a shorter render distance first.'],
    ],
  },
  mobs: {
    title: 'Ocean life in Java Edition',
    items: [
      ['Dolphins', 'Swim near one and you get Dolphin’s Grace, a boost to your swimming speed.'],
      ['Turtles', 'They return to their home beach to lay eggs. A baby drops a scute when it grows up.'],
      ['Axolotls', 'Found in water in lush caves. They attack drowned and most other aquatic mobs.'],
      ['Drowned', 'Underwater zombies. Some carry a trident.'],
      ['Guardians', 'Found around ocean monuments, they attack with a beam.'],
      ['Tropical fish', 'Scoop one up with a water bucket to take it home.'],
    ],
  },
  about: {
    title: 'What Rustium stands for',
    items: [
      ['Open', 'Progress and source are shared on GitHub.'],
      ['Mobile first', 'Controls and layout are designed around touch screens.'],
      ['Independent', 'A community project, not affiliated with Mojang or Microsoft.'],
      ['Built on GitHub', 'Releases and source live in one official place.'],
      ['Report bugs', 'Open an issue with your device, chip and the steps that caused it.'],
      ['Trademarks', 'Minecraft is a trademark of Microsoft Corporation.'],
    ],
  },
};

export function PageExtras({ page }: { page: keyof typeof CONTENT }) {
  const { title, items } = CONTENT[page];
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h2 className="text-2xl font-bold text-[var(--cF9F0F4)] sm:text-3xl">{title}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map(([name, body]) => (
          <div key={name} className="rounded-2xl border border-[var(--cFFC0D8)]/15 bg-[var(--c1A1021)]/90 p-6">
            <h3 className="font-semibold text-[var(--cF9F0F4)]">{name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--cB9A3B5)]">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
