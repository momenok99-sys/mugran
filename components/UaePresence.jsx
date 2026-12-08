import { dotRows, dubai, mapViewBox } from './uaeMapData';

const dots = dotRows.flatMap(([y, ...columns]) => columns.map(x => ({ x, y })));

export default function UaePresence({ lang, location = false }) {
  const arabic = lang === 'ar';
  const [dubaiX, dubaiY] = dubai;

  return (
    <figure className={location ? 'uae-presence uae-presence-immersive' : 'uae-presence'}>
      <svg
        className="uae-outline"
        viewBox={mapViewBox}
        role="img"
        aria-label={arabic ? 'خريطة الإمارات العربية المتحدة مع تحديد دبي' : 'Map of the United Arab Emirates highlighting Dubai'}
        data-uae-map
      >
        {dots.map(({ x, y }) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="1.8"
            fill={Math.hypot(x - dubaiX, y - dubaiY) < 18 ? 'var(--map-highlight, var(--chapter-accent))' : 'currentColor'}
            data-uae-dot
          />
        ))}
        <g fill="var(--map-marker, var(--chapter-accent))" data-dubai-marker>
          <circle cx={dubaiX} cy={dubaiY} r="6" opacity=".24" data-dubai-pulse />
          <circle cx={dubaiX} cy={dubaiY} r="3.8" />
        </g>
      </svg>
      {!location && <figcaption>
        {arabic ? 'مقرّنا دبي.' : 'Based in Dubai.'}<br />
        {arabic ? 'إبداع يصل إلى العالم.' : 'Built for a global audience.'}
      </figcaption>}
    </figure>
  );
}
