import React from "react";
import { AbsoluteFill } from "remotion";
import { Fortress } from "./backgrounds/Fortress";
import { Ekaterina, Grinev, LuterHost, Masha, Mironov, Pugachev, Savelich, Shvabrin, Vasilisa } from "./characters";
import type { CharacterProps } from "./characters";
import { NameTag, SpeechBubble, TagTone } from "./components/NameTag";
import { StrokeText, TopBadge } from "./components/Title";
import { theme } from "./theme";

type Slot = {
  readonly C: React.FC<CharacterProps>;
  readonly cx: number;
  readonly s: number;
  readonly baseline: number;
  readonly hatTop: number; // topmost y of the character in its viewBox (for the name tag)
  readonly name: string[];
  readonly tone: TagTone;
  readonly props?: CharacterProps;
};

const BACK = 575;
const FRONT = 1000;
const bs = 0.6;
const fs = 0.86;

// Every character's full 200-wide viewBox stays inside x 24..620: ≥24 px left margin and the right
// 100 px free for TikTok UI. Back row: 5 slots of 118 px (120 px wide figures).
// Front row: 4 slots of 144 px (172–176 px wide figures). Bottom 280 px stay free.
const BACK_ROW: Slot[] = [
  { C: Mironov, cx: 84, s: bs, baseline: BACK, hatTop: 28, name: ["КАПИТАН", "МИРОНОВ"], tone: "white" },
  { C: Vasilisa, cx: 202, s: bs, baseline: BACK, hatTop: 34, name: ["ВАСИЛИСА", "ЕГОРОВНА"], tone: "white" },
  { C: Ekaterina, cx: 320, s: bs, baseline: BACK, hatTop: -16, name: ["ЕКАТЕРИНА II"], tone: "white" },
  { C: Shvabrin, cx: 438, s: bs, baseline: BACK, hatTop: 42, name: ["ШВАБРИН"], tone: "blue" },
  { C: LuterHost, cx: 556, s: bs, baseline: BACK, hatTop: 22, name: ["@lutervpn_bot"], tone: "luter" },
];

const FRONT_ROW: Slot[] = [
  { C: Savelich, cx: 112, s: fs, baseline: FRONT, hatTop: 52, name: ["САВЕЛИЧ"], tone: "white" },
  { C: Grinev, cx: 256, s: 0.88, baseline: FRONT, hatTop: 28, name: ["ГРИНЁВ"], tone: "yellow" },
  { C: Masha, cx: 400, s: fs, baseline: FRONT, hatTop: 46, name: ["МАША"], tone: "yellow" },
  { C: Pugachev, cx: 534, s: fs, baseline: FRONT, hatTop: 4, name: ["ПУГАЧЁВ"], tone: "yellow" },
];

const Placed: React.FC<{ readonly slot: Slot }> = ({ slot }) => {
  const { C, cx, s, baseline, props } = slot;
  return (
    <div style={{ position: "absolute", left: cx - 100 * s, top: baseline - 506 * s }}>
      <C scale={s} {...props} />
    </div>
  );
};

const Tag: React.FC<{ readonly slot: Slot; readonly size: number }> = ({ slot, size }) => (
  <NameTag
    lines={slot.name}
    x={slot.cx}
    bottom={slot.baseline - 506 * slot.s + (slot.hatTop + 70) * slot.s - 8}
    tone={slot.tone}
    size={size}
  />
);

/** Cast still: all characters of «Капитанская дочка» + the Luter VPN host on the Belogorsk fortress. */
export const CastLineup: React.FC = () => (
  <AbsoluteFill style={{ background: "#3E2A6E" }}>
    <Fortress />
    <TopBadge top={40} />
    <svg width={720} height={240} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <StrokeText text="КАПИТАНСКАЯ ДОЧКА" x={360} y={146} size={50} stroke={7} />
      <StrokeText text="ЗА МИНУТУ" x={360} y={192} size={36} color={theme.white} stroke={6} shadow={4} />
    </svg>
    <SpeechBubble left={384} top={206} width={236} tailX={556} dark>
      <span style={{ color: theme.luter }}>Luter VPN</span> · 70₽/мес
    </SpeechBubble>
    {BACK_ROW.map((s) => (
      <Placed key={s.name.join()} slot={s} />
    ))}
    {BACK_ROW.map((s) => (
      <Tag key={s.name.join()} slot={s} size={s.name.length > 1 ? 13 : 14} />
    ))}
    {FRONT_ROW.map((s) => (
      <Placed key={s.name.join()} slot={s} />
    ))}
    {FRONT_ROW.map((s) => (
      <Tag key={s.name.join()} slot={s} size={18} />
    ))}
  </AbsoluteFill>
);
