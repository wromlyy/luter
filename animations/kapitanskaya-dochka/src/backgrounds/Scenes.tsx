import React from "react";
import { AbsoluteFill, random } from "remotion";
import { theme } from "../theme";
import { useShotFrame } from "../engine/context";

/** Flat 2D locations in the reference style: big flat shapes, thick dark outline, one hard shade. */
const O = theme.outline;
const SW = 6;

const Svg: React.FC<{ readonly children: React.ReactNode; readonly bg?: string }> = ({ children, bg }) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg width={720} height={1280} viewBox="0 0 720 1280" strokeLinejoin="round" strokeLinecap="round">
      {children}
    </svg>
  </AbsoluteFill>
);

/** Two-tone sky gradient + ground strip. */
const SkyGround: React.FC<{ readonly top: string; readonly bottom: string; readonly ground: string; readonly groundY?: number; readonly id: string }> = ({
  top,
  bottom,
  ground,
  groundY = 960,
  id,
}) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="1" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={720} height={groundY} fill={`url(#${id})`} />
    <rect x={-10} y={groundY} width={740} height={1290 - groundY} fill={ground} stroke={O} strokeWidth={SW} />
  </>
);

const Cloud: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly fill?: string }> = ({ x, y, s = 1, fill = "#FFFFFF" }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M -80 20 Q -90 -14 -56 -18 Q -50 -50 -14 -44 Q 6 -70 40 -48 Q 80 -54 80 -16 Q 104 -6 92 20 Z"
    fill={fill}
    stroke={O}
    strokeWidth={SW / s}
  />
);

/** Школьный класс: зелёная доска «ЛИТЕРАТУРА 8 КЛАСС», парты. */
export const Classroom: React.FC = () => (
  <Svg bg="#F2D9A6">
    <rect x={0} y={0} width={720} height={1000} fill="#F2D9A6" />
    <rect x={0} y={700} width={720} height={14} fill="#D9B97E" />
    <rect x={60} y={170} width={600} height={360} rx={12} fill="#2F5D45" stroke={O} strokeWidth={10} />
    <rect x={60} y={170} width={600} height={360} rx={12} fill="none" stroke="#8A5A35" strokeWidth={4} />
    <text x={360} y={262} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={40} fill="#EDEFF0">
      ЛИТЕРАТУРА
    </text>
    <text x={360} y={316} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={32} fill="#EDEFF0" opacity={0.85}>
      8 КЛАСС
    </text>
    <path d="M 120 360 Q 200 330 280 362 M 120 410 Q 260 380 420 412 M 440 450 L 600 450" stroke="#EDEFF0" strokeWidth={5} opacity={0.5} />
    <rect x={40} y={530} width={640} height={18} fill="#8A5A35" stroke={O} strokeWidth={5} />
    <rect x={-10} y={1000} width={740} height={290} fill="#B98A4E" stroke={O} strokeWidth={SW} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <path key={i} d={`M ${i * 100 - 20} 1000 L ${i * 100 - 60} 1290`} stroke="#A67A42" strokeWidth={5} />
    ))}
    {/* desks */}
    <rect x={20} y={900} width={260} height={30} fill="#C98B4F" stroke={O} strokeWidth={SW} />
    <rect x={40} y={930} width={18} height={110} fill="#8A5A35" stroke={O} strokeWidth={5} />
    <rect x={242} y={930} width={18} height={110} fill="#8A5A35" stroke={O} strokeWidth={5} />
    <rect x={440} y={900} width={260} height={30} fill="#C98B4F" stroke={O} strokeWidth={SW} />
    <rect x={460} y={930} width={18} height={110} fill="#8A5A35" stroke={O} strokeWidth={5} />
    <rect x={662} y={930} width={18} height={110} fill="#8A5A35" stroke={O} strokeWidth={5} />
  </Svg>
);

