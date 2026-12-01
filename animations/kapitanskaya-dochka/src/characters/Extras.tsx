import React from "react";
import { theme } from "../theme";
import {
  Arm, Boot, Brows, Buttons, CharacterProps, CharacterSvg, Eyes, HeadGroup, HeadShape, Leg, Mouth, Nose, P, torsoPath,
} from "./parts";

const O = theme.outline;

/** Андрей Петрович Гринёв — отец, отставной генерал: седой, усы, тёмно-синий мундир с орденом. Poses: "point", "idle". */
export const Father: React.FC<CharacterProps> = ({
  mouth = "wide",
  eyes = "angry",
  brows = "angry",
  lookAt = "right",
  pose = "point",
  headTilt = 0,
  scale,
  flip,
  style,
}) => {
  const right = pose === "point" ? { a1: 96, a2: 92 } : { a1: 10 };
  return (
    <CharacterSvg scale={scale} flip={flip} style={style} title="Отец">
      <Leg x={80} color="#F2EEE6" />
      <Leg x={120} color="#F2EEE6" />
      <Boot x={80} dir={-1} />
      <Boot x={120} dir={1} />
      <P fill="#213D6B" d={torsoPath(154, 300, 64, 66, 18)} />
      <P fill={theme.red} d="M 70 160 L 100 220 L 130 160 L 120 158 L 100 196 L 80 158 Z" sw={4} />
      <Buttons ys={[214, 238, 262, 286]} />
      <path d="M 60 168 L 140 268" stroke={theme.red} strokeWidth={10} />
      <circle cx={70} cy={230} r={10} fill={theme.gold} stroke={O} strokeWidth={3.5} />
      <P fill={theme.gold} d="M 36 166 L 64 160 L 62 176 L 34 182 Z" sw={3.5} />
      <P fill={theme.gold} d="M 164 166 L 136 160 L 138 176 L 166 182 Z" sw={3.5} />
      <Arm side="L" a1={8} sleeve="#213D6B" cuff={theme.red} width={26} />
      <Arm side="R" {...right} sleeve="#213D6B" cuff={theme.red} width={26} />
      <HeadGroup tilt={headTilt}>
        <HeadShape skin="#F0BEA0" />
        <P fill={theme.grayLight} d="M 40 104 Q 34 50 100 44 Q 166 50 160 104 Q 150 76 136 72 Q 100 78 64 72 Q 50 76 40 104 Z" />
        <Eyes type={eyes} look={lookAt} lid="#F0BEA0" />
        <Brows type={brows} color={theme.gray} w={10} />
        <Nose fill="#E2A884" big />
        <Mouth type={mouth} cy={150} />
        <P fill={theme.grayLight} d="M 64 140 Q 82 126 100 134 Q 118 126 136 140 Q 120 146 100 140 Q 80 146 64 140 Z" sw={4} />
      </HeadGroup>
    </CharacterSvg>
  );
};

/** Восставший казак/мужик с вилами: color + hat varied for a crowd. Poses: "pitchfork", "fist". */
export const Rebel: React.FC<CharacterProps & { readonly color?: string; readonly hat?: "papakha" | "cap" | "none"; readonly beard?: string }> = ({
  mouth = "wide",
  eyes = "angry",
  brows = "angry",
  lookAt = "center",
  pose = "pitchfork",
  headTilt = 0,
  scale,
  flip,
  style,
  color = "#8C3A2F",
  hat = "papakha",
  beard = "#5A3A26",
}) => {
  const right = pose === "fist" ? { a1: 160, a2: 175 } : { a1: 40, a2: -20 };
  return (
    <CharacterSvg scale={scale} flip={flip} style={style} title="Бунтовщик">
      <Leg x={80} color="#3F4652" />
      <Leg x={120} color="#3F4652" />
      <Boot x={80} dir={-1} color={theme.bootLight} />
      <Boot x={120} dir={1} color={theme.bootLight} />
      <P fill={color} d={torsoPath(154, 304, 62, 64, 16)} />
      <path d="M 36 268 L 164 268" stroke={O} strokeWidth={12} />
      <path d="M 36 268 L 164 268" stroke={theme.gold} strokeWidth={6} />
      {pose === "pitchfork" ? (
        <g>
          <path d="M 196 -40 L 196 420" stroke={O} strokeWidth={14} />
          <path d="M 196 -40 L 196 420" stroke="#B07A45" strokeWidth={7} />
          <path d="M 176 -80 L 176 -36 Q 196 -20 216 -36 L 216 -80 M 196 -80 L 196 -30" fill="none" stroke={O} strokeWidth={9} />
          <path d="M 176 -80 L 176 -36 Q 196 -20 216 -36 L 216 -80 M 196 -80 L 196 -30" fill="none" stroke="#B9C2CC" strokeWidth={4} />
        </g>
      ) : null}
      <Arm side="L" a1={10} sleeve={color} width={26} />
      <Arm side="R" {...right} sleeve={color} width={26} />
      <HeadGroup tilt={headTilt}>
        <HeadShape skin="#E9B08C" />
        {hat === "papakha" ? <P fill="#2B2228" d="M 40 66 Q 34 8 100 4 Q 166 8 160 66 Q 100 54 40 66 Z" /> : null}
        {hat === "cap" ? <P fill="#4A5D8A" d="M 38 70 Q 44 24 100 20 Q 156 24 162 70 Q 100 58 38 70 Z" /> : null}
        {hat === "none" ? <P fill={beard} d="M 42 92 Q 40 46 100 42 Q 160 46 158 92 Q 130 70 100 72 Q 70 70 42 92 Z" /> : null}
        <Eyes type={eyes} look={lookAt} lid="#E9B08C" />
        <Brows type={brows} w={9} />
        <P fill={beard} d="M 46 120 Q 54 196 100 200 Q 146 196 154 120 Q 140 150 100 152 Q 60 150 46 120 Z" />
        <Nose fill="#D99A74" big />
        <g transform="translate(0 16)">
          <Mouth type={mouth} cy={146} />
        </g>
      </HeadGroup>
    </CharacterSvg>
  );
};

