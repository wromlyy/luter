import React from "react";
import { theme } from "../theme";
import { Finger, Palm, Phone } from "./props";
import { Arm, Boot, Brows, CharacterProps, CharacterSvg, Eyes, HeadGroup, HeadShape, Mouth, Nose, P, torsoPath } from "./parts";

const BEARD = theme.hairBlack;
const KAFTAN = "#B3262E";
const KAFTAN_SHADE = "#8F1D25";

/**
 * Емельян Пугачёв — чёрная борода, папаха с красным верхом, красный кафтан, кушак, хитрый прищур.
 * Poses: "akimbo" (кулак в бок), "point" (тычет пальцем), "idle".
 */
export const Pugachev: React.FC<CharacterProps> = ({
  mouth = "smirk",
  eyes = "squint",
  brows = "raised",
  lookAt = "left",
  pose = "akimbo",
  headTilt = 0,
  scale,
  flip,
  style,
}) => {
  const left =
    pose === "idle" || pose === "phone" || pose === "pointUp" || pose === "stop"
      ? { a1: 10 }
      : pose === "laugh"
        ? { a1: 130, a2: 165 }
        : { a1: 40, a2: -32 };
  const right =
    pose === "point"
      ? { a1: 100, a2: 95 }
      : pose === "phone"
        ? { a1: 35, a2: 110 }
        : pose === "pointUp"
          ? { a1: 160, a2: 176 }
          : pose === "laugh"
            ? { a1: 130, a2: 165 }
            : pose === "stop"
              ? { a1: 95, a2: 120 }
              : { a1: 12 };
  return (
    <CharacterSvg scale={scale} flip={flip} style={style} title="Пугачёв">
      {/* wide dark-blue sharovary */}
      <P fill="#2E3F78" d="M 40 300 Q 30 360 62 380 L 96 380 L 100 330 L 104 380 L 138 380 Q 170 360 160 300 Z" />
      <Boot x={76} top={368} color={theme.bootLight} dir={-1} />
      <Boot x={124} top={368} color={theme.bootLight} dir={1} />
      {/* long kaftan */}
      <P fill={KAFTAN_SHADE} d="M 38 270 L 162 270 L 170 346 Q 100 360 30 346 Z" />
      <P fill={KAFTAN} d={torsoPath(154, 304, 62, 66, 16)} />
      {/* gold trim down the front + fur collar */}
      <path d="M 100 168 L 100 340" stroke={theme.gold} strokeWidth={6} />
      <path d="M 100 168 L 100 340" stroke={theme.outline} strokeWidth={1.5} strokeDasharray="1 10" />
      {/* yellow sash */}
      <P fill={theme.gold} d="M 36 262 L 164 262 L 164 282 L 36 282 Z" sw={4} />
      <P fill={theme.gold} d="M 128 280 L 142 280 L 146 318 L 132 318 Z" sw={3.5} />
      <Arm side="L" {...left} sleeve={KAFTAN} width={28} />
      <Arm side="R" {...right} sleeve={KAFTAN} width={28}>
        {pose === "phone" ? <Phone s={1.3} y={-52} x={6} /> : null}
        {pose === "pointUp" ? <Finger /> : null}
        {pose === "stop" ? <Palm /> : null}
      </Arm>
      <HeadGroup tilt={headTilt}>
        <HeadShape skin="#EDB792" />
        {/* big black beard */}
        <P fill={BEARD} d="M 42 112 Q 44 150 60 176 Q 80 214 100 216 Q 120 214 140 176 Q 156 150 158 112 Q 150 140 128 142 Q 100 132 72 142 Q 50 140 42 112 Z" />
        {/* hair locks under the hat */}
        <P fill={BEARD} d="M 40 96 Q 38 64 66 56 L 70 84 Q 52 86 48 112 Z" sw={4} />
        <P fill={BEARD} d="M 160 96 Q 162 64 134 56 L 130 84 Q 148 86 152 112 Z" sw={4} />
        <Eyes type={eyes} look={lookAt} lid="#EDB792" />
        <Brows type={brows} color={BEARD} w={10} />
        <Nose fill="#D99A74" big cy={122} />
        {/* mustache */}
        <P fill={BEARD} d="M 64 146 Q 82 128 100 138 Q 118 128 136 146 Q 118 142 100 148 Q 82 142 64 146 Z" sw={3.5} />
        <ellipse cx={100} cy={163} rx={20} ry={11} fill="#EDB792" />
        <g transform="translate(0 15)">
          <Mouth type={mouth} cy={146} />
        </g>
        {/* papakha with red top */}
        <P fill="#2B2228" d="M 40 66 Q 34 8 100 4 Q 166 8 160 66 Q 100 54 40 66 Z" />
        <P fill="#E04A3E" d="M 66 14 Q 100 -6 134 14 Q 150 20 156 40 Q 140 34 132 26 Q 100 20 70 24 Z" sw={4} />
        <path d="M 52 40 L 58 50 M 76 34 L 80 46 M 104 32 L 104 44 M 128 36 L 124 48 M 148 44 L 142 54" stroke="#4A3D45" strokeWidth={4} />
      </HeadGroup>
    </CharacterSvg>
  );
};
