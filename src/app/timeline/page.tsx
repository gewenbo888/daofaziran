import type { Metadata } from "next";
import { Timeline } from "@/components/Timeline";
import { THINKERS, PLANES, thinker } from "@/lib/content";

export const metadata: Metadata = {
  title: "Timeline · 时间线 — Twenty-five centuries of thinkers | Dao Fa Ziran",
  description:
    "From Pythagoras (c. 570 BCE) to Edward Witten (1951–). Ten thinkers, five planes, one map — the same five layers of reality, rediscovered in different civilizations and different vocabularies.",
  alternates: { canonical: "/timeline" },
};

export default function Page() {
  const ordered = [...THINKERS].sort((a, b) => a.birthYear - b.birthYear);

  return (
    <div className="max-w-[1280px] mx-auto px-5">
      <section className="pt-20 pb-12">
        <div className="eyebrow mb-4"><span className="en-only">section four · the timeline</span><span className="zh-only">第四部 · 时间线</span></div>
        <h1 className="h1 mb-5" style={{ color: "var(--ink)" }}>
          <span className="en-only">Twenty-five centuries, ten thinkers, one map</span>
          <span className="zh-only font-zh">二十五个世纪，十位思想者，一张图</span>
        </h1>
        <p className="lead max-w-[68ch]">
          <span className="en-only">
            The first five lived between roughly 600 and 300 BCE — the so-called Axial Age. The second
            five lived between 1809 and now. Both clusters arrived at the same five planes; the second
            cluster, with better instruments, gave its answers in math instead of metaphor.
          </span>
          <span className="zh-only font-zh">
            前五位生于大约公元前 600 到 300 年——所谓"轴心时代"。后五位生于 1809 至今。两组人得出的，
            是同样的五个位面；只是后一组工具更好，于是用数学代替了隐喻。
          </span>
        </p>
      </section>

      <section className="py-8">
        <Timeline />
      </section>

      <hr className="rule my-16" />

      <section className="py-8">
        <div className="mb-10">
          <div className="eyebrow mb-3"><span className="en-only">thinkers · in order</span><span className="zh-only">思想者 · 按时序</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">Ten thinkers, in order</span>
            <span className="zh-only font-zh">十位思想者，按时序</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ordered.map((t) => {
            const p = PLANES.find((x) => x.id === t.plane)!;
            return (
              <div key={t.id} className={"card p-6 " + p.className}>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="font-display text-xl en-only" style={{ color: "var(--ink)" }}>{t.en}</div>
                    <div className="zh-only font-zh text-lg" style={{ color: "var(--ink)" }}>{t.zh}</div>
                    <div className="font-mono text-[11px] tracking-widest mt-1" style={{ color: "var(--ink-mute)" }}>{t.years}</div>
                  </div>
                  <span className="font-zh" style={{ fontSize: 40, lineHeight: 1, color: p.accent }}>{p.glyph}</span>
                </div>
                <div className="font-display italic plane-accent text-[15px] mb-3">
                  <span className="en-only">{t.tagline.en}</span>
                  <span className="zh-only font-zh">{t.tagline.zh}</span>
                </div>
                <p className="text-[14px] leading-[1.75]" style={{ color: "var(--ink-dim)" }}>
                  <span className="en-only">{t.bio.en}</span>
                  <span className="zh-only font-zh">{t.bio.zh}</span>
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
