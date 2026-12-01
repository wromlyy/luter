import React from "react";
import { theme } from "../theme";

/** Props drawn in character viewBox units (used in hands via Arm children, or standalone in <svg>). */
const O = theme.outline;

/** Smartphone with the Luter VPN shield on screen; origin = the hand. */
export const Phone: React.FC<{ readonly x?: number; readonly y?: number; readonly s?: number }> = ({ x = 0, y = -36, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-26} y={-46} width={52} height={92} rx={9} fill="#14171F" stroke={O} strokeWidth={4.5} />
    <rect x={-20} y={-38} width={40} height={72} rx={4} fill={theme.luterDark} />
    <path d="M 0 -26 L 14 -20 Q 14 -2 0 8 Q -14 -2 -14 -20 Z" fill={theme.luter} stroke={O} strokeWidth={2.5} />
    <path d="M -6 -11 L -1 -6 L 7 -16" fill="none" stroke={theme.luterDark} strokeWidth={3} />
    <text x={0} y={24} textAnchor="middle" fontSize={8.5} fontWeight={900} fill={theme.white} fontFamily="Montserrat, sans-serif">
      Luter VPN
    </text>
    <circle cx={0} cy={-42} r={1.8} fill="#555" />
    {/* thumb over the phone */}
    <circle cx={-24} cy={14} r={11} fill={theme.skin} stroke={O} strokeWidth={4} />
  </g>
);

export const Finger: React.FC = () => (
  <g>
    <rect x={-6} y={-40} width={12} height={34} rx={6} fill={theme.skin} stroke={O} strokeWidth={4} />
  </g>
);

export const Palm: React.FC = () => (
  <g>
    {[-12, -4, 4, 12].map((dx) => (
      <rect key={dx} x={dx - 4} y={-34} width={8} height={26} rx={4} fill="#EDB792" stroke={O} strokeWidth={3} />
    ))}
    <circle cx={0} cy={0} r={16} fill="#EDB792" stroke={O} strokeWidth={4} />
  </g>
);

/** Golden crown, centre-bottom at (x, y). */
export const Crown: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 0 L -56 -54 L -28 -26 L 0 -66 L 28 -26 L 56 -54 L 50 0 Z" fill={theme.gold} stroke={O} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-52} y={-8} width={104} height={16} rx={4} fill={theme.goldShade} stroke={O} strokeWidth={5} />
    <circle cx={0} cy={-30} r={8} fill={theme.red} stroke={O} strokeWidth={3.5} />
  </g>
);

/** Book with a title on the cover; centre at (x, y). */
export const Book: React.FC<{ readonly x: number; readonly y: number; readonly title: string[]; readonly color?: string; readonly s?: number; readonly rot?: number }> = ({
  x,
  y,
  title,
  color = "#8E2A35",
  s = 1,
  rot = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-92} y={-120} width={190} height={250} rx={10} fill={O} />
    <rect x={-100} y={-128} width={190} height={250} rx={10} fill={color} stroke={O} strokeWidth={6} />
    <rect x={-100} y={-128} width={22} height={250} fill="rgba(0,0,0,0.25)" />
    <rect x={-62} y={-80} width={130} height={110} rx={6} fill="none" stroke={theme.gold} strokeWidth={4} />
    {title.map((t, i) => (
      <text
        key={t}
        x={4}
        y={-38 + i * 30}
        textAnchor="middle"
        fontSize={t.length > 9 ? 19 : 24}
        fontWeight={900}
        fill={theme.gold}
        fontFamily="Montserrat, sans-serif"
      >
        {t}
      </text>
    ))}
  </g>
);

/** Noose hanging from (x, y) with rope length len. */
export const Noose: React.FC<{ readonly x: number; readonly y: number; readonly len?: number; readonly swing?: number }> = ({ x, y, len = 160, swing = 0 }) => (
  <g transform={`rotate(${swing} ${x} ${y})`}>
    <path d={`M ${x} ${y} L ${x} ${y + len}`} stroke={O} strokeWidth={14} />
    <path d={`M ${x} ${y} L ${x} ${y + len}`} stroke="#C9A15E" strokeWidth={8} />
    <ellipse cx={x} cy={y + len + 34} rx={26} ry={36} fill="none" stroke={O} strokeWidth={14} />
    <ellipse cx={x} cy={y + len + 34} rx={26} ry={36} fill="none" stroke="#C9A15E" strokeWidth={8} />
    <rect x={x - 11} y={y + len - 16} width={22} height={30} rx={6} fill="#C9A15E" stroke={O} strokeWidth={5} />
  </g>
);

