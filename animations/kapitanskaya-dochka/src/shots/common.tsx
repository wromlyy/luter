import React from "react";
import { AbsoluteFill, interpolate, spring, useVideoConfig } from "remotion";
import { NameTag, TagTone } from "../components/NameTag";
import { FPS, LINE_BY_ID, SHOT_BY_ID } from "../data/timeline";
import { useShotFrame } from "../engine/context";
import { PunchIn } from "../engine/fx";
import { theme } from "../theme";

export type ShotProps = { readonly dur: number };

/**
 * Shot-relative frame when a word (first token whose shown text contains `match`) starts.
 * Falls back to `fallback` frames when the word is not found.
 */
export const wordFrame = (shotId: string, lineId: string, match: string, fallback = 0): number => {
  const l = LINE_BY_ID[lineId];
  const s = SHOT_BY_ID[shotId];
  if (!l || !s) return fallback;
  const m = match.toLowerCase();
  const w = l.words.find((x) => x.show.toLowerCase().includes(m) || x.say.toLowerCase().includes(m));
  if (!w) return fallback;
  return Math.max(0, Math.round(w.start * FPS) - s.from);
};

/** Shot-relative frame of a line's start (for multi-line shots). */
export const lineFrame = (shotId: string, lineId: string): number => {
  const l = LINE_BY_ID[lineId];
  const s = SHOT_BY_ID[shotId];
  return l && s ? l.startFrame - s.from : 0;
};

/** Camera push-in wrapper used by every shot. */
export const Cam: React.FC<{ readonly children: React.ReactNode; readonly to?: number; readonly oy?: number }> = ({ children, to = 1.04, oy = 700 }) => (
  <PunchIn to={to} oy={oy}>
    {children}
  </PunchIn>
);

/** Name pill that pops above a head after `delay` frames. */
export const Tag: React.FC<{
  readonly text: string | string[];
  readonly x: number;
  readonly bottom: number;
  readonly delay?: number;
  readonly tone?: TagTone;
  readonly size?: number;
}> = ({ text, x, bottom, delay = 14, tone = "yellow", size = 22 }) => {
  const { frame } = useShotFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 10, stiffness: 240, mass: 0.6 } });
  if (frame < delay) return null;
  return (
    <AbsoluteFill style={{ transformOrigin: `${x}px ${bottom}px`, transform: `scale(${s})` }}>
      <NameTag lines={Array.isArray(text) ? text : [text]} x={x} bottom={bottom} tone={tone} size={size} />
    </AbsoluteFill>
  );
};

/** Full-frame svg overlay layer (props, arrows) in canvas coordinates. */
export const Layer: React.FC<{ readonly children: React.ReactNode; readonly style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={{ pointerEvents: "none", ...style }}>
    <svg width={720} height={1280} viewBox="0 0 720 1280" style={{ overflow: "visible" }} strokeLinejoin="round" strokeLinecap="round">
      {children}
    </svg>
  </AbsoluteFill>
);

/** Spring value 0→1 starting at `at` (shot-relative). */
export const useSpringAt = (at: number, damping = 10) => {
  const { frame } = useShotFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - at, fps, config: { damping, stiffness: 200, mass: 0.6 } });
};

/** Linear 0→1 between frames a and b. */
export const useRamp = (a: number, b: number) => {
  const { frame } = useShotFrame();
  return interpolate(frame, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

/** Short white flash at frame `at` (punch accents). */
export const Flash: React.FC<{ readonly at: number; readonly color?: string }> = ({ at, color = theme.white }) => {
  const { frame } = useShotFrame();
  const t = frame - at;
  if (t < 0 || t > 4) return null;
  return <AbsoluteFill style={{ background: color, opacity: interpolate(t, [0, 4], [0.7, 0]) }} />;
};

/** Thought bubble (circle cloud) with content centred at (x, y). */
export const Thought: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly at?: number; readonly tail?: [number, number]; readonly children?: React.ReactNode }> = ({
  x,
  y,
  r = 130,
  at = 0,
  tail,
  children,
}) => {
  const s = useSpringAt(at);
  const { frame } = useShotFrame();
  if (frame < at) return null;
  return (
    <AbsoluteFill style={{ transformOrigin: `${x}px ${y}px`, transform: `scale(${s})` }}>
      <svg width={720} height={1280} style={{ position: "absolute", overflow: "visible" }}>
        {tail ? (
          <>
            <circle cx={(x + tail[0]) / 2} cy={(y + r * 0.8 + tail[1]) / 2} r={16} fill={theme.white} stroke={theme.outline} strokeWidth={5} />
            <circle cx={tail[0]} cy={tail[1]} r={9} fill={theme.white} stroke={theme.outline} strokeWidth={4} />
          </>
        ) : null}
        <path
          d={`M ${x - r} ${y} Q ${x - r} ${y - r * 0.9} ${x - r * 0.3} ${y - r * 0.85} Q ${x} ${y - r * 1.25} ${x + r * 0.4} ${y - r * 0.85} Q ${x + r * 1.1} ${y - r * 0.8} ${x + r} ${y} Q ${x + r * 1.1} ${y + r * 0.8} ${x + r * 0.3} ${y + r * 0.8} Q ${x} ${y + r * 1.05} ${x - r * 0.4} ${y + r * 0.8} Q ${x - r * 1.1} ${y + r * 0.8} ${x - r} ${y} Z`}
          fill={theme.white}
          stroke={theme.outline}
          strokeWidth={6}
        />
      </svg>
      {children}
    </AbsoluteFill>
  );
};
