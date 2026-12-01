import React from "react";
import { theme } from "../theme";
import { Arm, Brows, CharacterProps, CharacterSvg, Eyes, HeadGroup, HeadShape, Mouth, Nose, P, torsoPath } from "./parts";

const HOODIE = "#1E2530";
const HOODIE_SHADE = "#151A23";
const JEANS = "#3A5F9E";

/** Логотип Luter VPN: неоновый щит с буквой L. */
export const LuterLogo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -20 L 17 -13 Q 17 10 0 21 Q -17 10 -17 -13 Z" fill={theme.luter} stroke={theme.outline} strokeWidth={3.5} />
    <path d="M -5 -9 L -5 8 L 7 8" fill="none" stroke={theme.luterDark} strokeWidth={5} />
  </g>
);

/**
 * Ведущий Luter VPN — современный парень, «чужой в эпохе»: чёрное худи с неоновым логотипом,
 * джинсы, белые кроссовки, телефон. Poses: "point-up" (показывает на шапку профиля, телефон в руке),
 * "phone" (телефон экраном к зрителю), "idle".
 */
export const LuterHost: React.FC<CharacterProps> = ({
  mouth = "open",
  eyes = "open",
  brows = "up",
  lookAt = "center",
  pose = "point-up",
  headTilt = -4,
  scale,
  flip,
  style,
}) => {
  const left = pose === "point-up" ? { a1: 165, a2: 176, len1: 58, len2: 52 } : { a1: 10 };
  const right = pose === "idle" ? { a1: 10 } : { a1: 12, a2: -76, len1: 58, len2: 50 };
  return (
    <CharacterSvg scale={scale} flip={flip} style={style} title="Ведущий Luter VPN">
      {/* jeans */}
      <P fill={JEANS} d="M 48 290 L 152 290 L 150 410 L 106 410 L 100 330 L 94 410 L 50 410 Z" />
      {/* sneakers */}
      <P fill={theme.white} d="M 46 406 L 96 406 Q 100 436 92 436 L 36 436 Q 30 420 46 406 Z" />
      <P fill={theme.white} d="M 104 406 L 154 406 Q 170 420 164 436 L 108 436 Q 100 436 104 406 Z" />
      <path d="M 38 428 L 94 428 M 106 428 L 162 428" stroke={theme.luter} strokeWidth={4} />
      {/* hoodie */}
      <P fill={HOODIE} d={torsoPath(152, 304, 62, 64, 18)} />
      <P fill={HOODIE_SHADE} d="M 62 250 L 138 250 L 132 290 L 68 290 Z" sw={3.5} />
      <path d="M 88 158 L 84 214 M 112 158 L 116 214" stroke={theme.grayLight} strokeWidth={4} />
      <LuterLogo x={100} y={200} s={1.1} />
      <Arm side="L" {...left} sleeve={HOODIE} width={28}>
        {pose === "point-up" ? (
          <P fill={theme.skin} d="M -5 -8 L -5 -34 Q 0 -40 5 -34 L 5 -8 Z" sw={4} />
        ) : null}
      </Arm>
      <HeadGroup tilt={headTilt}>
        {/* hood behind the head */}
        <P fill={HOODIE} d="M 34 150 Q 22 80 60 58 L 140 58 Q 178 80 166 150 Z" />
        <HeadShape />
        {/* messy modern hair */}
        <P fill="#3B2A22" d="M 40 98 Q 30 46 76 40 Q 84 24 104 34 Q 124 22 136 42 Q 170 52 160 98 Q 152 72 128 68 Q 118 80 100 70 Q 82 82 70 70 Q 48 76 40 98 Z" />
        <Eyes type={eyes} look={lookAt} />
        <Brows type={brows} color="#3B2A22" w={8} />
        <Nose />
        <Mouth type={mouth} cy={146} />
      </HeadGroup>
      {/* phone with the neon screen, held in front of the chest */}
      <Arm side="R" {...right} sleeve={HOODIE} width={28} hand={null}>
        {pose === "idle" ? null : (
          <g transform="rotate(-8)">
            <rect x={-20} y={-36} width={40} height={68} rx={8} fill={theme.luterDark} stroke={theme.outline} strokeWidth={4} />
            <rect x={-15} y={-30} width={30} height={56} rx={4} fill="#123322" />
            <LuterLogo x={0} y={-4} s={0.6} />
            <circle cx={-14} cy={6} r={12} fill={theme.skin} stroke={theme.outline} strokeWidth={4} />
          </g>
        )}
      </Arm>
    </CharacterSvg>
  );
};
