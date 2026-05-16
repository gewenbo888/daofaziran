import type { Metadata } from "next";
import { WuxingWheel } from "@/components/WuxingWheel";
import { WUXING } from "@/lib/content";

export const metadata: Metadata = {
  title: "Five Elements · 五行 — The force overlay | Dao Fa Ziran",
  description:
    "Metal, Wood, Water, Fire, Earth. The five elements as a force overlay on the five planes — Communist Party, AI, Daoism, rockets, Freemasonry — and their cycles of generation and destruction.",
  alternates: { canonical: "/wuxing" },
};

export default function Page() {
  return (
    <div className="max-w-[1280px] mx-auto px-5">
      <section className="pt-20 pb-12">
        <div className="eyebrow mb-4"><span className="en-only">section three · the force overlay</span><span className="zh-only">第三部 · 力量叠加层</span></div>
        <h1 className="h1 mb-5" style={{ color: "var(--ink)" }}>
          <span className="en-only">The Five Elements</span>
          <span className="zh-only font-zh">五 行</span>
        </h1>
        <p className="lead max-w-[68ch]">
          <span className="en-only">
            The five planes describe what reality is layered into. The five elements describe which forces
            are moving through those layers — now, in our century, with names. Each element corresponds to
            a concrete coalition and to one of the two classical cycles: generation (相生) and destruction
            (相克).
          </span>
          <span className="zh-only font-zh">
            五位面描述现实被分成什么。五行描述今天有哪些力量正在穿过这些层级——以本世纪的具体名号。
            每一行对应一组具体联盟，并各自参与古典的两种循环：相生与相克。
          </span>
        </p>
      </section>

      <section className="py-8">
        <WuxingWheel />
      </section>

      <hr className="rule my-16" />

      <section className="py-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {WUXING.map((el) => (
          <div key={el.id} className="card p-6" style={{ borderColor: "var(--line)" }}>
            <div className="flex items-baseline gap-4 mb-3">
              <span className="font-zh" style={{ fontSize: 60, lineHeight: 1, color: el.color }}>
                {el.glyph}
              </span>
              <div>
                <div className="font-display text-2xl en-only" style={{ color: "var(--ink)" }}>{el.en}</div>
                <div className="zh-only font-zh text-2xl" style={{ color: "var(--ink)" }}>{el.glyph}</div>
                <div className="font-mono text-[11px] tracking-widest" style={{ color: "var(--ink-mute)" }}>
                  {el.pinyin}
                </div>
              </div>
            </div>
            <div className="text-[13px] mb-3 font-mono" style={{ color: el.color }}>
              <span className="en-only">{el.forces.en}</span>
              <span className="zh-only font-zh">{el.forces.zh}</span>
            </div>
            <p className="text-[15px] leading-[1.8]" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">{el.description.en}</span>
              <span className="zh-only font-zh">{el.description.zh}</span>
            </p>
          </div>
        ))}
      </section>

      <hr className="rule my-16" />

      {/* Notes on cycles */}
      <section className="py-8 max-w-[68ch]">
        <div className="eyebrow mb-3"><span className="en-only">cycles</span><span className="zh-only">循环</span></div>
        <h2 className="h2 mb-5" style={{ color: "var(--ink)" }}>
          <span className="en-only">Generation and destruction</span>
          <span className="zh-only font-zh">相生与相克</span>
        </h2>
        <p className="text-[16px] leading-[1.85] mb-5" style={{ color: "var(--ink-dim)" }}>
          <span className="en-only">
            In the generation cycle (outer pentagon), each element feeds the next: Wood feeds Fire, Fire
            feeds Earth (ash), Earth births Metal (ore), Metal carries Water (in vessels and channels),
            Water nourishes Wood. The cycle is closed.
          </span>
          <span className="zh-only font-zh">
            相生（外五边形）中，每一行喂养下一行：木生火，火生土（灰），土生金（矿），金生水（以器以渠），
            水生木。环闭。
          </span>
        </p>
        <p className="text-[16px] leading-[1.85] mb-5" style={{ color: "var(--ink-dim)" }}>
          <span className="en-only">
            In the destruction cycle (inner star), each element constrains another two steps away: Wood
            breaks Earth (roots), Earth absorbs Water (silt), Water extinguishes Fire, Fire melts Metal,
            Metal cuts Wood. The two cycles run simultaneously. The system stays in balance because every
            element is both fed and pruned.
          </span>
          <span className="zh-only font-zh">
            相克（内五星）中，每一行约束相距两步之外的另一行：木克土（根），土克水（淤），水克火，火克金，
            金克木。两个循环同时运行。系统得以平衡，因每一行皆有所养、有所削。
          </span>
        </p>
        <p className="text-[16px] leading-[1.85]" style={{ color: "var(--ink-dim)" }}>
          <span className="en-only">
            The contemporary mapping is provocative on purpose. Capital (金) crystallizes the flow (水) it
            once was; AI (木) accelerates the technologies that launched rockets (火); rockets burn through
            the capital that funded them. Read the wheel as a forecasting tool: any institution that
            ignores the cycle it sits in tends to learn it the hard way.
          </span>
          <span className="zh-only font-zh">
            当代映射是故意挑衅的。资本（金）凝固了它曾所是的流动（水）；AI（木）加速了把火箭推上天的技术
            （火）；火箭（火）烧穿了支持它的资本（金）。把这只轮子当作预测工具来读：任何忽视自己所处循环
            的机构，最终都将以代价学会它。
          </span>
        </p>
      </section>
    </div>
  );
}