/** А.С. Пушкин — бюст для шота 3 (кудри, бакенбарды, фрак и бант). */
export const Pushkin: React.FC<CharacterProps> = ({ mouth = "smile", eyes = "open", brows = "raised", lookAt = "right", headTilt = 0, scale, flip, style }) => (
  <CharacterSvg scale={scale} flip={flip} style={style} title="Пушкин">
    <P fill="#1F2230" d="M 10 436 Q 14 250 100 230 Q 186 250 190 436 Z" />
    <P fill={theme.white} d="M 74 232 L 100 300 L 126 232 Q 100 222 74 232 Z" />
    <P fill="#1F2230" d="M 70 236 Q 100 260 130 236 L 132 254 Q 100 270 68 254 Z" sw={4} />
    <HeadGroup tilt={headTilt}>
      <g transform="translate(0 50)">
        <P fill="#2A1F1A" d="M 30 124 Q 10 30 100 6 Q 190 30 170 124 Q 186 80 160 70 Q 100 30 40 70 Q 14 80 30 124 Z" />
        <HeadShape skin="#EBB896" />
        <P fill="#2A1F1A" d="M 42 80 Q 40 30 100 26 Q 160 30 158 80 Q 150 56 130 58 Q 140 44 112 50 Q 100 36 86 50 Q 60 44 70 58 Q 50 56 42 80 Z" />
        <P fill="#2A1F1A" d="M 42 104 Q 40 150 64 168 L 62 132 Z" sw={4} />
        <P fill="#2A1F1A" d="M 158 104 Q 160 150 136 168 L 138 132 Z" sw={4} />
        <Eyes type={eyes} look={lookAt} lid="#EBB896" />
        <Brows type={brows} w={8} />
        <Nose fill="#DDA27E" />
        <Mouth type={mouth} cy={148} />
      </g>
    </HeadGroup>
  </CharacterSvg>
);

/** Кибитка с лошадью, вид сбоку; width ≈ 520 at s=1, ground at y=0 of the group. */
export const Kibitka: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly bob?: number }> = ({ x, y, s = 1, bob = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {/* horse */}
    <g transform={`translate(0 ${bob})`}>
      <P fill="#7A4E2D" d="M 300 -150 Q 360 -170 420 -150 Q 440 -120 420 -96 L 300 -96 Q 284 -120 300 -150 Z" />
      <P fill="#7A4E2D" d="M 404 -152 L 446 -230 Q 470 -242 492 -222 L 500 -196 Q 488 -186 470 -194 L 440 -140 Z" />
      <circle cx={474} cy={-218} r={5} fill={O} />
      <P fill="#2B2228" d="M 440 -232 Q 420 -200 410 -160 L 426 -164 Q 436 -200 452 -226 Z" sw={3} />
      {[310, 336, 392, 414].map((lx, i) => (
        <P key={lx} fill="#6A4126" d={`M ${lx - 8} -100 L ${lx + 8} -100 L ${lx + 8 + (i % 2 ? 6 : -6)} -6 L ${lx - 8 + (i % 2 ? 6 : -6)} -6 Z`} sw={4} />
      ))}
      <P fill="#2B2228" d="M 296 -146 Q 270 -130 276 -90 Q 290 -120 302 -128 Z" sw={3} />
      <path d="M 300 -130 L 190 -110" stroke={O} strokeWidth={6} />
    </g>
    {/* wagon */}
    <P fill="#C9A27A" d="M 10 -220 Q 100 -300 200 -220 L 200 -110 L 10 -110 Z" />
    <path d="M 60 -262 L 60 -110 M 150 -262 L 150 -110" stroke={O} strokeWidth={4} />
    <P fill="#8A5A35" d="M 0 -116 L 214 -116 L 214 -72 L 0 -72 Z" />
    {[50, 170].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-40} r={40} fill="#B07A45" stroke={O} strokeWidth={6} />
        <circle cx={wx} cy={-40} r={10} fill={O} />
        <path d={`M ${wx - 36} -40 L ${wx + 36} -40 M ${wx} -76 L ${wx} -4`} stroke={O} strokeWidth={4} />
      </g>
    ))}
  </g>
);
