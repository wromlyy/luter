import React from "react";
import { theme } from "../theme";
import { Arm, Brows, CharacterProps, CharacterSvg, Eyes, HeadGroup, HeadShape, Mouth, Nose, P } from "./parts";

const ARMYAK = "#7A4E2D";
const ARMYAK_SHADE = "#5F3C22";
const BEARD = "#E1DEE4";
const BEARD_SHADE = "#B9B5BE";

/** Заячий тулуп в руках (свёрток): светлый мех с пятнами. */
export const HareCoat: React.FC<{ readonly x?: number; readonly y?: number }> = ({ x = 0, y = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <P fill={theme.fur} d="M 70 214 Q 88 196 120 200 Q 156 198 166 222 Q 172 252 156 272 Q 120 284 84 276 Q 64 262 70 214 Z" />
    <P fill={theme.furShade} d="M 140 262 Q 150 290 146 318 L 130 318 Q 128 292 124 270 Z" sw={4} />
    <path d="M 84 222 q 6 -6 12 0 M 112 214 q 6 -6 12 0 M 140 226 q 6 -6 12 0 M 96 250 q 6 -6 12 0 M 128 252 q 6 -6 12 0" fill="none" stroke={theme.white} strokeWidth={4} />
    <path d="M 78 262 Q 118 274 160 258" fill="none" stroke={theme.furShade} strokeWidth={4} />
  </g>
);

/**
 * Савельич — старый дядька Гринёва: лысина, длинная седая борода, сутулый, армяк с верёвкой,
 * онучи и лапти, прижимает к себе заячий тулуп.
 * Poses: "hold" (держит тулуп), "idle", "facepalm".
 */
export const Savelich: React.FC<CharacterProps> = ({
  mouth = "O",
  eyes = "sad",
  brows = "sad",
  lookAt = "right",
  pose = "hold",
  headTilt = 8,
  scale,
  flip,
  style,
}) => {
  const left = pose === "hold" ? { a1: -8, a2: -62, len1: 60, len2: 50 } : { a1: 8 };
  const right =
    pose === "hold"
      ? { a1: 22, a2: -58, len1: 60, len2: 46 }
      : pose === "facepalm"
        ? { a1: 150, a2: 220, len1: 56, len2: 62 }
        : { a1: 8 };
  return (
    <CharacterSvg scale={scale} flip={flip} style={style} title="Савельич">
      {/* legs: onuchi wraps + lapti */}
      <P fill="#EDE6D6" d="M 64 330 L 96 330 L 96 420 L 64 420 Z" />
      <P fill="#EDE6D6" d="M 108 330 L 140 330 L 140 420 L 108 420 Z" />
      <path d="M 64 350 L 96 372 M 96 350 L 64 372 M 64 384 L 96 406 M 96 384 L 64 406 M 108 350 L 140 372 M 140 350 L 108 372 M 108 384 L 140 406 M 140 384 L 108 406" stroke={theme.brownShade} strokeWidth={3} />
      <P fill="#D6B56E" d="M 58 414 L 98 414 Q 104 436 96 436 L 54 436 Q 50 424 58 414 Z" sw={4} />
      <P fill="#D6B56E" d="M 106 414 L 146 414 Q 154 424 150 436 L 108 436 Q 100 436 106 414 Z" sw={4} />
      {/* hunched upper body: leans forward around the hips */}
      <g transform="rotate(9 100 330)">
        <P fill={ARMYAK} d="M 48 160 Q 100 146 152 160 Q 168 170 168 200 L 172 340 Q 100 352 28 340 L 34 200 Q 34 168 48 160 Z" />
        <P fill={ARMYAK_SHADE} d="M 140 200 L 172 340 Q 160 344 150 345 L 126 210 Z" sw={0} />
        <path d="M 30 288 Q 100 300 170 288" fill="none" stroke={theme.outline} strokeWidth={10} />
        <path d="M 30 288 Q 100 300 170 288" fill="none" stroke="#D6B56E" strokeWidth={5} />
        {pose === "hold" ? <HareCoat x={-6} y={40} /> : null}
        <Arm side="L" {...left} sleeve={ARMYAK} width={26} />
        <HeadGroup tilt={headTilt}>
          <HeadShape skin="#F0BB9B" />
          {/* bald shine */}
          <path d="M 76 64 Q 92 56 108 58" fill="none" stroke="#FFE3D2" strokeWidth={6} />
          {/* gray side hair */}
          <P fill={BEARD} d="M 38 86 Q 26 110 40 132 Q 54 120 52 96 Z" sw={4} />
          <P fill={BEARD} d="M 162 86 Q 174 110 160 132 Q 146 120 148 96 Z" sw={4} />
          {/* long beard */}
          <P fill={BEARD} d="M 50 126 Q 56 150 70 176 Q 86 226 100 246 Q 114 226 130 176 Q 144 150 150 126 Q 130 140 100 136 Q 70 140 50 126 Z" />
          <path d="M 84 180 Q 92 204 98 222 M 116 180 Q 108 204 102 222" fill="none" stroke={BEARD_SHADE} strokeWidth={3.5} />
          <ellipse cx={100} cy={150} rx={16} ry={9} fill="#F0BB9B" />
          <Mouth type={mouth} cy={146} />
          <P fill={BEARD} d="M 66 140 Q 84 124 100 134 Q 116 124 134 140 Q 116 138 100 142 Q 84 138 66 140 Z" sw={3.5} />
          <Eyes type={eyes} look={lookAt} lid="#F0BB9B" r={14} />
          <Brows type={brows} color={BEARD_SHADE} w={11} />
          <Nose big fill="#E39C82" cy={122} />
        </HeadGroup>
        <Arm side="R" {...right} sleeve={ARMYAK} width={26} />
      </g>
    </CharacterSvg>
  );
};
