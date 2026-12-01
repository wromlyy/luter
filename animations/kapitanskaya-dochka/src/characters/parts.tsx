import React, { useId } from "react";
import { theme } from "../theme";

/**
 * Shared drawing parts for every character.
 * Coordinate system of each character: viewBox "0 -70 200 510" — x 0..200, feet on y≈436,
 * head centre (100, 108), shoulders at (48,176) / (152,176), hips y≈296.
 * Stroke = theme.stroke in viewBox units, so it scales with the character (as in the reference).
 */

export type MouthType = "closed" | "open" | "wide" | "O" | "smile" | "smirk";
export type EyesType = "open" | "blink" | "angry" | "sad" | "squint" | "happy";
export type BrowsType = "neutral" | "angry" | "up" | "sad" | "raised";
export type LookAt = "center" | "left" | "right" | "up" | "down";

export type CharacterProps = {
  readonly mouth?: MouthType;
  readonly eyes?: EyesType;
  readonly brows?: BrowsType;
  readonly lookAt?: LookAt;
  /** Named pose of the character (each character documents its own poses). */
  readonly pose?: string;
  /** Head rotation in degrees around the neck (100, 165). */
  readonly headTilt?: number;
  readonly scale?: number;
  readonly flip?: boolean;
  readonly style?: React.CSSProperties;
};

export const VB_X = 0;
export const VB_Y = -70;
export const VB_W = 200;
export const VB_H = 510;
export const NECK: [number, number] = [100, 165];
export const SHOULDER_L: [number, number] = [48, 178];
export const SHOULDER_R: [number, number] = [152, 178];

const S = theme.stroke;
const O = theme.outline;

/** Root <svg> of every character; flip mirrors around the centre line. */
export const CharacterSvg: React.FC<{
  readonly scale?: number;
  readonly flip?: boolean;
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
  readonly title: string;
}> = ({ scale = 1, flip, style, children, title }) => (
  <svg
    viewBox={`${VB_X} ${VB_Y} ${VB_W} ${VB_H}`}
    width={VB_W * scale}
    height={VB_H * scale}
    style={{ overflow: "visible", display: "block", ...style }}
    aria-label={title}
  >
    <g
      transform={flip ? `translate(${VB_W} 0) scale(-1 1)` : undefined}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {children}
    </g>
  </svg>
);

/** Filled shape with the standard outline. */
export const P: React.FC<React.SVGProps<SVGPathElement> & { readonly sw?: number }> = ({
  sw = S,
  fill = theme.shirt,
  ...rest
}) => <path fill={fill} stroke={O} strokeWidth={sw} {...rest} />;

/** Head-rotation group: rotate around the neck. */
export const HeadGroup: React.FC<{ readonly tilt?: number; readonly children: React.ReactNode }> = ({
  tilt = 0,
  children,
}) => <g transform={`rotate(${tilt} ${NECK[0]} ${NECK[1]})`}>{children}</g>;

/** Rounded trapezoid torso path. */
export const torsoPath = (
  top: number,
  bottom: number,
  halfTop: number,
  halfBottom: number,
  r = 14,
  cx = 100,
) =>
  `M ${cx - halfTop + r} ${top} L ${cx + halfTop - r} ${top} Q ${cx + halfTop} ${top} ${cx + halfTop} ${top + r}
   L ${cx + halfBottom} ${bottom - r} Q ${cx + halfBottom} ${bottom} ${cx + halfBottom - r} ${bottom}
   L ${cx - halfBottom + r} ${bottom} Q ${cx - halfBottom} ${bottom} ${cx - halfBottom} ${bottom - r}
   L ${cx - halfTop} ${top + r} Q ${cx - halfTop} ${top} ${cx - halfTop + r} ${top} Z`;

const rad = (d: number) => (d * Math.PI) / 180;

/**
 * Straight tube arm (as in the reference) with an optional elbow.
 * Angles in degrees from straight down; positive = away from the body.
 * The whole arm rotates around its shoulder, so animating a1/a2 is the pose system.
 */
