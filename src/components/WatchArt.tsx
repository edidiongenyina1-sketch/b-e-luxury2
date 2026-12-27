import type { ReactNode } from "react";
import type { Metal, WatchArtConfig } from "@/lib/watches";

/**
 * Procedurally drawn watch illustration.
 * Stands in for product photography during the frontend phase; swap for
 * real images later without changing any page layout.
 */

const METALS: Record<Metal, string[]> = {
  steel: ["#fbfbfc", "#a7adb5", "#eef0f2", "#70767e", "#d7dade"],
  "white-gold": ["#ffffff", "#b9bec6", "#f3f4f6", "#7f858e", "#e2e5e9"],
  platinum: ["#ffffff", "#bcc2cb", "#f5f6f8", "#838a94", "#e5e8ec"],
  "yellow-gold": ["#fff3c9", "#d2a443", "#f8de92", "#8c6520", "#e8c26a"],
  "rose-gold": ["#ffe1d2", "#c8876a", "#f5c7ae", "#7e4a36", "#e2a688"],
  titanium: ["#d6d6d6", "#7b7d80", "#bfc0c2", "#4e5054", "#a5a7aa"],
};

function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(hex: string, target: string, amount: number) {
  const a = hexToRgb(hex);
  const b = hexToRgb(target);
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * amount));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}
function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

const CX = 150;
const CY = 210;
const rad = (deg: number) => ((deg - 90) * Math.PI) / 180;
const r2 = (n: number) => Math.round(n * 100) / 100;
const cos = (a: number) => Math.round(Math.cos(a) * 1e6) / 1e6;
const sin = (a: number) => Math.round(Math.sin(a) * 1e6) / 1e6;
const px = (r: number, deg: number) => r2(CX + r * cos(rad(deg)));
const py = (r: number, deg: number) => r2(CY + r * sin(rad(deg)));

function polygon(r: number, sides: number, offset: number) {
  return Array.from({ length: sides }, (_, i) => {
    const a = offset + (360 / sides) * i;
    return `${px(r, a).toFixed(2)},${py(r, a).toFixed(2)}`;
  }).join(" ");
}

function tonneau(w: number, wt: number, h: number) {
  return `M ${CX - wt} ${CY - h}
    Q ${CX} ${CY - h - 14} ${CX + wt} ${CY - h}
    C ${CX + w + 10} ${CY - h * 0.55} ${CX + w + 10} ${CY + h * 0.55} ${CX + wt} ${CY + h}
    Q ${CX} ${CY + h + 14} ${CX - wt} ${CY + h}
    C ${CX - w - 10} ${CY + h * 0.55} ${CX - w - 10} ${CY - h * 0.55} ${CX - wt} ${CY - h} Z`;
}

function roundedRect(half: number, r: number, key?: string, fill?: string, extra?: object) {
  return (
    <rect
      key={key}
      x={CX - half}
      y={CY - half}
      width={half * 2}
      height={half * 2}
      rx={r}
      fill={fill}
      {...extra}
    />
  );
}

const ROMAN = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

export interface WatchArtProps {
  config: WatchArtConfig;
  uid: string;
  view?: "front" | "back";
  time?: { h: number; m: number; s: number };
  className?: string;
  title?: string;
  shadow?: boolean;
}