/** Snow particles from the frame with seeded randomness (deterministic). */
export const Snow: React.FC<{ readonly n?: number; readonly wind?: number; readonly speed?: number; readonly color?: string }> = ({
  n = 90,
  wind = 7,
  speed = 9,
  color = "#FFFFFF",
}) => {
  const { abs } = useShotFrame();
  return (
    <AbsoluteFill>
      <svg width={720} height={1280}>
        {Array.from({ length: n }, (_, i) => {
          const sp = speed * (0.6 + random(`sv${i}`) * 0.8);
          const x0 = random(`sx${i}`) * 900 - 100;
          const y0 = random(`sy${i}`) * 1280;
          const y = (y0 + abs * sp) % 1340 - 30;
          const x = (((x0 + abs * wind * (0.7 + random(`sw${i}`) * 0.6)) % 940) + 940) % 940 - 110;
          const r = 3 + random(`sr${i}`) * 6;
          return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={0.85} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Ночная степь в буран. */
export const Blizzard: React.FC = () => (
  <>
    <Svg>
      <SkyGround id="bz" top="#1F2A4D" bottom="#5B6E9C" ground="#DCE6F2" groundY={940} />
      <path d="M -10 940 Q 180 880 360 930 Q 540 980 730 900 L 730 960 L -10 960 Z" fill="#C3D1E4" stroke={O} strokeWidth={SW} />
      <circle cx={590} cy={190} r={52} fill="#F3F1D8" stroke={O} strokeWidth={SW} opacity={0.75} />
      {[120, 300, 520].map((x, i) => (
        <path key={x} d={`M ${x} ${1010 + i * 40} q 60 -30 120 0`} fill="none" stroke="#AFC1DA" strokeWidth={8} />
      ))}
    </Svg>
    <Snow />
  </>
);

/** Степная дорога днём: указатель, облака. */
export const Road: React.FC<{ readonly sign?: string; readonly scroll?: number }> = ({ sign = "ОРЕНБУРГ →", scroll = 0 }) => {
  const { abs } = useShotFrame();
  const off = (abs * scroll) % 720;
  return (
    <Svg>
      <SkyGround id="rd" top="#64B8EB" bottom="#93D2F1" ground="#B98A4E" groundY={900} />
      <Cloud x={160 - off * 0.2} y={240} s={1.2} />
      <Cloud x={560 - off * 0.2} y={360} s={0.9} />
      <path d="M -10 900 Q 200 850 380 880 Q 560 910 730 860 L 730 905 L -10 905 Z" fill="#8FB25A" stroke={O} strokeWidth={SW} />
      <path d="M 250 1290 L 330 905 L 390 905 L 520 1290 Z" fill="#D9B27A" stroke={O} strokeWidth={SW} />
      <g transform={`translate(${-off} 0)`}>
        {[0, 720].map((dx) => (
          <g key={dx} transform={`translate(${dx} 0)`}>
            <rect x={600} y={760} width={16} height={150} fill="#8A5A35" stroke={O} strokeWidth={5} />
            <path d="M 520 760 L 690 760 L 714 790 L 690 820 L 520 820 Z" fill="#E7C98F" stroke={O} strokeWidth={SW} />
            <text x={610} y={800} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={21} fill={O}>
              {sign}
            </text>
          </g>
        ))}
      </g>
    </Svg>
  );
};

/** Постоялый двор / умёт: изба, свет в окне. */
export const Inn: React.FC = () => (
  <>
    <Svg>
      <SkyGround id="inn" top="#26315A" bottom="#5D6FA0" ground="#DCE6F2" groundY={930} />
      <rect x={70} y={600} width={420} height={330} fill="#8A5A35" stroke={O} strokeWidth={SW} />
      {[640, 690, 740, 790, 840, 890].map((y) => (
        <path key={y} d={`M 70 ${y} L 490 ${y}`} stroke="#6A4126" strokeWidth={5} />
      ))}
      <path d="M 40 610 L 280 440 L 520 610 Z" fill="#5F3C22" stroke={O} strokeWidth={SW} />
      <path d="M 40 610 L 280 440 L 520 610 L 470 610 L 280 476 L 90 610 Z" fill="#EEF3F8" stroke={O} strokeWidth={4} />
      <rect x={140} y={690} width={110} height={100} fill="#FFD36B" stroke={O} strokeWidth={SW} />
      <path d="M 195 690 L 195 790 M 140 740 L 250 740" stroke={O} strokeWidth={5} />
      <rect x={330} y={720} width={100} height={210} fill="#5F3C22" stroke={O} strokeWidth={SW} />
      <rect x={350} y={420} width={36} height={90} fill="#6A4126" stroke={O} strokeWidth={5} />
      <text x={280} y={575} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={theme.yellowText} stroke={O} strokeWidth={8} paintOrder="stroke">
        УМЁТ
      </text>
    </Svg>
    <Snow n={45} wind={4} speed={5} />
  </>
);

/** Эшафот с виселицей и толпа силуэтами. */
export const Gallows: React.FC<{ readonly gray?: boolean; readonly crowd?: boolean }> = ({ gray, crowd = true }) => (
  <AbsoluteFill style={{ filter: gray ? "grayscale(1) brightness(0.8)" : undefined }}>
    <Svg>
      <SkyGround id="gl" top="#3E2A6E" bottom="#E77E62" ground="#7A5A3A" groundY={980} />
      <circle cx={140} cy={330} r={70} fill="#F6C163" stroke={O} strokeWidth={SW} opacity={0.9} />
      {/* fortress stakes far */}
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} d={`M ${i * 32 - 10} 980 L ${i * 32 - 10} 820 L ${i * 32 + 6} 796 L ${i * 32 + 22} 820 L ${i * 32 + 22} 980 Z`} fill="#6A4126" stroke={O} strokeWidth={4} />
      ))}
      {/* scaffold */}
      <rect x={160} y={860} width={460} height={40} fill="#B07A45" stroke={O} strokeWidth={SW} />
      <rect x={180} y={900} width={22} height={90} fill="#8A5A35" stroke={O} strokeWidth={5} />
      <rect x={580} y={900} width={22} height={90} fill="#8A5A35" stroke={O} strokeWidth={5} />
      {/* gallows */}
      <rect x={520} y={300} width={34} height={560} fill="#8A5A35" stroke={O} strokeWidth={SW} />
      <rect x={300} y={290} width={260} height={34} fill="#8A5A35" stroke={O} strokeWidth={SW} />
      <path d="M 522 380 L 460 324 L 480 324 L 524 360 Z" fill="#6A4126" stroke={O} strokeWidth={4} />
      {crowd
        ? Array.from({ length: 11 }, (_, i) => {
            const x = i * 72 - 10 + random(`cr${i}`) * 20;
            const h = 70 + random(`ch${i}`) * 40;
            return (
              <g key={i}>
                <rect x={x - 26} y={1230 - h} width={52} height={h + 60} rx={22} fill="#2B2228" stroke={O} strokeWidth={4} />
                <circle cx={x} cy={1210 - h} r={26} fill="#2B2228" stroke={O} strokeWidth={4} />
              </g>
            );
          })
        : null}
    </Svg>
  </AbsoluteFill>
);

/** Лагерь Пугачёва: трон-бочка, красные флаги, костёр. */
export const PugachevCamp: React.FC = () => {
  const { abs } = useShotFrame();
  const fl = Math.sin(abs / 3) * 6;
  return (
    <Svg>
      <SkyGround id="pc" top="#5A1E2A" bottom="#D8643C" ground="#6E4A2E" groundY={980} />
      {[90, 630].map((x, i) => (
        <g key={x}>
          <rect x={x - 6} y={300} width={12} height={690} fill="#4A2E1C" stroke={O} strokeWidth={4} />
          <path d={`M ${x + (i ? -6 : 6)} 310 L ${x + (i ? -150 : 150)} ${330 + fl} L ${x + (i ? -6 : 6)} 410 Z`} fill={theme.red} stroke={O} strokeWidth={SW} />
        </g>
      ))}
      {/* barrel throne */}
      <rect x={250} y={760} width={220} height={230} rx={30} fill="#9A6234" stroke={O} strokeWidth={SW} />
      <path d="M 250 810 L 470 810 M 250 940 L 470 940" stroke="#4A2E1C" strokeWidth={10} />
      <path d="M 270 560 L 450 560 L 470 770 L 250 770 Z" fill={theme.red} stroke={O} strokeWidth={SW} />
      <path d="M 270 560 Q 360 520 450 560" fill="none" stroke={theme.gold} strokeWidth={10} />
      {/* bonfire */}
      <path d={`M 590 1000 Q 560 940 600 ${880 + fl} Q 610 930 630 900 Q 660 950 640 1000 Z`} fill="#FFB12B" stroke={O} strokeWidth={5} />
      <path d="M 560 1000 L 680 980 M 560 980 L 680 1000" stroke="#4A2E1C" strokeWidth={12} />
    </Svg>
  );
};

/** Тюрьма: каменная стена, окошко с решёткой, тучка. */
export const Prison: React.FC = () => (
  <Svg bg="#6F7480">
    <rect x={0} y={0} width={720} height={1000} fill="#6F7480" />
    {Array.from({ length: 14 }, (_, r) =>
      Array.from({ length: 6 }, (_, c) => (
        <rect key={`${r}-${c}`} x={c * 140 - (r % 2) * 70} y={r * 72} width={140} height={72} fill="#7D838F" stroke="#565B66" strokeWidth={4} />
      )),
    )}
    <rect x={250} y={190} width={220} height={190} fill="#93D2F1" stroke={O} strokeWidth={SW} />
    {[290, 330, 370, 410, 450].map((x) => (
      <rect key={x} x={x - 8} y={190} width={16} height={190} fill="#3A3F48" stroke={O} strokeWidth={4} />
    ))}
    <rect x={-10} y={1000} width={740} height={290} fill="#4E525C" stroke={O} strokeWidth={SW} />
    <path d="M 40 1060 L 300 1060 M 400 1120 L 690 1120" stroke="#3E424B" strokeWidth={8} />
  </Svg>
);

/** Rain cloud overlay (gag). */
export const RainCloud: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => {
  const { abs } = useShotFrame();
  return (
    <AbsoluteFill>
      <svg width={720} height={1280}>
        {Array.from({ length: 7 }, (_, i) => {
          const dy = ((abs * 9 + i * 37) % 160);
          return <path key={i} d={`M ${x - 60 + i * 20} ${y + 30 + dy} l -6 22`} stroke="#5AB4F0" strokeWidth={6} />;
        })}
        <Cloud x={x} y={y} s={0.9} fill="#8B93A3" />
      </svg>
    </AbsoluteFill>
  );
};

/** Суд: стол под сукном, герб, молоток. */
export const Court: React.FC = () => (
  <Svg bg="#5A2B3A">
    <rect x={0} y={0} width={720} height={1000} fill="#6B3446" />
    {[60, 220, 380, 540].map((x) => (
      <rect key={x} x={x} y={80} width={120} height={900} fill="#7A3C51" stroke="#4E2333" strokeWidth={5} />
    ))}
    <circle cx={360} cy={300} r={90} fill={theme.gold} stroke={O} strokeWidth={SW} />
    <path d="M 320 290 Q 360 230 400 290 Q 380 350 360 340 Q 340 350 320 290 Z" fill="#2B2228" stroke={O} strokeWidth={4} />
    <rect x={-10} y={1000} width={740} height={290} fill="#4A2A1E" stroke={O} strokeWidth={SW} />
    <rect x={40} y={900} width={640} height={160} fill="#2F6B3C" stroke={O} strokeWidth={SW} />
    <path d="M 40 930 L 680 930" stroke={theme.gold} strokeWidth={6} />
  </Svg>
);

/** Царское Село: золотые лучи, фонтан-силуэт, подстриженные кусты. */
export const PalaceGarden: React.FC = () => (
  <Svg>
    <SkyGround id="pg" top="#93D2F1" bottom="#FFE3A3" ground="#7CB45A" groundY={940} />
    {/* palace */}
    <rect x={40} y={560} width={640} height={300} fill="#7DB7E8" stroke={O} strokeWidth={SW} />
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i}>
        <rect x={70 + i * 68} y={620} width={36} height={70} rx={14} fill="#FFFFFF" stroke={O} strokeWidth={4} />
        <rect x={70 + i * 68} y={740} width={36} height={70} rx={14} fill="#FFFFFF" stroke={O} strokeWidth={4} />
        <rect x={60 + i * 68 + 48} y={560} width={10} height={300} fill="#F6F0E9" />
      </g>
    ))}
    <path d="M 260 560 L 360 470 L 460 560 Z" fill="#F6F0E9" stroke={O} strokeWidth={SW} />
    <ellipse cx={360} cy={450} rx={40} ry={46} fill={theme.gold} stroke={O} strokeWidth={SW} />
    <rect x={-10} y={860} width={740} height={84} fill="#5E9A43" stroke={O} strokeWidth={SW} />
    {[60, 200, 520, 660].map((x) => (
      <g key={x}>
        <circle cx={x} cy={880} r={52} fill="#3F8A3A" stroke={O} strokeWidth={SW} />
        <rect x={x - 8} y={920} width={16} height={36} fill="#6A4126" stroke={O} strokeWidth={4} />
      </g>
    ))}
    <path d="M 290 1290 L 330 944 L 390 944 L 430 1290 Z" fill="#E9D7A8" stroke={O} strokeWidth={SW} />
  </Svg>
);

