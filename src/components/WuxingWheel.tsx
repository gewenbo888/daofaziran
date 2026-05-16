"use client";

import { useState } from "react";
import { WUXING } from "@/lib/content";

/**
 * Five-Elements Wheel — pentagram with mutual generation (outer cycle)
 * and mutual destruction (inner star). Hover any element to highlight
 * its generation target and its destruction target.
 *
 * Classical ordering on the pentagon (clockwise from top):
 *   wood (top)  →  fire (upper right)  →  earth (lower right)
 *   →  metal (lower left)  →  water (upper left)  →  back to wood
 *
 * Generation cycle: wood → fire → earth → metal → water → wood (outer pentagon edges)
 * Destruction cycle: wood destroys earth, fire destroys metal, etc. (inner pentagram lines)
 */
export function WuxingWheel() {
  const order = ["mu", "huo", "tu", "jin", "shui"];
  const els = order.map((id) => WUXING.find((w) => w.id === id)!);

  // Pentagon vertices around a circle, starting from top (-90°)
  const R = 200;
  const cx = 250;
  const cy = 260;
  const positions = els.map((_, i) => {
    const a = (-Math.PI / 2) + (i * (2 * Math.PI / 5));
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
  });

  const [hover, setHover] = useState<string | null>(null);

  function isGenEdge(fromId: string, toId: string) {
    if (!hover) return false;
    if (hover !== fromId) return false;
    return WUXING.find((w) => w.id === fromId)!.generates === toId;
  }

  function isDestroyEdge(fromId: string, toId: string) {
    if (!hover) return false;
    if (hover !== fromId) return false;
    return WUXING.find((w) => w.id === fromId)!.destroys === toId;
  }

  return (
    <div className="flex flex-col lg:flex-row items-start gap-8">
      <svg viewBox="0 0 500 520" className="block" style={{ width: "100%", maxWidth: 500 }}>
        {/* Outer generation pentagon */}
        {positions.map((p, i) => {
          const next = positions[(i + 1) % 5];
          const fromId = els[i].id;
          const toId = els[(i + 1) % 5].id;
          const active = isGenEdge(fromId, toId);
          return (
            <line
              key={"gen-" + i}
              x1={p.x} y1={p.y} x2={next.x} y2={next.y}
              stroke={active ? els[i].color : "var(--line)"}
              strokeWidth={active ? 2 : 1}
              opacity={hover ? (active ? 1 : 0.25) : 0.6}
            />
          );
        })}

        {/* Inner destruction star */}
        {positions.map((p, i) => {
          const dest = positions[(i + 2) % 5];
          const fromId = els[i].id;
          const toId = els[(i + 2) % 5].id;
          const active = isDestroyEdge(fromId, toId);
          return (
            <line
              key={"dest-" + i}
              x1={p.x} y1={p.y} x2={dest.x} y2={dest.y}
              stroke={active ? "var(--cinnabar)" : "var(--line-soft)"}
              strokeWidth={active ? 1.5 : 0.8}
              strokeDasharray={active ? "0" : "3 3"}
              opacity={hover ? (active ? 1 : 0.15) : 0.4}
            />
          );
        })}

        {/* Element circles */}
        {positions.map((p, i) => {
          const el = els[i];
          const isHover = hover === el.id;
          return (
            <g
              key={el.id}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setHover(el.id)}
              onMouseLeave={() => setHover(null)}
            >
              <circle
                cx={p.x} cy={p.y}
                r={isHover ? 48 : 42}
                fill="#0b0a08"
                stroke={el.color}
                strokeWidth={isHover ? 2 : 1.5}
                style={{ transition: "r 200ms ease" }}
              />
              <text
                x={p.x} y={p.y + 14}
                textAnchor="middle"
                style={{
                  fontFamily: "Noto Serif SC, serif",
                  fontWeight: 600,
                  fontSize: 38,
                  fill: el.color,
                }}
              >
                {el.glyph}
              </text>
              <text
                x={p.x} y={p.y + (i < 2 ? 78 : i < 4 ? 80 : 78)}
                textAnchor="middle"
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 11,
                  letterSpacing: "0.15em",
                  fill: "var(--ink-mute)",
                }}
                className="en-only"
              >
                {el.en.toLowerCase()}
              </text>
              <text
                x={p.x} y={p.y + (i < 2 ? 78 : i < 4 ? 80 : 78)}
                textAnchor="middle"
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 11,
                  letterSpacing: "0.15em",
                  fill: "var(--ink-mute)",
                }}
                className="zh-only"
              >
                {el.pinyin}
              </text>
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(20, 480)">
          <line x1="0" y1="0" x2="22" y2="0" stroke="var(--ink-mute)" strokeWidth="1.2" />
          <text x="30" y="4" style={{ fontFamily: "Cormorant Garamond, serif", fontStyle: "italic", fontSize: 13, fill: "var(--ink-dim)" }} className="en-only">generates (outer pentagon)</text>
          <text x="30" y="4" style={{ fontFamily: "Noto Serif SC, serif", fontSize: 12, fill: "var(--ink-dim)" }} className="zh-only">相生（外五边）</text>
          <line x1="220" y1="0" x2="242" y2="0" stroke="var(--cinnabar)" strokeWidth="1" strokeDasharray="3 3" />
          <text x="250" y="4" style={{ fontFamily: "Cormorant Garamond, serif", fontStyle: "italic", fontSize: 13, fill: "var(--ink-dim)" }} className="en-only">destroys (inner star)</text>
          <text x="250" y="4" style={{ fontFamily: "Noto Serif SC, serif", fontSize: 12, fill: "var(--ink-dim)" }} className="zh-only">相克（内五星）</text>
        </g>
      </svg>

      <div className="flex-1 max-w-[460px]">
        {hover ? (
          <WuxingDetail id={hover} />
        ) : (
          <div className="card p-6" style={{ borderColor: "var(--line-soft)" }}>
            <div className="eyebrow mb-3">
              <span className="en-only">hover an element</span>
              <span className="zh-only">悬停一个元素</span>
            </div>
            <h3 className="h3 mb-3" style={{ color: "var(--ink)" }}>
              <span className="en-only">Five Elements as a force overlay</span>
              <span className="zh-only font-zh">作为力量层的五行</span>
            </h3>
            <p className="text-[14px] leading-[1.75]" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">
                The five planes describe <em>what</em> reality is layered into. The five elements describe
                <em> which forces </em> are moving through those layers today. Each element corresponds to a
                concrete coalition of institutions, ideologies, or technologies — and to one of the
                two classical cycles: generation and destruction.
              </span>
              <span className="zh-only font-zh">
                五位面描述现实<em>被分成什么</em>。五行描述今天有<em>哪些力量</em>正在穿过这些层级。
                每个元素对应一组具体的机构、意识形态或技术联盟——并各自参与古典的两种循环：相生与相克。
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function WuxingDetail({ id }: { id: string }) {
  const el = WUXING.find((w) => w.id === id)!;
  const gen = WUXING.find((w) => w.id === el.generates)!;
  const dest = WUXING.find((w) => w.id === el.destroys)!;
  return (
    <div className="card p-6" style={{ borderColor: el.color }}>
      <div className="flex items-center gap-4 mb-3">
        <span className="font-zh" style={{ fontSize: 56, lineHeight: 1, color: el.color }}>
          {el.glyph}
        </span>
        <div>
          <div className="font-display text-xl en-only" style={{ color: "var(--ink)" }}>{el.en}</div>
          <div className="font-mono text-[11px] tracking-widest" style={{ color: "var(--ink-mute)" }}>
            {el.pinyin}
          </div>
        </div>
      </div>
      <div className="text-[13px] mb-3 font-mono" style={{ color: el.color }}>
        <span className="en-only">{el.forces.en}</span>
        <span className="zh-only font-zh">{el.forces.zh}</span>
      </div>
      <p className="text-[14px] leading-[1.75]" style={{ color: "var(--ink-dim)" }}>
        <span className="en-only">{el.description.en}</span>
        <span className="zh-only font-zh">{el.description.zh}</span>
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3 text-[12px]">
        <div className="p-3" style={{ background: "var(--bg-soft)", border: "1px solid var(--line-soft)" }}>
          <div className="eyebrow mb-1"><span className="en-only">generates</span><span className="zh-only">生</span></div>
          <span className="font-zh text-lg" style={{ color: gen.color }}>{gen.glyph}</span>
          <span className="ml-2 en-only" style={{ color: "var(--ink-dim)" }}>{gen.en}</span>
          <span className="ml-2 zh-only font-zh" style={{ color: "var(--ink-dim)" }}>{gen.pinyin}</span>
        </div>
        <div className="p-3" style={{ background: "var(--bg-soft)", border: "1px solid var(--line-soft)" }}>
          <div className="eyebrow mb-1"><span className="en-only">destroys</span><span className="zh-only">克</span></div>
          <span className="font-zh text-lg" style={{ color: dest.color }}>{dest.glyph}</span>
          <span className="ml-2 en-only" style={{ color: "var(--ink-dim)" }}>{dest.en}</span>
          <span className="ml-2 zh-only font-zh" style={{ color: "var(--ink-dim)" }}>{dest.pinyin}</span>
        </div>
      </div>
    </div>
  );
}
