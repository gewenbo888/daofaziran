import Link from "next/link";
import { PLANES } from "@/lib/content";

export function PlaneGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {PLANES.map((p, i) => (
        <Link
          key={p.id}
          href={"/" + p.id}
          className={"card " + p.className + " block p-6 group"}
          style={{ minHeight: 340 }}
        >
          <div className="flex items-center justify-between mb-5">
            <span className="font-mono text-[11px] tracking-widest" style={{ color: "var(--ink-mute)" }}>
              0{i + 1} · {p.pinyin}
            </span>
            <span className="plane-bar" />
          </div>
          <div className="font-zh" style={{ fontSize: p.id === "ziran" ? 56 : 72, lineHeight: 1, color: "var(--ink)" }}>
            {p.glyph}
          </div>
          <div className="mt-5">
            <div className="font-display text-xl en-only" style={{ color: "var(--ink)" }}>
              {p.name.en}
            </div>
            <div className="zh-only font-zh text-base" style={{ color: "var(--ink)" }}>
              {p.subtitle.zh}
            </div>
            <div className="mt-1 plane-accent text-sm font-mono">
              <span className="en-only">{p.theoryName.en.toLowerCase()}</span>
              <span className="zh-only font-zh">{p.theoryName.zh}</span>
            </div>
          </div>
          <p className="mt-4 text-[13px] leading-[1.7]" style={{ color: "var(--ink-dim)" }}>
            <span className="en-only">{p.oneLiner.en}</span>
            <span className="zh-only font-zh">{p.oneLiner.zh}</span>
          </p>
          <div className="mt-5 text-[12px] font-mono opacity-70 group-hover:opacity-100 transition-opacity plane-accent">
            →
          </div>
        </Link>
      ))}
    </div>
  );
}
