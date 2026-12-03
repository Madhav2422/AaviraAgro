import type { CSSProperties } from "react";

// A soyabean plant at harvest time. The stem grows up, the leaves open, the fuzzy pods pop out
// along it, one pod splits to show its beans, and loose beans drop to the ground below.
// It reuses the sprout animations from the Contact page in globals.css.

// One leaflet, drawn pointing up from where it joins its stalk.
const LEAFLET = "M0 0C-20-14-24-56-2-88C22-58 20-16 0 0Z";

// One pod with three beans, drawn pointing right from where it hangs off the stem.
const POD =
  "M0 0C4-14 26-20 46-14C62-24 84-24 98-14C114-24 138-20 146-6L158-12L150 2C140 18 114 20 98 12C84 22 62 22 46 12C26 20 4 14 0 0Z";
const POD_INSIDE =
  "M6 0C10-9 28-13 46-8C62-16 84-16 98-8C114-16 134-13 142-2C134 11 114 13 98 7C84 15 62 15 46 7C28 13 10 9 6 0Z";

type Leaf = { x: number; y: number; angles: number[]; scale: number; delay: number; color: string };
type Pod = { x: number; y: number; angle: number; flip?: boolean; open?: boolean; delay: number };
type Bean = { x: number; y: number; angle: number; delay: number };

const STEM = "M200 440C196 370 214 300 206 230S214 120 222 70";

// The leaf stalks, drawn from the stem out to where the leaflets join.
const stalks = ["M207 262Q160 250 132 214", "M211 168Q260 150 292 124"];

const leaves: Leaf[] = [
  { x: 222, y: 72, angles: [-52, 0, 52], scale: 0.82, delay: 1250, color: "url(#soy-leaf)" },
  { x: 132, y: 214, angles: [-104, -62, -20], scale: 0.7, delay: 1050, color: "url(#soy-leaf)" },
  { x: 292, y: 124, angles: [22, 62, 104], scale: 0.66, delay: 1150, color: "url(#soy-leaf-turning)" },
];

const pods: Pod[] = [
  { x: 211, y: 170, angle: 32, delay: 1500 },
  { x: 210, y: 176, angle: 48, flip: true, delay: 1620 },
  { x: 208, y: 262, angle: 52, open: true, delay: 1740 },
  { x: 207, y: 266, angle: 26, flip: true, delay: 1860 },
  { x: 203, y: 360, angle: 34, delay: 1980 },
  { x: 202, y: 352, angle: 58, flip: true, delay: 2100 },
];

const beans: Bean[] = [
  { x: 96, y: 438, angle: -20, delay: 2300 },
  { x: 122, y: 442, angle: 15, delay: 2400 },
  { x: 109, y: 426, angle: 40, delay: 2520 },
  { x: 290, y: 440, angle: 10, delay: 2350 },
  { x: 316, y: 438, angle: -30, delay: 2460 },
  { x: 342, y: 442, angle: 25, delay: 2570 },
  { x: 303, y: 424, angle: -10, delay: 2680 },
  { x: 329, y: 423, angle: 50, delay: 2780 },
  { x: 316, y: 408, angle: 5, delay: 2880 },
];

function SoyBean({ x, y, angle, scale = 1 }: { x: number; y: number; angle: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <ellipse rx={13} ry={11} fill="url(#soy-bean)" stroke="#b78c3c" strokeWidth={0.8} />
      {/* The hilum, the small dark eye on the side of every soyabean. */}
      <ellipse cy={-7.4} rx={4.6} ry={1.5} fill="#6b4a1e" opacity={0.75} />
      <ellipse cx={-4} cy={2} rx={4} ry={2.4} fill="#fff8dc" opacity={0.55} />
    </g>
  );
}

