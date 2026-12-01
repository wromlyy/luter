/** Parser of the line markup (see lines.ts). Shared by the video and by scripts/gen_voices.ts. */
export type Token = {
  /** what TTS says (with punctuation) */
  readonly say: string;
  /** what the subtitles show */
  readonly show: string;
  readonly key: boolean;
  /** char range of `say` inside the joined say text */
  readonly from: number;
  readonly to: number;
};

const PH = "\u0001";

export const tokenize = (text: string): Token[] => {
  const groups: { say: string; show: string }[] = [];
  const flat = text.replace(/\{([^|}]+)\|([^}]+)\}/g, (_, say: string, show: string) => {
    groups.push({ say, show });
    return `${PH}${groups.length - 1}${PH}`;
  });
  const raw = flat.split(/\s+/).filter(Boolean);
  const out: Token[] = [];
  let key = false;
  let pos = 0;
  for (const r of raw) {
    let say = "";
    let show = "";
    let tokenKey = key;
    // walk the raw token char by char, toggling key on '*'
    const parts = r.split(new RegExp(`(${PH}\\d+${PH}|\\*)`)).filter((p) => p !== "");
    for (const p of parts) {
      if (p === "*") {
        key = !key;
        if (key) tokenKey = true;
        continue;
      }
      const m = p.match(new RegExp(`^${PH}(\\d+)${PH}$`));
      if (m) {
        const g = groups[Number(m[1])];
        say += g.say;
        show += g.show;
      } else {
        say += p;
        show += p;
      }
      if (key) tokenKey = true;
    }
    if (!say) continue;
    out.push({ say, show, key: tokenKey, from: pos, to: pos + say.length });
    pos += say.length + 1;
  }
  return out;
};

/** The exact string sent to TTS (without any emotion tag). */
export const sayText = (text: string): string =>
  tokenize(text)
    .map((t) => t.say)
    .join(" ");

/** Rough speech length when no real audio exists yet (≈15 chars/s, pauses on punctuation). */
export const estimateDuration = (text: string, speaker: string): number => {
  const toks = tokenize(text);
  let units = 0;
  for (const t of toks) units += tokenWeight(t.say);
  const rate = speaker === "author" ? 15.5 : 13.5;
  return 0.15 + units / rate;
};

export const tokenWeight = (say: string): number => {
  const letters = say.replace(/[^\p{L}\d]/gu, "").length;
  let w = letters + 1.2;
  if (/[,—:]$/.test(say) || /—/.test(say)) w += 2.5;
  if (/[.!?…»]+$/.test(say)) w += 5;
  return w;
};

export const VOWELS = /[аеёиоуыэюяАЕЁИОУЫЭЮЯ]/;
