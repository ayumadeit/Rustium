import type { CSSProperties } from 'react';

interface VoxelHorizonBandProps {
  variant: 'hero' | 'dusk';
}

const RISING_SPARKS: { left: string; bottom: string; size: string; dur: string; delay: string; drift: string; color: string }[] = [
  { left: '10%', bottom: '18%', size: '3px', dur: '10s', delay: '0s', drift: '14px', color: 'var(--cFFC0D8)' },
  { left: '24%', bottom: '12%', size: '4px', dur: '12s', delay: '2.5s', drift: '-12px', color: '#FFD993' },
  { left: '42%', bottom: '16%', size: '3px', dur: '9.5s', delay: '5s', drift: '18px', color: 'var(--cFFA8C8)' },
  { left: '58%', bottom: '10%', size: '4px', dur: '11s', delay: '1.2s', drift: '-16px', color: '#FFC978' },
  { left: '72%', bottom: '20%', size: '3px', dur: '8.5s', delay: '3.8s', drift: '10px', color: '#FFD993' },
  { left: '84%', bottom: '14%', size: '4px', dur: '13s', delay: '6.2s', drift: '-14px', color: 'var(--cF26C9C)' },
  { left: '92%', bottom: '22%', size: '3px', dur: '10.5s', delay: '0.8s', drift: '-10px', color: 'var(--cFFC0D8)' },
];

