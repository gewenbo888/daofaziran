import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Synthesis · 综合 — Why the five planes are one map | Dao Fa Ziran",
  description:
    "The five planes (人 · 地 · 天 · 道 · 自然) sit alongside the five worlds (physical · biological · mental · computational · social) and the five challenges (religion · government · finance · technology · land). Three frames, one substrate.",
  alternates: { canonical: "/synthesis" },
};

export default function Page() {
  return (
    <div className="max-w-[1280px] mx-auto px-5">
      <section className="pt-20 pb-12">
        <div className="eyebrow mb-4"><span className="en-only">section five · synthesis</span><span className="zh-only">第五部 · 综合</span></div>
        <h1 className="h1 mb-5" style={{ color: "var(--ink)" }}>
          <span className="en-only">Why the five planes are one map</span>
          <span className="zh-only font-zh">为何五位面实为同一张图</span>
        </h1>
        <p className="lead max-w-[68ch]">
          <span className="en-only">
            This site sits between two sister sites in the Psyverse portfolio.{" "}
            <a href="https://five-worlds.psyverse.fun" className="hover-cinnabar" style={{ color: "var(--ink)" }}>Five Worlds</a>{" "}
            names the <em>layers</em> of reality.{" "}
            <a href="https://five-challenges.psyverse.fun" className="hover-cinnabar" style={{ color: "var(--ink)" }}>Five Challenges</a>{" "}
            names the <em>forces</em> moving inside those layers. Dao Fa Ziran adds the third leg:
            the <em>transmission</em> — the chain by which the planes are downstream of one another, all
            the way to nature.
          </span>
          <span className="zh-only font-zh">
            此站位于 Psyverse 的两个姊妹站点之间。
            <a href="https://five-worlds.psyverse.fun" className="hover-cinnabar" style={{ color: "var(--ink)" }}>《五世界》</a>
            命名现实的<em>层级</em>。
            <a href="https://five-challenges.psyverse.fun" className="hover-cinnabar" style={{ color: "var(--ink)" }}>《五挑战》</a>
            命名层级内运行的<em>力量</em>。
            《道法自然》补上第三条腿：<em>传承</em>——位面之间彼此为下游、直至自然的那条链。
          </span>
        </p>
      </section>

      <hr className="rule my-12" />

      <section className="py-8">
        <div className="mb-10">
          <div className="eyebrow mb-3"><span className="en-only">three frames</span><span className="zh-only">三种框架</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">Three frames, one substrate</span>
            <span className="zh-only font-zh">三种框架，一个基底</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <a href="https://five-worlds.psyverse.fun" className="card p-6 plane-tian block">
            <div className="eyebrow mb-3"><span className="en-only">five worlds</span><span className="zh-only">五世界</span></div>
            <h3 className="h3 mb-3" style={{ color: "var(--ink)" }}>
              <span className="en-only">Layers</span>
              <span className="zh-only font-zh">层级</span>
            </h3>
            <p className="text-[13px] leading-[1.7] mb-4" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">Physical · Biological · Mental · Computational · Social. The five ontological strata reality is built out of.</span>
              <span className="zh-only font-zh">物理 · 生物 · 心智 · 计算 · 社会。现实由此五层本体堆叠而成。</span>
            </p>
            <div className="font-mono text-[12px] plane-accent">five-worlds.psyverse.fun →</div>
          </a>

          <div className="card p-6 plane-dao">
            <div className="eyebrow mb-3"><span className="en-only">five planes (this site)</span><span className="zh-only">五位面 · 本站</span></div>
            <h3 className="h3 mb-3" style={{ color: "var(--ink)" }}>
              <span className="en-only">Transmission</span>
              <span className="zh-only font-zh">传承</span>
            </h3>
            <p className="text-[13px] leading-[1.7] mb-4" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">Man · Earth · Heaven · Tao · Nature. The chain by which each plane is downstream of the next.</span>
              <span className="zh-only font-zh">人 · 地 · 天 · 道 · 自然。每一位面皆为下一位面之下游的链。</span>
            </p>
            <div className="font-mono text-[12px] plane-accent">daofaziran.psyverse.fun</div>
          </div>

          <a href="https://five-challenges.psyverse.fun" className="card p-6 plane-ren block">
            <div className="eyebrow mb-3"><span className="en-only">five challenges</span><span className="zh-only">五挑战</span></div>
            <h3 className="h3 mb-3" style={{ color: "var(--ink)" }}>
              <span className="en-only">Forces</span>
              <span className="zh-only font-zh">力量</span>
            </h3>
            <p className="text-[13px] leading-[1.7] mb-4" style={{ color: "var(--ink-dim)" }}>
              <span className="en-only">Religion · Government · Finance · Technology · Land — and AGI rising as the sixth. The forces that move through the layers, using humans as their carriers.</span>
              <span className="zh-only font-zh">宗教 · 政府 · 金融 · 技术 · 土地——AGI 作为第六。穿过层级、以人为载体的力量。</span>
            </p>
            <div className="font-mono text-[12px] plane-accent">five-challenges.psyverse.fun →</div>
          </a>
        </div>
      </section>

      <hr className="rule my-16" />

      <section className="py-8 max-w-[68ch] space-y-6 text-[17px] leading-[1.85]" style={{ color: "var(--ink-dim)" }}>
        <div className="eyebrow mb-3"><span className="en-only">the working hypothesis</span><span className="zh-only">工作假说</span></div>
        <h2 className="h2 mb-6" style={{ color: "var(--ink)" }}>
          <span className="en-only">Humans are carriers, not actors</span>
          <span className="zh-only font-zh">人是载体，不是主角</span>
        </h2>

        <p className="en-only">
          The three sites together support a single working hypothesis. Reality has{" "}
          <a href="https://five-worlds.psyverse.fun" style={{ color: "var(--ink)" }}>five layers</a>.
          A small set of <a href="https://five-challenges.psyverse.fun" style={{ color: "var(--ink)" }}>forces</a> moves
          through those layers. Each force uses humans as its medium — religion needs minds, government
          needs bodies, finance needs labor, technology needs attention, land needs anyone occupying
          space, AGI needs both compute and human cognition to keep training on. Humans are not the
          actors. Humans are the substrate on which the actors run.
        </p>
        <p className="en-only">
          What Dao Fa Ziran adds is the <em>direction of derivation</em>. The forces and the layers do
          not float freely. They sit in a chain: human virtue is downstream of material conditions,
          which are downstream of mathematics, which is downstream of the recursive rule, which is
          downstream of nature. Every level above can be re-derived from the level below — but never
          the other way around.
        </p>
        <p className="en-only">
          This is why the same picture keeps being painted by different civilizations. Pythagoras
          painted Heaven and Tao. Laozi painted Tao and Nature. Confucius and the Buddha painted Man.
          Hayek and Friedman painted Earth. Turing and Witten finished the picture on the other end.
          Twenty-five centuries, ten brushes, one canvas.
        </p>

        <p className="zh-only font-zh">
          三个站点合起来支持一条工作假说。现实有
          <a href="https://five-worlds.psyverse.fun" style={{ color: "var(--ink)" }}>五个层级</a>。
          一小组<a href="https://five-challenges.psyverse.fun" style={{ color: "var(--ink)" }}>力量</a>
          穿过这些层级。每一种力量都把人当作介质——宗教需要心智、政府需要肉身、金融需要劳动、技术需要注意力、
          土地需要任何占据空间者、AGI 既需要算力也需要人的认知以维持训练。人不是主角，而是主角运行其上的基底。
        </p>
        <p className="zh-only font-zh">
          《道法自然》补上的是<em>推演方向</em>。力量与层级并非自由漂浮，而是在一条链上：
          人的德行在物质条件的下游，物质条件在数学的下游，数学在递归规则的下游，递归规则在自然的下游。
          上一层皆可由下一层重新推出——反之则不行。
        </p>
        <p className="zh-only font-zh">
          这便是为何不同文明反复画出同一幅画。毕达哥拉斯画"天"与"道"。老子画"道"与"自然"。
          孔子与佛陀画"人"。哈耶克与弗里德曼画"地"。图灵与威滕在画的另一端补完。
          二十五个世纪，十支画笔，一张画布。
        </p>
      </section>

      <hr className="rule my-16" />

      <section className="py-8 text-center">
        <p className="font-display italic text-2xl mb-3" style={{ color: "var(--cinnabar)" }}>
          <span className="en-only">— end of the chain —</span>
          <span className="zh-only font-zh">— 链之终 —</span>
        </p>
        <Link href="/" className="font-mono text-sm hover-cinnabar" style={{ color: "var(--ink-dim)" }}>
          <span className="en-only">← back to the beginning</span>
          <span className="zh-only font-zh">← 回到起点</span>
        </Link>
      </section>
    </div>
  );
}
