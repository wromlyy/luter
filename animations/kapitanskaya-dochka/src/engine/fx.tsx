import React from "react";
import { AbsoluteFill, interpolate, random, spring, useVideoConfig } from "remotion";
import { MONTSERRAT } from "../fonts";
import { theme } from "../theme";
import { StrokeText } from "../components/Title";
import { useShotFrame } from "./context";

const O = theme.outline;

/** Spring pop-in (scale 0 → 1 with overshoot) around a transform origin. */
export const usePop = (delay = 0, damping = 10) => {
  const { frame } = useShotFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, stiffness: 220, mass: 0.6 } });
};

export const Pop: React.FC<{
  readonly delay?: number;
  readonly x: number;
  readonly y: number;
  readonly children: React.ReactNode;
  readonly rotate?: number;
}> = ({ delay = 0, x, y, children, rotate = 0 }) => {
  const s = usePop(delay);
  return (
    <AbsoluteFill style={{ transformOrigin: `${x}px ${y}px`, transform: `scale(${s}) rotate(${rotate}deg)`, pointerEvents: "none" }}>
      {children}
    </AbsoluteFill>
  );
};

/** Damped shake offset starting at `at` (frames, shot-relative). */
export const shakeAt = (frame: number, at: number, amp = 10, len = 8) => {
  const t = frame - at;
  if (t < 0 || t > len) return { x: 0, y: 0 };
  const k = 1 - t / len;
  return { x: Math.sin(t * 2.7) * amp * k, y: Math.cos(t * 3.3) * amp * 0.7 * k };
};

export const Shake: React.FC<{ readonly at: number | number[]; readonly amp?: number; readonly children: React.ReactNode }> = ({
  at,
  amp = 10,
  children,
}) => {
  const { frame } = useShotFrame();
  const list = Array.isArray(at) ? at : [at];
  const offs = list.map((a) => shakeAt(frame, a, amp));
  const x = offs.reduce((s, o) => s + o.x, 0);
  const y = offs.reduce((s, o) => s + o.y, 0);
  return <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px)` }}>{children}</AbsoluteFill>;
};

/** Slow camera push-in over the shot (1.00 → 1.04). */
export const PunchIn: React.FC<{ readonly children: React.ReactNode; readonly to?: number; readonly ox?: number; readonly oy?: number }> = ({
  children,
  to = 1.04,
  ox = 360,
  oy = 700,
}) => {
  const { frame, dur } = useShotFrame();
  const s = interpolate(frame, [0, dur], [1, to], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `${ox}px ${oy}px` }}>{children}</AbsoluteFill>;
};

/** Shot headline: outlined Montserrat Black that springs in. */
export const Head: React.FC<{
  readonly text: string;
  readonly y: number;
  readonly size?: number;
  readonly color?: string;
  readonly rot?: number;
  readonly delay?: number;
  readonly x?: number;
}> = ({ text, y, size = 66, color = theme.yellowText, rot = -4, delay = 0, x = 360 }) => {
  const s = usePop(delay);
  return (
    <AbsoluteFill style={{ transformOrigin: `${x}px ${y - size / 3}px`, transform: `scale(${s})` }}>
      <svg width={720} height={1280} style={{ position: "absolute", overflow: "visible" }}>
        <StrokeText text={text} x={x} y={y} size={size} color={color} rotate={rot} stroke={Math.max(5, size / 9)} shadow={Math.max(4, size / 14)} />
      </svg>
    </AbsoluteFill>
  );
};

/** Rubber stamp: drops from scale 2.2 → 1 in 6 frames, red frame, slight rotation. */
export const Stamp: React.FC<{
  readonly text: string;
  readonly at: number;
  readonly x: number;
  readonly y: number;
  readonly size?: number;
  readonly color?: string;
  readonly rot?: number;
}> = ({ text, at, x, y, size = 46, color = "#D7262E", rot = -12 }) => {
  const { frame } = useShotFrame();
  const t = frame - at;
  if (t < 0) return null;
  const sc = interpolate(t, [0, 6], [2.2, 1], { extrapolateRight: "clamp" });
  const op = interpolate(t, [0, 3], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        transform: `scale(${sc}) rotate(${rot}deg)`,
        opacity: op,
        fontFamily: MONTSERRAT,
        fontWeight: 900,
        fontSize: size,
        color,
        border: `${Math.round(size / 8)}px solid ${color}`,
        borderRadius: 12,
        padding: "2px 16px 0",
        whiteSpace: "nowrap",
        background: "rgba(255,255,255,0.88)",
        boxShadow: `0 0 0 3px ${O}`,
        lineHeight: 1.15,
      }}
    >
      {text}
    </div>
  );
};

const starPath = (cx: number, cy: number, r1: number, r2: number, n: number, seed: string) => {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? r1 * (0.85 + random(`${seed}${i}`) * 0.3) : r2;
    pts.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`);
  }
  return `M ${pts.join(" L ")} Z`;
};

