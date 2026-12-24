import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import { Flower2, Heart, Music, Sparkles, Sun, Moon } from 'lucide-react';
import { MOBS, type MobId, type MobProfile } from '../data/mobs';
import { VoxelMobArt } from './VoxelMobArt';

interface BurstParticle {
  id: number;
  mobId: MobId;
  type: MobProfile['reactionType'];
  offsetX: string;
}

interface MobMeadowProps {
  compact?: boolean;
  onExploreMobs?: () => void;
}

const MOTION_CLASS: Record<MobProfile['motionStyle'], string> = {
  float: 'animate-mob-float',
  bounce: 'animate-mob-bounce',
  hop: 'animate-mob-hop',
  wander: 'animate-mob-wander',
};

function BurstGlyph({ type }: { type: MobProfile['reactionType'] }) {
  switch (type) {
    case 'hearts':
      return <Heart className="h-4 w-4 fill-[var(--cF26C9C)] text-[var(--cFFA8C8)]" strokeWidth={1.6} />;
    case 'petals':
      return <Flower2 className="h-4 w-4 text-[var(--cFFA8C8)]" strokeWidth={1.8} />;
    case 'notes':
      return <Music className="h-4 w-4 text-[#D8B4FE]" strokeWidth={1.9} />;
    case 'sparkles':
      return <Sparkles className="h-4 w-4 text-[#FFC978]" strokeWidth={1.8} />;
  }
}

