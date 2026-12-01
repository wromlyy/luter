import type React from "react";
import { TIMELINE } from "../data/timeline";
import type { ShotProps } from "./common";
import { S01, S02, S03, S04 } from "./Intro";
import * as R from "./Rest";

export const SHOTS: Record<string, React.FC<ShotProps>> = {
  "01": S01, "02": S02, "03": S03, "04": S04,
  "05": R.S05, "06": R.S06, "07": R.S07, "08": R.S08,
  "09": R.S09, "10": R.S10, "11": R.S11, "12": R.S12, "13": R.S13,
  "14": R.S14, "15": R.S15,
  "16a": R.S16a, "16b": R.S16b, "16c": R.S16c,
  "17": R.S17, "18": R.S18, "19": R.S19, "20": R.S20, "21": R.S21,
  "22": R.S22, "23": R.S23, "24": R.S24,
  "25": R.S25, "26": R.S26, "27": R.S27, "28": R.S28,
  "29": R.S29, "30": R.S30,
};

// Fail loudly at bundle time if a shot of the timeline has no component.
const missing = TIMELINE.shots.filter((s) => !SHOTS[s.id]).map((s) => s.id);
if (missing.length) throw new Error(`Shots without component: ${missing.join(", ")}`);
