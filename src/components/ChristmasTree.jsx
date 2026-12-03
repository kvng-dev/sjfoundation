import { useChristmas } from "../lib/christmas.js";

const LIGHTS = [
  [77.6, 94.9],
  [88.8, 98.7],
  [100, 100],
  [111.2, 98.7],
  [122.4, 94.9],
  [68.3, 140.8],
  [81, 144.8],
  [93.7, 146.8],
  [106.3, 146.8],
  [119, 144.8],
  [131.7, 140.8],
  [55.4, 192.9],
  [70.3, 197.4],
  [85.1, 200.1],
  [100, 201],
  [114.9, 200.1],
  [129.7, 197.4],
  [144.6, 192.9],
  [38.8, 226.6],
  [56.2, 230.7],
  [73.8, 233.5],
  [91.2, 234.8],
  [108.8, 234.8],
  [126.2, 233.5],
  [143.8, 230.7],
  [161.2, 226.6],
];

const ORNAMENTS = [
  [80, 118, "#d62839"],
  [124, 124, "#f2b705"],
  [60, 170, "#3b82d6"],
  [142, 172, "#d62839"],
  [88, 212, "#f2b705"],
  [120, 208, "#3b82d6"],
  [52, 224, "#d62839"],
];

export default function ChristmasTree() {
  const on = useChristmas();
  if (!on) return null;

  return (
    <div className="xt-tree" aria-hidden="true">
      <style>{CSS}</style>
      <svg viewBox="0 0 200 270" role="presentation">
        <defs>
          <linearGradient id="xt-green" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#35a866" />
            <stop offset="1" stopColor="#12583a" />
          </linearGradient>
        </defs>

        <ellipse cx="100" cy="263" rx="78" ry="6" fill="rgba(0,0,0,0.18)" />
        <rect x="88" y="238" width="24" height="22" rx="2" fill="#6b3f1d" />

        <g
          fill="url(#xt-green)"
          stroke="#0f4630"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M100 140 L184 240 H16 Z" />
          <path d="M100 100 L170 196 H30 Z" />
          <path d="M100 62 L156 142 H44 Z" />
          <path d="M100 28 L142 96 H58 Z" />
        </g>

        <g fill="none" stroke="#f2b705" strokeWidth="2.2" strokeLinecap="round">
          <path d="M72 92 Q100 108 128 92" />
          <path d="M62 138 Q100 156 138 138" />
          <path d="M48 190 Q100 212 152 190" />
          <path d="M30 224 Q100 246 170 224" />
        </g>

        {ORNAMENTS.map(([x, y, c], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="5.5" fill={c} />
            <circle
              cx={x - 1.8}
              cy={y - 1.8}
              r="1.6"
              fill="#fff"
              opacity="0.7"
            />
          </g>
        ))}

        {LIGHTS.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="3.2"
            className="xt-bulb"
            style={{ animationDelay: `${-i * 0.22}s, ${(i % 6) * 0.25}s` }}
          />
        ))}

        <polygon
          className="xt-star"
          points="100,9 103.8,18.7 114.3,19.4 106.2,26 108.8,36.1 100,30.5 91.2,36.1 93.8,26 85.7,19.4 96.2,18.7"
          fill="#ffd23f"
          stroke="#e0a100"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        <rect x="50" y="244" width="26" height="18" rx="2" fill="#c0392b" />
        <rect x="60" y="244" width="6" height="18" fill="#f2b705" />
        <rect x="50" y="251" width="26" height="5" fill="#f2b705" />
        <rect x="124" y="249" width="22" height="13" rx="2" fill="#2f7fd1" />
        <rect
          x="132"
          y="249"
          width="6"
          height="13"
          fill="#fff"
          opacity="0.85"
        />
      </svg>
    </div>
  );
}

const CSS = `
.xt-tree {
  position: absolute; right: 150px; bottom: 0; z-index: 5;
  width: clamp(120px, 13vw, 210px); pointer-events: none;
  transform-origin: 50% 100%; animation: xt-sway 6s ease-in-out infinite alternate;
}
.xt-tree svg { display: block; width: 100%; height: auto; overflow: visible; }
.xt-bulb {
  fill: currentColor; color: #ff3b3b;
  filter: drop-shadow(0 0 3px currentColor);
  animation: xt-cycle 5s linear infinite, xt-pulse 1.5s ease-in-out infinite;
}
.xt-star {
  transform-box: fill-box; transform-origin: center;
  filter: drop-shadow(0 0 6px #ffd23f);
  animation: xt-star 2.4s ease-in-out infinite;
}
@keyframes xt-cycle {
  0%, 100% { color: #ff3b3b; }
  25% { color: #ffd23f; }
  50% { color: #3bd16f; }
  75% { color: #4aa3ff; }
}
@keyframes xt-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
@keyframes xt-star {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.18); }
}
@keyframes xt-sway {
  from { transform: rotate(-1.2deg); }
  to { transform: rotate(1.2deg); }
}
@media (max-width: 700px) {
  .xt-tree { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .xt-tree, .xt-bulb, .xt-star { animation: none; }
}
`;
