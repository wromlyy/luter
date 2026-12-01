import React from "react";
import { AbsoluteFill } from "remotion";
import { Classroom, Gallows, PortraitFrame } from "../backgrounds/Scenes";
import { Father, Pushkin } from "../characters/Extras";
import { Grinev } from "../characters";
import { Book, Noose, TulupBig } from "../characters/props";
import { Actor } from "../engine/Actor";
import { Sfx } from "../engine/Audio";
import { useShotFrame } from "../engine/context";
import { Burst, Head, Pill, RaysBg, Shake, Stamp } from "../engine/fx";
import { RaysBgPalette } from "./palette";
import { Cam, Layer, ShotProps, Tag, useSpringAt, wordFrame } from "./common";

/** 01 — хук: «Пацана чуть не повесили. А спас его… тулуп». */
export const S01: React.FC<ShotProps> = () => {
  const tul = wordFrame("01", "01", "тулуп", 40);
  const s = useSpringAt(tul, 8);
  const { frame } = useShotFrame();
  return (
    <Shake at={tul}>
      <Cam>
        <Gallows />
        <Layer>
          <Noose x={420} y={324} len={168} swing={Math.sin(frame / 9) * 2} />
        </Layer>
        <Actor C={Grinev} x={420} y={864} s={0.75} seed="g1" props={{ pose: "scared", eyes: "sad", brows: "up", mouth: "O", lookAt: "up" }} />
        <Head text="ЧУТЬ НЕ ПОВЕСИЛИ" y={235} size={58} rot={-5} />
        {frame >= tul ? (
          <AbsoluteFill style={{ transformOrigin: "170px 820px", transform: `scale(${s}) rotate(-10deg)` }}>
            <Layer>
              <TulupBig x={170} y={830} s={0.62} />
            </Layer>
          </AbsoluteFill>
        ) : null}
        {frame >= tul ? <Pill text="СПАСИТЕЛЬ" x={170} y={690} delay={tul + 4} rot={-6} /> : null}
      </Cam>
      <Sfx name="rope_creak" at={0} volume={0.4} />
      <Sfx name="drama_hit" at={tul} volume={0.5} />
    </Shake>
  );
};

/** 02 — «И это, бл*ть, школьная программа». */
export const S02: React.FC<ShotProps> = () => {
  const at = wordFrame("02", "02", "школьная", 18);
  const s = useSpringAt(0, 9);
  return (
    <Shake at={at}>
      <Cam>
        <Classroom />
        <AbsoluteFill style={{ transformOrigin: "360px 800px", transform: `scale(${s})` }}>
          <Layer>
            <Book x={360} y={800} s={1.25} rot={-6} title={["КАПИТАНСКАЯ", "ДОЧКА"]} />
          </Layer>
        </AbsoluteFill>
        <Stamp text="8 КЛАСС" at={at} x={500} y={930} size={48} rot={-14} />
      </Cam>
      <Sfx name="ding" at={2} volume={0.4} />
      <Sfx name="stamp" at={at} volume={0.55} />
    </Shake>
  );
};

/** 03 — название и автор. */
export const S03: React.FC<ShotProps> = () => (
  <Cam>
    <RaysBg a={RaysBgPalette.gold[0]} b={RaysBgPalette.gold[1]} cy={760} />
    <PortraitFrame x={180} y={650} w={360} h={360} />
    <AbsoluteFill style={{ clipPath: "inset(560px 180px 270px 180px)" }}>
      <Actor C={Pushkin} x={360} y={1010} s={1.1} seed="p" sway={0.8} props={{ eyes: "open", mouth: "smile", brows: "raised", lookAt: "right" }} />
    </AbsoluteFill>
    <Head text="КАПИТАНСКАЯ ДОЧКА" y={300} size={56} rot={-3} />
    <Tag text="А.С. ПУШКИН" x={360} bottom={1060} delay={10} tone="white" size={26} />
    <Sfx name="fanfare" at={0} volume={0.4} />
  </Cam>
);

/** 04 — батя ссылает в задницу империи. */
export const S04: React.FC<ShotProps> = () => {
  const at = wordFrame("04", "04", "задницу", 40);
  return (
    <Shake at={at}>
      <Cam>
        <RaysBg a={RaysBgPalette.purple[0]} b={RaysBgPalette.purple[1]} cy={820} />
        <Actor C={Father} x={190} y={1050} s={0.95} seed="f" props={{ pose: "point", mouth: "wide", lookAt: "right" }} />
        <Actor C={Grinev} x={530} y={1050} s={0.9} seed="g4" flip props={{ pose: "scared", eyes: "sad", brows: "up", mouth: "O", lookAt: "left" }} />
        <Tag text="БАТЯ" x={190} bottom={662} delay={8} />
        <Tag text="ПЕТЯ ГРИНЁВ" x={530} bottom={662} delay={16} tone="blue" />
        <Head text="СЛУЖИТЬ!" y={320} size={72} rot={-6} />
        <Burst text="В ЖОПУ МИРА" at={at} x={360} y={455} r={150} size={40} rot={4} />
      </Cam>
      <Sfx name="whoosh" at={2} volume={0.35} />
      <Sfx name="kick" at={at} volume={0.55} />
    </Shake>
  );
};
