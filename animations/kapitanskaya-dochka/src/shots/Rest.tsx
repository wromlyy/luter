import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { AdNeon, Blizzard, Court, Gallows, Inn, PalaceGarden, Prison, PugachevCamp, Road } from "../backgrounds/Scenes";
import { Fortress } from "../backgrounds/Fortress";
import { Ekaterina, Grinev, Masha, Mironov, Pugachev, Savelich, Shvabrin, Vasilisa } from "../characters";
import { Rebel } from "../characters/Extras";
import { Noose, TulupBig } from "../characters/props";
import { Actor } from "../engine/Actor";
import { Sfx } from "../engine/Audio";
import { useShotFrame } from "../engine/context";
import { Burst, Head, Pill, RaysBg, Shake, Stamp } from "../engine/fx";
import { MONTSERRAT } from "../fonts";
import { theme } from "../theme";
import { RaysBgPalette as RP } from "./palette";
import { Cam, Flash, Layer, ShotProps, Tag, Thought, useSpringAt, wordFrame } from "./common";

const O = theme.outline;
/** bottom of a name tag above a character standing at y with scale s */
const tagB = (y: number, s: number) => Math.round(y - 420 * s);

/* ---------------- ROAD 05–08 ---------------- */
export const S05: React.FC<ShotProps> = () => {
  const at = wordFrame("05", "05", "мужик", 40);
  return (
    <Cam>
      <Blizzard />
      <Actor C={Grinev} x={200} y={1050} s={0.85} line="05" seed="g5" props={{ pose: "scared", eyes: "sad", brows: "up", mouth: "O", lookAt: "right" }} />
      {useShotFrame().frame >= at ? (
        <Actor C={Pugachev} x={520} y={1050} s={0.9} enter="slideR" seed="p5" flip props={{ eyes: "squint", mouth: "smirk", lookAt: "left" }} />
      ) : null}
      <Head text="БУРАН" y={300} size={80} rot={-5} />
      {useShotFrame().frame >= at ? <Tag text="МУТНЫЙ МУЖИК" x={520} bottom={tagB(1050, 0.9)} delay={at + 10} tone="white" /> : null}
      <Sfx name="wind_howl" at={0} volume={0.4} />
      <Sfx name="whoosh" at={at} volume={0.35} />
    </Cam>
  );
};

