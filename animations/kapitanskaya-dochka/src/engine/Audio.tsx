import React from "react";
import { Audio } from "@remotion/media";
import { Sequence, staticFile } from "remotion";
import { TIMELINE } from "../data/timeline";
import { SFX_AVAILABLE } from "../data/sfxData";

/** One <Audio> per voiced line, placed at the line's absolute start frame. */
export const VoiceTrack: React.FC = () => (
  <>
    {TIMELINE.lines
      .filter((l) => l.hasAudio)
      .map((l) => (
        <Sequence key={l.id} from={l.startFrame + 2} durationInFrames={l.durFrames + 15} layout="none" name={`voice ${l.id}`}>
          <Audio src={staticFile(`voice/${l.id}.mp3`)} volume={1} />
        </Sequence>
      ))}
  </>
);

/** Sound effect at a shot-relative frame; renders nothing until the file exists (see sfxData.ts). */
export const Sfx: React.FC<{ readonly name: string; readonly at?: number; readonly volume?: number }> = ({ name, at = 0, volume = 0.45 }) => {
  if (!SFX_AVAILABLE.includes(name)) return null;
  return (
    <Sequence from={Math.max(0, Math.round(at))} layout="none" name={`sfx ${name}`}>
      <Audio src={staticFile(`sfx/${name}.mp3`)} volume={volume} />
    </Sequence>
  );
};
