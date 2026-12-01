import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { MONTSERRAT } from "../fonts";
import { theme } from "../theme";
import { FPS, TIMELINE, TLine, Word } from "../data/timeline";

type Chunk = { words: Word[]; start: number; end: number };

/** Split a line into chunks of up to 3 words, breaking after punctuation (reference: 2–3 words). */
const chunksOf = (l: TLine): Chunk[] => {
  const out: Chunk[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (cur.length) out.push({ words: cur, start: cur[0].start, end: cur[cur.length - 1].end });
    cur = [];
  };
  for (const w of l.words) {
    cur.push(w);
    const len = cur.reduce((s, x) => s + x.show.length, 0);
    if (/[.,!?…:—»]$/.test(w.show) || cur.length >= 3 || len > 16) flush();
  }
  flush();
  return out;
};

const CHUNKS: Record<string, Chunk[]> = Object.fromEntries(TIMELINE.lines.map((l) => [l.id, chunksOf(l)]));

/** Word-timed subtitles, centred, white with a thick dark stroke; key words yellow. */
export const Subtitles: React.FC<{ readonly subY: (shotId: string) => number }> = ({ subY }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const line = TIMELINE.lines.find((l) => frame >= l.startFrame && frame < l.startFrame + l.durFrames);
  if (!line) return null;
  const ch = CHUNKS[line.id];
  let idx = 0;
  for (let i = 0; i < ch.length; i++) if (t >= ch[i].start - 0.04) idx = i;
  const c = ch[idx];
  const shownFrom = Math.max(line.startFrame, Math.round((c.start - 0.04) * FPS));
  const local = frame - shownFrom;
  const sc = interpolate(local, [0, 3], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const y = subY(line.shot);
  return (
    <div
      style={{
        position: "absolute",
        left: 50,
        right: 90,
        top: y,
        translate: "0 -50%",
        textAlign: "center",
        transform: `scale(${sc})`,
        transformOrigin: "50% 50%",
        fontFamily: MONTSERRAT,
        fontWeight: 800,
        fontSize: 40,
        lineHeight: 1.15,
        color: theme.white,
        WebkitTextStroke: `9px ${theme.outline}`,
        paintOrder: "stroke fill",
        textShadow: `0 4px 0 ${theme.outline}`,
      }}
    >
      {c.words.map((w, i) => (
        <span key={i} style={{ color: w.key ? theme.yellowText : theme.white }}>
          {i ? " " : ""}
          {w.show.toLowerCase()}
        </span>
      ))}
    </div>
  );
};
