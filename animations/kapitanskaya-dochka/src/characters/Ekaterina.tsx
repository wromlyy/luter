import React from "react";
import { theme } from "../theme";
import { Scroll } from "./props";
import { Arm, Brows, CharacterProps, CharacterSvg, Cheeks, Eyes, HeadGroup, HeadShape, Mouth, Nose, P } from "./parts";

const GOWN = "#F4F1F8";
const GOWN_SHADE = "#D9D3E6";
const WIG = "#ECEAF2";
const WIG_SHADE = "#C9C5D6";
const SASH = "#4F95DD";

/**
 * Екатерина II — пудреный парик, малая корона, белое платье-колокол с голубой андреевской лентой,
 * горностаевая мантия, скипетр.
 * Poses: "scepter", "idle".
 */
export const Ekaterina: React.FC<CharacterProps> = ({
  mouth = "smile",
  eyes = "open",
  brows = "neutral",
  lookAt = "left",
  pose = "scepter",
  headTilt = 0,
  scale,
  flip,
  style,
}) => {
  const right =
    pose === "scepter"
      ? { a1: 30, a2: -30, len1: 58, len2: 54 }
      : pose === "decree"
        ? { a1: 150, a2: 170, len1: 58, len2: 54 }
        : { a1: 14 };
  return (
    <CharacterSvg scale={scale} flip={flip} style={style} title="Екатерина II">
      {/* ermine mantle behind */}
      <P fill={theme.red} d="M 44 168 Q 20 300 10 430 L 190 430 Q 180 300 156 168 Z" />
      <path d="M 14 420 L 186 420" stroke={theme.white} strokeWidth={12} />
      <path d="M 30 420 l 0 6 M 60 420 l 0 6 M 90 420 l 0 6 M 120 420 l 0 6 M 150 420 l 0 6 M 176 420 l 0 6" stroke={theme.outline} strokeWidth={4} />
      {/* bell skirt */}
      <P fill={GOWN} d="M 56 250 L 144 250 Q 186 330 180 432 Q 100 444 20 432 Q 14 330 56 250 Z" />
      <P fill={GOWN_SHADE} d="M 130 262 Q 170 330 166 434 Q 176 434 180 432 Q 186 330 144 250 Z" sw={0} />
      <path d="M 34 380 Q 100 396 166 380 M 46 320 Q 100 334 154 320" fill="none" stroke={theme.gold} strokeWidth={5} />
      {/* bodice */}
      <P fill={GOWN} d="M 58 160 Q 100 150 142 160 L 136 254 Q 100 262 64 254 Z" />
      {/* St Andrew sash */}
      <P fill={SASH} d="M 58 164 L 76 158 L 142 246 L 126 256 Z" sw={4} />
      <circle cx={130} cy={248} r={10} fill={theme.gold} stroke={theme.outline} strokeWidth={3.5} />
      {/* ermine collar */}
      <P fill={theme.white} d="M 40 166 Q 70 150 100 160 Q 130 150 160 166 Q 150 184 100 180 Q 50 184 40 166 Z" />
      <path d="M 60 170 l 0 5 M 82 172 l 0 5 M 118 172 l 0 5 M 140 170 l 0 5" stroke={theme.outline} strokeWidth={4} />
      <Arm side="L" a1={14} a2={4} sleeve={GOWN} width={24} />
      <Arm side="R" {...right} sleeve={GOWN} width={24}>
        {pose === "scepter" ? (
          <g transform="rotate(14)">
            <P fill={theme.gold} d="M -3 -78 L 3 -78 L 3 40 L -3 40 Z" sw={3} />
            <circle cx={0} cy={-84} r={8} fill={theme.gold} stroke={theme.outline} strokeWidth={3} />
          </g>
        ) : null}
        {pose === "decree" ? <Scroll /> : null}
      </Arm>
      <HeadGroup tilt={headTilt}>
        {/* powdered wig: tall with side curls */}
        <P fill={WIG} d="M 36 118 Q 22 30 100 8 Q 178 30 164 118 Q 172 146 152 150 L 48 150 Q 28 146 36 118 Z" />
        <HeadShape skin="#F7D0B8" ears={false} />
        <P fill={WIG} d="M 44 96 Q 46 44 100 40 Q 154 44 156 96 Q 132 70 100 72 Q 68 70 44 96 Z" />
        {[118, 140].map((y) => (
          <g key={y}>
            <circle cx={40} cy={y} r={11} fill={WIG} stroke={theme.outline} strokeWidth={4} />
            <circle cx={160} cy={y} r={11} fill={WIG} stroke={theme.outline} strokeWidth={4} />
          </g>
        ))}
        <path d="M 70 30 Q 100 18 130 30" fill="none" stroke={WIG_SHADE} strokeWidth={4} />
        {/* small crown */}
        <P fill={theme.gold} d="M 74 22 L 74 -6 L 87 6 L 100 -14 L 113 6 L 126 -6 L 126 22 Q 100 28 74 22 Z" />
        <circle cx={100} cy={10} r={5} fill={theme.red} stroke={theme.outline} strokeWidth={2.5} />
        <circle cx={100} cy={-14} r={4} fill={theme.white} stroke={theme.outline} strokeWidth={2.5} />
        <Cheeks />
        <Eyes type={eyes} look={lookAt} lid="#F7D0B8" />
        <Brows type={brows} color="#8B6A5A" w={5} />
        <Nose cy={124} fill="#E9AE92" />
        <Mouth type={mouth} cy={144} />
        <circle cx={128} cy={140} r={2.5} fill={theme.outline} />
      </HeadGroup>
    </CharacterSvg>
  );
};
