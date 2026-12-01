import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SHOT_BY_ID } from "./data/timeline";
import { ShotProvider } from "./engine/context";
import { Subtitles } from "./engine/Subtitles";
import { S01, S02, S03, S04 } from "./shots/Intro";

/** Work-in-progress preview: the first four shots (silent, estimated timing until voices exist). */
const SHOTS: Record<string, React.FC<{ dur: number }>> = { "01": S01, "02": S02, "03": S03, "04": S04 };
const IDS = ["01", "02", "03", "04"];

export const INTRO_FRAMES = IDS.reduce((s, id) => s + SHOT_BY_ID[id].dur, 0);

export const IntroPreview: React.FC = () => (
  <AbsoluteFill style={{ background: "#1A1620" }}>
    {IDS.map((id) => {
      const sh = SHOT_BY_ID[id];
      const C = SHOTS[id];
      return (
        <Sequence key={id} from={sh.from} durationInFrames={sh.dur} name={`shot ${id}`}>
          <ShotProvider from={sh.from} dur={sh.dur}>
            <C dur={sh.dur} />
          </ShotProvider>
        </Sequence>
      );
    })}
    <Subtitles subY={(id) => (id === "01" ? 520 : 560)} />
  </AbsoluteFill>
);
