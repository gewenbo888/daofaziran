"use client";

import Link from "next/link";
import { PLANES } from "@/lib/content";
import { motion } from "framer-motion";

export function TransmissionChain() {
  const W = 1100;
  const H = 220;
  const padding = 80;
  const step = (W - padding * 2) / (PLANES.length - 1);

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="block mx-auto" style={{ maxWidth: 1100, width: "100%", minWidth: 700 }}>
        <defs>
          <linearGradient id="chain-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#c83b2a" stopOpacity="0.0" />
            <stop offset="10%"  stopColor="#c83b2a" stopOpacity="0.5" />
            <stop offset="30%"  stopColor="#6f9c83" stopOpacity="0.6" />
            <stop offset="50%"  stopColor="#3a4b78" stopOpacity="0.6" />
            <stop offset="70%"  stopColor="#c9a35a" stopOpacity="0.6" />
            <stop offset="90%"  stopColor="#7a4d8e" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#7a4d8e" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        <motion.line
          x1={padding}
          y1={H / 2}
          x2={W - padding}
          y2={H / 2}
          stroke="url(#chain-line)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        />

        {PLANES.map((p, i) => {
          const cx = padding + step * i;
          const cy = H / 2;
          return (
            <Link key={p.id} href={"/" + p.id}>
              <motion.g
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.18 }}
                style={{ cursor: "pointer" }}
              >
                <circle cx={cx} cy={cy} r={34} fill="#0b0a08" stroke={p.accent} strokeWidth="1.5" />
                <text
                  x={cx}
                  y={cy + 14}
                  textAnchor="middle"
                  style={{
                    fontFamily: "Noto Serif SC, serif",
                    fontWeight: 600,
                    fontSize: p.id === "ziran" ? 22 : 32,
                    fill: "#ece5d2",
                  }}
                >
                  {p.glyph}
                </text>
                <text
                  x={cx}
                  y={cy - 52}
                  textAnchor="middle"
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 10,
                    letterSpacing: "0.18em",
                    fill: "var(--ink-mute)",
                  }}
                >
                  {p.pinyin.toLowerCase()}
                </text>
                <text
                  x={cx}
                  y={cy + 64}
                  textAnchor="middle"
                  className="en-only"
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontStyle: "italic",
                    fontSize: 18,
                    fill: p.accent,
                  }}
                >
                  {p.name.en}
                </text>
                <text
                  x={cx}
                  y={cy + 64}
                  textAnchor="middle"
                  className="zh-only"
                  style={{
                    fontFamily: "Noto Serif SC, serif",
                    fontSize: 16,
                    fill: p.accent,
                  }}
                >
                  {p.subtitle.zh}
                </text>
              </motion.g>
            </Link>
          );
        })}

        {/* Arrow heads between */}
        {PLANES.slice(0, -1).map((p, i) => {
          const cx1 = padding + step * i + 38;
          const cx2 = padding + step * (i + 1) - 38;
          const mid = (cx1 + cx2) / 2;
          return (
            <motion.g
              key={"arr-" + i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 + i * 0.18 }}
            >
              <path
                d={`M ${cx1} ${H / 2} L ${cx2} ${H / 2}`}
                stroke="var(--line)"
                strokeWidth="1"
                fill="none"
              />
              <path
                d={`M ${cx2 - 6} ${H / 2 - 4} L ${cx2} ${H / 2} L ${cx2 - 6} ${H / 2 + 4}`}
                stroke="var(--ink-mute)"
                strokeWidth="1"
                fill="none"
              />
              <text
                x={mid}
                y={H / 2 - 16}
                textAnchor="middle"
                className="en-only"
                style={{ fontFamily: "Cormorant Garamond, serif", fontStyle: "italic", fontSize: 13, fill: "var(--ink-mute)" }}
              >
                follows
              </text>
              <text
                x={mid}
                y={H / 2 - 16}
                textAnchor="middle"
                className="zh-only"
                style={{ fontFamily: "Noto Serif SC, serif", fontSize: 12, fill: "var(--ink-mute)" }}
              >
                法
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