/** Comic burst «БАЦ!». */
export const Burst: React.FC<{
  readonly text: string;
  readonly at: number;
  readonly x: number;
  readonly y: number;
  readonly r?: number;
  readonly fill?: string;
  readonly color?: string;
  readonly size?: number;
  readonly rot?: number;
}> = ({ text, at, x, y, r = 130, fill = theme.yellowText, color = theme.red, size = 54, rot = -8 }) => {
  const s = usePop(at, 8);
  const { frame } = useShotFrame();
  if (frame < at) return null;
  return (
    <AbsoluteFill style={{ transformOrigin: `${x}px ${y}px`, transform: `scale(${s}) rotate(${rot}deg)` }}>
      <svg width={720} height={1280} style={{ position: "absolute", overflow: "visible" }}>
        <path d={starPath(x, y + 6, r, r * 0.68, 11, text)} fill={O} />
        <path d={starPath(x, y, r, r * 0.68, 11, text)} fill={fill} stroke={O} strokeWidth={6} strokeLinejoin="round" />
        <StrokeText text={text} x={x} y={y + size / 3} size={size} color={color === theme.red ? theme.white : color} stroke={6} shadow={4} />
      </svg>
    </AbsoluteFill>
  );
};

/** Toggle switch pill «МОЗГ: ON → OFF». */
export const Toggle: React.FC<{ readonly label: string; readonly at: number; readonly x: number; readonly y: number; readonly on?: boolean }> = ({
  label,
  at,
  x,
  y,
  on = false,
}) => {
  const { frame } = useShotFrame();
  const p = interpolate(frame, [at, at + 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const state = on ? p : 1 - p; // final state = on
  const s = usePop(Math.max(0, at - 12));
  const bg = state > 0.5 ? "#3DBE5A" : "#D7262E";
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        transform: `scale(${s})`,
        display: "flex",
        alignItems: "center",
        gap: 14,
        background: theme.white,
        border: `4px solid ${O}`,
        borderRadius: 999,
        padding: "8px 12px 8px 22px",
        boxShadow: `0 5px 0 ${O}`,
        fontFamily: MONTSERRAT,
        fontWeight: 900,
        fontSize: 32,
        color: O,
        whiteSpace: "nowrap",
      }}
    >
      {label}: {state > 0.5 ? "ON" : "OFF"}
      <div style={{ width: 86, height: 44, borderRadius: 999, background: bg, border: `4px solid ${O}`, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            top: 3,
            left: 3 + state * 42,
            width: 30,
            height: 30,
            borderRadius: 999,
            background: theme.white,
            border: `3px solid ${O}`,
          }}
        />
      </div>
    </div>
  );
};

export const HeartShape: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly fill?: string }> = ({
  x,
  y,
  s = 1,
  fill = "#F0435A",
}) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M 0 12 C -30 -10 -18 -34 0 -18 C 18 -34 30 -10 0 12 Z"
    fill={fill}
    stroke={O}
    strokeWidth={4 / s}
    strokeLinejoin="round"
  />
);

/** Hearts drifting up from a point. */
export const Hearts: React.FC<{ readonly x: number; readonly y: number; readonly n?: number; readonly spread?: number }> = ({
  x,
  y,
  n = 7,
  spread = 220,
}) => {
  const { frame } = useShotFrame();
  return (
    <svg width={720} height={1280} style={{ position: "absolute", overflow: "visible" }}>
      {Array.from({ length: n }, (_, i) => {
        const d = i * 5;
        const t = frame - d;
        if (t < 0) return null;
        const hx = x + (random(`hx${i}`) - 0.5) * spread + Math.sin((t + i * 7) / 6) * 10;
        const hy = y - t * (3 + random(`hy${i}`) * 2);
        const sc = Math.min(1, t / 5) * (0.9 + random(`hs${i}`) * 0.7);
        return <HeartShape key={i} x={hx} y={hy} s={sc} />;
      })}
    </svg>
  );
};