function SoyPod({ pod }: { pod: Pod }) {
  const flip = pod.flip ? "scale(-1 1) " : "";

  return (
    <g transform={`translate(${pod.x} ${pod.y}) ${flip}rotate(${pod.angle}) scale(0.56)`}>
      <g style={{ animationDelay: `${pod.delay}ms` }} className="sprout-leaf">
        <path d={POD} fill="url(#soy-pod)" />
        {pod.open ? (
          <>
            <path d={POD_INSIDE} fill="#7a5a26" />
            <SoyBean x={24} y={0} angle={0} scale={1.05} />
            <SoyBean x={72} y={-1} angle={0} scale={1.1} />
            <SoyBean x={121} y={-1} angle={0} scale={1.05} />
          </>
        ) : (
          // The seam the pod splits along.
          <path d="M6 1C50 3 100 3 146-4" fill="none" stroke="#8a6a2e" strokeWidth={1.6} opacity={0.55} />
        )}
        {/* Fine hairs along the edge, drawn as a dotted line. */}
        <path
          d={POD}
          fill="none"
          stroke="#f4e3b2"
          strokeWidth={2.6}
          strokeDasharray="0.1 4"
          strokeLinecap="round"
          opacity={0.9}
        />
      </g>
    </g>
  );
}

type SoyPlantProps = {
  className?: string;
};

export default function SoyPlant({ className }: SoyPlantProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 420 470" className={className}>
      <defs>
        <linearGradient id="soy-pod" x1="0" y1="-24" x2="0" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#e6c57a" />
          <stop offset="0.55" stopColor="#c99d4c" />
          <stop offset="1" stopColor="#9a7432" />
        </linearGradient>
        <radialGradient id="soy-bean" cx="0.38" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#fbecbb" />
          <stop offset="0.6" stopColor="#ebcf86" />
          <stop offset="1" stopColor="#cfa457" />
        </radialGradient>
        <linearGradient id="soy-leaf" x1="0" y1="0" x2="0" y2="-88" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3f6a2e" />
          <stop offset="1" stopColor="#7aa34a" />
        </linearGradient>
        {/* A leaf going gold, as soyabean leaves do just before harvest. */}
        <linearGradient id="soy-leaf-turning" x1="0" y1="0" x2="0" y2="-88" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7d8a35" />
          <stop offset="1" stopColor="#d9b552" />
        </linearGradient>
      </defs>

      <ellipse cx={212} cy={448} rx={170} ry={9} fill="#14261b" opacity={0.08} />

      <g transform="translate(200 440)">
        <g
          style={{ "--sway-time": "5.5s", "--sway-delay": "3.2s" } as CSSProperties}
          className="sprout-sway"
        >
          <g transform="translate(-200 -440)">
            <path
              d={STEM}
              pathLength={1}
              fill="none"
              stroke="#56703a"
              strokeWidth={6}
              strokeLinecap="round"
              style={{ animationDelay: "200ms" }}
              className="sprout-stem"
            />
            {stalks.map((stalk, index) => (
              <path
                key={stalk}
                d={stalk}
                pathLength={1}
                fill="none"
                stroke="#56703a"
                strokeWidth={3}
                strokeLinecap="round"
                style={{ animationDelay: `${700 + index * 120}ms` }}
                className="sprout-stem"
              />
            ))}

            {leaves.map((leaf) => (
              <g key={`${leaf.x}-${leaf.y}`} transform={`translate(${leaf.x} ${leaf.y})`}>
                <g style={{ animationDelay: `${leaf.delay}ms` }} className="sprout-leaf">
                  {leaf.angles.map((angle) => (
                    <g key={angle} transform={`rotate(${angle}) scale(${leaf.scale})`}>
                      <path d={LEAFLET} fill={leaf.color} />
                      <path d="M0 -4L-1 -80" stroke="#f3ecd0" strokeWidth={1.2} opacity={0.45} />
                    </g>
                  ))}
                </g>
              </g>
            ))}

            {pods.map((pod) => (
              <SoyPod key={`${pod.x}-${pod.y}`} pod={pod} />
            ))}
          </g>
        </g>
      </g>

      {beans.map((bean) => (
        <g key={`${bean.x}-${bean.y}`} style={{ animationDelay: `${bean.delay}ms` }} className="sprout-seed">
          <SoyBean x={bean.x} y={bean.y} angle={bean.angle} />
        </g>
      ))}
    </svg>
  );
}
