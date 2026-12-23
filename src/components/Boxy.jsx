import './Boxy.css';

// Boxy, the mascot: a Main Street photographer in a hat, with a camera on a strap. Same shapes as
// brand/mascot.svg; inline so the eyes blink and the camera's flash light blinks.
export default function Boxy({ size = 120, className = '' }) {
  return (
    <svg className={`boxy ${className}`} width={size} height={size} viewBox="0 0 240 240" role="img" aria-label="Boxy, the Davey mascot">
      <path d="M44 216v-28a42 42 0 0 1 42-42h68a42 42 0 0 1 42 42v28z" fill="var(--accent)" />
      <path d="M92 149V174M148 149V174" fill="none" stroke="#fff" strokeWidth="5" />
      <rect x="82" y="62" width="76" height="90" rx="36" fill="#DCE8FF" />
      <path d="M86 72V52a20 20 0 0 1 20-20h28a20 20 0 0 1 20 20v20z" fill="var(--accent)" />
      <rect x="86" y="58" width="68" height="10" fill="#DCE8FF" />
      <rect x="66" y="70" width="108" height="12" rx="6" fill="var(--accent)" />
      <g className="boxy-eyes" fill="#1D1D1F"><rect x="103" y="94" width="9" height="20" rx="4.5" /><rect x="128" y="94" width="9" height="20" rx="4.5" /></g>
      <path d="M108 126Q120 136 132 126" fill="none" stroke="#1D1D1F" strokeWidth="6" strokeLinecap="round" />
      <rect x="104" y="164" width="32" height="14" rx="5" fill="#fff" />
      <rect x="84" y="172" width="72" height="36" rx="9" fill="#fff" />
      <circle cx="120" cy="190" r="13" fill="var(--accent)" />
      <circle cx="120" cy="190" r="6" fill="#DCE8FF" />
      <rect className="boxy-flash" x="139" y="178" width="10" height="7" rx="2" fill="#5B9BFF" />
    </svg>
  );
}