export function MobMeadow({ compact = false, onExploreMobs }: MobMeadowProps) {
  const [popped, setPopped] = useState<Partial<Record<MobId, number>>>({});
  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const [activeBubble, setActiveBubble] = useState<{ mobId: MobId; text: string; key: number } | null>(null);
  const [selectedMob, setSelectedMob] = useState<MobProfile>(MOBS[0]);
  const [lanternsBright, setLanternsBright] = useState(true);
  const [petalShower, setPetalShower] = useState<number[]>([]);
  const [petCount, setPetCount] = useState(0);
  const nextIdRef = useRef(1);

  const visibleMobs = compact ? MOBS.slice(0, 4) : MOBS;

  const triggerMob = useCallback((mob: MobProfile) => {
    const idBase = nextIdRef.current++;
    setSelectedMob(mob);
    setPetCount((c) => c + 1);
    setPopped((prev) => ({ ...prev, [mob.id]: idBase }));
    setActiveBubble({ mobId: mob.id, text: mob.quote, key: idBase });

    const newBursts: BurstParticle[] = [-20, 0, 20].map((dx, i) => ({
      id: idBase * 10 + i,
      mobId: mob.id,
      type: mob.reactionType,
      offsetX: `${dx}px`,
    }));
    setBursts((prev) => [...prev.slice(-18), ...newBursts]);

    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !newBursts.some((nb) => nb.id === b.id)));
    }, 950);
  }, []);

  const handleFeedAll = () => {
    const batchId = nextIdRef.current++;
    setPetCount((c) => c + visibleMobs.length);
    const nextPopped: Partial<Record<MobId, number>> = {};
    const addedBursts: BurstParticle[] = [];
    visibleMobs.forEach((mob, i) => {
      nextPopped[mob.id] = batchId + i;
      addedBursts.push({
        id: (batchId + i) * 10,
        mobId: mob.id,
        type: 'hearts',
        offsetX: i % 2 === 0 ? '-12px' : '12px',
      });
    });
    setPopped((prev) => ({ ...prev, ...nextPopped }));
    setBursts((prev) => [...prev.slice(-18), ...addedBursts]);
    setActiveBubble({
      mobId: visibleMobs[1]?.id ?? visibleMobs[0].id,
      text: 'Yay! Treats for everyone!',
      key: batchId,
    });
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !addedBursts.some((nb) => nb.id === b.id)));
    }, 950);
  };

  const handleDropPetals = () => {
    const id = nextIdRef.current++;
    const drops = Array.from({ length: 12 }, (_, idx) => id * 100 + idx);
    setPetalShower((prev) => [...prev.slice(-24), ...drops]);
    window.setTimeout(() => {
      setPetalShower((prev) => prev.filter((p) => !drops.includes(p)));
    }, 3400);
  };

  useEffect(() => {
    if (!activeBubble) return;
    const t = window.setTimeout(() => {
      setActiveBubble((curr) => (curr && curr.key === activeBubble.key ? null : curr));
    }, 2300);
    return () => window.clearTimeout(t);
  }, [activeBubble]);

  return (
    <div className="space-y-6">
      {/* Interactive Controls Toolbar (Full sanctuary mode) */}
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleFeedAll}
              className="sakura-btn-sheen inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--cF26C9C)] px-4 text-sm font-semibold text-[var(--c120B16)] shadow-[0_6px_22px_rgba(var(--rF26C9C),0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.97]"
            >
              <Heart className="h-4 w-4 fill-[var(--c120B16)]/25" strokeWidth={2} />
              <span>Feed Treats</span>
            </button>
            <button
              type="button"
              onClick={handleDropPetals}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--cFFC0D8)]/18 bg-[var(--c1A1021)]/90 px-4 text-sm font-semibold text-[var(--cF9F0F4)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--cFFA8C8)]/45 hover:bg-[var(--c25162E)] active:scale-[0.97]"
            >
              <Flower2 className="h-4 w-4 text-[var(--cFFA8C8)]" strokeWidth={1.85} />
              <span>Drop Petals</span>
            </button>
            <button
              type="button"
              onClick={() => setLanternsBright((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--cFFC0D8)]/18 bg-[var(--c1A1021)]/90 px-4 text-sm font-semibold text-[var(--cF9F0F4)] transition-all duration-200 hover:border-[#FFC978]/45 hover:bg-[var(--c25162E)] active:scale-[0.97]"
            >
              {lanternsBright ? (
                <Sun className="h-4 w-4 text-[#FFC978]" strokeWidth={1.85} />
              ) : (
                <Moon className="h-4 w-4 text-[#D8B4FE]" strokeWidth={1.85} />
              )}
              <span>{lanternsBright ? 'Lanterns Glow' : 'Soft Twilight'}</span>
            </button>
          </div>

          <p className="text-xs font-medium text-[var(--cB9A3B5)] sm:text-sm">
            Pets given:{' '}
            <span className="font-mono font-semibold text-[#FFC978] tabular-nums">
              {petCount}
            </span>
          </p>
        </div>
      )}

      {/* Moonlit Blossom Meadow Stage */}
      <div
        className={`relative overflow-hidden rounded-3xl border border-[var(--cFFC0D8)]/16 shadow-[0_20px_70px_rgba(var(--r0B070E),0.65)] transition-colors duration-500 ${
          compact ? 'min-h-[210px] sm:min-h-[230px]' : 'min-h-[290px] sm:min-h-[340px]'
        }`}
        style={{
          background: lanternsBright
            ? 'linear-gradient(180deg, var(--c160D21) 0%, var(--c341736) 48%, var(--c5D2448) 82%, var(--c241326) 100%)'
            : 'linear-gradient(180deg, var(--c0D0916) 0%, var(--c1C112B) 55%, var(--c2D1838) 86%, var(--c140D1B) 100%)',
        }}
      >
        {/* Starry sky & crescent moon inside meadow */}
        <div aria-hidden="true" className="star-sky pointer-events-none absolute inset-0 opacity-85" />

        {/* Hanging glowing lanterns */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 flex justify-around px-6 transition-opacity duration-500 ${
            lanternsBright ? 'opacity-100' : 'opacity-30'
          }`}
        >
          {['h-8', 'h-12', 'h-9', 'h-14'].map((len, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className={`w-px bg-[var(--cFFC0D8)]/35 ${len}`} />
              <div className="relative h-4 w-3.5 rounded-[3px] border border-[#FFE5B0]/70 bg-[#FFC978] shadow-[0_0_24px_8px_rgba(255,201,120,0.42)]">
                <div className="absolute inset-0.5 rounded-[2px] bg-[#FFF5D6]/85" />
              </div>
            </div>
          ))}
        </div>

        {/* Extra shower petals when Drop Petals is clicked */}
        {petalShower.map((p, i) => (
          <span
            key={p}
            aria-hidden="true"
            className="animate-sakura-fall pointer-events-none absolute top-0 h-2 w-2.5 rounded-[2px_4px_2px_4px] bg-[var(--cFFA8C8)] shadow-[0_0_8px_rgba(var(--rFFA8C8),0.6)]"
            style={
              {
                left: `${(i * 19 + (p % 17)) % 94}%`,
                '--petal-dur': `${2.6 + (i % 4) * 0.45}s`,
                '--petal-delay': `${(i % 5) * 0.08}s`,
                '--sway-x': i % 2 === 0 ? '26px' : '-26px',
                '--end-x': i % 2 === 0 ? '-14px' : '14px',
              } as CSSProperties
            }
          />
        ))}

        {/* Soft glowing blossom ground */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--c140D1B)] via-[var(--c26142C)]/90 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-[var(--c25162E)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-3 h-1 bg-[var(--cF26C9C)]/25"
        />

        {/* Meadow Header Note (compact mode) */}
        {compact && (
          <div className="relative z-10 flex items-center justify-between gap-3 px-5 pt-4 sm:px-6">
            <p className="text-xs font-medium text-[var(--cF9F0F4)]/90 sm:text-sm">
              Tap a mob to say hi
            </p>
            {onExploreMobs && (
              <button
                type="button"
                onClick={onExploreMobs}
                className="min-h-[36px] text-xs font-semibold text-[var(--cFFA8C8)] transition-colors duration-200 hover:text-[#FFC978]"
              >
                Open Mob Sanctuary →
              </button>
            )}
          </div>
        )}

        {/* Interactive Wandering Voxel Mobs Row */}
        <div
          className={`relative z-10 grid items-end justify-items-center gap-2 px-3 pb-4 sm:px-6 ${
            compact
              ? 'mt-6 grid-cols-2 sm:mt-8 sm:grid-cols-4'
              : 'mt-16 grid-cols-2 sm:mt-20 sm:grid-cols-3 lg:grid-cols-6'
          }`}
        >
          {visibleMobs.map((mob) => {
            const popKey = popped[mob.id];
            const mobBursts = bursts.filter((b) => b.mobId === mob.id);
            const showBubble = activeBubble?.mobId === mob.id;
            const isSelected = !compact && selectedMob.id === mob.id;

            return (
              <div key={mob.id} className="relative flex flex-col items-center">
                {/* Floating speech bubble reaction */}
                {showBubble && activeBubble && (
                  <div
                    key={activeBubble.key}
                    className="animate-toast-pop pointer-events-none absolute -top-11 left-1/2 z-30 whitespace-nowrap rounded-xl border border-[var(--cFFC0D8)]/30 bg-[var(--c120B16)]/95 px-2.5 py-1 text-[11px] font-medium text-[var(--cF9F0F4)] shadow-lg"
                  >
                    {activeBubble.text}
                  </div>
                )}

                {/* Reaction hearts / sparkles / petals / music notes */}
                {mobBursts.map((b) => (
                  <span
                    key={b.id}
                    aria-hidden="true"
                    className="animate-reaction-burst pointer-events-none absolute top-0 left-1/2 -ml-2 z-20"
                    style={{ '--rx': b.offsetX } as CSSProperties}
                  >
                    <BurstGlyph type={b.type} />
                  </span>
                ))}

                {/* Interactive clickable mob button */}
                <button
                  type="button"
                  onClick={() => triggerMob(mob)}
                  aria-label={`Pet ${mob.name}`}
                  className={`group relative flex min-h-[84px] min-w-[84px] flex-col items-center justify-end rounded-2xl px-2 pb-1.5 pt-2 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-[var(--cFFA8C8)] sm:min-h-[96px] sm:min-w-[96px] ${
                    isSelected ? 'bg-[var(--cF26C9C)]/14 ring-1 ring-[var(--cFFA8C8)]/40' : 'hover:bg-[var(--cFFC0D8)]/8'
                  }`}
                >
                  {/* Soft floor shadow */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1.5 h-2 w-12 rounded-full bg-[#010a10]/60 blur-[2px]"
                  />

                  <div
                    key={popKey ?? 'idle'}
                    className={popKey ? 'animate-mob-pop' : MOTION_CLASS[mob.motionStyle]}
                  >
                    <VoxelMobArt
                      mobId={mob.id}
                      className={`relative z-10 drop-shadow-[0_6px_14px_rgba(0,0,0,0.4)] transition-transform duration-200 group-hover:scale-110 ${
                        compact ? 'h-16 w-16 sm:h-[72px] sm:w-[72px]' : 'h-16 w-16 sm:h-20 sm:w-20'
                      }`}
                    />
                  </div>
                </button>

                <span className="mt-1 text-center text-[11px] font-medium text-[var(--cF9F0F4)]/85 sm:text-xs">
                  {mob.name.split(' ')[1] ?? mob.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Mob Spotlight & Full Roster (Sanctuary mode only) */}
      {!compact && (
        <div className="space-y-6">
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-[var(--cFFC0D8)]/16 bg-[var(--c1A1021)]/90 p-6 sm:flex-row sm:p-7">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[var(--cFFC0D8)]/20 bg-[var(--c25162E)] shadow-inner">
              <div className={MOTION_CLASS[selectedMob.motionStyle]}>
                <VoxelMobArt mobId={selectedMob.id} className="h-20 w-20" />
              </div>
            </div>
            <div className="min-w-0 flex-1 text-center sm:text-left">
              <p className="text-xs font-medium text-[var(--cFFA8C8)]">
                {selectedMob.biome} <span aria-hidden="true">·</span> {selectedMob.mood}
              </p>
              <h3 className="mt-1 text-2xl font-bold tracking-[-0.02em] text-[var(--cF9F0F4)]">
                {selectedMob.name}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--cB9A3B5)] sm:text-base">
                {selectedMob.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => triggerMob(selectedMob)}
              className="sakura-btn-sheen inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[var(--cF26C9C)] px-5 text-sm font-semibold text-[var(--c120B16)] transition-all duration-200 hover:brightness-110 active:scale-[0.97]"
            >
              <Sparkles className="h-4 w-4" strokeWidth={2} />
              <span>Say Hi</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MOBS.map((mob) => {
              const isSelected = selectedMob.id === mob.id;
              return (
                <button
                  key={mob.id}
                  type="button"
                  onClick={() => triggerMob(mob)}
                  className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                    isSelected
                      ? 'border-[var(--cF26C9C)]/50 bg-[var(--c25162E)]'
                      : 'border-[var(--cFFC0D8)]/12 bg-[var(--c1A1021)]/85 hover:border-[var(--cFFA8C8)]/35 hover:bg-[var(--c1A1021)]'
                  }`}
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[var(--c120B16)]/75">
                    <VoxelMobArt
                      mobId={mob.id}
                      className="h-12 w-12 transition-transform duration-200 group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="truncate text-base font-semibold text-[var(--cF9F0F4)]">
                      {mob.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-[var(--cFFA8C8)]">
                      {mob.biome}
                    </p>
                    <p className="mt-1 truncate text-xs text-[var(--cB9A3B5)]">
                      {mob.mood}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
