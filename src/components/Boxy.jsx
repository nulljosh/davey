import './Boxy.css';

// Boxy, the mascot: a Main Street photographer in a flat cap, a camera round his neck and text cursors for
// eyes. Same shapes as brand/mascot.svg; inline so the eyes blink and the camera light flashes like a caret.
export default function Boxy({ size = 120, className = '' }) {
  return (
    <svg className={`boxy ${className}`} width={size} height={size} viewBox="0 0 240 240" role="img" aria-label="Boxy, the Davey mascot">
      <path d="M36 228V214a52 52 0 0 1 52-52h64a52 52 0 0 1 52 52v14z" fill="var(--accent)" />
      <path d="M74 168L90 190M166 168L150 190" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <rect x="75" y="62" width="90" height="98" rx="36" fill="#DCE8FF" stroke="var(--accent)" strokeWidth="8" />
      <path d="M68 86C68 50 92 34 122 34C152 34 172 54 172 86z" fill="var(--accent)" />
      <rect x="50" y="80" width="98" height="14" rx="7" fill="#5B9BFF" />
      <g className="boxy-eyes" fill="#1D1D1F"><rect x="99" y="104" width="10" height="24" rx="5" /><rect x="131" y="104" width="10" height="24" rx="5" /></g>
      <path d="M106 138Q120 149 134 138" fill="none" stroke="#1D1D1F" strokeWidth="6" strokeLinecap="round" />
      <rect x="103" y="176" width="34" height="16" rx="5" fill="#fff" />
      <rect x="80" y="184" width="80" height="44" rx="10" fill="#fff" />
      <circle cx="120" cy="206" r="14" fill="#5B9BFF" stroke="#1D1D1F" strokeWidth="5" />
      <rect className="boxy-caret" x="143" y="191" width="9" height="9" rx="3" fill="#5B9BFF" />
    </svg>
  );
}
