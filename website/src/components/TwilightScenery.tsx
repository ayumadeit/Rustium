const ISLAND: [number, number, number, number, string][] = [
  [8, 0, 24, 6, '#f7a1bf'], [4, 6, 34, 8, '#e0709f'], [10, 14, 22, 5, '#b9527f'], [19, 19, 5, 11, '#4a2a38'],
  [0, 30, 46, 6, '#6f8f6a'], [3, 36, 40, 7, '#5a3848'], [9, 43, 29, 6, '#432a3b'], [16, 49, 15, 6, '#311f2e'],
];

export function TwilightScenery() {
  return (
    <div aria-hidden="true" className="scenery">
      <div className="aurora" style={{ top: '-15vh', left: '-20vw', background: 'radial-gradient(closest-side, rgba(242,108,156,.34), transparent)' }} />
      <div className="aurora" style={{ top: '35vh', right: '-35vw', background: 'radial-gradient(closest-side, rgba(96,190,190,.22), transparent)' }} />
      <div className="moon" />
      {[['46%', '10%', 90], ['87%', '48%', 150], ['50%', '84%', 76]].map(([left, top, size]) => (
        <svg key={left} className="island" style={{ left, top }} width={size} viewBox="0 0 46 55" shapeRendering="crispEdges">
          {ISLAND.map(([x, y, width, height, fill]) => (
            <rect key={y} x={x} y={y} width={width} height={height} fill={fill} />
          ))}
        </svg>
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} className="lantern" style={{ left: `${(i * 37 + 6) % 100}%`, animationDuration: `${26 + (i % 5) * 6}s`, animationDelay: `${-i * 4.3}s` }} />
      ))}
      <div className="ridge" />
    </div>
  );
}
