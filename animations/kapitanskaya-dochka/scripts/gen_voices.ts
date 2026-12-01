/**
 * ElevenLabs voices with timestamps for every Line of src/data/lines.ts.
 *   XI_KEY=$ELEVENLABS_API_KEY_PAID npx tsx scripts/gen_voices.ts [--force]
 * 1) scripts/voices.json: role -> {voice_id,name}. Missing roles are picked from the shared library
 *    (native Russian voices) and added to the account; fallback = account voices.
 * 2) public/voice/{id}.mp3 + .json (alignment), cache by sha1(text+voice+settings).
 * 3) writes src/data/voiceData.ts (VOICE) that the timeline reads.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { LINES, Speaker } from "../src/data/lines";

const KEY = process.env.XI_KEY;
if (!KEY) throw new Error("XI_KEY is not set");
const FORCE = process.argv.includes("--force");
const ONLY = new Set(
  (process.argv.find((a) => a.startsWith("--only=")) ?? "").replace("--only=", "").split(",").filter(Boolean),
);
const ROOT = join(__dirname, "..");
const API = "https://api.elevenlabs.io";
const H = { "xi-api-key": KEY, "content-type": "application/json" };

type Cast = { query: Record<string, string>; settings: { stability: number; style: number; speed: number }; model?: string };
const CASTING: Record<Speaker, Cast> = {
  author: { query: { gender: "male", age: "young", use_cases: "social_media" }, settings: { stability: 0.4, style: 0.45, speed: 1.3 }, model: "eleven_v3" },
  pugachev: { query: { gender: "male", age: "middle_aged", descriptives: "deep" }, settings: { stability: 0.35, style: 0.6, speed: 1.0 } },
  grinev: { query: { gender: "male", age: "young" }, settings: { stability: 0.4, style: 0.5, speed: 1.05 } },
  savelich: { query: { gender: "male", age: "old" }, settings: { stability: 0.35, style: 0.6, speed: 1.0 } },
  masha: { query: { gender: "female", age: "young" }, settings: { stability: 0.45, style: 0.45, speed: 1.0 } },
  ekaterina: { query: { gender: "female", age: "middle_aged" }, settings: { stability: 0.5, style: 0.4, speed: 0.98 } },
};

const say = (t: string) => t.replace(/\{([^|}]*)\|[^}]*\}/g, "$1").replace(/\*/g, "");

const j = async (url: string, init?: RequestInit) => {
  const r = await fetch(API + url, { ...init, headers: { ...H, ...(init?.headers ?? {}) } });
  if (!r.ok) throw new Error(`${r.status} ${url}: ${(await r.text()).slice(0, 300)}`);
  return r.json();
};

async function pickVoices() {
  const file = join(ROOT, "scripts/voices.json");
  const voices: Record<string, { voice_id: string; name: string }> = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
  const used = new Set(Object.values(voices).map((v) => v.voice_id));
  // The account is on the free tier: library (professional) RU voices are blocked via the API with
  // "paid_plan_required". Multilingual premade (English) voices ARE available and speak Russian
  // through eleven_multilingual_v2. Map by name, with gender/suitability in mind.
  const PREFERRED: Record<Speaker, string[]> = {
    author: ["Liam - Energetic, Social Media Creator", "George - Warm, Captivating Storyteller", "CwhRBWXzGAHq8TQ4Fs17"],
    pugachev: ["Charlie - Deep, Confident, Energetic", "Brian - Deep, Resonant and Comforting", "Callum - Husky Trickster"],
    grinev: ["Chris - Charming, Down-to-Earth", "Will - Relaxed Optimist", "TX3LPaxmHKxFdv7VOQHJ"],
    savelich: ["Bill - Wise, Mature, Balanced", "Roger - Laid-Back, Casual, Resonant", "pqHfZKP75CvOlQylNhV4"],
    masha: ["Jessica - Playful, Bright, Warm", "Lily - Velvety Actress", "cgSgspJ2msm6clMCkdW9"],
    ekaterina: ["Alice - Clear, Engaging Educator", "Sarah - Mature, Reassuring, Confident", "Xb7hH8MSUJpSbSDYk0k2"],
  };
  const account = (await j("/v1/voices")).voices as any[];
  for (const role of Object.keys(CASTING) as Speaker[]) {
    if (voices[role]) continue;
    // ONLY premade voices (free tier can use them via the API); skip professional/library ones.
    const premades = account.filter((v) => v.category === "premade");
    const byName = PREFERRED[role].map((n) => premades.find((v) => v.name === n)).find((v) => v !== undefined);
    const byGender = premades.find((v) => !used.has(v.voice_id) && (v.labels?.gender ?? "") === CASTING[role].query.gender);
    const v = byName ?? byGender;
    if (!v) throw new Error(`no premade voice for ${role}`);
    voices[role] = { voice_id: v.voice_id, name: v.name };
    console.log(`[${role}] -> ${v.name}`);
    used.add(v.voice_id);
  }
  writeFileSync(file, JSON.stringify(voices, null, 2));
  return voices;
}

