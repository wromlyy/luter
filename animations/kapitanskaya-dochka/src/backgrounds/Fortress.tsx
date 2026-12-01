import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";

const O = theme.outline;

/** Sunburst rays in two close tones (reference title backgrounds). */
export const Rays: React.FC<{ readonly cx: number; readonly cy: number; readonly color: string; readonly opacity?: number; readonly n?: number }> = ({
  cx,
  cy,
  color,
  opacity = 0.14,
  n = 18,
}) => {
  const R = 1600;
  const paths = Array.from({ length: n }, (_, i) => {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = a0 + Math.PI / n;
    return `M ${cx} ${cy} L ${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} L ${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R} Z`;
  });
  return (
    <g opacity={opacity}>
      {paths.map((d) => (
        <path key={d} d={d} fill={color} />
      ))}
    </g>
  );
};

/** Белогорская крепость: закатное небо, степь, частокол, деревянная церковь, сторожевая вышка. Flat style. */
export const Fortress: React.FC = () => {
  const stakes = Array.from({ length: 22 }, (_, i) => i * 34 - 8);
  return (
    <AbsoluteFill>
      <svg width={720} height={1280} viewBox="0 0 720 1280" strokeLinejoin="round" strokeLinecap="round">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3E2A6E" />
            <stop offset="0.45" stopColor="#8E4C8A" />
            <stop offset="0.75" stopColor="#E77E62" />
            <stop offset="1" stopColor="#F7B46A" />
          </linearGradient>
        </defs>
        <rect width={720} height={760} fill="url(#sky)" />
        <Rays cx={360} cy={560} color="#FFE2A8" opacity={0.12} n={20} />
        {/* stars */}
        {[
          [70, 120], [640, 140], [600, 300], [110, 330], [690, 420], [30, 470],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M ${x} ${y - 7} L ${x + 2} ${y - 2} L ${x + 7} ${y} L ${x + 2} ${y + 2} L ${x} ${y + 7} L ${x - 2} ${y + 2} L ${x - 7} ${y} L ${x - 2} ${y - 2} Z`} fill="#FFF4D6" />
        ))}
        {/* sun */}
        <circle cx={360} cy={560} r={92} fill="#FFD66B" stroke={O} strokeWidth={5} />
        {/* far steppe hills */}
        <path d="M 0 610 Q 180 560 360 600 Q 540 640 720 580 L 720 760 L 0 760 Z" fill="#7B4A6C" stroke={O} strokeWidth={4} />
        {/* wooden church */}
        <g>
          <rect x={262} y={410} width={60} height={200} fill="#9C6A3E" stroke={O} strokeWidth={4} />
          <path d="M 254 414 L 292 380 L 330 414 Z" fill="#7A4E2D" stroke={O} strokeWidth={4} />
          <rect x={280} y={340} width={24} height={44} fill="#9C6A3E" stroke={O} strokeWidth={4} />
          <path d="M 292 296 Q 316 318 306 342 L 278 342 Q 268 318 292 296 Z" fill="#E9B949" stroke={O} strokeWidth={4} />
          <path d="M 292 270 L 292 298 M 283 280 L 301 280 M 285 290 L 299 287" stroke={O} strokeWidth={4} />
          <rect x={282} y={440} width={20} height={30} rx={10} fill="#2A1C22" stroke={O} strokeWidth={3} />
        </g>
        {/* watchtower */}
        <g>
          <rect x={552} y={420} width={16} height={240} fill="#8A5A35" stroke={O} strokeWidth={4} />
          <rect x={604} y={420} width={16} height={240} fill="#8A5A35" stroke={O} strokeWidth={4} />
          <rect x={540} y={400} width={92} height={36} fill="#9C6A3E" stroke={O} strokeWidth={4} />
          <path d="M 532 402 L 586 352 L 640 402 Z" fill="#7A4E2D" stroke={O} strokeWidth={4} />
          <path d="M 586 352 L 586 316" stroke={O} strokeWidth={4} />
          <path d="M 586 318 L 614 326 L 586 336 Z" fill={theme.red} stroke={O} strokeWidth={3} />
        </g>
        {/* palisade */}
        {stakes.map((x) => (
          <path
            key={x}
            d={`M ${x} 700 L ${x} 500 L ${x + 15} 474 L ${x + 30} 500 L ${x + 30} 700 Z`}
            fill={x % 68 === 60 ? "#9C6A3E" : "#8A5A35"}
            stroke={O}
            strokeWidth={4}
          />
        ))}
        <path d="M 0 540 L 720 540 M 0 640 L 720 640" stroke="#5F3C22" strokeWidth={10} />
        <path d="M 0 540 L 720 540 M 0 640 L 720 640" stroke={O} strokeWidth={2} strokeDasharray="2 32" />
        {/* steppe ground */}
        <rect x={0} y={690} width={720} height={590} fill="#B98A4E" stroke={O} strokeWidth={5} />
        <path d="M 0 900 Q 360 870 720 900 L 720 1280 L 0 1280 Z" fill="#A9793F" />
        {[[60, 1060], [200, 1150], [520, 1090], [660, 1180], [380, 1220], [120, 1240]].map(([x, y]) => (
          <path key={`g${x}`} d={`M ${x - 14} ${y} L ${x - 6} ${y - 16} L ${x} ${y} L ${x + 6} ${y - 20} L ${x + 14} ${y}`} fill="none" stroke="#6E5A2A" strokeWidth={4} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
