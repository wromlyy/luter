import React from "react";
import { MONTSERRAT } from "../fonts";
import { theme } from "../theme";

/**
 * Outlined headline text as in the reference: Montserrat Black, caps, thick dark stroke outside the glyphs
 * (SVG paint-order) and a hard dark drop shadow.
 */
export const StrokeText: React.FC<{
  readonly text: string;
  readonly x: number;
  readonly y: number; // baseline
  readonly size: number;
  readonly color?: string;
  readonly stroke?: number;
  readonly weight?: number;
  readonly shadow?: number;
  readonly rotate?: number;
  readonly letterSpacing?: number;
}> = ({ text, x, y, size, color = theme.yellowText, stroke = 8, weight = 900, shadow = 5, rotate = 0, letterSpacing = 0 }) => {
  const common = {
    x,
    y,
    fontFamily: MONTSERRAT,
    fontWeight: weight,
    fontSize: size,
    textAnchor: "middle" as const,
    letterSpacing,
    strokeLinejoin: "round" as const,
  };
  return (
    <g transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}>
      {shadow ? (
        <text {...common} y={y + shadow} fill={theme.outline} stroke={theme.outline} strokeWidth={stroke * 2} paintOrder="stroke">
          {text}
        </text>
      ) : null}
      <text {...common} fill={color} stroke={theme.outline} strokeWidth={stroke * 2} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

/** Persistent top badge «КАПИТАНСКАЯ ДОЧКА ЗА МИНУТУ» (the reference shows it on every shot). */
export const TopBadge: React.FC<{ readonly top?: number }> = ({ top = 40 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        fontFamily: MONTSERRAT,
        fontWeight: 800,
        fontSize: 17,
        letterSpacing: 0.3,
        color: theme.white,
        background: "#1C1522",
        border: "2px solid rgba(255,255,255,0.28)",
        borderRadius: 999,
        padding: "6px 16px 5px",
        lineHeight: 1.1,
      }}
    >
      КАПИТАНСКАЯ ДОЧКА <span style={{ color: theme.yellowText }}>ЗА МИНУТУ</span>
    </div>
  </div>
);
