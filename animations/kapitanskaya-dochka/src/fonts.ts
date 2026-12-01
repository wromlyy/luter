import { loadFont } from "@remotion/google-fonts/Montserrat";

// Reference uses a Montserrat-like geometric grotesk in ExtraBold/Black (STYLE.md §3). Cyrillic subset is required.
export const { fontFamily: MONTSERRAT } = loadFont("normal", {
  weights: ["700", "800", "900"],
  subsets: ["cyrillic", "latin"],
});