/** Dark neon ad background: rotating rays #0F1720/#16303A + green glow. */
export const AdNeon: React.FC = () => {
  const { abs } = useShotFrame();
  const rot = (abs / 30) * 8;
  const n = 16;
  const R = 1700;
  return (
    <AbsoluteFill style={{ background: theme.luterDark }}>
      <svg width={720} height={1280}>
        <defs>
          <radialGradient id="neonGlow" cx="0.5" cy="0.45" r="0.6">
            <stop offset="0" stopColor={theme.luter} stopOpacity={0.35} />
            <stop offset="1" stopColor={theme.luter} stopOpacity={0} />
          </radialGradient>
        </defs>
        <g transform={`rotate(${rot} 360 560)`}>
          {Array.from({ length: n }, (_, i) => {
            const a0 = (i / n) * Math.PI * 2;
            const a1 = a0 + Math.PI / n;
            return (
              <path
                key={i}
                d={`M 360 560 L ${360 + Math.cos(a0) * R} ${560 + Math.sin(a0) * R} L ${360 + Math.cos(a1) * R} ${560 + Math.sin(a1) * R} Z`}
                fill="#16303A"
              />
            );
          })}
        </g>
        <rect x={0} y={0} width={720} height={1280} fill="url(#neonGlow)" />
        {/* grid floor */}
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M ${360 + (i - 4) * 40} 1000 L ${360 + (i - 4) * 220} 1290`} stroke={theme.luter} strokeOpacity={0.35} strokeWidth={3} />
        ))}
        {[1000, 1050, 1120, 1210].map((y) => (
          <path key={y} d={`M 0 ${y} L 720 ${y}`} stroke={theme.luter} strokeOpacity={0.3} strokeWidth={3} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/** Big portrait frame for Pushkin. */
export const PortraitFrame: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number }> = ({ x, y, w, h }) => (
  <svg width={720} height={1280} style={{ position: "absolute" }}>
    <rect x={x - 18} y={y - 18} width={w + 36} height={h + 36} rx={10} fill={theme.gold} stroke={O} strokeWidth={SW} />
    <rect x={x} y={y} width={w} height={h} fill="#E9DCC0" stroke={O} strokeWidth={SW} />
  </svg>
);
