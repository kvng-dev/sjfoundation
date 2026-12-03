import { useState } from "react";
import { Link } from "react-router-dom";
import { useChristmas } from "../lib/christmas.js";

function greeting() {
  const d = new Date();
  const m = d.getMonth();
  const day = d.getDate();
  if (m === 11 && day < 25) return "Merry Christmas in advance!";
  if (m === 11 && day === 25) return "Merry Christmas!";
  if (m === 11) return "Season’s greetings!";
  return "Happy New Year!";
}

// \uFE0E forces the plain text glyph, so iOS doesn't swap in a colour emoji
const GLYPHS = ["❄\uFE0E", "❅\uFE0E", "❆\uFE0E"];

const FLAKES = Array.from({ length: 36 }, (_, i) => ({
  glyph: GLYPHS[i % 3],
  left: (i * 37) % 100,
  size: 10 + ((i * 7) % 12), // font size in px
  duration: 9 + ((i * 5) % 9),
  delay: -((i * 3) % 12),
  drift: ((i % 5) - 2) * 30,
  opacity: 0.6 + ((i * 3) % 5) * 0.1,
  spin: 4 + (i % 5) * 2,
}));

const BULBS = Array.from({ length: 44 }, (_, i) => i);

export default function ChristmasTheme() {
  const active = useChristmas();
  const [snow, setSnow] = useState(true);

  if (!active) return null;

  return (
    <>
      <style>{CSS}</style>

      <div className="xmas-banner">
        <p className="xmas-banner__greeting">
          <span aria-hidden="true">🎅</span> {greeting()}{" "}
          <span aria-hidden="true">🎄</span>
        </p>
        <p className="xmas-banner__text">
          From all of us at the Sanusi Jafar Foundation. Help us put a smile on
          a child&rsquo;s face this season.
        </p>
        <Link to="/christmas-in-the-street" className="xmas-banner__cta">
          Join the celebration &rarr;
        </Link>
      </div>

      <div className="xmas-lights" aria-hidden="true">
        {BULBS.map((i) => (
          <span
            key={i}
            className="xmas-bulb"
            style={{
              "--drop": `${Math.round(
                6 + 6 * Math.abs(Math.sin((i * Math.PI) / 5.5))
              )}px`,
              animationDelay: `${-i * 0.22}s, ${(i % 7) * 0.2}s`,
            }}
          />
        ))}
      </div>

      {snow && (
        <div className="xmas-snow" aria-hidden="true">
          {FLAKES.map((f, i) => (
            <span
              key={i}
              className="xmas-flake"
              style={{
                left: `${f.left}%`,
                fontSize: f.size,
                opacity: f.opacity,
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
                "--dx": `${f.drift}px`,
              }}
            >
              <i
                style={{
                  animationDuration: `${f.spin}s`,
                  animationDirection: i % 2 ? "reverse" : "normal",
                }}
              >
                {f.glyph}
              </i>
            </span>
          ))}
        </div>
      )}

      <button
        type="button"
        className="xmas-toggle"
        onClick={() => setSnow((s) => !s)}
        aria-pressed={snow}
      >
        <span aria-hidden="true">❄</span> Snow {snow ? "on" : "off"}
      </button>
    </>
  );
}

const CSS = `
.xmas-banner {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: center;
  gap: 8px 18px; padding: 10px 20px; text-align: center;
  background: linear-gradient(90deg, #8f1d24, #b3202a 50%, #8f1d24);
  color: #fff; font-family: var(--font-body); font-size: 0.9rem; font-weight: 600;
}
.xmas-banner p { margin: 0; }
.xmas-banner__greeting {
  font-family: "Caveat", cursive; font-size: 1.9rem; font-weight: 600; line-height: 1;
  background: linear-gradient(90deg, #fff 0%, #ffd23f 25%, #fff 50%, #ffd23f 75%, #fff 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent;
  animation: xmas-shimmer 5s linear infinite;
}
.xmas-banner__text { font-size: 0.88rem; opacity: 0.95; }
@keyframes xmas-shimmer {
  to { background-position: -200% 0; }
}
.xmas-banner__cta {
  padding: 6px 14px; border-radius: 999px; background: #f2b705; color: #3b2300;
  font-size: 0.82rem; font-weight: 800; text-decoration: none; white-space: nowrap;
  transition: transform 0.2s ease, background-color 0.2s ease;
}
.xmas-banner__cta:hover { background: #ffd23f; transform: translateY(-1px); }
.xmas-banner__cta:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }

.xmas-lights {
  position: relative; display: flex; justify-content: space-around; align-items: flex-start;
  height: 36px; overflow: hidden; background: var(--cream);
}
.xmas-lights::before {
  content: ""; position: absolute; left: 0; right: 0; top: 0; height: 3px; background: #1f3d2e;
}
.xmas-bulb {
  position: relative; display: block; width: 11px; height: 16px; margin-top: var(--drop, 8px);
  border-radius: 50% 50% 55% 55%; background: currentColor; color: #ff3b3b;
  box-shadow: 0 0 12px 3px currentColor;
  animation: xmas-cycle 5s linear infinite, xmas-pulse 1.4s ease-in-out infinite;
}
.xmas-bulb::before {
  content: ""; position: absolute; left: 50%; top: -4px; width: 6px; height: 5px;
  transform: translateX(-50%); border-radius: 1px; background: #1f3d2e;
}
.xmas-bulb::after {
  content: ""; position: absolute; left: 50%; bottom: calc(100% + 1px); width: 1.5px;
  height: var(--drop, 8px); transform: translateX(-50%); background: #1f3d2e;
}
@keyframes xmas-cycle {
  0%, 100% { color: #ff3b3b; }
  25% { color: #ffd23f; }
  50% { color: #3bd16f; }
  75% { color: #4aa3ff; }
}
@keyframes xmas-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.88); }
}

.xmas-snow {
  position: fixed; inset: 0; z-index: 40; overflow: hidden; pointer-events: none;
}
.xmas-flake {
  position: absolute; top: -24px; line-height: 1;
  color: #d9ecff; text-shadow: 0 0 4px rgba(70, 130, 190, 0.75);
  animation-name: xmas-fall; animation-timing-function: linear;
  animation-iteration-count: infinite;
}
.xmas-flake i {
  display: block; font-style: normal;
  animation: xmas-spin 6s linear infinite;
}
@keyframes xmas-spin {
  to { transform: rotate(360deg); }
}
@keyframes xmas-fall {
  from { transform: translate(0, -5vh); }
  to { transform: translate(var(--dx), 108vh); }
}

.xmas-toggle {
  position: fixed; left: 18px; bottom: 18px; z-index: 60;
  padding: 8px 14px; border: 2px solid #fff; border-radius: 999px;
  background: #1f6b46; color: #fff; font-family: var(--font-body);
  font-size: 0.78rem; font-weight: 700; cursor: pointer;
  box-shadow: 0 6px 16px rgba(5, 36, 54, 0.3);
}
.xmas-toggle:hover { background: #17533a; }
.xmas-toggle:focus-visible { outline: 3px solid #f2b705; outline-offset: 2px; }

@media (max-width: 640px) {
  .xmas-bulb:nth-child(n + 23) { display: none; }
  .xmas-banner__greeting { font-size: 1.6rem; }
  .xmas-banner { font-size: 0.82rem; }
}
@media (prefers-reduced-motion: reduce) {
  .xmas-snow { display: none; }
  .xmas-banner__greeting { animation: none; -webkit-text-fill-color: #ffd23f; }
  .xmas-bulb { animation: none; }
}
`;