export const S06: React.FC<ShotProps> = () => {
  const at = wordFrame("06", "06", "тулуп", 30);
  const { frame } = useShotFrame();
  const fly = interpolate(frame, [at, at + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Cam>
      <Inn />
      <Actor C={Grinev} x={190} y={1050} s={0.85} seed="g6" props={{ pose: "give", mouth: "smile", eyes: "happy", lookAt: "right" }} />
      <Actor C={Pugachev} x={530} y={1050} s={0.9} line="06" seed="p6" flip props={{ eyes: "happy", mouth: "smile", lookAt: "left" }} />
      {frame >= at ? (
        <Layer>
          <TulupBig x={250 + fly * 200} y={760 - Math.sin(fly * Math.PI) * 120} s={0.45} />
        </Layer>
      ) : null}
      <Head text="ДЕРЖИ, МУЖИК!" y={300} size={60} rot={4} />
      <Sfx name="pop" at={at} volume={0.45} />
    </Cam>
  );
};

export const S07: React.FC<ShotProps> = () => (
  <Shake at={2} amp={8}>
    <Cam to={1.06}>
      <RaysBg a={RP.red[0]} b={RP.red[1]} cy={760} />
      <Actor C={Savelich} x={360} y={1080} s={1.05} line="07" seed="s7" props={{ pose: "hold", eyes: "angry", brows: "angry", mouth: "wide", lookAt: "center" }} />
      <Tag text="САВЕЛИЧ" x={360} bottom={tagB(1080, 1.05)} delay={6} />
      <Head text="НОВЫЙ ТУЛУП!" y={300} size={66} rot={-6} />
      <Sfx name="record_scratch" at={0} volume={0.45} />
    </Cam>
  </Shake>
);

export const S08: React.FC<ShotProps> = () => {
  const at = wordFrame("08", "08", "Пугач", 25);
  return (
    <Shake at={at}>
      <Cam>
        <RaysBg a={RP.night[0]} b={RP.night[1]} cy={760} />
        <Actor C={Pugachev} x={360} y={1060} s={1.05} seed="p8" props={{ eyes: "squint", mouth: "smirk", brows: "angry", lookAt: "center" }} />
        <Head text="СПОЙЛЕР" y={290} size={70} rot={-4} color={theme.red} />
        <Stamp text="ПУГАЧЁВ" at={at} x={360} y={470} size={64} rot={-8} />
        <Flash at={at} />
        <Sfx name="drama_hit" at={at} volume={0.55} />
        <Sfx name="evil_laugh" at={at + 8} volume={0.3} />
      </Cam>
    </Shake>
  );
};

/* ---------------- FORTRESS 09–13 ---------------- */
export const S09: React.FC<ShotProps> = () => {
  const at = wordFrame("09", "09", "Маша", 50);
  return (
    <Cam>
      <Fortress />
      <Actor C={Mironov} x={140} y={1050} s={0.72} seed="m9" props={{}} />
      <Actor C={Vasilisa} x={300} y={1050} s={0.72} seed="v9" props={{}} />
      {useShotFrame().frame >= at ? <Actor C={Masha} x={520} y={1050} s={0.9} enter="pop" seed="ma9" props={{ pose: "shy", mouth: "smile" }} /> : null}
      <Head text="БЕЛОГОРСКАЯ КРЕПОСТЬ" y={250} size={44} rot={-3} />
      {useShotFrame().frame >= at ? <Tag text="МАША" x={520} bottom={tagB(1050, 0.9)} delay={at + 8} tone="blue" /> : null}
      <Sfx name="church_bell" at={0} volume={0.3} />
      <Sfx name="ding" at={at} volume={0.4} />
    </Cam>
  );
};

const Heart: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M 0 18 C -40 -10 -26 -44 0 -24 C 26 -44 40 -10 0 18 Z"
    fill="#F0476A"
    stroke={O}
    strokeWidth={4 / s}
  />
);

export const S10: React.FC<ShotProps> = () => {
  const { frame } = useShotFrame();
  return (
    <Cam to={1.06}>
      <RaysBg a={RP.pink[0]} b={RP.pink[1]} cy={760} />
      <Actor C={Grinev} x={360} y={1070} s={1.05} line="10" seed="g10" props={{ eyes: "happy", mouth: "smile", brows: "up", lookAt: "center" }} />
      <Layer>
        {[0, 1, 2, 3, 4].map((i) => (
          <Heart key={i} x={140 + i * 110} y={700 - ((frame * 4 + i * 60) % 260)} s={1 + (i % 2) * 0.4} />
        ))}
      </Layer>
      <Head text="ПОПЛЫЛ" y={320} size={80} rot={-6} />
      <Sfx name="pop" at={4} volume={0.35} />
    </Cam>
  );
};

export const S11: React.FC<ShotProps> = () => {
  const at = wordFrame("11", "11", "Дуэль", 30);
  return (
    <Shake at={at}>
      <Cam>
        <Fortress />
        <Actor C={Grinev} x={200} y={1050} s={0.85} seed="g11" props={{ pose: "sword", eyes: "angry", brows: "angry", mouth: "wide", lookAt: "right" }} />
        <Actor C={Shvabrin} x={520} y={1050} s={0.85} line="11" seed="sh11" flip props={{}} />
        <Tag text="ШВАБРИН" x={520} bottom={tagB(1050, 0.85)} delay={8} tone="white" />
        <Head text="ДУЭЛЬ" y={300} size={80} rot={-5} />
        <Burst text="ДЗЫНЬ!" at={at} x={360} y={560} r={110} size={38} rot={6} />
        <Sfx name="sword_clash" at={at} volume={0.5} />
      </Cam>
    </Shake>
  );
};

export const S12: React.FC<ShotProps> = () => (
  <Shake at={1} amp={10}>
    <Cam to={1.07}>
      <RaysBg a={RP.red[0]} b={RP.red[1]} cy={760} />
      <Actor C={Grinev} x={360} y={1080} s={1.05} line="12" seed="g12" props={{ pose: "hurt", eyes: "angry", brows: "angry", mouth: "wide", lookAt: "center" }} />
      <Head text="В СПИНУ?!" y={310} size={76} rot={5} />
      <Sfx name="punch_bang" at={0} volume={0.5} />
    </Cam>
  </Shake>
);

