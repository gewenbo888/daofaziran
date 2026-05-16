"use client";

import { THINKERS, PLANES } from "@/lib/content";
import Link from "next/link";

/**
 * Twenty-five centuries of thinkers across the five planes.
 * Horizontal log-ish timeline with two regions:
 *   - Ancient: 600 BCE → 0 CE
 *   - Modern:  1800 → present
 * Compressed gap in the middle.
 */
export function Timeline() {
  const W = 1200;
  const H = 360;
  const padding = 60;

  // Two segments with a visual break to compress the empty middle.
  const ancientFrom = -650;
  const ancientTo = -300;
  const modernFrom = 1800;
  const modernTo = 2030;
  const gap = 60;

  const ancientWidth = (W - padding * 2 - gap) * 0.45;
  const modernWidth = (W - padding * 2 - gap) * 0.55;

  function xForYear(y: number): number {
    if (y <= ancientTo) {
      const t = (y - ancientFrom) / (ancientTo - ancientFrom);
      return padding + t * ancientWidth;
    }
    const t = (y - modernFrom) / (modernTo - modernFrom);
    return padding + ancientWidth + gap + t * modernWidth;
  }

  // Group thinkers by plane for vertical lanes
  const lanes = PLANES.map((p) => ({
    plane: p,
    thinkers: THINKERS.filter((t) => t.plane === p.id),
  }));

  const laneHeight = (H - 100) / PLANES.length;

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="block" style={{ minWidth: 900, width: "100%" }}>
        <defs>
          <pattern id="break" patternUnits="userSpaceOnUse" width="6" height="6">
            <path d="M0 6 L6 0" stroke="var(--line)" strokeWidth="0.6" />
          </pattern>
        </defs>

        {/* Axis */}
        <line
          x1={padding} y1={H - 50}
          x2={padding + ancientWidth} y2={H - 50}
          stroke="var(--line)" strokeWidth="1"
        />
        <line
          x1={padding + ancientWidth + gap} y1={H - 50}
          x2={padding + ancientWidth + gap + modernWidth} y2={H - 50}
          stroke="var(--line)" strokeWidth="1"
        />
        {/* Break */}
        <rect
          x={padding + ancientWidth + 4} y={H - 53}
          width={gap - 8} height={6}
          fill="url(#break)"
        />

        {/* Era labels */}
        <text x={padding} y={H - 26} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, letterSpacing: "0.15em", fill: "var(--ink-mute)" }}>650 BCE</text>
        <text x={padding + ancientWidth} y={H - 26} textAnchor="end" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, letterSpacing: "0.15em", fill: "var(--ink-mute)" }}>300 BCE</text>
        <text x={padding + ancientWidth + gap} y={H - 26} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, letterSpacing: "0.15em", fill: "var(--ink-mute)" }}>1800</text>
        <text x={padding + ancientWidth + gap + modernWidth} y={H - 26} textAnchor="end" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, letterSpacing: "0.15em", fill: "var(--ink-mute)" }}>2030</text>
        <text x={padding + ancientWidth / 2} y={H - 8} textAnchor="middle" style={{ fontFamily: "Cormorant Garamond, serif", fontStyle: "italic", fontSize: 12, fill: "var(--ink-mute)" }} className="en-only">— ancient —</text>
        <text x={padding + ancientWidth / 2} y={H - 8} textAnchor="middle" style={{ fontFamily: "Noto Serif SC, serif", fontSize: 12, fill: "var(--ink-mute)" }} className="zh-only">— 古典 —</text>
        <text x={padding + ancientWidth + gap + modernWidth / 2} y={H - 8} textAnchor="middle" style={{ fontFamily: "Cormorant Garamond, serif", fontStyle: "italic", fontSize: 12, fill: "var(--ink-mute)" }} className="en-only">— modern —</text>
        <text x={padding + ancientWidth + gap + modernWidth / 2} y={H - 8} textAnchor="middle" style={{ fontFamily: "Noto Serif SC, serif", fontSize: 12, fill: "var(--ink-mute)" }} className="zh-only">— 现代 —</text>

        {/* Lanes */}
        {lanes.map((lane, i) => {
          const y = 30 + i * laneHeight + laneHeight / 2;
          return (
            <g key={lane.plane.id}>
              <text
                x={6} y={y + 4}
                style={{
                  fontFamily: "Noto Serif SC, serif",
                  fontSize: 18,
                  fill: lane.plane.accent,
                  fontWeight: 600,
                }}
              >
                {lane.plane.glyph}
              </text>
              <line
                x1={padding} y1={y}
                x2={W - padding} y2={y}
                stroke={lane.plane.accent}
                strokeOpacity="0.12"
                strokeWidth="1"
                strokeDasharray="2 4"
              />
              {lane.thinkers.map((t) => {
                const x = xForYear(t.birthYear);
                return (
                  <g key={t.id}>
                    <circle cx={x} cy={y} r="6" fill={lane.plane.accent} />
                    <text
                      x={x} y={y - 14}
                      textAnchor="middle"
                      className="en-only"
                      style={{
                        fontFamily: "Cormorant Garamond, serif",
                        fontSize: 13,
                        fontStyle: "italic",
                        fill: "var(--ink)",
                      }}
                    >
                      {t.en}
                    </text>
                    <text
                      x={x} y={y - 14}
                      textAnchor="middle"
                      className="zh-only"
                      style={{
                        fontFamily: "Noto Serif SC, serif",
                        fontSize: 13,
                        fill: "var(--ink)",
                      }}
                    >
                      {t.zh}
                    </text>
                    <text
                      x={x} y={y + 22}
                      textAnchor="middle"
                      style={{
                        fontFamily: "JetBrains Mono, monospace",
                        fontSize: 10,
                        fill: "var(--ink-mute)",
                      }}
                    >
                      {t.years}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-3 px-2">
        {PLANES.map((p) => (
          <Link key={p.id} href={"/" + p.id} className={"card " + p.className + " p-3"}>
            <div className="flex items-center gap-3">
              <span className="font-zh" style={{ fontSize: 28, color: p.accent }}>{p.glyph}</span>
              <div>
                <div className="font-mono text-[10px] tracking-widest" style={{ color: "var(--ink-mute)" }}>
                  {p.pinyin}
                </div>
                <div className="font-display text-[14px] en-only" style={{ color: "var(--ink)" }}>{p.theoryName.en}</div>
                <div className="font-zh text-[12px] zh-only" style={{ color: "var(--ink)" }}>{p.theoryName.zh}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