export const Arm: React.FC<{
  readonly side: "L" | "R";
  readonly a1?: number;
  readonly a2?: number;
  readonly len1?: number;
  readonly len2?: number;
  readonly sleeve?: string;
  readonly cuff?: string;
  readonly hand?: string | null;
  readonly width?: number;
  readonly shoulder?: [number, number];
  readonly children?: React.ReactNode; // drawn at the hand position (props held in hand)
}> = ({
  side,
  a1 = 8,
  a2,
  len1 = 62,
  len2 = 58,
  sleeve = theme.shirt,
  cuff,
  hand = theme.skin,
  width = 26,
  shoulder,
  children,
}) => {
  const sgn = side === "L" ? -1 : 1;
  const [sx, sy] = shoulder ?? (side === "L" ? SHOULDER_L : SHOULDER_R);
  const ex = sx + sgn * Math.sin(rad(a1)) * len1;
  const ey = sy + Math.cos(rad(a1)) * len1;
  const b = a2 ?? a1;
  const hx = ex + sgn * Math.sin(rad(b)) * len2;
  const hy = ey + Math.cos(rad(b)) * len2;
  // cuff sits just before the hand
  const cx0 = ex + sgn * Math.sin(rad(b)) * (len2 - 14);
  const cy0 = ey + Math.cos(rad(b)) * (len2 - 14);
  const d = `M ${sx} ${sy} L ${ex} ${ey} L ${hx} ${hy}`;
  return (
    <g>
      <path d={d} fill="none" stroke={O} strokeWidth={width + S * 2} />
      <path d={d} fill="none" stroke={sleeve} strokeWidth={width} />
      {cuff ? (
        <>
          <path d={`M ${cx0} ${cy0} L ${hx} ${hy}`} fill="none" stroke={O} strokeWidth={width + S * 2} />
          <path d={`M ${cx0} ${cy0} L ${hx} ${hy}`} fill="none" stroke={cuff} strokeWidth={width} />
        </>
      ) : null}
      {hand ? <circle cx={hx} cy={hy} r={14} fill={hand} stroke={O} strokeWidth={S} /> : null}
      {children ? <g transform={`translate(${hx} ${hy})`}>{children}</g> : null}
    </g>
  );
};

/** Head ellipse with ears. */
export const HeadShape: React.FC<{
  readonly skin?: string;
  readonly rx?: number;
  readonly ry?: number;
  readonly cy?: number;
  readonly ears?: boolean;
}> = ({ skin = theme.skin, rx = 60, ry = 57, cy = 108, ears = true }) => (
  <g>
    {ears ? (
      <>
        <ellipse cx={100 - rx + 2} cy={cy + 8} rx={10} ry={13} fill={skin} stroke={O} strokeWidth={S} />
        <ellipse cx={100 + rx - 2} cy={cy + 8} rx={10} ry={13} fill={skin} stroke={O} strokeWidth={S} />
      </>
    ) : null}
    <ellipse cx={100} cy={cy} rx={rx} ry={ry} fill={skin} stroke={O} strokeWidth={S} />
  </g>
);

const LOOK: Record<LookAt, [number, number]> = {
  center: [0, 0],
  left: [-5, 0],
  right: [5, 0],
  up: [0, -5],
  down: [0, 4],
};

/** One eye: big white circle with a thick ring and a black pupil ("goggle" eyes of the reference). */
const Eye: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly type: EyesType;
  readonly inner: 1 | -1; // direction to the nose
  readonly look: LookAt;
  readonly lid: string;
  readonly r: number;
}> = ({ cx, cy, type, inner, look, lid, r }) => {
  const id = useId().replace(/:/g, "");
  if (type === "blink") {
    return <path d={`M ${cx - r + 2} ${cy} Q ${cx} ${cy + 8} ${cx + r - 2} ${cy}`} fill="none" stroke={O} strokeWidth={S} />;
  }
  if (type === "happy") {
    return <path d={`M ${cx - r + 2} ${cy + 4} Q ${cx} ${cy - 11} ${cx + r - 2} ${cy + 4}`} fill="none" stroke={O} strokeWidth={S} />;
  }
  const [lx, ly] = LOOK[look];
  // lid polygons (clipped to the eye)
  let lidPath: string | null = null;
  let lidLine: string | null = null;
  if (type === "angry") {
    const yo = cy - r * 0.75; // outer end high
    const yi = cy - r * 0.05; // inner end low
    const xo = cx - inner * (r + 2);
    const xi = cx + inner * (r + 2);
    lidPath = `M ${xo} ${cy - r - 4} L ${xi} ${cy - r - 4} L ${xi} ${yi} L ${xo} ${yo} Z`;
    lidLine = `M ${xo} ${yo} L ${xi} ${yi}`;
  } else if (type === "sad") {
    const yo = cy - r * 0.1;
    const yi = cy - r * 0.8;
    const xo = cx - inner * (r + 2);
    const xi = cx + inner * (r + 2);
    lidPath = `M ${xo} ${cy - r - 4} L ${xi} ${cy - r - 4} L ${xi} ${yi} L ${xo} ${yo} Z`;
    lidLine = `M ${xo} ${yo} L ${xi} ${yi}`;
  } else if (type === "squint") {
    lidPath = `M ${cx - r - 2} ${cy - r - 4} L ${cx + r + 2} ${cy - r - 4} L ${cx + r + 2} ${cy - 1} L ${cx - r - 2} ${cy - 1} Z`;
    lidLine = `M ${cx - r - 2} ${cy - 1} L ${cx + r + 2} ${cy - 1}`;
  }
  const pupilY = type === "squint" ? cy + 5 : cy + ly;
  return (
    <g>
      <defs>
        <clipPath id={`eye${id}`}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={theme.eyeWhite} />
      <circle cx={cx + lx} cy={pupilY} r={r * 0.42} fill={O} clipPath={`url(#eye${id})`} />
      {lidPath ? (
        <g clipPath={`url(#eye${id})`}>
          <path d={lidPath} fill={lid} />
          <path d={lidLine ?? ""} fill="none" stroke={O} strokeWidth={S * 0.9} />
        </g>
      ) : null}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={O} strokeWidth={S} />
    </g>
  );
};

