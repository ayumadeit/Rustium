import { useEffect } from 'react';

const SCENES: Record<string, string> = {
  home: '/assets/aistudio/ocean_reef.jpg',
  gallery: '/assets/aistudio/ocean_dolphins.jpg',
  technology: '/assets/aistudio/ocean_grotto.jpg',
  mobs: '/assets/aistudio/ocean_axolotls.jpg',
  docs: '/assets/aistudio/ocean_grotto.jpg',
  about: '/assets/aistudio/ocean_battle.jpg',
  download: '/assets/aistudio/ocean_reef.jpg',
};

export function OceanScenery({ page }: { page: string }) {
  const sceneUrl = SCENES[page] ?? SCENES.home;

  useEffect(() => {
    const unique = Array.from(new Set(Object.values(SCENES)));
    unique.forEach((url) => {
      const preload = new Image();
      preload.src = url;
    });
  }, []);

  return (
    <div aria-hidden="true" className="ocean">
      <div
        key={page}
        role="presentation"
        className="scene bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url("${sceneUrl}")` }}
      />
      <div className="shade" />
      <div className="rays" />
      {Array.from({ length: 16 }, (_, i) => (
        <span key={i} className="bubble" style={{ left: `${(i * 29 + 4) % 100}%`, width: 5 + (i % 3) * 3, height: 5 + (i % 3) * 3, animationDuration: `${12 + (i % 5) * 3}s`, animationDelay: `${-i * 1.7}s` }} />
      ))}
    </div>
  );
}