export default function WatchArt({
  config: c,
  uid,
  view = "front",
  time = { h: 10, m: 9, s: 36 },
  className,
  title,
  shadow = true,
}: WatchArtProps) {
  const id = (s: string) => `${uid}-${s}`;
  const url = (s: string) => `url(#${id(s)})`;
  const m = METALS[c.metal];
  const lightDial = luminance(c.dial) > 0.55;
  const ink = lightDial ? "#1a1a1c" : "#f1efe8";
  const hand = c.handColor ?? m[0];
  const accent = c.accent ?? hand;
  const comps = c.complications ?? [];

  // Geometry per case shape
  const geo = {
    round: { caseR: 92, dialR: c.bezel === "smooth" || c.bezel === "fluted" ? 80 : 70, lugW: 112 },
    octagon: { caseR: 94, dialR: 64, lugW: 132 },
    cushion: { caseR: 94, dialR: 66, lugW: 134 },
    square: { caseR: 88, dialR: 62, lugW: 120 },
    tonneau: { caseR: 104, dialR: 70, lugW: 124 },
  }[c.shape];

  const idxR = geo.dialR - 9;
  const idxRy = c.shape === "tonneau" ? idxR + 12 : idxR;
  const ip = (r: number, a: number, ry = r) => [r2(CX + r * cos(rad(a))), r2(CY + ry * sin(rad(a)))];

  const hourA = ((time.h % 12) + time.m / 60) * 30;
  const minA = (time.m + time.s / 60) * 6;
  const secA = time.s * 6;
  const gmtA = (((time.h + 5) % 24) + time.m / 60) * 15;

  // ---------- Shapes ----------
  const caseShape = (fill: string, extra: object = {}) => {
    switch (c.shape) {
      case "round":
        return <circle cx={CX} cy={CY} r={geo.caseR} fill={fill} {...extra} />;
      case "octagon":
      case "cushion":
        return roundedRect(geo.caseR, c.shape === "octagon" ? 30 : 44, undefined, fill, extra);
      case "square":
        return roundedRect(geo.caseR, 22, undefined, fill, extra);
      case "tonneau":
        return <path d={tonneau(90, 72, 104)} fill={fill} {...extra} />;
    }
  };

  const dialShape = (fill: string, extra: object = {}) => {
    switch (c.shape) {
      case "round":
        return <circle cx={CX} cy={CY} r={geo.dialR} fill={fill} {...extra} />;
      case "octagon":
        return (
          <polygon
            points={polygon(geo.dialR + 4, 8, 22.5)}
            fill={fill}
            stroke={fill}
            strokeWidth={8}
            strokeLinejoin="round"
            {...extra}
          />
        );
      case "cushion":
        return roundedRect(geo.dialR, 34, undefined, fill, extra);
      case "square":
        return roundedRect(geo.dialR, 6, undefined, fill, extra);
      case "tonneau":
        return <path d={tonneau(66, 52, 82)} fill={fill} {...extra} />;
    }
  };

  // ---------- Strap ----------
  const strapW = geo.lugW - 18;
  const strapTop = (
    <path
      d={`M ${CX - strapW / 2} ${CY - 60} L ${CX - strapW / 2 + 8} 0 L ${CX + strapW / 2 - 8} 0 L ${CX + strapW / 2} ${CY - 60} Z`}
    />
  );
  const strapBottom = (
    <path
      d={`M ${CX - strapW / 2} ${CY + 60} L ${CX - strapW / 2 + 8} 420 L ${CX + strapW / 2 - 8} 420 L ${CX + strapW / 2} ${CY + 60} Z`}
    />
  );

  const strapDetails: ReactNode[] = [];
  const isMetalStrap = c.strap === "oyster" || c.strap === "jubilee" || c.strap === "integrated";
  if (isMetalStrap) {
    const step = c.strap === "jubilee" ? 11 : c.strap === "integrated" ? 13 : 16;
    for (let y = 0; y < 420; y += step) {
      if (y > CY - 100 && y < CY + 100) continue;
      strapDetails.push(
        <line key={`l${y}`} x1={0} x2={300} y1={y} y2={y} stroke="#000" strokeOpacity={0.35} strokeWidth={1.2} />,
      );
      if (c.strap === "jubilee") {
        for (const x of [-14, 0, 14]) {
          strapDetails.push(
            <rect key={`j${y}${x}`} x={CX + x - 5} y={y + 2} width={10} height={step - 4} rx={3} fill={url("metalV")} />,
          );
        }
      }
      if (c.strap === "integrated") {
        strapDetails.push(
          <rect key={`h${y}`} x={CX - 9} y={y + 2} width={18} height={step - 4} rx={2} fill={url("metalV")} />,
        );
      }
    }
    if (c.strap === "oyster") {
      strapDetails.push(
        <rect key="center" x={CX - strapW / 6} y={0} width={strapW / 3} height={420} fill={url("metalV")} opacity={0.9} />,
      );
    }
    const sideX = c.strap === "oyster" ? [CX - strapW / 6, CX + strapW / 6] : [CX - 22, CX + 22];
    for (const x of sideX) {
      strapDetails.push(<line key={`v${x}`} x1={x} x2={x} y1={0} y2={420} stroke="#000" strokeOpacity={0.3} />);
    }
  } else if (c.strap === "leather") {
    strapDetails.push(
      <rect
        key="stitch"
        x={CX - strapW / 2 + 7}
        y={-10}
        width={strapW - 14}
        height={440}
        fill="none"
        stroke="#d8c3a0"
        strokeOpacity={0.45}
        strokeDasharray="4 4"
      />,
    );
  } else {
    for (let y = 8; y < 420; y += 18) {
      if (y > CY - 100 && y < CY + 100) continue;
      strapDetails.push(
        <rect key={`r${y}`} x={CX - strapW / 2 + 14} y={y} width={strapW - 28} height={6} rx={3} fill="#000" opacity={0.35} />,
      );
    }
  }

  const strapFill = isMetalStrap ? url("metalH") : (c.strapColor ?? "#1a1a1a");

  // ---------- Bezel ----------
  const bezel: ReactNode[] = [];
  if (c.shape === "round") {
    const outer = geo.caseR - 4;
    if (c.bezel === "fluted") {
      bezel.push(<circle key="b" cx={CX} cy={CY} r={outer} fill={url("metalR")} />);
      for (let i = 0; i < 72; i++) {
        const a = i * 5;
        bezel.push(
          <line
            key={`f${i}`}
            x1={px(geo.dialR + 1, a)}
            y1={py(geo.dialR + 1, a)}
            x2={px(outer, a)}
            y2={py(outer, a)}
            stroke={i % 2 ? m[3] : m[0]}
            strokeWidth={2.4}
            strokeOpacity={0.75}
          />,
        );
      }
    } else if (c.bezel === "smooth") {
      bezel.push(<circle key="b" cx={CX} cy={CY} r={outer} fill={url("metalR")} />);
      bezel.push(<circle key="b2" cx={CX} cy={CY} r={geo.dialR + 3} fill="none" stroke={m[3]} strokeWidth={1.5} />);
    } else {
      const [top, bottom] = c.bezelColors ?? ["#111", "#111"];
      bezel.push(<circle key="edge" cx={CX} cy={CY} r={outer} fill={url("metalR")} />);
      bezel.push(
        <path
          key="top"
          d={`M ${CX - outer + 6} ${CY} A ${outer - 6} ${outer - 6} 0 0 1 ${CX + outer - 6} ${CY} Z`}
          fill={top}
        />,
        <path
          key="bot"
          d={`M ${CX - outer + 6} ${CY} A ${outer - 6} ${outer - 6} 0 0 0 ${CX + outer - 6} ${CY} Z`}
          fill={bottom}
        />,
      );
      bezel.push(<circle key="sheen" cx={CX} cy={CY} r={outer - 6} fill={url("ceramic")} />);
      const ticks = c.bezel === "tachymeter" ? 48 : 60;
      for (let i = 0; i < ticks; i++) {
        const a = (360 / ticks) * i;
        const major = c.bezel === "tachymeter" ? i % 4 === 0 : i % 5 === 0;
        if (c.bezel !== "tachymeter" && i % 5 === 0 && i !== 0) {
          // numerals 10..50 on dive / gmt bezels
          if (i % 10 === 0) {
            const label = c.bezel === "gmt" ? String((i / 60) * 24) : String(i);
            bezel.push(
              <text
                key={`n${i}`}
                x={px(outer - 13, a)}
                y={py(outer - 13, a)}
                fill={m[0]}
                fontSize={9}
                fontFamily="Arial, sans-serif"
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="central"
                transform={`rotate(${a} ${px(outer - 13, a)} ${py(outer - 13, a)})`}
              >
                {label}
              </text>,
            );
            continue;
          }
        }
        if (i === 0 && c.bezel !== "tachymeter") continue;
        bezel.push(
          <line
            key={`t${i}`}
            x1={px(outer - 7, a)}
            y1={py(outer - 7, a)}
            x2={px(outer - (major ? 16 : 11), a)}
            y2={py(outer - (major ? 16 : 11), a)}
            stroke={m[0]}
            strokeWidth={major ? 2 : 1}
            strokeOpacity={0.9}
          />,
        );
      }
      if (c.bezel !== "tachymeter") {
        bezel.push(
          <polygon
            key="tri"
            points={`${CX},${CY - outer + 22} ${CX - 7},${CY - outer + 9} ${CX + 7},${CY - outer + 9}`}
            fill="#f2efe4"
            stroke={m[2]}
            strokeWidth={1}
          />,
        );
      } else {
        bezel.push(
          <text
            key="tachy"
            x={CX}
            y={CY - outer + 22}
            fill={m[0]}
            fontSize={6}
            letterSpacing={2}
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            TACHYMETRE
          </text>,
        );
      }
    }
  } else if (c.shape === "octagon") {
    bezel.push(
      <polygon
        key="oct"
        points={polygon(84, 8, 22.5)}
        fill={url("metalR")}
        stroke={url("metalR")}
        strokeWidth={10}
        strokeLinejoin="round"
      />,
    );
  } else if (c.shape === "cushion") {
    bezel.push(roundedRect(82, 48, "cush", url("metalR")));
  } else if (c.shape === "square") {
    bezel.push(roundedRect(80, 18, "sq", url("metalR")));
  } else if (c.shape === "tonneau") {
    bezel.push(<path key="ton" d={tonneau(80, 64, 94)} fill={url("metalR")} />);
  }

  // Screws for octagon / square / tonneau
  if (c.bezel === "screwed") {
    const pts: [number, number][] =
      c.shape === "octagon"
        ? Array.from({ length: 8 }, (_, i) => [px(78, 22.5 + i * 45), py(78, 22.5 + i * 45)])
        : c.shape === "square"
          ? [
              [-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0],
            ].map(([x, y]) => [CX + x * 71, CY + y * 71])
          : Array.from({ length: 8 }, (_, i) => {
              const a = 22.5 + i * 45;
              return [CX + 74 * cos(rad(a)), CY + 86 * sin(rad(a))];
            });
    pts.forEach(([x, y], i) => {
      bezel.push(
        <g key={`s${i}`}>
          <circle cx={x} cy={y} r={5} fill={url("metalR")} stroke={m[3]} strokeWidth={1} />
          <line x1={x - 3.5} y1={y} x2={x + 3.5} y2={y} stroke={m[3]} strokeWidth={1.4} transform={`rotate(${i * 37} ${x} ${y})`} />
        </g>,
      );
    });
  }

  // ---------- Dial furniture ----------
  const dialBits: ReactNode[] = [];
  const isSkeleton = comps.includes("skeleton");

  if (c.dialPattern === "sunburst") {
    for (let i = 0; i < 120; i++) {
      const a = i * 3;
      dialBits.push(
        <line
          key={`sb${i}`}
          x1={CX}
          y1={CY}
          x2={px(geo.dialR + 10, a)}
          y2={py(geo.dialR + 10, a)}
          stroke="#fff"
          strokeOpacity={i % 2 ? 0.05 : 0.015}
          strokeWidth={2.2}
        />,
      );
    }
  }
  if (c.dialPattern === "tapisserie") {
    dialBits.push(<rect key="tap" x={0} y={0} width={300} height={420} fill={url("tapisserie")} />);
  }
  if (c.dialPattern === "stripes") {
    dialBits.push(<rect key="str" x={0} y={0} width={300} height={420} fill={url("stripes")} />);
  }

  if (isSkeleton) {
    // Visible movement: bridges, gear trains and jewels
    const gears: [number, number, number][] = [
      [CX - 22, CY - 38, 20],
      [CX + 26, CY - 20, 15],
      [CX - 8, CY + 30, 24],
      [CX + 30, CY + 44, 12],
      [CX - 36, CY + 2, 10],
    ];
    gears.forEach(([x, y, r], i) => {
      dialBits.push(
        <g key={`g${i}`}>
          <circle cx={x} cy={y} r={r} fill="none" stroke={m[1]} strokeWidth={4} strokeDasharray="2 1.6" />
          <circle cx={x} cy={y} r={r - 4} fill="none" stroke={m[2]} strokeWidth={1} strokeOpacity={0.6} />
          {[0, 60, 120].map((a) => (
            <line
              key={a}
              x1={x - (r - 4) * cos((a * Math.PI) / 180)}
              y1={y - (r - 4) * sin((a * Math.PI) / 180)}
              x2={x + (r - 4) * cos((a * Math.PI) / 180)}
              y2={y + (r - 4) * sin((a * Math.PI) / 180)}
              stroke={m[2]}
              strokeOpacity={0.6}
              strokeWidth={1.2}
            />
          ))}
          <circle cx={x} cy={y} r={2.4} fill="#b0122a" />
        </g>,
      );
    });
    dialBits.push(
      <path
        key="bridge1"
        d={`M ${CX - 60} ${CY - 70} L ${CX + 50} ${CY + 70}`}
        stroke={url("metalV")}
        strokeWidth={9}
        strokeLinecap="round"
      />,
      <path
        key="bridge2"
        d={`M ${CX + 58} ${CY - 66} L ${CX - 48} ${CY + 72}`}
        stroke={url("metalV")}
        strokeWidth={9}
        strokeLinecap="round"
      />,
      <circle key="bridgeHub" cx={CX} cy={CY} r={14} fill={url("metalR")} />,
    );
  }

  // Minute track for Roman dials
  if (c.indices === "roman") {
    dialBits.push(
      roundedRect(geo.dialR - 4, 4, "rail1", "none", { stroke: ink, strokeOpacity: 0.5, strokeWidth: 0.8 }),
      roundedRect(geo.dialR - 9, 3, "rail2", "none", { stroke: ink, strokeOpacity: 0.5, strokeWidth: 0.8 }),
    );
  }

  for (let i = 0; i < 12; i++) {
    const a = i * 30;
    const skipForComp =
      (comps.includes("date") && i === 3) ||
      (comps.includes("chrono") && (i === 3 || i === 6 || i === 9)) ||
      (comps.includes("small-seconds") && i === 6);
    if (c.indices === "roman") {
      const [x, y] = ip(geo.dialR - 24, a);
      dialBits.push(
        <text
          key={`rn${i}`}
          x={x}
          y={y}
          fill={ink}
          fontSize={i % 3 === 0 ? 14 : 11}
          fontFamily="Times New Roman, serif"
          textAnchor="middle"
          dominantBaseline="central"
          transform={`rotate(${a} ${x} ${y})`}
        >
          {ROMAN[i]}
        </text>,
      );
      continue;
    }
    if (skipForComp) continue;
    const [x, y] = ip(idxR, a, idxRy);
    if (c.indices === "dot" && i % 3 !== 0) {
      dialBits.push(
        <circle key={`d${i}`} cx={x} cy={y} r={4.8} fill="#f3f0e4" stroke={m[1]} strokeWidth={1.2} />,
      );
    } else if (c.indices === "dot" && i === 0) {
      dialBits.push(
        <polygon
          key="d12"
          points={`${CX},${CY - idxR + 8} ${CX - 8},${CY - idxR - 5} ${CX + 8},${CY - idxR - 5}`}
          fill="#f3f0e4"
          stroke={m[1]}
          strokeWidth={1.2}
        />,
      );
    } else {
      const len = c.indices === "dot" ? 14 : i === 0 ? 14 : 11;
      const w = c.indices === "dot" ? 5 : 4;
      const pair = i === 0 && c.indices === "baton" ? [-3.5, 3.5] : [0];
      pair.forEach((off) =>
        dialBits.push(
          <rect
            key={`b${i}${off}`}
            x={x - w / 2 + off}
            y={y - len / 2}
            width={w}
            height={len}
            rx={1}
            fill={c.indices === "dot" ? "#f3f0e4" : url("metalV")}
            stroke={lightDial ? "#6b6250" : m[1]}
            strokeWidth={0.6}
            transform={`rotate(${a} ${x} ${y})`}
          />,
        ),
      );
    }
  }

  // Minute ticks (fine) for non-roman, non-skeleton dials
  if (c.indices !== "roman" && !isSkeleton) {
    for (let i = 0; i < 60; i++) {
      if (i % 5 === 0) continue;
      const a = i * 6;
      const [x1, y1] = ip(geo.dialR - 2, a, idxRy + 7);
      const [x2, y2] = ip(geo.dialR - 5, a, idxRy + 4);
      dialBits.push(
        <line key={`mt${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink} strokeOpacity={0.45} strokeWidth={0.8} />,
      );
    }
  }

  // Subdials
  const subdial = (x: number, y: number, r: number, key: string, handA: number) => (
    <g key={key}>
      <circle cx={x} cy={y} r={r} fill={c.subdial ?? mix(c.dial, "#000000", 0.15)} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={m[1]} strokeWidth={1.2} />
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1={x + (r - 2) * cos(rad(i * 30))}
          y1={y + (r - 2) * sin(rad(i * 30))}
          x2={x + (r - 5) * cos(rad(i * 30))}
          y2={y + (r - 5) * sin(rad(i * 30))}
          stroke={luminance(c.subdial ?? c.dial) > 0.55 ? "#222" : "#eee"}
          strokeOpacity={0.7}
          strokeWidth={0.8}
        />
      ))}
      <line
        x1={x}
        y1={y}
        x2={x + (r - 3) * cos(rad(handA))}
        y2={y + (r - 3) * sin(rad(handA))}
        stroke={hand}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      <circle cx={x} cy={y} r={1.8} fill={hand} />
    </g>
  );
  if (comps.includes("chrono")) {
    const off = geo.dialR * 0.45;
    const r = geo.dialR * 0.24;
    dialBits.push(
      subdial(CX + off, CY, r, "sub3", 120),
      subdial(CX, CY + off, r, "sub6", 210),
      subdial(CX - off, CY, r, "sub9", secA),
    );
  }
  if (comps.includes("small-seconds")) {
    dialBits.push(subdial(CX, CY + geo.dialR * 0.48, geo.dialR * 0.26, "ss", secA));
    // Outsize date (Lange-style)
    dialBits.push(
      <g key="bigdate">
        <rect x={CX + 14} y={CY - 46} width={18} height={20} fill="#fbfaf6" stroke={hand} strokeWidth={1.4} />
        <rect x={CX + 34} y={CY - 46} width={18} height={20} fill="#fbfaf6" stroke={hand} strokeWidth={1.4} />
        <text x={CX + 23} y={CY - 31} fontSize={14} textAnchor="middle" fill="#111" fontFamily="Arial">1</text>
        <text x={CX + 43} y={CY - 31} fontSize={14} textAnchor="middle" fill="#111" fontFamily="Arial">4</text>
      </g>,
    );
  }
  if (comps.includes("date") && !comps.includes("chrono")) {
    const [x, y] = ip(idxR - 4, 90);
    dialBits.push(
      <g key="date">
        <rect x={x - 11} y={y - 8} width={22} height={16} rx={1.5} fill="#fbfaf6" stroke={url("metalV")} strokeWidth={2} />
        <text x={x} y={y + 0.5} fontSize={10} textAnchor="middle" dominantBaseline="central" fill="#111" fontFamily="Arial" fontWeight={700}>
          14
        </text>
      </g>,
    );
  }

  // ---------- Hands ----------
  const handPoly = (len: number, w: number, tail: number) =>
    `${CX},${CY + tail} ${CX - w},${CY} ${CX},${CY - len} ${CX + w},${CY}`;
  const hands = (
    <g filter={url("handShadow")}>
      {comps.includes("gmt") && (
        <g transform={`rotate(${gmtA} ${CX} ${CY})`}>
          <line x1={CX} y1={CY} x2={CX} y2={CY - idxR + 6} stroke={accent} strokeWidth={1.8} />
          <polygon points={`${CX},${CY - idxR - 4} ${CX - 6},${CY - idxR + 8} ${CX + 6},${CY - idxR + 8}`} fill={accent} />
        </g>
      )}
      <polygon
        points={handPoly(idxR * 0.58, 4.8, 10)}
        fill={hand}
        stroke={mix(hand.startsWith("#") ? hand : "#cccccc", "#000000", 0.4)}
        strokeWidth={0.6}
        transform={`rotate(${hourA} ${CX} ${CY})`}
      />
      <polygon
        points={handPoly(idxR * 0.92, 3.6, 12)}
        fill={hand}
        stroke={mix(hand.startsWith("#") ? hand : "#cccccc", "#000000", 0.4)}
        strokeWidth={0.6}
        transform={`rotate(${minA} ${CX} ${CY})`}
      />
      {!comps.includes("small-seconds") && (
        <g transform={`rotate(${secA} ${CX} ${CY})`}>
          <line x1={CX} y1={CY + 16} x2={CX} y2={CY - idxR + 2} stroke={accent} strokeWidth={1.1} />
          <circle cx={CX} cy={CY + 14} r={2.6} fill={accent} />
        </g>
      )}
      <circle cx={CX} cy={CY} r={3.6} fill={accent} stroke={m[3]} strokeWidth={0.6} />
    </g>
  );

  // ---------- Caseback (display back with movement) ----------
  const back = (
    <g>
      <circle cx={CX} cy={CY} r={geo.dialR + 6} fill={url("metalR")} />
      <circle cx={CX} cy={CY} r={geo.dialR - 4} fill={c.metal === "rose-gold" ? "#d8d1bd" : "#c9ccd1"} />
      <rect x={0} y={0} width={300} height={420} fill={url("cotes")} clipPath={url("backClip")} />
      {[
        [CX - 26, CY - 18, 16],
        [CX + 22, CY + 26, 12],
        [CX + 30, CY - 30, 9],
      ].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="none" stroke="#b08a3e" strokeWidth={3.5} strokeDasharray="1.8 1.4" />
          <circle cx={x} cy={y} r={2.2} fill="#a3132c" />
        </g>
      ))}
      {/* balance wheel */}
      <circle cx={CX - 22} cy={CY + 32} r={18} fill="none" stroke="#c9a45c" strokeWidth={2.5} />
      <circle cx={CX - 22} cy={CY + 32} r={6} fill="none" stroke="#9aa0a8" strokeWidth={1} />
      {/* rotor */}
      <path
        d={`M ${CX - geo.dialR + 8} ${CY} A ${geo.dialR - 8} ${geo.dialR - 8} 0 0 1 ${CX + geo.dialR - 8} ${CY} L ${CX + 14} ${CY} A 14 14 0 0 0 ${CX - 14} ${CY} Z`}
        fill={url("rotor")}
        opacity={0.95}
        transform={`rotate(-28 ${CX} ${CY})`}
      />
      <circle cx={CX} cy={CY} r={6} fill={url("metalR")} stroke="#5d5d5d" strokeWidth={0.5} />
      <circle cx={CX} cy={CY} r={geo.dialR - 4} fill={url("crystal")} />
      <text
        x={CX}
        y={CY + geo.dialR - 14}
        textAnchor="middle"
        fontSize={5.5}
        letterSpacing={2}
        fill="#3a3a3a"
        fontFamily="Arial"
      >
        SAPPHIRE CRYSTAL · SWISS MOVEMENT
      </text>
    </g>
  );

  const lugs =
    c.shape === "tonneau"
      ? null
      : (
        <rect
          x={CX - geo.lugW / 2}
          y={CY - geo.caseR - 22}
          width={geo.lugW}
          height={geo.caseR * 2 + 44}
          rx={12}
          fill={url("metalH")}
          stroke={m[3]}
          strokeOpacity={0.6}
        />
      );

  return (
    <svg
      viewBox="0 0 300 420"
      className={className}
      style={{
        maskImage: "linear-gradient(to bottom, transparent 0%, #000 16%, #000 84%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 16%, #000 84%, transparent 100%)",
      }}
      role="img"
      aria-label={title ?? "Watch illustration"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={id("metalH")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={m[3]} />
          <stop offset="0.2" stopColor={m[1]} />
          <stop offset="0.45" stopColor={m[0]} />
          <stop offset="0.6" stopColor={m[2]} />
          <stop offset="0.85" stopColor={m[1]} />
          <stop offset="1" stopColor={m[3]} />
        </linearGradient>
        <linearGradient id={id("metalV")} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={m[0]} />
          <stop offset="0.5" stopColor={m[4]} />
          <stop offset="1" stopColor={m[1]} />
        </linearGradient>
        <linearGradient id={id("metalR")} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor={m[0]} />
          <stop offset="0.3" stopColor={m[1]} />
          <stop offset="0.5" stopColor={m[2]} />
          <stop offset="0.75" stopColor={m[3]} />
          <stop offset="1" stopColor={m[4]} />
        </linearGradient>
        <radialGradient id={id("dial")} cx="0.42" cy="0.38" r="0.75">
          <stop offset="0" stopColor={mix(c.dial, "#ffffff", lightDial ? 0.35 : 0.18)} />
          <stop offset="0.6" stopColor={c.dial} />
          <stop offset="1" stopColor={mix(c.dial, "#000000", 0.45)} />
        </radialGradient>
        <linearGradient id={id("ceramic")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={0.22} />
          <stop offset="0.4" stopColor="#fff" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.3} />
        </linearGradient>
        <linearGradient id={id("crystal")} x1="0.15" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={0.22} />
          <stop offset="0.35" stopColor="#fff" stopOpacity={0.04} />
          <stop offset="0.36" stopColor="#fff" stopOpacity={0} />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={id("rotor")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5dc9a" />
          <stop offset="0.5" stopColor="#c9a45c" />
          <stop offset="1" stopColor="#8f6f32" />
        </linearGradient>
        <pattern id={id("tapisserie")} width="6" height="6" patternUnits="userSpaceOnUse">
          <rect x="0.8" y="0.8" width="4.4" height="4.4" fill="#fff" fillOpacity={0.07} stroke="#000" strokeOpacity={0.35} strokeWidth={0.6} />
        </pattern>
        <pattern id={id("stripes")} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1.6" fill="#000" fillOpacity={0.25} />
          <rect y="1.6" width="4" height="0.6" fill="#fff" fillOpacity={0.07} />
        </pattern>
        <pattern id={id("cotes")} width="300" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
          <rect width="300" height="6" fill="#fff" fillOpacity={0.18} />
        </pattern>
        <clipPath id={id("dialClip")}>{dialShape("#000")}</clipPath>
        <clipPath id={id("strapClip")}>
          {strapTop}
          {strapBottom}
        </clipPath>
        <clipPath id={id("backClip")}>
          <circle cx={CX} cy={CY} r={geo.dialR - 4} />
        </clipPath>
        <filter id={id("shadow")} x="-30%" y="-20%" width="160%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#0b1d3a" floodOpacity="0.28" />
        </filter>
        <filter id={id("handShadow")} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="1.5" dy="2.5" stdDeviation="1.4" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>

      <g filter={shadow ? url("shadow") : undefined}>
        {/* Strap */}
        <g fill={strapFill}>
          {strapTop}
          {strapBottom}
        </g>
        <g clipPath={url("strapClip")}>{strapDetails}</g>

        {/* Lugs + case */}
        {lugs}
        {caseShape(url("metalR"), { stroke: m[3], strokeWidth: 1.5 })}
        {/* Crown */}
        <g>
          <rect
            x={CX + (c.shape === "tonneau" ? 92 : geo.caseR) - 2}
            y={CY - 11}
            width={13}
            height={22}
            rx={3}
            fill={url("metalH")}
            stroke={m[3]}
          />
          {Array.from({ length: 5 }, (_, i) => (
            <line
              key={i}
              x1={CX + (c.shape === "tonneau" ? 92 : geo.caseR) + 1}
              x2={CX + (c.shape === "tonneau" ? 92 : geo.caseR) + 10}
              y1={CY - 8 + i * 4}
              y2={CY - 8 + i * 4}
              stroke={m[3]}
              strokeOpacity={0.6}
            />
          ))}
        </g>

        {view === "front" ? (
          <>
            {bezel}
            {dialShape(url("dial"))}
            <g clipPath={url("dialClip")}>{dialBits}</g>
            {hands}
            {dialShape(url("crystal"))}
          </>
        ) : (
          back
        )}
      </g>
    </svg>
  );
}
