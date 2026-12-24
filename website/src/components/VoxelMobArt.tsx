import type { MobId } from '../data/mobs';

interface VoxelMobArtProps {
  mobId: MobId;
  className?: string;
}

export function VoxelMobArt({ mobId, className = 'h-16 w-16' }: VoxelMobArtProps) {
  switch (mobId) {
    case 'axolotl':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Frilly pink gills */}
          <rect x="6" y="22" width="6" height="4" rx="1" fill="var(--cF26C9C)" />
          <rect x="4" y="28" width="8" height="4" rx="1" fill="#FF8CB6" />
          <rect x="6" y="34" width="6" height="4" rx="1" fill="var(--cF26C9C)" />
          <rect x="52" y="22" width="6" height="4" rx="1" fill="var(--cF26C9C)" />
          <rect x="52" y="28" width="8" height="4" rx="1" fill="#FF8CB6" />
          <rect x="52" y="34" width="6" height="4" rx="1" fill="var(--cF26C9C)" />
          <rect x="18" y="12" width="6" height="6" rx="1" fill="var(--cF26C9C)" />
          <rect x="29" y="10" width="6" height="8" rx="1" fill="#FF8CB6" />
          <rect x="40" y="12" width="6" height="6" rx="1" fill="var(--cF26C9C)" />

          {/* Cube head & tiny body */}
          <rect x="12" y="18" width="40" height="28" rx="4" fill="#FFC8DC" />
          <rect x="12" y="40" width="40" height="6" rx="2" fill="var(--cFFA8C8)" />
          <rect x="20" y="46" width="24" height="8" rx="3" fill="var(--cFFA8C8)" />
          <rect x="16" y="50" width="6" height="6" rx="1.5" fill="var(--cF26C9C)" />
          <rect x="42" y="50" width="6" height="6" rx="1.5" fill="var(--cF26C9C)" />

          {/* Cute eyes & rosy cheeks */}
          <rect x="20" y="28" width="5" height="6" rx="1" fill="#2A1228" />
          <rect x="21" y="29" width="2" height="2" fill="#FFF7FB" />
          <rect x="39" y="28" width="5" height="6" rx="1" fill="#2A1228" />
          <rect x="40" y="29" width="2" height="2" fill="#FFF7FB" />
          <rect x="16" y="35" width="5" height="3" rx="1" fill="var(--cF26C9C)" fillOpacity="0.65" />
          <rect x="43" y="35" width="5" height="3" rx="1" fill="var(--cF26C9C)" fillOpacity="0.65" />
          {/* Little smile */}
          <rect x="28" y="34" width="8" height="2.5" rx="1" fill="#9E3B67" />
        </svg>
      );

    case 'bee':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Fluttering translucent wings */}
          <g className="animate-wing-left" style={{ transformOrigin: '26px 20px' }}>
            <rect x="10" y="10" width="18" height="12" rx="4" fill="var(--cF9F0F4)" fillOpacity="0.72" />
          </g>
          <g className="animate-wing-right" style={{ transformOrigin: '38px 20px' }}>
            <rect x="36" y="10" width="18" height="12" rx="4" fill="var(--cF9F0F4)" fillOpacity="0.72" />
          </g>

          {/* Chubby striped voxel body */}
          <rect x="12" y="22" width="40" height="26" rx="5" fill="#FFD17A" />
          <rect x="26" y="22" width="7" height="26" fill="#3B2335" />
          <rect x="38" y="22" width="7" height="26" fill="#3B2335" />
          <rect x="12" y="42" width="40" height="6" rx="2" fill="#E8A24A" fillOpacity="0.55" />

          {/* Tiny antennae */}
          <rect x="14" y="17" width="3" height="6" rx="1" fill="#3B2335" />
          <rect x="21" y="17" width="3" height="6" rx="1" fill="#3B2335" />

          {/* Soft eyes & blush */}
          <rect x="15" y="30" width="5" height="6" rx="1" fill="#2A1228" />
          <rect x="16" y="31" width="2" height="2" fill="#E6F7FF" />
          <rect x="12" y="37" width="4" height="2.5" rx="1" fill="var(--cF26C9C)" fillOpacity="0.65" />

          {/* Cute little feet */}
          <rect x="20" y="48" width="4" height="4" rx="1" fill="#3B2335" />
          <rect x="32" y="48" width="4" height="4" rx="1" fill="#3B2335" />
          <rect x="44" y="48" width="4" height="4" rx="1" fill="#3B2335" />
        </svg>
      );

    case 'fox':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Fluffy tail */}
          <rect x="44" y="36" width="14" height="12" rx="3" fill="#E86E8C" />
          <rect x="52" y="36" width="6" height="12" rx="2" fill="var(--cF9F0F4)" />

          {/* Pointy voxel ears */}
          <rect x="12" y="10" width="10" height="12" rx="2" fill="#E86E8C" />
          <rect x="14" y="12" width="5" height="6" rx="1" fill="#3A1B32" />
          <rect x="34" y="10" width="10" height="12" rx="2" fill="#E86E8C" />
          <rect x="37" y="12" width="5" height="6" rx="1" fill="#3A1B32" />

          {/* Cozy head */}
          <rect x="10" y="20" width="36" height="24" rx="4" fill="#FF89A8" />
          <rect x="10" y="36" width="36" height="8" rx="2" fill="var(--cF9F0F4)" />

          {/* Snout & dark nose */}
          <rect x="18" y="34" width="20" height="10" rx="2" fill="#FFF7FB" />
          <rect x="25" y="35" width="6" height="4" rx="1.5" fill="#2A1228" />

          {/* Cute bright eyes */}
          <rect x="16" y="28" width="5" height="5" rx="1" fill="#2A1228" />
          <rect x="17" y="29" width="2" height="2" fill="#FFF7FB" />
          <rect x="35" y="28" width="5" height="5" rx="1" fill="#2A1228" />
          <rect x="36" y="29" width="2" height="2" fill="#FFF7FB" />

          {/* Little paws */}
          <rect x="12" y="46" width="8" height="8" rx="2" fill="#3A1B32" />
          <rect x="36" y="46" width="8" height="8" rx="2" fill="#3A1B32" />
        </svg>
      );

    case 'allay':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Soft glowing aura */}
          <circle cx="32" cy="30" r="22" fill="#D8B4FE" fillOpacity="0.18" />

          {/* Fluttering translucent wings */}
          <g className="animate-wing-left" style={{ transformOrigin: '24px 36px' }}>
            <path d="M24 34 L6 24 L10 42 Z" fill="#F3E8FF" fillOpacity="0.82" />
          </g>
          <g className="animate-wing-right" style={{ transformOrigin: '40px 36px' }}>
            <path d="M40 34 L58 24 L54 42 Z" fill="#F3E8FF" fillOpacity="0.82" />
          </g>

          {/* Floating body */}
          <rect x="24" y="38" width="16" height="16" rx="4" fill="#C4B5FD" />
          <rect x="22" y="48" width="20" height="6" rx="2" fill="#A78BFA" fillOpacity="0.7" />

          {/* Head */}
          <rect x="18" y="16" width="28" height="24" rx="5" fill="#E9D5FF" />
          <rect x="20" y="14" width="24" height="5" rx="2" fill="#D8B4FE" />

          {/* Luminous eyes */}
          <rect x="24" y="25" width="4" height="8" rx="1.5" fill="#FFFFFF" />
          <rect x="36" y="25" width="4" height="8" rx="1.5" fill="#FFFFFF" />
          <rect x="21" y="33" width="4" height="2" rx="1" fill="var(--cF26C9C)" fillOpacity="0.55" />
          <rect x="39" y="33" width="4" height="2" rx="1" fill="var(--cF26C9C)" fillOpacity="0.55" />
        </svg>
      );

    case 'slime':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Outer translucent jelly cube */}
          <rect x="10" y="16" width="44" height="40" rx="7" fill="#86EFAC" fillOpacity="0.48" />
          {/* Inner soft cube */}
          <rect x="18" y="24" width="28" height="24" rx="5" fill="#6EE7B7" />
          {/* Glossy highlight */}
          <rect x="16" y="20" width="12" height="5" rx="2" fill="#FFFFFF" fillOpacity="0.55" />
          {/* Tiny blossom resting on top */}
          <rect x="38" y="12" width="7" height="7" rx="2" fill="var(--cFFA8C8)" />
          <rect x="40" y="14" width="3" height="3" rx="1" fill="#FFE6A3" />
          {/* Happy face */}
          <rect x="22" y="31" width="5" height="6" rx="1" fill="#134E4A" />
          <rect x="23" y="32" width="2" height="2" fill="#FFFFFF" />
          <rect x="37" y="31" width="5" height="6" rx="1" fill="#134E4A" />
          <rect x="38" y="32" width="2" height="2" fill="#FFFFFF" />
          <rect x="29" y="39" width="6" height="3" rx="1" fill="#134E4A" />
        </svg>
      );

    case 'creeper':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Cute cherry blossom crown */}
          <rect x="16" y="8" width="10" height="8" rx="2" fill="var(--cFFA8C8)" />
          <rect x="26" y="6" width="12" height="8" rx="2" fill="var(--cF26C9C)" />
          <rect x="38" y="9" width="8" height="7" rx="2" fill="#FFC8DC" />

          {/* Soft mossy-rose head */}
          <rect x="14" y="14" width="36" height="28" rx="4" fill="#9BD1A8" />
          <rect x="14" y="36" width="36" height="6" rx="2" fill="#7FB98E" />

          {/* Little stubby body & feet */}
          <rect x="22" y="42" width="20" height="12" rx="2" fill="#8CC59A" />
          <rect x="18" y="50" width="9" height="8" rx="1.5" fill="#6DA67B" />
          <rect x="37" y="50" width="9" height="8" rx="1.5" fill="#6DA67B" />

          {/* Classic pixel face softened with cute sparkles */}
          <rect x="20" y="21" width="8" height="8" rx="1" fill="#233329" />
          <rect x="21" y="22" width="2.5" height="2.5" fill="#FFF7FB" />
          <rect x="36" y="21" width="8" height="8" rx="1" fill="#233329" />
          <rect x="37" y="22" width="2.5" height="2.5" fill="#FFF7FB" />

          <rect x="28" y="29" width="8" height="5" rx="0.5" fill="#233329" />
          <rect x="24" y="32" width="4" height="6" rx="0.5" fill="#233329" />
          <rect x="36" y="32" width="4" height="6" rx="0.5" fill="#233329" />

          {/* Rosy cheeks */}
          <rect x="16" y="30" width="4" height="3" rx="1" fill="var(--cF26C9C)" fillOpacity="0.6" />
          <rect x="44" y="30" width="4" height="3" rx="1" fill="var(--cF26C9C)" fillOpacity="0.6" />
        </svg>
      );
  }
}