export const S13: React.FC<ShotProps> = () => {
  const at = wordFrame("13", "13", "хрен", 35);
  return (
    <Shake at={at}>
      <Cam>
        <Fortress />
        <Actor C={Grinev} x={230} y={1050} s={0.85} seed="g13" props={{ eyes: "happy", mouth: "smile" }} />
        <Actor C={Masha} x={480} y={1050} s={0.85} seed="ma13" flip props={{ pose: "shy", mouth: "smile" }} />
        <Burst text="ХРЕН ТАМ!" at={at} x={360} y={420} r={170} size={52} rot={-5} />
        <Flash at={at} color={theme.red} />
        <Sfx name="glass_break" at={at} volume={0.45} />
      </Cam>
    </Shake>
  );
};

/* ---------------- UPRISING 14–15 ---------------- */
export const S14: React.FC<ShotProps> = () => {
  const at = wordFrame("14", "14", "петлю", 45);
  return (
    <Shake at={at} amp={6}>
      <Cam>
        <PugachevCamp />
        {[0, 1, 2].map((i) => (
          <Actor key={i} C={Rebel} x={110 + i * 250} y={1080} s={0.62} seed={`r14${i}`} props={{ mouth: "wide", eyes: "angry", brows: "angry" }} />
        ))}
        <Actor C={Pugachev} x={360} y={1010} s={0.9} line="14" seed="p14" props={{ pose: "point", eyes: "angry", brows: "angry" }} />
        <Head text="ВОССТАНИЕ!" y={290} size={72} rot={-5} color={theme.red} />
        <Stamp text="МИРОНОВ †" at={at} x={360} y={450} size={50} rot={-8} />
        <Sfx name="crowd_angry" at={0} volume={0.4} />
        <Sfx name="hooves" at={4} volume={0.3} />
        <Sfx name="drama_hit" at={at} volume={0.5} />
      </Cam>
    </Shake>
  );
};

export const S15: React.FC<ShotProps> = () => {
  const { frame } = useShotFrame();
  return (
    <Cam to={1.06}>
      <Gallows />
      <Layer>
        <Noose x={420} y={324} len={168} swing={Math.sin(frame / 9) * 2} />
      </Layer>
      <Actor C={Grinev} x={420} y={864} s={0.75} line="15" seed="g15" props={{ pose: "scared", eyes: "sad", brows: "up", mouth: "O", lookAt: "up" }} />
      <Head text="СЛЕДУЮЩИЙ…" y={250} size={60} rot={-4} />
      <Sfx name="drum_roll" at={0} volume={0.4} />
      <Sfx name="rope_creak" at={10} volume={0.35} />
    </Cam>
  );
};

/* ---------------- AD 16a–16c (Пугачёв ломает четвёртую стену) ---------------- */
const AppIcon: React.FC<{ x: number; y: number; kind: "tt" | "yt" | "tg"; spin: number }> = ({ x, y, kind, spin }) => {
  const bg = kind === "tt" ? "#111111" : kind === "yt" ? "#FF0033" : "#2AABEE";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-52} y={-52} width={104} height={104} rx={26} fill={bg} stroke={O} strokeWidth={6} />
      {kind === "tt" ? (
        <path d="M 6 -30 L 6 14 A 14 14 0 1 1 -8 0 M 6 -30 Q 12 -14 28 -12" fill="none" stroke="#FFFFFF" strokeWidth={9} />
      ) : kind === "yt" ? (
        <path d="M -14 -20 L 22 0 L -14 20 Z" fill="#FFFFFF" />
      ) : (
        <path d="M -28 2 L 26 -22 L 16 26 L 2 12 L -6 24 L -6 8 Z" fill="#FFFFFF" />
      )}
      {/* loading spinner */}
      <g transform={`translate(40 40) rotate(${spin})`}>
        <circle r={20} fill="#FFFFFF" stroke={O} strokeWidth={4} />
        <path d="M 0 -12 A 12 12 0 1 1 -12 0" fill="none" stroke={O} strokeWidth={5} />
      </g>
    </g>
  );
};

