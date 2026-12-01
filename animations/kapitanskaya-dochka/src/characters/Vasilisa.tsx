import React from "react";
import { theme } from "../theme";
import { Arm, Brows, CharacterProps, CharacterSvg, Cheeks, Eyes, HeadGroup, HeadShape, Mouth, Nose, P } from "./parts";

const DRESS = "#8E2F3A";
const DRESS_SHADE = "#74232E";

/**
 * Василиса Егоровна — капитанша: белый чепец с оборкой, тёмно-вишнёвое платье, передник, руки в боки.
 * Poses: "akimbo", "idle".
 */
export const Vasilisa: React.FC<CharacterProps> = ({
  mouth = "open",
  eyes = "angry",
  brows = "angry",
  lookAt = "right",
  pose = "akimbo",
  headTilt = 0,
  scale,
  flip,
  style,
}) => {
  const arm = pose === "akimbo" ? { a1: 42, a2: -36, len1: 58, len2: 56 } : { a1: 12 };
  return (
    <CharacterSvg scale={scale} flip={flip} style={style} title="Василиса Егоровна">
      <P fill={theme.bootLight} d="M 64 420 L 92 420 L 94 436 L 58 436 Z" sw={4} />
      <P fill={theme.bootLight} d="M 108 420 L 136 420 L 142 436 L 106 436 Z" sw={4} />
      {/* stout body, long dress */}
      <P fill={DRESS} d="M 46 160 Q 100 150 154 160 Q 172 170 170 230 L 182 416 Q 100 430 18 416 L 30 230 Q 28 170 46 160 Z" />
      <P fill={DRESS_SHADE} d="M 150 236 L 182 416 Q 170 420 160 421 L 136 240 Z" sw={0} />
      {/* white apron */}
      <P fill={theme.shirt} d="M 66 250 L 134 250 L 146 402 Q 100 410 54 402 Z" />
      <path d="M 40 250 L 160 250" stroke={theme.outline} strokeWidth={10} />
      <path d="M 40 250 L 160 250" stroke={theme.shirt} strokeWidth={5} />
      {/* shawl */}
      <P fill="#E7B54A" d="M 44 160 Q 100 150 156 160 L 120 214 L 100 228 L 80 214 Z" />
      <path d="M 70 176 L 100 214 L 130 176" fill="none" stroke={theme.red} strokeWidth={4} />
      <Arm side="L" {...arm} sleeve={DRESS} width={30} shoulder={[44, 180]} />
      <Arm side="R" {...arm} sleeve={DRESS} width={30} shoulder={[156, 180]} />
      <HeadGroup tilt={headTilt}>
        {/* chepets (bonnet) back */}
        <P fill={theme.white} d="M 30 112 Q 22 40 100 34 Q 178 40 170 112 Q 172 140 160 150 L 40 150 Q 28 140 30 112 Z" />
        <HeadShape skin="#F3C2A2" ears={false} />
        {/* frill */}
        <P
          fill={theme.white}
          d="M 40 98 Q 40 52 100 48 Q 160 52 160 98 Q 150 90 140 94 Q 132 82 120 88 Q 110 78 100 86 Q 90 78 80 88 Q 68 82 60 94 Q 50 90 40 98 Z"
        />
        <path d="M 52 70 Q 100 46 148 70" fill="none" stroke="#7FB2E3" strokeWidth={5} />
        {/* chin ribbon */}
        <path d="M 46 140 Q 70 172 100 170 Q 130 172 154 140" fill="none" stroke={theme.outline} strokeWidth={9} />
        <path d="M 46 140 Q 70 172 100 170 Q 130 172 154 140" fill="none" stroke="#7FB2E3" strokeWidth={4.5} />
        <Cheeks />
        <Eyes type={eyes} look={lookAt} lid="#F3C2A2" />
        <Brows type={brows} color="#6B4A3A" w={8} />
        <Nose cy={124} fill="#E3A283" />
        <Mouth type={mouth} cy={144} />
      </HeadGroup>
    </CharacterSvg>
  );
};
