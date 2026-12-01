import React, { createContext, useContext } from "react";
import { useCurrentFrame } from "remotion";

/** Absolute start frame and length of the shot that is rendering (Sequence frames are relative). */
export const ShotCtx = createContext<{ from: number; dur: number }>({ from: 0, dur: 1 });

export const ShotProvider: React.FC<{ readonly from: number; readonly dur: number; readonly children: React.ReactNode }> = ({
  from,
  dur,
  children,
}) => <ShotCtx.Provider value={{ from, dur }}>{children}</ShotCtx.Provider>;

/** Frame relative to the shot + absolute frame of the composition. */
export const useShotFrame = () => {
  const frame = useCurrentFrame();
  const { from, dur } = useContext(ShotCtx);
  return { frame, abs: from + frame, dur, from };
};