export const S16a: React.FC<ShotProps> = () => {
  const { frame } = useShotFrame();
  const phoneAt = wordFrame("16a", "16a", "TikTok", 30);
  const icons = [wordFrame("16a", "16a", "TikTok", 30), wordFrame("16a", "16a", "Ютуб", 55), wordFrame("16a", "16a", "Телеграм", 75)];
  const gray = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Cam to={1.03}>
      <AbsoluteFill style={{ filter: `grayscale(${gray}) brightness(${1 - gray * 0.25})` }}>
        <Gallows />
        <Layer>
          <Noose x={560} y={324} len={168} swing={0} />
        </Layer>
        <Actor C={Grinev} x={560} y={864} s={0.62} seed="g16" sway={0} props={{ pose: "scared", eyes: "sad", brows: "up", mouth: "O" }} />
        {[0, 1].map((i) => (
          <Actor key={i} C={Rebel} x={90 + i * 560} y={1130} s={0.55} seed={`r16${i}`} sway={0} props={{ mouth: "O" }} />
        ))}
      </AbsoluteFill>
      <Actor
        C={Pugachev}
        x={250}
        y={1070}
        s={1.0}
        line="16a"
        seed="p16"
        enter="slideL"
        props={{ pose: frame < phoneAt ? "stop" : "phone", eyes: "open", mouth: "smirk", lookAt: "center" }}
      />
      <Head text="ПОГОДЬ, ХОЛОПЫ!" y={250} size={54} rot={-4} />
      <Layer>
        {(["tt", "yt", "tg"] as const).map((k, i) =>
          frame >= icons[i] ? <AppIcon key={k} kind={k} x={160 + i * 170} y={440} spin={frame * 14} /> : null,
        )}
      </Layer>
      <Sfx name="freeze_whoosh" at={0} volume={0.5} />
      <Sfx name="error_beep" at={icons[0]} volume={0.3} />
      <Sfx name="error_beep" at={icons[1]} volume={0.3} />
      <Sfx name="error_beep" at={icons[2]} volume={0.3} />
    </Cam>
  );
};

const Crown: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M -60 30 L -66 -28 L -32 0 L 0 -40 L 32 0 L 66 -28 L 60 30 Z"
    fill={theme.gold}
    stroke={O}
    strokeWidth={6 / s}
  />
);

