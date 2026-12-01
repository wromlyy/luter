import { Composition } from "remotion";
import { CastLineup } from "./CastLineup";
import { INTRO_FRAMES, IntroPreview } from "./IntroPreview";
import { KapitanskayaDochka } from "./Main";
import { TIMELINE } from "./data/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KapitanskayaDochka"
        component={KapitanskayaDochka}
        durationInFrames={TIMELINE.totalFrames}
        fps={30}
        width={720}
        height={1280}
      />
      <Composition
        id="CastLineup"
        component={CastLineup}
        durationInFrames={30}
        fps={30}
        width={720}
        height={1280}
      />
      <Composition
        id="IntroPreview"
        component={IntroPreview}
        durationInFrames={INTRO_FRAMES}
        fps={30}
        width={720}
        height={1280}
      />
    </>
  );
};