export const Eyes: React.FC<{
  readonly type?: EyesType;
  readonly look?: LookAt;
  readonly cy?: number;
  readonly gap?: number;
  readonly lid?: string;
  readonly r?: number;
}> = ({ type = "open", look = "center", cy = 104, gap = 24, lid = theme.skin, r = 15 }) => (
  <g>
    <Eye cx={100 - gap} cy={cy} type={type} inner={1} look={look} lid={lid} r={r} />
    <Eye cx={100 + gap} cy={cy} type={type} inner={-1} look={look} lid={lid} r={r} />
  </g>
);

/** Thick rounded brows: the main emotion carrier in the reference. */
export const Brows: React.FC<{
  readonly type?: BrowsType;
  readonly cy?: number;
  readonly gap?: number;
  readonly color?: string;
  readonly w?: number;
  readonly len?: number;
}> = ({ type = "neutral", cy = 78, gap = 24, color = O, w = 8, len = 14 }) => {
  const brow = (side: -1 | 1, kind: BrowsType) => {
    const cx = 100 + side * gap;
    const outer = cx + side * len;
    const inner = cx - side * len;
    let yo = cy;
    let yi = cy;
    let bend = -4;
    if (kind === "angry") {
      yo = cy - 7;
      yi = cy + 6;
      bend = 0;
    } else if (kind === "up") {
      yo = cy - 8;
      yi = cy - 8;
      bend = -6;
    } else if (kind === "sad") {
      yo = cy + 4;
      yi = cy - 6;
      bend = -1;
    }
    return (
      <path
        d={`M ${outer} ${yo} Q ${cx} ${Math.min(yo, yi) + bend} ${inner} ${yi}`}
        fill="none"
        stroke={color}
        strokeWidth={w}
      />
    );
  };
  if (type === "raised") {
    return (
      <g>
        {brow(-1, "angry")}
        {brow(1, "up")}
      </g>
    );
  }
  return (
    <g>
      {brow(-1, type)}
      {brow(1, type)}
    </g>
  );
};

export const Nose: React.FC<{ readonly fill?: string; readonly cy?: number; readonly big?: boolean }> = ({
  fill = theme.skinShade,
  cy = 124,
  big,
}) => <ellipse cx={100} cy={cy} rx={big ? 12 : 9} ry={big ? 9 : 7} fill={fill} stroke={O} strokeWidth={S * 0.8} />;

export const Cheeks: React.FC<{ readonly cy?: number; readonly gap?: number }> = ({ cy = 130, gap = 38 }) => (
  <g>
    <ellipse cx={100 - gap} cy={cy} rx={11} ry={7} fill={theme.cheek} opacity={0.85} />
    <ellipse cx={100 + gap} cy={cy} rx={11} ry={7} fill={theme.cheek} opacity={0.85} />
  </g>
);

const MOUTH_DARK = "#4A1B22";
const TONGUE = "#E0525E";

