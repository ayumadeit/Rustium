interface DitheredMagmaBackdropProps {
  intensity?: 'strong' | 'soft';
}

export function DitheredMagmaBackdrop({ intensity = 'strong' }: DitheredMagmaBackdropProps) {
  const isStrong = intensity === 'strong';

  return (
    <div aria-hidden="true" className="magma pointer-events-none absolute inset-0 overflow-hidden">
      {/* Flowing sakura rose, berry-plum & honey-gold waves underneath halftone grid */}
      <div
        className={`animate-wave-a absolute -left-24 bottom-0 h-[85%] w-[65%] rounded-full blur-3xl ${
          isStrong ? 'opacity-75' : 'opacity-48'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(var(--rF26C9C),0.48) 0%, rgba(164,46,102,0.26) 45%, transparent 72%)',
        }}
      />
      <div
        className={`animate-wave-b absolute -right-24 bottom-4 h-[90%] w-[68%] rounded-full blur-3xl ${
          isStrong ? 'opacity-72' : 'opacity-45'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(162,78,186,0.34) 0%, rgba(255,201,120,0.18) 46%, transparent 74%)',
        }}
      />
      <div
        className={`animate-glow-breathe absolute inset-x-0 bottom-0 h-56 ${
          isStrong ? 'opacity-65' : 'opacity-38'
        }`}
        style={{
          background:
            'linear-gradient(to top, rgba(var(--rF26C9C),0.26) 0%, rgba(168,54,114,0.08) 50%, transparent 100%)',
        }}
      />

      {/* Crisp Bayer-like pixel halftone overlay */}
      <div className="voxel-dither-mask absolute inset-0 opacity-85" />

      {/* Gentle top/bottom fade into adjacent plum-midnight sections */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--c120B16)] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--c120B16)]/80 to-transparent" />
    </div>
  );
}