async function tts(voiceId: string, text: string, settings: Cast["settings"], shout: boolean, modelId = "eleven_multilingual_v2") {
  const vs = { ...settings, similarity_boost: 0.8, style: shout ? 0.8 : settings.style };
  const r = await fetch(`${API}/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_128`, {
    method: "POST",
    headers: H,
    body: JSON.stringify({ text, model_id: modelId, language_code: "ru", voice_settings: vs }),
  });
  if (r.ok) return { ...(await r.json()), offset: 0, model: modelId };
  console.log(`${modelId}: ${r.status} ${(await r.text()).slice(0, 160)}`);
  // fall back to multilingual_v2 for voices/models that reject v3
  if (modelId !== "eleven_multilingual_v2") return tts(voiceId, text, { ...settings, speed: Math.min(settings.speed, 1.0) }, shout);
  throw new Error("TTS failed");
}

async function main() {
  const voices = await pickVoices();
  mkdirSync(join(ROOT, "public/voice"), { recursive: true });
  const out: Record<string, unknown> = {};
  for (const l of LINES) {
    if (ONLY.size && !ONLY.has(l.id)) {
      out[l.id] = undefined; // placeholder, filled on a later full run
      continue;
    }
    const text = say(l.text);
    const c = CASTING[l.speaker];
    const hash = createHash("sha1").update(JSON.stringify([text, voices[l.speaker].voice_id, c.settings, l.shout])).digest("hex");
    const mp3 = join(ROOT, `public/voice/${l.id}.mp3`);
    const js = join(ROOT, `public/voice/${l.id}.json`);
    let meta = existsSync(js) ? JSON.parse(readFileSync(js, "utf8")) : null;
    if (!FORCE && meta?.hash === hash && existsSync(mp3)) {
      console.log(`${l.id} cached`);
    } else {
      const r = await tts(voices[l.speaker].voice_id, text, c.settings, Boolean(l.shout));
      writeFileSync(mp3, Buffer.from(r.audio_base64, "base64"));
      const a = r.alignment;
      meta = { hash, model: r.model, offset: r.offset, duration: a.character_end_times_seconds.at(-1) + 0.05, alignment: a };
      writeFileSync(js, JSON.stringify(meta));
      console.log(`${l.id} generated (${r.model}, ${meta.duration.toFixed(2)} s)`);
    }
    out[l.id] = { duration: meta.duration, offset: meta.offset, alignment: meta.alignment };
  }
  const outEntries = Object.entries(out).filter(([, v]) => v !== undefined);
  const fullOut: Record<string, unknown> = {};
  for (const [id, v] of outEntries) fullOut[id] = v;
  writeFileSync(
    join(ROOT, "src/data/voiceData.ts"),
    readFileSync(join(ROOT, "src/data/voiceData.ts"), "utf8").replace(/export const VOICE[\s\S]*$/, `export const VOICE: Record<string, VoiceEntry> = ${JSON.stringify(fullOut)};\n`),
  );
  const total = outEntries.reduce((s: number, [, v]: [string, any]) => s + v.duration, 0);
  console.log(`voiceData.ts written: ${outEntries.length} lines, speech ${total.toFixed(1)} s`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
