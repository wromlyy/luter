import React from "react";
import { MONTSERRAT } from "../fonts";
import { theme } from "../theme";

export type TagTone = "yellow" | "white" | "blue" | "luter";

const TONES: Record<TagTone, { bg: string; fg: string; border: string }> = {
  yellow: { bg: theme.yellowText, fg: theme.outline, border: theme.outline },
  white: { bg: theme.white, fg: theme.outline, border: theme.outline },
  blue: { bg: theme.blue, fg: theme.white, border: theme.outline },
  luter: { bg: theme.luterDark, fg: theme.luter, border: theme.luter },
};

/**
 * Name pill placed above a character's head, like «БАТЯ» / «СЫН» in the reference.
 * Anchored by its bottom-centre point (x, bottom).
 */
export const NameTag: React.FC<{
  readonly lines: string[];
  readonly x: number;
  readonly bottom: number;
  readonly tone?: TagTone;
  readonly size?: number;
}> = ({ lines, x, bottom, tone = "yellow", size = 18 }) => {
  const t = TONES[tone];
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: bottom,
        translate: "-50% -100%",
        fontFamily: MONTSERRAT,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.05,
        textAlign: "center",
        whiteSpace: "nowrap",
        color: t.fg,
        background: t.bg,
        border: `3px solid ${t.border}`,
        borderRadius: lines.length > 1 ? 14 : 999,
        padding: lines.length > 1 ? "4px 10px 4px" : "4px 12px 3px",
        boxShadow: `0 3px 0 ${theme.outline}`,
      }}
    >
      {lines.map((l) => (
        <div key={l}>{l}</div>
      ))}
    </div>
  );
};

/** Speech bubble with a tail pointing down (bottom-centre tail at tailX). */
export const SpeechBubble: React.FC<{
  readonly children: React.ReactNode;
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly tailX: number;
  readonly dark?: boolean;
}> = ({ children, left, top, width, tailX, dark }) => {
  const bg = dark ? theme.luterDark : theme.white;
  const border = dark ? theme.luter : theme.outline;
  return (
    <div style={{ position: "absolute", left, top, width }}>
      <div
        style={{
          position: "relative",
          background: bg,
          border: `3px solid ${border}`,
          borderRadius: 16,
          padding: "7px 12px 6px",
          fontFamily: MONTSERRAT,
          fontWeight: 900,
          fontSize: 19,
          lineHeight: 1.1,
          whiteSpace: "nowrap",
          textAlign: "center",
          color: dark ? theme.white : theme.outline,
          boxShadow: `0 4px 0 ${theme.outline}`,
        }}
      >
        {children}
        <svg
          width={26}
          height={18}
          viewBox="0 0 26 18"
          style={{ position: "absolute", left: tailX - left - 13, bottom: -17, overflow: "visible" }}
        >
          <path d="M 0 0 L 26 0 L 8 18 Z" fill={bg} />
          <path d="M 0 1 L 8 18 L 26 1" fill="none" stroke={border} strokeWidth={3} strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
};
