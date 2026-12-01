import React from "react";
import { theme } from "../theme";
import {
  Arm, Boot, Brows, Buttons, CharacterProps, CharacterSvg, Eyes, HeadGroup, HeadShape, Leg, Mouth, Nose, P, Tricorne, torsoPath,
} from "./parts";

/**
 * Пётр Гринёв — молодой офицер: зелёный мундир с красными отворотами, треуголка, шпага.
 * Poses: "idle" (руки вниз), "proud" (рука на эфесе), "wave".
 */
export const Grinev: React.FC<CharacterProps> = ({
  mouth = "smile",
  eyes = "open",
  brows = "neutral",
  lookAt = "center",
  pose = "proud",
  headTilt = 0,
  scale,
  flip,
  style,
}) => {
  const coat = theme.armyGreen;
  const arms =
    pose === "scared"
      ? { l: { a1: 140, a2: 172 }, r: { a1: 140, a2: 172 } }
      : pose === "hurt"
        ? { l: { a1: 10 }, r: { a1: 20, a2: -112, len2: 70 } }
        : pose === "give"
          ? { l: { a1: 10 }, r: { a1: 70, a2: 85 } }
          : pose === "wave"
      ? { l: { a1: 10 }, r: { a1: 150, a2: 170 } }
      : pose === "idle"
        ? { l: { a1: 10 }, r: { a1: 10 } }
        : { l: { a1: 14, a2: -18 }, r: { a1: 10 } };
  return (
    <CharacterSvg scale={scale} flip={flip} style={style} title="Гринёв">
      {/* coat tails behind legs */}
      <P fill={theme.armyGreenShade} d="M 44 270 L 156 270 L 166 350 Q 150 356 136 340 L 100 300 L 64 340 Q 50 356 34 350 Z" />
      {/* breeches + boots */}
      <Leg x={78} color="#E8D7A6" />
      <Leg x={122} color="#E8D7A6" />
      <Boot x={78} dir={-1} />
      <Boot x={122} dir={1} />
      {/* sword scabbard */}
      <P fill={theme.hairBlack} d="M 52 282 L 60 278 L 22 372 L 16 368 Z" sw={3.5} />
      {/* torso: green coat */}
      <P fill={coat} d={torsoPath(156, 300, 58, 62, 16)} />
      {/* red lapels */}
      <P fill={theme.red} d="M 80 160 L 96 160 L 96 286 L 84 286 Z" sw={3.5} />
      <P fill={theme.red} d="M 104 160 L 120 160 L 116 286 L 104 286 Z" sw={3.5} />
      <Buttons x={88} ys={[180, 206, 232, 258]} r={3.8} />
      <Buttons x={112} ys={[180, 206, 232, 258]} r={3.8} />
      {/* officer sash */}
      <P fill={theme.gold} d="M 40 268 L 160 268 L 160 284 L 40 284 Z" sw={3.5} />
      {/* white cravat */}
      <P fill={theme.white} d="M 86 152 L 114 152 L 108 176 L 92 176 Z" sw={3.5} />
      {/* arms: left on the sword hilt */}
      <Arm side="L" {...arms.l} sleeve={coat} cuff={theme.red}>
        {pose === "proud" ? <P fill={theme.gold} d="M -16 -6 L 16 -6 L 16 2 L -16 2 Z" sw={3} /> : null}
      </Arm>
      <Arm side="R" {...arms.r} sleeve={coat} cuff={theme.red} />
      <HeadGroup tilt={headTilt}>
        {/* hair (light brown, tied back, side curls) */}
        <P fill="#B5793E" d="M 38 96 Q 36 50 100 44 Q 164 50 162 96 L 166 128 Q 152 132 148 116 L 150 92 Q 100 70 50 92 L 52 116 Q 48 132 34 128 Z" />
        <HeadShape />
        <P fill="#B5793E" d="M 44 92 Q 56 56 100 54 Q 144 56 156 92 Q 128 76 100 80 Q 72 76 44 92 Z" />
        <ellipse cx={42} cy={118} rx={10} ry={9} fill="#C88A4A" stroke={theme.outline} strokeWidth={4} />
        <ellipse cx={158} cy={118} rx={10} ry={9} fill="#C88A4A" stroke={theme.outline} strokeWidth={4} />
        <Eyes type={eyes} look={lookAt} />
        <Brows type={brows} color="#6B4423" />
        <Nose />
        <Mouth type={mouth} />
        <Tricorne y={6} />
      </HeadGroup>
    </CharacterSvg>
  );
};