const NeonPill: React.FC<{ text: string; y: number; size: number; at?: number }> = ({ text, y, size, at = 0 }) => {
  const s = useSpringAt(at, 9);
  const { frame } = useShotFrame();
  if (frame < at) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", top: y, height: "auto", transform: `scale(${s})`, transformOrigin: `360px ${size / 2}px` }}>
      <div
        style={{
          fontFamily: MONTSERRAT,
          fontWeight: 900,
          fontSize: size,
          color: theme.luter,
          background: theme.luterDark,
          border: `5px solid ${theme.luter}`,
          borderRadius: 999,
          padding: "8px 26px",
          boxShadow: `0 0 26px ${theme.luter}, 0 6px 0 ${O}`,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const S16b: React.FC<ShotProps> = () => {
  const { frame } = useShotFrame();
  const price = wordFrame("16b", "16b", "70", 40);
  return (
    <Shake at={price} amp={7}>
      <Cam>
        <AdNeon />
        <Actor C={Pugachev} x={330} y={1080} s={1.05} line="16b" seed="p16b" props={{ pose: "phone", eyes: "happy", mouth: "smile", lookAt: "center" }} />
        <Layer>
          <Crown x={330} y={560 + Math.sin(frame / 6) * 8} s={0.9} />
        </Layer>
        <NeonPill text="Luter VPN" y={230} size={58} at={2} />
        <NeonPill text="БЕЛЫЕ СПИСКИ" y={340} size={34} at={14} />
        <Stamp text="70₽/МЕС" at={price} x={540} y={610} size={50} rot={-10} />
        <Sfx name="fanfare" at={0} volume={0.35} />
        <Sfx name="cha_ching" at={price} volume={0.5} />
      </Cam>
    </Shake>
  );
};

export const S16c: React.FC<ShotProps> = () => {
  const { frame } = useShotFrame();
  const name = "@lutervpn_bot";
  const tStart = 6;
  const n = Math.max(0, Math.min(name.length, Math.floor((frame - tStart) / 2)));
  const cursor = Math.floor(frame / 8) % 2 === 0;
  const up = Math.sin(frame / 4) * 10;
  return (
    <Cam>
      <AdNeon />
      <Actor C={Pugachev} x={330} y={1090} s={1.0} line="16c" seed="p16c" props={{ pose: "pointUp", eyes: "open", mouth: "smirk", lookAt: "up" }} />
      {/* arrow to the profile header */}
      <AbsoluteFill style={{ alignItems: "center", top: 120 + up }}>
        <div style={{ fontFamily: MONTSERRAT, fontWeight: 900, fontSize: 34, color: theme.yellowText, WebkitTextStroke: `2px ${O}`, textShadow: `0 4px 0 ${O}` }}>
          ↑ ШАПКА ПРОФИЛЯ ↑
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", top: 330 }}>
        <div
          style={{
            fontFamily: MONTSERRAT,
            fontWeight: 900,
            fontSize: 56,
            color: theme.luter,
            background: theme.luterDark,
            border: `5px solid ${theme.luter}`,
            borderRadius: 22,
            padding: "10px 22px",
            boxShadow: `0 0 30px ${theme.luter}, 0 6px 0 ${O}`,
            whiteSpace: "pre",
          }}
        >
          {name.slice(0, n)}
          <span style={{ opacity: cursor ? 1 : 0 }}>|</span>
          <span style={{ opacity: 0 }}>{name.slice(n)}</span>
        </div>
      </AbsoluteFill>
      <Pill text="ЦАРЬ ВЕЛЕЛ!" x={560} y={540} delay={wordFrame("16c", "16c", "Царь", 70)} rot={-8} />
      <Sfx name="keyboard_typing" at={tStart} volume={0.4} />
      <Sfx name="stamp" at={wordFrame("16c", "16c", "Царь", 70)} volume={0.45} />
    </Cam>
  );
};

/* ---------------- SPARED 17–21 ---------------- */
export const S17: React.FC<ShotProps> = () => (
  <Cam>
    <PugachevCamp />
    <Actor C={Pugachev} x={470} y={1030} s={0.92} seed="p17" flip props={{ pose: "throne", eyes: "squint", mouth: "smirk", lookAt: "left" }} />
    <Actor C={Grinev} x={180} y={1060} s={0.82} line="17" seed="g17" props={{ pose: "scared", eyes: "sad", brows: "up", mouth: "O", lookAt: "right" }} />
    <Tag text="ПУГАЧЁВ" x={470} bottom={tagB(1030, 0.92)} delay={8} tone="white" />
    <Head text="ИТАК…" y={290} size={72} rot={-4} />
    <Sfx name="flashback_swoosh" at={0} volume={0.45} />
  </Cam>
);

export const S18: React.FC<ShotProps> = () => (
  <Cam to={1.07}>
    <RaysBg a={RP.night[0]} b={RP.night[1]} cy={760} />
    <Actor C={Grinev} x={360} y={1080} s={1.05} line="18" seed="g18" props={{ pose: "scared", eyes: "sad", brows: "sad", lookAt: "center" }} />
    <Head text="НУ ВСЁ…" y={310} size={76} rot={-4} />
    <Sfx name="drama_hit" at={0} volume={0.4} />
  </Cam>
);

export const S19: React.FC<ShotProps> = () => {
  const at = wordFrame("19", "19", "тулуп", 40);
  return (
    <Cam to={1.06}>
      <RaysBg a={RP.purple[0]} b={RP.purple[1]} cy={760} />
      <Actor C={Pugachev} x={250} y={1080} s={1.0} seed="p19" props={{ eyes: "squint", mouth: "closed", brows: "angry", lookAt: "right" }} />
      <Thought x={510} y={560} r={120} at={at} tail={[380, 700]}>
        <Layer>
          <TulupBig x={510} y={570} s={0.42} />
        </Layer>
      </Thought>
      <Head text="СТОП…" y={280} size={70} rot={5} />
      <Sfx name="ding" at={at} volume={0.45} />
    </Cam>
  );
};

export const S20: React.FC<ShotProps> = () => {
  const at = wordFrame("20", "20", "Отпустить", 35);
  return (
    <Shake at={at}>
      <Cam>
        <PugachevCamp />
        <Actor C={Pugachev} x={360} y={1070} s={1.0} line="20" seed="p20" props={{ pose: "laugh", eyes: "happy", mouth: "wide", lookAt: "center" }} />
        <Head text="ТУЛУП ПОМНЮ!" y={290} size={62} rot={-5} />
        <Stamp text="ПОМИЛОВАН" at={at} x={360} y={470} size={56} rot={-9} />
        <Sfx name="gavel" at={at} volume={0.5} />
      </Cam>
    </Shake>
  );
};

export const S21: React.FC<ShotProps> = () => {
  const at = wordFrame("21", "21", "Лучший", 30);
  return (
    <Cam>
      <RaysBg a={RP.gold[0]} b={RP.gold[1]} cy={760} />
      <Layer>
        <TulupBig x={360} y={780} s={0.8} />
      </Layer>
      <Head text="ШУБА СПАСЛА ЖИЗНЬ" y={280} size={50} rot={-4} />
      <Pill text="ЛУЧШИЙ ПОДАРОК" x={360} y={1000} delay={at} rot={-3} />
      <Sfx name="fanfare" at={at} volume={0.35} />
    </Cam>
  );
};

/* ---------------- TREASON 22–24 ---------------- */
export const S22: React.FC<ShotProps> = () => {
  const at = wordFrame("22", "22", "измену", 30);
  return (
    <Shake at={at}>
      <Cam>
        <Court />
        <Actor C={Grinev} x={360} y={1060} s={0.9} line="22" seed="g22" props={{ pose: "scared", eyes: "sad", brows: "up", mouth: "O" }} />
        <Stamp text="ИЗМЕНА" at={at} x={360} y={430} size={70} rot={-10} />
        <Sfx name="gavel" at={at} volume={0.5} />
        <Sfx name="chains" at={at + 10} volume={0.35} />
      </Cam>
    </Shake>
  );
};

export const S23: React.FC<ShotProps> = () => (
  <Cam to={1.07}>
    <Prison />
    <Actor C={Grinev} x={360} y={1070} s={0.95} seed="g23" props={{ eyes: "sad", brows: "sad", mouth: "closed", lookAt: "down" }} />
    <Head text="ВОТ ЖЕ ДЕРЬМО" y={300} size={60} rot={-5} color={theme.white} />
    <Sfx name="chains" at={0} volume={0.4} />
  </Cam>
);

export const S24: React.FC<ShotProps> = () => {
  const at = wordFrame("24", "24", "Честь", 45);
  return (
    <Cam>
      <Prison />
      <Actor C={Grinev} x={360} y={1070} s={0.95} seed="g24" props={{ eyes: "angry", brows: "angry", mouth: "closed", lookAt: "center" }} />
      <Thought x={360} y={520} r={110} at={8}>
        <AbsoluteFill style={{ top: 470, height: 100, alignItems: "center", fontFamily: MONTSERRAT, fontWeight: 900, fontSize: 40, color: theme.blue }}>
          МАША?
        </AbsoluteFill>
      </Thought>
      <Stamp text="ЧЕСТЬ" at={at} x={520} y={400} size={56} rot={10} />
      <Sfx name="pop" at={8} volume={0.35} />
      <Sfx name="stamp" at={at} volume={0.45} />
    </Cam>
  );
};

/* ---------------- RESCUE 25–28 ---------------- */
export const S25: React.FC<ShotProps> = () => (
  <Cam>
    <Road />
    <Actor C={Masha} x={300} y={1050} s={0.9} seed="ma25" enter="slideL" props={{ eyes: "angry", brows: "angry", mouth: "closed", lookAt: "right" }} />
    <Head text="МАША ЕДЕТ!" y={290} size={70} rot={-5} />
    <Sfx name="hooves" at={0} volume={0.45} />
  </Cam>
);

export const S26: React.FC<ShotProps> = () => (
  <Shake at={2} amp={6}>
    <Cam to={1.07}>
      <RaysBg a={RP.blue[0]} b={RP.blue[1]} cy={760} />
      <Actor C={Masha} x={360} y={1080} s={1.05} line="26" seed="ma26" props={{ pose: "plead", eyes: "sad", brows: "up", lookAt: "center" }} />
      <Head text="НЕ ПРЕДАТЕЛЬ!" y={300} size={64} rot={4} />
      <Sfx name="drama_hit" at={0} volume={0.35} />
    </Cam>
  </Shake>
);

export const S27: React.FC<ShotProps> = () => (
  <Cam>
    <PalaceGarden />
    <Actor C={Ekaterina} x={470} y={1050} s={0.95} line="27" seed="e27" flip props={{ pose: "decree", mouth: "smile" }} />
    <Actor C={Masha} x={180} y={1060} s={0.82} seed="ma27" props={{ pose: "plead", eyes: "sad", brows: "up", mouth: "O", lookAt: "right" }} />
    <Tag text="ЕКАТЕРИНА II" x={470} bottom={tagB(1050, 0.95) - 70} delay={8} tone="white" />
    <Head text="ПОМИЛОВАТЬ" y={280} size={62} rot={-4} />
    <Sfx name="fanfare" at={4} volume={0.35} />
  </Cam>
);

export const S28: React.FC<ShotProps> = () => {
  const at = wordFrame("28", "28", "женись", 30);
  const { frame } = useShotFrame();
  return (
    <Cam>
      <RaysBg a={RP.pink[0]} b={RP.pink[1]} cy={760} />
      <Actor C={Grinev} x={200} y={1060} s={0.85} seed="g28" props={{ eyes: "happy", mouth: "smile", lookAt: "right" }} />
      <Actor C={Masha} x={480} y={1060} s={0.85} seed="ma28" flip props={{ eyes: "happy", mouth: "smile" }} />
      {frame >= at ? (
        <Layer>
          {[0, 1, 2].map((i) => (
            <Heart key={i} x={250 + i * 110} y={640 - ((frame - at) * 3 + i * 40) % 200} s={1.2} />
          ))}
        </Layer>
      ) : null}
      <Head text="СВОБОДЕН!" y={290} size={72} rot={-5} />
      {frame >= at ? <Pill text="И ЖЕНИСЬ УЖЕ" x={360} y={440} delay={at} rot={-4} /> : null}
      <Sfx name="church_bell" at={at} volume={0.35} />
    </Cam>
  );
};

/* ---------------- OUTRO 29–30 ---------------- */
export const S29: React.FC<ShotProps> = () => {
  const at = wordFrame("29", "29", "береги", 80);
  return (
    <Shake at={at} amp={6}>
      <Cam>
        <RaysBg a={RP.gold[0]} b={RP.gold[1]} cy={760} />
        <Actor C={Grinev} x={360} y={1070} s={0.95} seed="g29" props={{ pose: "salute", eyes: "happy", mouth: "smile" }} />
        <Head text="МОРАЛЬ" y={260} size={70} rot={-4} />
        <Stamp text="БЕРЕГИ ЧЕСТЬ СМОЛОДУ" at={at} x={360} y={440} size={40} rot={-6} />
        <Sfx name="stamp" at={at} volume={0.5} />
      </Cam>
    </Shake>
  );
};

export const S30: React.FC<ShotProps> = () => (
  <Cam>
    <RaysBg a={RP.purple[0]} b={RP.purple[1]} cy={760} />
    <Actor C={Pugachev} x={200} y={1060} s={0.8} seed="p30" props={{ eyes: "happy", mouth: "smile", lookAt: "right" }} />
    <Actor C={Masha} x={500} y={1060} s={0.8} seed="ma30" flip props={{ pose: "wave", mouth: "smile" }} />
    <Head text="КОГО ДАЛЬШЕ?" y={280} size={62} rot={-4} />
    <Pill text="ПИШИ В КОММЕНТАХ" x={360} y={420} delay={20} rot={-3} />
    <Sfx name="pop" at={20} volume={0.35} />
  </Cam>
);
