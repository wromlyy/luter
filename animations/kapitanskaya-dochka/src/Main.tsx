import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { TopBadge } from "./components/Title";
import { TIMELINE } from "./data/timeline";
import { VoiceTrack } from "./engine/Audio";
import { ShotProvider } from "./engine/context";
import { Subtitles } from "./engine/Subtitles";
import { SHOTS } from "./shots";

/** Shots whose headline sits low or whose face is high get subtitles a bit higher. */
const SUB_Y: Record<string, number> = { "01": 520, "15": 520, "16a": 600, "16b": 450, "16c": 660 };

export const KapitanskayaDochka: React.FC = () => (
  <AbsoluteFill style={{ background: "#1A1620" }}>
    {TIMELINE.shots.map((sh) => {
      const C = SHOTS[sh.id];
      return (
        <Sequence key={sh.id} from={sh.from} durationInFrames={sh.dur} name={`shot ${sh.id}`}>
          <ShotProvider from={sh.from} dur={sh.dur}>
            <C dur={sh.dur} />
          </ShotProvider>
        </Sequence>
      );
    })}
    <TopBadge />
    <Subtitles subY={(id) => SUB_Y[id] ?? 570} />
    <VoiceTrack />
  </AbsoluteFill>
);
