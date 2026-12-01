import React from "react";
import { theme } from "../theme";
import {
  Arm, Boot, Brows, Buttons, CharacterProps, CharacterSvg, Eyes, HeadGroup, HeadShape, Leg, Mouth, Nose, P, Tricorne, torsoPath,
} from "./parts";

const GRAY = "#C9C6CC";

/**
 * Капитан Иван Кузьмич Миронов — пожилой комендант: седые усы, мундир с эполетом, треуголка, честь отдаёт.
 * Poses: "salute", "idle".
 */
export const Mironov: React.FC<CharacterProps> = ({
  mouth = "closed",
  eyes = "open",
  brows = "up",
  lookAt = "center",
  pose = "salute",
  headTilt = 0,
  scale,
  flip,
  style,
}) => {
  const right = pose === "salute" ? { a1: 150, a2: 210, len1: 56, len2: 60 } : { a1: 10 };
  return (
    <CharacterSvg scale={scale} flip={flip} style={style} title="Миронов">
      <P fill={theme.armyGreenShade} d="M 42 270 L 158 270 L 166 346 Q 150 352 136 338 L 100 300 L 64 338 Q 50 352 34 346 Z" />
      <Leg x={78} color="#E8D7A6" />
      <Leg x={122} color="#E8D7A6" />
      <Boot x={78} dir={-1} />
      <Boot x={122} dir={1} />
      {/* slightly round belly */}
      <P fill={theme.armyGreen} d="M 50 156 L 150 156 Q 166 158 166 176 Q 172 250 160 300 L 40 300 Q 28 250 34 176 Q 34 158 50 156 Z" />
      <P fill={theme.red} d={torsoPath(156, 168, 40, 40, 6)} sw={3.5} />
      <Buttons ys={[188, 212, 236, 260]} />
      <P fill={theme.gold} d="M 34 272 L 166 272 L 164 288 L 36 288 Z" sw={3.5} />
      {/* epaulettes */}
      <P fill={theme.gold} d="M 30 168 Q 46 156 66 166 L 62 178 Q 46 172 34 180 Z" sw={3.5} />
      <P fill={theme.gold} d="M 170 168 Q 154 156 134 166 L 138 178 Q 154 172 166 180 Z" sw={3.5} />
      <Arm side="L" a1={10} sleeve={theme.armyGreen} cuff={theme.red} />
      <HeadGroup tilt={headTilt}>
        <HeadShape skin="#F2BC9C" />
        {/* gray side hair */}
        <P fill={GRAY} d="M 38 90 Q 30 120 42 140 Q 52 128 50 104 Z" sw={4} />
        <P fill={GRAY} d="M 162 90 Q 170 120 158 140 Q 148 128 150 104 Z" sw={4} />
        <Eyes type={eyes} look={lookAt} lid="#F2BC9C" />
        <Brows type={brows} color={GRAY} w={10} />
        <Nose big fill="#E39C82" cy={124} />
        <Mouth type={mouth} cy={152} />
        {/* big gray walrus mustache (like the reference's Taras) */}
        <P fill={GRAY} d="M 100 132 Q 76 128 64 142 Q 52 156 46 176 Q 62 166 70 152 Q 86 146 100 142 Q 114 146 130 152 Q 138 166 154 176 Q 148 156 136 142 Q 124 128 100 132 Z" sw={4} />
        <Tricorne y={6} />
      </HeadGroup>
      {/* saluting arm drawn over the head */}
      <Arm side="R" {...right} sleeve={theme.armyGreen} cuff={theme.red} />
    </CharacterSvg>
  );
};
