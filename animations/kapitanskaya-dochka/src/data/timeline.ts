import { LINES, Line } from "./lines";
import { VOWELS, estimateDuration, tokenWeight, tokenize } from "./markup";
import { VOICE } from "./voiceData";

export const FPS = 30;

export type Word = {
  readonly show: string;
  readonly say: string;
  readonly start: number; // absolute seconds
  readonly end: number;
  readonly key: boolean;
};
export type Viseme = { readonly s: number; readonly e: number; readonly k: "open" | "wide" };

export type TLine = Line & {
  readonly startFrame: number;
  readonly durFrames: number;
  readonly start: number; // seconds
  readonly speech: number; // seconds of speech
  readonly hasAudio: boolean;
  readonly words: Word[];
  readonly visemes: Viseme[];
};

export type TShot = { readonly id: string; readonly from: number; readonly dur: number; readonly lines: string[] };

const LEAD = 0.06; // silence before each line

const buildLine = (line: Line, startFrame: number): TLine => {
  const start = startFrame / FPS + LEAD;
  const toks = tokenize(line.text);
  const v = VOICE[line.id];
  const speech = v ? v.duration : estimateDuration(line.text, line.speaker);
  const words: Word[] = [];
  const vis: { s: number; e: number }[] = [];
  if (v) {
    const al = v.alignment;
    const st = al.character_start_times_seconds;
    const en = al.character_end_times_seconds;
    for (const t of toks) {
      const a = Math.min(st.length - 1, v.offset + t.from);
      const b = Math.min(en.length - 1, v.offset + t.to - 1);
      words.push({ show: t.show, say: t.say, key: t.key, start: start + st[a], end: start + en[b] });
      for (let i = t.from; i < t.to; i++) {
        const ci = v.offset + i;
        if (ci < al.characters.length && VOWELS.test(al.characters[ci])) {
          vis.push({ s: start + st[ci], e: start + en[ci] });
        }
      }
    }
  } else {
    const total = toks.reduce((s, t) => s + tokenWeight(t.say), 0);
    const span = Math.max(0.2, speech - 0.12);
    let acc = 0;
    for (const t of toks) {
      const w = tokenWeight(t.say);
      const letters = t.say.replace(/[^\p{L}\d]/gu, "").length || 1;
      const ws = start + (acc / total) * span;
      const we = start + ((acc + letters + 1.2) / total) * span;
      words.push({ show: t.show, say: t.say, key: t.key, start: ws, end: we });
      const chars = [...t.say];
      let li = 0;
      chars.forEach((c) => {
        if (/\p{L}/u.test(c)) {
          if (VOWELS.test(c)) {
            const cs = ws + (li / letters) * (we - ws);
            vis.push({ s: cs, e: cs + Math.max(0.07, (we - ws) / letters) });
          }
          li++;
        }
      });
      acc += w;
    }
  }
  // merge visemes closer than 40 ms, enforce ≥ 70 ms
  const merged: { s: number; e: number }[] = [];
  for (const x of vis) {
    const e = Math.max(x.e, x.s + 0.07);
    const last = merged[merged.length - 1];
    if (last && x.s - last.e < 0.04) last.e = Math.max(last.e, e);
    else merged.push({ s: x.s, e });
  }
  const pad = line.padAfter ?? 0.18;
  const minF = Math.ceil((line.minDur ?? 0) * FPS);
  const durFrames = Math.max(minF, Math.ceil((LEAD + speech + pad) * FPS));
  return {
    ...line,
    startFrame,
    durFrames,
    start,
    speech,
    hasAudio: Boolean(v),
    words,
    visemes: merged.map((m) => ({ ...m, k: line.shout ? "wide" : "open" })),
  };
};

const build = () => {
  const lines: TLine[] = [];
  const shots: TShot[] = [];
  let f = 0;
  for (const l of LINES) {
    const tl = buildLine(l, f);
    lines.push(tl);
    const last = shots[shots.length - 1];
    if (last && last.id === l.shot) {
      shots[shots.length - 1] = { ...last, dur: last.dur + tl.durFrames, lines: [...last.lines, l.id] };
    } else {
      shots.push({ id: l.shot, from: f, dur: tl.durFrames, lines: [l.id] });
    }
    f += tl.durFrames;
  }
  return { lines, shots, totalFrames: f };
};

export const TIMELINE = build();
export const LINE_BY_ID: Record<string, TLine> = Object.fromEntries(TIMELINE.lines.map((l) => [l.id, l]));
export const SHOT_BY_ID: Record<string, TShot> = Object.fromEntries(TIMELINE.shots.map((s) => [s.id, s]));
export const HAS_VOICE = TIMELINE.lines.some((l) => l.hasAudio);
