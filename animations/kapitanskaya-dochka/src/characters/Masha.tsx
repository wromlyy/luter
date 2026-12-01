import React from "react";
import { theme } from "../theme";
import { Arm, Brows, CharacterProps, CharacterSvg, Cheeks, Eyes, HeadGroup, HeadShape, Mouth, Nose, P } from "./parts";

const HAIR = "#C49A5E";
const HAIR_SHADE = "#A47C45";

/**
 * Маша Миронова — русая коса с лентой, голубой сарафан, белая рубаха, румянец, кроткая.
 * Poses: "shy" (руки сложены), "idle", "wave".
 */
export const Masha: React.FC<CharacterProps> = ({
  mouth = "smile",
  eyes = "open",
  brows = "up",
  lookAt = "left",
  pose = "shy",
  headTilt = -4,
  scale,
  flip,
  style,
}) => {
  const left =
    pose === "shy" ? { a1: -6, a2: -44, len1: 60, len2: 52 } : pose === "plead" ? { a1: 20, a2: -70, len1: 60, len2: 52 } : { a1: 12 };
  const right =
    pose === "shy"
      ? { a1: -6, a2: -44, len1: 60, len2: 52 }
      : pose === "wave"
        ? { a1: 150, a2: 168 }
        : pose === "plead"
          ? { a1: 20, a2: -70, len1: 60, len2: 52 }
          : { a1: 12 };
  return (
    <CharacterSvg scale={scale} flip={flip} style={style} title="Маша">
      {/* small boots under the dress */}
      <P fill={theme.bootLight} d="M 66 420 L 92 420 L 94 436 L 60 436 Z" sw={4} />
      <P fill={theme.bootLight} d="M 108 420 L 134 420 L 140 436 L 106 436 Z" sw={4} />
      {/* blouse body */}
      <P fill={theme.shirt} d="M 50 162 Q 100 150 150 162 L 154 230 L 46 230 Z" />
      {/* sarafan: trapezoid to the floor */}
      <P fill={theme.sarafan} d="M 62 170 L 138 170 L 150 250 L 176 418 Q 100 432 24 418 L 50 250 Z" />
      <P fill={theme.sarafanShade} d="M 140 260 L 176 418 Q 160 422 150 423 L 128 262 Z" sw={0} />
      {/* straps + folk trim */}
      <P fill={theme.sarafan} d="M 62 158 L 76 158 L 78 176 L 62 176 Z" sw={3.5} />
      <P fill={theme.sarafan} d="M 124 158 L 138 158 L 138 176 L 122 176 Z" sw={3.5} />
      <path d="M 30 404 Q 100 418 170 404" fill="none" stroke={theme.red} strokeWidth={7} />
      <path d="M 30 404 Q 100 418 170 404" fill="none" stroke={theme.gold} strokeWidth={2.5} strokeDasharray="6 6" />
      <path d="M 100 176 L 100 400" stroke={theme.red} strokeWidth={5} />
      <path d="M 100 176 L 100 400" stroke={theme.gold} strokeWidth={2} strokeDasharray="4 8" />
      <Arm side="L" {...left} sleeve={theme.shirt} width={26} />
      <Arm side="R" {...right} sleeve={theme.shirt} width={26} />
      <HeadGroup tilt={headTilt}>
        {/* braid over the right shoulder */}
        <P fill={HAIR} d="M 140 120 Q 166 150 156 186 Q 150 210 158 236 Q 162 254 152 262 Q 138 252 140 232 Q 134 206 142 182 Q 148 156 126 132 Z" />
        <path d="M 146 170 Q 156 176 152 186 M 144 200 Q 154 206 150 216 M 146 228 Q 156 234 152 244" fill="none" stroke={HAIR_SHADE} strokeWidth={3.5} />
        <P fill={theme.sarafan} d="M 140 250 L 162 246 L 160 262 L 142 266 Z" sw={3.5} />
        <HeadShape />
        {/* hair parted in the middle */}
        <P fill={HAIR} d="M 42 104 Q 36 48 100 44 Q 164 48 158 104 Q 150 74 104 66 L 100 72 L 96 66 Q 50 74 42 104 Z" />
        {/* ribbon headband */}
        <path d="M 46 82 Q 100 50 154 82" fill="none" stroke={theme.outline} strokeWidth={11} />
        <path d="M 46 82 Q 100 50 154 82" fill="none" stroke={theme.red} strokeWidth={6} />
        <Cheeks />
        <Eyes type={eyes} look={lookAt} />
        <Brows type={brows} color={HAIR_SHADE} w={6} />
        <Nose cy={124} />
        <Mouth type={mouth} cy={144} />
      </HeadGroup>
    </CharacterSvg>
  );
};