export function VoxelHorizonBand({ variant }: VoxelHorizonBandProps) {
  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 overflow-hidden sm:h-56 lg:h-64"
      >
        {/* Dreamy crimson-rose sunset wash inspired by p_r_do_sol */}
        <div
          className="animate-glow-breathe absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(var(--rF26C9C),0.42) 0%, rgba(168,46,98,0.22) 38%, rgba(44,18,46,0.12) 72%, transparent 100%)',
          }}
        />

        {/* Delicate rising sakura & lantern-gold sparkles */}
        <div className="absolute inset-0">
          {RISING_SPARKS.map((spark, i) => (
            <span
              key={i}
              className="animate-blossom-rise absolute rounded-[1px]"
              style={
                {
                  left: spark.left,
                  bottom: spark.bottom,
                  width: spark.size,
                  height: spark.size,
                  backgroundColor: spark.color,
                  boxShadow: `0 0 8px ${spark.color}`,
                  '--ember-dur': spark.dur,
                  '--ember-delay': spark.delay,
                  '--drift-x': spark.drift,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* Stepped voxel crimson-pink twilight horizon */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-x-0 bottom-0 h-full w-full"
        >
          <defs>
            <linearGradient id="sakura-sun-hero" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF0C9" />
              <stop offset="46%" stopColor="#FF96B8" />
              <stop offset="100%" stopColor="#E6447D" />
            </linearGradient>
          </defs>

          {/* Drifting mauve-rose voxel clouds */}
          <g className="animate-cloud-slow">
            <g fill="#7D3E63" fillOpacity="0.65">
              <rect x="78" y="96" width="160" height="8" />
              <rect x="108" y="88" width="96" height="8" />
              <rect x="128" y="80" width="44" height="8" />
              <rect x="1256" y="114" width="128" height="8" />
              <rect x="1282" y="106" width="76" height="8" />
            </g>
            <g fill="#FF8DB6" fillOpacity="0.65">
              <rect x="78" y="104" width="160" height="2" />
              <rect x="1256" y="122" width="128" height="2" />
            </g>
          </g>

          <g className="animate-cloud-alt">
            <g fill="#8B436B" fillOpacity="0.62">
              <rect x="1040" y="72" width="176" height="8" />
              <rect x="1076" y="64" width="104" height="8" />
              <rect x="1110" y="56" width="44" height="8" />
            </g>
            <rect x="1040" y="80" width="176" height="2" fill="var(--cFFA8C8)" fillOpacity="0.7" />
          </g>

          {/* Banded glowing rosy-gold voxel sun */}
          <g fill="url(#sakura-sun-hero)" opacity="0.95">
            <rect x="936" y="102" width="104" height="8" />
            <rect x="912" y="110" width="152" height="10" />
            <rect x="896" y="120" width="184" height="12" />
            <rect x="888" y="132" width="200" height="14" />
            <rect x="888" y="148" width="200" height="14" />
            <rect x="896" y="165" width="184" height="12" />
            <rect x="912" y="180" width="152" height="10" />
          </g>

          {/* Soft golden-pink water reflection slice */}
          <rect
            x="0"
            y="188"
            width="1440"
            height="14"
            fill="var(--cF26C9C)"
            fillOpacity="0.26"
          />

          {/* Distant plum-wine ridges */}
          <path
            d="M0 240V182H84V170H156V178H252V162H334V172H420V184H516V168H604V176H700V186H804V174H892V188H1068V172H1154V160H1244V176H1340V166H1440V240H0Z"
            fill="#32182D"
            fillOpacity="0.9"
          />

          {/* Mid berry-indigo terrace */}
          <path
            d="M0 240V200H68V192H144V202H228V188H318V198H402V208H496V194H588V204H692V210H786V196H880V206H976V212H1092V198H1184V186H1268V200H1366V190H1440V240H0Z"
            fill="#221226"
          />

          {/* Base grounding layer into Gallery */}
          <path
            d="M0 240V218H112V212H260V220H392V214H544V222H712V214H892V220H1048V212H1212V220H1348V214H1440V240H0Z"
            fill="var(--c1A1021)"
          />

          {/* Cute twinkling star & lantern pixels */}
          <rect x="262" y="198" width="4" height="4" fill="#FFD993" className="star-twinkle" />
          <rect x="748" y="180" width="3" height="3" fill="var(--cFFA8C8)" className="star-twinkle" style={{ animationDelay: '1.2s' }} />
          <rect x="1194" y="168" width="4" height="4" fill="#FFE6B3" className="star-twinkle" style={{ animationDelay: '2.1s' }} />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative h-36 w-full overflow-hidden bg-gradient-to-b from-[#160D21] via-[#4A1C3C] to-[#C84376] sm:h-48 lg:h-56"
    >
      {/* Rising cherry blossom petals & warm sparkles above pine treeline */}
      <div className="absolute inset-0">
        {RISING_SPARKS.slice(0, 5).map((spark, i) => (
          <span
            key={i}
            className="animate-blossom-rise absolute rounded-[1px]"
            style={
              {
                left: spark.left,
                bottom: '16%',
                width: '3px',
                height: '3px',
                backgroundColor: spark.color,
                boxShadow: `0 0 8px ${spark.color}`,
                '--ember-dur': `${10 + i * 1.3}s`,
                '--ember-delay': `${i * 1.8}s`,
                '--drift-x': i % 2 === 0 ? '14px' : '-14px',
              } as CSSProperties
            }
          />
        ))}
      </div>

      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-full w-full"
      >
        <defs>
          <linearGradient id="sakura-sun-dusk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF5D6" />
            <stop offset="48%" stopColor="var(--cFFA8C8)" />
            <stop offset="100%" stopColor="var(--cF26C9C)" />
          </linearGradient>
        </defs>

        {/* Drifting pink-lavender clouds */}
        <g className="animate-cloud-slow">
          <g fill="#7A345B" fillOpacity="0.7">
            <rect x="160" y="54" width="210" height="8" />
            <rect x="200" y="46" width="128" height="8" />
            <rect x="234" y="38" width="64" height="8" />
            <rect x="520" y="72" width="136" height="6" />
            <rect x="548" y="66" width="76" height="6" />
          </g>
          <g fill="#FFB8D3" fillOpacity="0.72">
            <rect x="160" y="62" width="210" height="2" />
            <rect x="520" y="78" width="136" height="2" />
          </g>
        </g>

        <g className="animate-cloud-alt">
          <g fill="#843B64" fillOpacity="0.68">
            <rect x="1080" y="48" width="204" height="8" />
            <rect x="1116" y="40" width="112" height="8" />
          </g>
          <rect x="1080" y="56" width="204" height="2" fill="#FFC8DC" fillOpacity="0.72" />
        </g>

        {/* Stepped glowing sunset behind sakura ridges */}
        <g fill="url(#sakura-sun-dusk)">
          <rect x="824" y="64" width="84" height="8" />
          <rect x="802" y="72" width="128" height="10" />
          <rect x="786" y="82" width="160" height="12" />
          <rect x="776" y="94" width="180" height="14" />
          <rect x="772" y="108" width="188" height="18" />
          <rect x="772" y="126" width="188" height="20" />
        </g>

        {/* Distant velvet-plum mountains */}
        <path
          d="M0 220V116H64V104H140V118H248V98H352V112H468V128H560V110H668V122H764V136H968V122H1064V108H1164V120H1264V102H1358V116H1440V220H0Z"
          fill="#2D152C"
        />

        {/* Silhouetted terrain */}
        <path
          d="M0 220V146H52V132H112V146H172V136H226V148H288V160H360V144H424V156H488V164H568V148H640V160H712V152H792V166H888V154H968V162H1044V146H1128V158H1212V142H1284V156H1364V148H1440V220H0Z"
          fill="#1F0F23"
        />

        {/* Blocky sakura & pine tree silhouettes */}
        <g fill="var(--c120B16)">
          <rect x="194" y="124" width="6" height="16" />
          <rect x="184" y="114" width="26" height="12" />
          <rect x="189" y="104" width="16" height="10" />
          <rect x="194" y="98" width="6" height="6" />

          <rect x="444" y="138" width="6" height="18" />
          <rect x="434" y="128" width="26" height="12" />
          <rect x="439" y="118" width="16" height="10" />

          <rect x="1086" y="132" width="6" height="16" />
          <rect x="1076" y="122" width="26" height="12" />
          <rect x="1081" y="112" width="16" height="10" />
          <rect x="1086" y="106" width="6" height="6" />

          <rect x="1312" y="136" width="6" height="18" />
          <rect x="1302" y="124" width="26" height="12" />
          <rect x="1307" y="114" width="16" height="10" />
        </g>

        {/* Soft sakura blossom tips on two trees */}
        <g fill="var(--cFFA8C8)" fillOpacity="0.65">
          <rect x="184" y="114" width="8" height="4" />
          <rect x="200" y="104" width="5" height="4" />
          <rect x="1076" y="122" width="8" height="4" />
          <rect x="1090" y="112" width="7" height="4" />
        </g>

        {/* Foreground ridge melting into section background */}
        <path
          d="M0 220V176H92V168H188V178H288V166H388V176H504V184H616V172H732V180H848V168H968V178H1084V166H1192V176H1312V168H1440V220H0Z"
          fill="var(--c120B16)"
        />

        {/* Warm golden lantern glow sparks on the ridge */}
        <rect x="298" y="160" width="5" height="5" fill="#FFE0A3" className="star-twinkle" />
        <rect x="296" y="158" width="9" height="9" fill="#FFC978" fillOpacity="0.34" className="star-twinkle" />
        <rect x="982" y="170" width="4" height="4" fill="#FFE8BA" className="star-twinkle" style={{ animationDelay: '1.6s' }} />
        <rect x="1222" y="168" width="4" height="4" fill="var(--cFFA8C8)" className="star-twinkle" style={{ animationDelay: '2.4s' }} />
      </svg>
    </div>
  );
}
