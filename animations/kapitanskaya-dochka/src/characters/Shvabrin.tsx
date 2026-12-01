import React from "react";
import { theme } from "../theme";
import { Arm, Boot, Brows, Buttons, CharacterProps, CharacterSvg, Eyes, HeadGroup, HeadShape, Leg, Mouth, Nose, P, torsoPath } from "./parts";

const SKIN = theme.skinDark;
const COAT = "#244C30";

/**
 * Алексей Швабрин — смуглый, худой, гладко зачёсанные чёрные волосы с косичкой, тонкие усики, ухмылка.
 * Poses: "sword" (рука на эфесе, шпага наготове), "idle".
 */
export const Shvabrin: React.FC<CharacterProps> = ({
  mouth = "smirk",
  eyes = "squint",
  brows = "raised",
  lookAt = "right",
  pose = "sword",
  headTilt = 4,
  scale,
  flip,
  style,
}) => {
  const right = pose === "sword" ? { a1: 14, a2: 0, len1: 60, len2: 54 } : { a1: 8 };
  return (
    <CharacterSvg scale={scale} flip={flip} style={style} title="Швабрин">
      <P fill="#1C3B25" d="M 52 270 L 148 270 L 156 350 Q 142 356 130 342 L 100 300 L 70 342 Q 58 356 44 350 Z" />
      <Leg x={82} color="#9A9AA6" w={30} />
      <Leg x={118} color="#9A9AA6" w={30} />
      <Boot x={82} dir={-1} />
      <Boot x={118} dir={1} />
      {/* thin torso */}
      <P fill={COAT} d={torsoPath(156, 300, 48, 46, 14)} />
      <P fill={theme.red} d="M 86 160 L 114 160 L 106 196 L 94 196 Z" sw={3.5} />
      <P fill={theme.white} d="M 90 152 L 110 152 L 104 172 L 96 172 Z" sw={3} />
      <Buttons ys={[210, 232, 254]} r={3.8} />
      <P fill={theme.hairBlack} d="M 52 270 L 148 270 L 148 284 L 52 284 Z" sw={3.5} />
      <Arm side="L" a1={6} sleeve={COAT} cuff={theme.red} shoulder={[58, 178]} width={24} />
      <Arm side="R" {...right} sleeve={COAT} cuff={theme.red} shoulder={[142, 178]} width={24}>
        {/* drawn sword pointing down-forward */}
        <g transform="rotate(-14)">
          <P fill={theme.gold} d="M -14 -4 L 14 -4 L 14 4 L -14 4 Z" sw={3} />
          <P fill="#DDE3EA" d="M -3 4 L 3 4 L 1.5 112 L -1.5 112 Z" sw={3} />
        </g>
      </Arm>
      <HeadGroup tilt={headTilt}>
        {/* hair queue with black ribbon */}
        <P fill={theme.hairBlack} d="M 148 110 Q 176 130 170 168 L 160 166 Q 160 136 140 122 Z" sw={4} />
        <path d="M 162 150 L 178 160 M 162 150 L 172 140" stroke={theme.outline} strokeWidth={6} />
        <HeadShape skin={SKIN} rx={52} ry={60} cy={106} />
        <P fill={theme.hairBlack} d="M 48 104 Q 42 46 100 42 Q 158 46 152 104 Q 146 76 120 70 Q 96 66 70 76 Q 52 84 48 104 Z" />
        <Eyes type={eyes} look={lookAt} lid={SKIN} gap={21} r={14} />
        <Brows type={brows} color={theme.hairBlack} gap={21} len={13} w={7} />
        <Nose fill={theme.skinDarkShade} cy={124} />
        {/* thin mustache */}
        <path d="M 80 138 Q 92 132 100 137 Q 108 132 120 138" fill="none" stroke={theme.hairBlack} strokeWidth={5} />
        <Mouth type={mouth} cy={150} />
      </HeadGroup>
    </CharacterSvg>
  );
};
