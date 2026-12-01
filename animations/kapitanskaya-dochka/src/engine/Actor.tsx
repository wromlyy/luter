import React from "react";
import { interpolate, random, spring, useVideoConfig } from "remotion";
import type { CharacterProps, MouthType } from "../characters/parts";
import { FPS, LINE_BY_ID } from "../data/timeline";
import { useShotFrame } from "./context";

export type Enter = "pop" | "slideL" | "slideR" | "drop" | "none";

/** Mouth for absolute time t from the visemes of the given lines (null = not speaking a vowel). */
export const lipMouth = (lineIds: string[], t: number): MouthType | null => {
  for (const id of lineIds) {
    const l = LINE_BY_ID[id];
    if (!l) continue;
    if (t < l.start - 0.05 || t > l.start + l.speech + 0.1) continue;
    for (const v of l.visemes) {
      if (t >= v.s && t <= v.e) return v.k;
    }
    return "closed";
  }
  return null;
};

/**
 * Places a character by its feet point (x, y) at scale s, with idle sway, blinking, lip-sync and an entrance.
 * Lip-sync uses the absolute composition frame, so it stays locked to the voice track.
 */
export const Actor: React.FC<{
  readonly C: React.FC<CharacterProps>;
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly flip?: boolean;
  readonly line?: string | string[];
  readonly enter?: Enter;
  readonly delay?: number;
  readonly sway?: number;
  readonly seed?: string;
  readonly frozen?: boolean;
  readonly props?: CharacterProps;
  readonly style?: React.CSSProperties;
}> = ({ C, x, y, s, flip, line, enter = "none", delay = 0, sway = 1.5, seed = "a", frozen, props = {}, style }) => {
  const { frame, abs } = useShotFrame();
  const { fps } = useVideoConfig();
  const ids = line ? (Array.isArray(line) ? line : [line]) : [];
  const t = abs / FPS;
  const f = frozen ? 0 : frame;
  // idle sway around the feet
  const ph = random(`ph${seed}`) * Math.PI * 2;
  const rot = frozen ? 0 : Math.sin((abs / FPS) * ((2 * Math.PI) / 1.6) + ph) * sway;
  const bob = frozen ? 0 : Math.abs(Math.sin((abs / FPS) * ((2 * Math.PI) / 1.6) + ph)) * 3 * s;
  // blink every ~3 s for 3 frames
  const off = Math.floor(random(`bl${seed}`) * 90);
  const blinking = !frozen && (abs + off) % 92 < 3;
  // lip-sync
  const lip = frozen ? null : lipMouth(ids, t);
  const base = props.mouth;
  let mouth: MouthType | undefined = base;
  if (lip === "open" || lip === "wide") mouth = lip;
  else if (lip === "closed") mouth = base === "wide" || base === "open" || base === "O" ? "closed" : base ?? "closed";
  const eyes = blinking && props.eyes !== "happy" ? "blink" : props.eyes;
  // entrance
  const sp = spring({ frame: f - delay, fps, config: { damping: 11, stiffness: 200, mass: 0.7 } });
  let tx = 0;
  let ty = 0;
  let sc = 1;
  if (enter === "pop") sc = sp;
  if (enter === "slideL") tx = interpolate(sp, [0, 1], [-760, 0]);
  if (enter === "slideR") tx = interpolate(sp, [0, 1], [760, 0]);
  if (enter === "drop") ty = interpolate(sp, [0, 1], [-1300, 0]);
  const w = 200 * s;
  const h = 510 * s;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 100 * s,
        top: y - 506 * s - bob,
        width: w,
        height: h,
        transformOrigin: `${100 * s}px ${506 * s}px`,
        transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${sc})`,
        ...style,
      }}
    >
      <C {...props} scale={s} flip={flip} mouth={mouth} eyes={eyes} />
    </div>
  );
};
