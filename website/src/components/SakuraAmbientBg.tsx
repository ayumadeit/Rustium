import type { CSSProperties } from 'react';

const PETALS: {
  left: string;
  size: string;
  dur: string;
  delay: string;
  sway: string;
  endX: string;
  color: string;
}[] = [
  { left: '6%', size: '7px', dur: '17s', delay: '-2s', sway: '34px', endX: '-16px', color: 'var(--cFFA8C8)' },
  { left: '16%', size: '6px', dur: '21s', delay: '-9s', sway: '-28px', endX: '24px', color: 'var(--cF26C9C)' },
  { left: '28%', size: '8px', dur: '19s', delay: '-5s', sway: '42px', endX: '-12px', color: '#FFC8DC' },
  { left: '41%', size: '5px', dur: '23s', delay: '-14s', sway: '-32px', endX: '22px', color: 'var(--cFFA8C8)' },
  { left: '53%', size: '7px', dur: '16s', delay: '-7s', sway: '26px', endX: '-22px', color: '#F792B8' },
  { left: '66%', size: '6px', dur: '20s', delay: '-12s', sway: '-38px', endX: '16px', color: '#FFC8DC' },
  { left: '78%', size: '8px', dur: '18s', delay: '-3s', sway: '30px', endX: '-20px', color: 'var(--cF26C9C)' },
  { left: '89%', size: '6px', dur: '22s', delay: '-16s', sway: '-26px', endX: '12px', color: 'var(--cFFA8C8)' },
  { left: '95%', size: '5px', dur: '17.5s', delay: '-10s', sway: '-22px', endX: '-28px', color: '#FFD4E5' },
];

const FIREFLIES: {
  left: string;
  top: string;
  size: string;
  dur: string;
  delay: string;
  fx: string;
}[] = [
  { left: '12%', top: '32%', size: '4px', dur: '10s', delay: '0s', fx: '18px' },
  { left: '24%', top: '68%', size: '3px', dur: '13s', delay: '-4s', fx: '-14px' },
  { left: '48%', top: '52%', size: '4px', dur: '11s', delay: '-2s', fx: '20px' },
  { left: '74%', top: '36%', size: '4px', dur: '12s', delay: '-6s', fx: '-18px' },
  { left: '88%', top: '72%', size: '3px', dur: '14s', delay: '-8s', fx: '12px' },
  { left: '62%', top: '82%', size: '3px', dur: '10.5s', delay: '-3s', fx: '-16px' },
];

export function SakuraAmbientBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden opacity-80"
    >
      {/* Gently falling voxel-inspired cherry blossom petals */}
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          className="animate-sakura-fall absolute top-0 rounded-[2px_4px_2px_4px] shadow-[0_0_8px_rgba(var(--rFFA8C8),0.45)]"
          style={
            {
              left: petal.left,
              width: petal.size,
              height: `calc(${petal.size} * 0.72)`,
              backgroundColor: petal.color,
              '--petal-dur': petal.dur,
              '--petal-delay': petal.delay,
              '--sway-x': petal.sway,
              '--end-x': petal.endX,
            } as CSSProperties
          }
        />
      ))}

      {/* Cute warm golden lantern fireflies softly drifting */}
      {FIREFLIES.map((ff, idx) => (
        <span
          key={idx}
          className="animate-firefly absolute rounded-full bg-[#FFD993] shadow-[0_0_12px_3px_rgba(255,201,120,0.55)]"
          style={
            {
              left: ff.left,
              top: ff.top,
              width: ff.size,
              height: ff.size,
              '--ff-dur': ff.dur,
              '--ff-delay': ff.delay,
              '--ff-x': ff.fx,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