export const Mouth: React.FC<{ readonly type?: MouthType; readonly cy?: number; readonly cx?: number }> = ({
  type = "closed",
  cy = 146,
  cx = 100,
}) => {
  switch (type) {
    case "closed":
      return <path d={`M ${cx - 11} ${cy} Q ${cx} ${cy + 4} ${cx + 11} ${cy}`} fill="none" stroke={O} strokeWidth={S * 0.9} />;
    case "smile":
      return <path d={`M ${cx - 15} ${cy - 3} Q ${cx} ${cy + 12} ${cx + 15} ${cy - 3}`} fill="none" stroke={O} strokeWidth={S * 0.9} />;
    case "smirk":
      return <path d={`M ${cx - 12} ${cy + 2} Q ${cx + 4} ${cy + 5} ${cx + 15} ${cy - 6}`} fill="none" stroke={O} strokeWidth={S * 0.9} />;
    case "O":
      return <ellipse cx={cx} cy={cy + 2} rx={8} ry={10} fill={MOUTH_DARK} stroke={O} strokeWidth={S * 0.9} />;
    case "open":
      return (
        <g>
          <path
            d={`M ${cx - 15} ${cy - 5} Q ${cx} ${cy - 2} ${cx + 15} ${cy - 5} Q ${cx + 13} ${cy + 15} ${cx} ${cy + 15} Q ${cx - 13} ${cy + 15} ${cx - 15} ${cy - 5} Z`}
            fill={MOUTH_DARK}
            stroke={O}
            strokeWidth={S * 0.9}
          />
          <ellipse cx={cx} cy={cy + 10} rx={7} ry={3.5} fill={TONGUE} />
        </g>
      );
    case "wide":
      // yelling mouth from the reference ("Слышу!", 51.8 s): big dark rounded rectangle + red tongue
      return (
        <g>
          <rect x={cx - 19} y={cy - 10} width={38} height={32} rx={9} fill={MOUTH_DARK} stroke={O} strokeWidth={S} />
          <ellipse cx={cx} cy={cy + 14} rx={11} ry={6} fill={TONGUE} />
        </g>
      );
    default:
      return null;
  }
};

/** Tall riding boot (18th-century officers). */
export const Boot: React.FC<{ readonly x: number; readonly top?: number; readonly color?: string; readonly dir?: 1 | -1 }> = ({
  x,
  top = 352,
  color = theme.hairBlack,
  dir = 1,
}) => (
  <P
    fill={color}
    d={`M ${x - 17} ${top} L ${x + 17} ${top} L ${x + 17} ${416} Q ${x + 17 + dir * 16} ${418} ${x + dir * 22} ${436} L ${x - dir * 18} ${436} Q ${x - 19} ${436} ${x - 18} ${426} Z`}
  />
);

/** Simple straight leg (breeches). */
export const Leg: React.FC<{ readonly x: number; readonly top?: number; readonly bottom?: number; readonly color: string; readonly w?: number }> = ({
  x,
  top = 286,
  bottom = 370,
  color,
  w = 36,
}) => <P fill={color} d={`M ${x - w / 2} ${top} L ${x + w / 2} ${top} L ${x + w / 2} ${bottom} L ${x - w / 2} ${bottom} Z`} />;

/** Military tricorne with gold trim. */
export const Tricorne: React.FC<{ readonly color?: string; readonly trim?: string; readonly y?: number }> = ({
  color = theme.hairBlack,
  trim = theme.gold,
  y = 0,
}) => (
  <g transform={`translate(0 ${y})`}>
    <P
      fill={color}
      d="M 28 66 Q 40 30 100 22 Q 160 30 172 66 Q 140 52 100 58 Q 60 52 28 66 Z"
    />
    <path d="M 36 60 Q 64 48 100 52 Q 136 48 164 60" fill="none" stroke={trim} strokeWidth={4} />
    <circle cx={100} cy={40} r={7} fill={theme.red} stroke={theme.outline} strokeWidth={3} />
  </g>
);

/** Gold buttons column. */
export const Buttons: React.FC<{ readonly x?: number; readonly ys: number[]; readonly r?: number; readonly color?: string }> = ({
  x = 100,
  ys,
  r = 4.5,
  color = theme.gold,
}) => (
  <g>
    {ys.map((y) => (
      <circle key={y} cx={x} cy={y} r={r} fill={color} stroke={O} strokeWidth={2.2} />
    ))}
  </g>
);