/** Two crossed swords centred at (x, y). */
export const Swords: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly open?: number }> = ({ x, y, s = 1, open = 0 }) => {
  const blade = (dir: 1 | -1) => (
    <g transform={`rotate(${dir * (40 + open)})`}>
      <path d="M -8 -170 L 8 -170 L 8 60 L -8 60 Z" fill="#E6EEF5" stroke={O} strokeWidth={6} />
      <path d="M 0 -186 L 8 -170 L -8 -170 Z" fill="#E6EEF5" stroke={O} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-34} y={56} width={68} height={14} rx={6} fill={theme.gold} stroke={O} strokeWidth={5} />
      <rect x={-8} y={68} width={16} height={46} rx={6} fill={theme.boot} stroke={O} strokeWidth={5} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {blade(-1)}
      {blade(1)}
    </g>
  );
};

/** Chain of links from (x1,y1) to (x2,y2). */
export const Chains: React.FC<{ readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number; readonly n?: number }> = ({
  x1,
  y1,
  x2,
  y2,
  n = 8,
}) => {
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n;
        const cx = x1 + (x2 - x1) * t;
        const cy = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 24;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={20}
            ry={11}
            transform={`rotate(${ang + (i % 2 ? 90 : 0)} ${cx} ${cy})`}
            fill="none"
            stroke={O}
            strokeWidth={11}
          />
        );
      })}
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n;
        const cx = x1 + (x2 - x1) * t;
        const cy = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 24;
        return (
          <ellipse
            key={`h${i}`}
            cx={cx}
            cy={cy}
            rx={20}
            ry={11}
            transform={`rotate(${ang + (i % 2 ? 90 : 0)} ${cx} ${cy})`}
            fill="none"
            stroke="#9AA3AD"
            strokeWidth={5}
          />
        );
      })}
    </g>
  );
};

/** Trophy cup; centre-bottom (x, y). */
export const Trophy: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-60} y={-30} width={120} height={30} rx={6} fill={theme.boot} stroke={O} strokeWidth={6} />
    <rect x={-16} y={-80} width={32} height={52} fill={theme.goldShade} stroke={O} strokeWidth={6} />
    <path d="M -76 -220 Q -120 -220 -110 -170 Q -100 -130 -50 -130" fill="none" stroke={O} strokeWidth={16} />
    <path d="M 76 -220 Q 120 -220 110 -170 Q 100 -130 50 -130" fill="none" stroke={O} strokeWidth={16} />
    <path d="M -76 -220 Q -120 -220 -110 -170 Q -100 -130 -50 -130" fill="none" stroke={theme.gold} strokeWidth={7} />
    <path d="M 76 -220 Q 120 -220 110 -170 Q 100 -130 50 -130" fill="none" stroke={theme.gold} strokeWidth={7} />
    <path d="M -80 -236 L 80 -236 Q 80 -90 0 -80 Q -80 -90 -80 -236 Z" fill={theme.gold} stroke={O} strokeWidth={6} />
    <path d="M -50 -220 Q -50 -140 -10 -110" fill="none" stroke="#FFF1A8" strokeWidth={8} />
  </g>
);

/** Rolled decree (scroll) in a hand; origin = hand. */
export const Scroll: React.FC = () => (
  <g>
    <rect x={-30} y={-74} width={60} height={80} fill="#F6E7C1" stroke={O} strokeWidth={4} />
    <rect x={-36} y={-82} width={72} height={14} rx={7} fill="#D9C08A" stroke={O} strokeWidth={4} />
    <path d="M -20 -50 L 20 -50 M -20 -38 L 20 -38 M -20 -26 L 12 -26" stroke={O} strokeWidth={3} />
    <circle cx={0} cy={-8} r={8} fill={theme.red} stroke={O} strokeWidth={3} />
  </g>
);

/** Hare-fur coat (tulup) standalone, centred at (x, y). */
export const TulupBig: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -60 -110 L -110 -80 L -140 30 L -100 40 L -80 -20 L -80 120 L 80 120 L 80 -20 L 100 40 L 140 30 L 110 -80 L 60 -110 Q 0 -80 -60 -110 Z" fill={theme.fur} stroke={O} strokeWidth={7} />
    <path d="M -60 -110 Q 0 -60 60 -110 L 40 -118 Q 0 -96 -40 -118 Z" fill="#F2E6D4" stroke={O} strokeWidth={6} />
    <path d="M 0 -84 L 0 120" stroke={O} strokeWidth={5} />
    <path d="M -80 100 L 80 100" stroke="#F2E6D4" strokeWidth={14} />
    <path d="M -80 100 L 80 100" stroke={O} strokeWidth={3} strokeDasharray="3 9" />
    {[-30, 10, 50].map((yy) => (
      <circle key={yy} cx={10} cy={yy} r={6} fill={theme.brownShade} stroke={O} strokeWidth={3} />
    ))}
    {/* hare ears on the collar, for the gag */}
    <path d="M -34 -112 Q -46 -170 -28 -176 Q -14 -170 -20 -114 Z" fill="#F2E6D4" stroke={O} strokeWidth={5} />
    <path d="M 22 -114 Q 26 -172 42 -170 Q 56 -160 36 -110 Z" fill="#F2E6D4" stroke={O} strokeWidth={5} />
  </g>
);