/** Loading spinner. */
export const Spinner: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly color?: string }> = ({
  x,
  y,
  r = 22,
  color = theme.white,
}) => {
  const { frame } = useShotFrame();
  return (
    <svg width={720} height={1280} style={{ position: "absolute", overflow: "visible" }}>
      <g transform={`rotate(${frame * 14} ${x} ${y})`}>
        <circle cx={x} cy={y} r={r} fill="none" stroke={O} strokeWidth={11} />
        <circle cx={x} cy={y} r={r} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={6} />
        <path d={`M ${x + r} ${y} A ${r} ${r} 0 0 1 ${x} ${y + r}`} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Typewriter: one char every `speed` frames with a blinking cursor. */
export const Typewriter: React.FC<{
  readonly text: string;
  readonly at: number;
  readonly speed?: number;
  readonly style?: React.CSSProperties;
}> = ({ text, at, speed = 2, style }) => {
  const { frame } = useShotFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((frame - at) / speed)));
  const cursor = Math.floor(frame / 8) % 2 === 0;
  return (
    <span style={style}>
      {text.slice(0, n)}
      <span style={{ opacity: cursor ? 1 : 0 }}>|</span>
    </span>
  );
};

/** Full-frame rotating sunburst in two tones (reference title backgrounds). */
export const RaysBg: React.FC<{ readonly a: string; readonly b: string; readonly cx?: number; readonly cy?: number; readonly n?: number; readonly speed?: number }> = ({
  a,
  b,
  cx = 360,
  cy = 640,
  n = 16,
  speed = 6,
}) => {
  const { abs } = useShotFrame();
  const rot = (abs / 30) * speed;
  const R = 1700;
  return (
    <AbsoluteFill style={{ background: a }}>
      <svg width={720} height={1280}>
        <g transform={`rotate(${rot} ${cx} ${cy})`}>
          {Array.from({ length: n }, (_, i) => {
            const a0 = (i / n) * Math.PI * 2;
            const a1 = a0 + Math.PI / n;
            return (
              <path
                key={i}
                d={`M ${cx} ${cy} L ${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} L ${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R} Z`}
                fill={b}
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Pill label (СПОЙЛЕР, ВОЖАТЫЙ, ПОСЛЕ РЕКЛАМЫ →). */
export const Pill: React.FC<{
  readonly text: string;
  readonly x: number;
  readonly y: number;
  readonly delay?: number;
  readonly bg?: string;
  readonly fg?: string;
  readonly size?: number;
  readonly rot?: number;
  readonly border?: string;
}> = ({ text, x, y, delay = 0, bg = theme.yellowText, fg = O, size = 30, rot = 0, border = O }) => {
  const s = usePop(delay);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        transform: `scale(${s}) rotate(${rot}deg)`,
        background: bg,
        color: fg,
        border: `4px solid ${border}`,
        borderRadius: 999,
        padding: "6px 20px 5px",
        fontFamily: MONTSERRAT,
        fontWeight: 900,
        fontSize: size,
        whiteSpace: "nowrap",
        boxShadow: `0 5px 0 ${O}`,
        lineHeight: 1.1,
      }}
    >
      {text}
    </div>
  );
};

/** Sweat drop / sparkle helpers */
export const Drop: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => {
  const { frame } = useShotFrame();
  const dy = (frame % 24) * 1.4;
  return (
    <svg width={720} height={1280} style={{ position: "absolute", overflow: "visible" }}>
      <path
        transform={`translate(${x} ${y + dy}) scale(${s})`}
        d="M 0 -22 Q 16 2 12 10 Q 0 24 -12 10 Q -16 2 0 -22 Z"
        fill="#7FD0F5"
        stroke={O}
        strokeWidth={4}
      />
    </svg>
  );
};
