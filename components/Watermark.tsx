/**
 * Filigrane du logo Hexora (hexagone en volume, tracé seul), décoratif.
 * Le parent doit être en `relative overflow-hidden`. Léger effet de parallaxe au défilement (voir `.watermark` dans globals.css).
 */
export function Watermark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`watermark pointer-events-none absolute select-none ${className}`}
    >
      <polygon points="24,4 41.3,14 24,24 6.7,14" fill="currentColor" fillOpacity="0.35" />
      <g stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
        <polygon points="24,4 41.3,14 41.3,34 24,44 6.7,34 6.7,14" />
        <polyline points="6.7,14 24,24 41.3,14" />
        <line x1="24" y1="24" x2="24" y2="44" />
      </g>
    </svg>
  );
}
