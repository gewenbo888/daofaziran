import Link from "next/link";
import { TransmissionChain } from "@/components/TransmissionChain";
import { PlaneGrid } from "@/components/PlaneGrid";
import { PLANES, TRANSMISSIONS } from "@/lib/content";

export default function Home() {
  return (
    <div className="max-w-[1280px] mx-auto px-5">
      {/* Hero */}
      <section className="pt-20 pb-12">
        <div className="eyebrow fade-up mb-5">
          <span className="en-only">a study in five planes · psyverse</span>
          <span className="zh-only">五位面之学 · psyverse</span>
        </div>

        <h1 className="h1 fade-up-2 max-w-[20ch]" style={{ color: "var(--ink)" }}>
          <span className="en-only">
            Man follows Earth. <br />
            Earth follows Heaven. <br />
            Heaven follows Tao. <br />
            <span style={{ color: "var(--cinnabar)", fontStyle: "italic" }}>Tao follows Nature.</span>
          </span>
          <span className="zh-only font-zh">
            人 法 地，<br />
            地 法 天，<br />
            天 法 道，<br />
            <span style={{ color: "var(--cinnabar)" }}>道 法 自 然。</span>
          </span>
        </h1>

        <p className="lead mt-8 fade-up-3 max-w-[64ch]">
          <span className="en-only">
            One sentence from the Dao De Jing maps reality onto five planes — Man, Earth, Heaven,
            Tao, Nature — and stacks them in a single transmission chain. Each plane is governed
            by a different theory, manifests in a different concrete, and has been worked over by
            different thinkers across twenty-five centuries. This site is a map.
          </span>
          <span className="zh-only font-zh">
            《道德经》一句话，把现实分入五个位面——人、地、天、道、自然——并将它们排成一条传承之链。
            每个位面由不同的理论统摄，落在不同的具体之上，由不同的思想者经二十五个世纪反复打磨。
            此站是一张地图。
          </span>
        </p>

        <div className="mt-10 fade-up-4">
          <TransmissionChain />
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
          <Link href="#planes" className="card p-4 plane-ren">
            <div className="eyebrow mb-1"><span className="en-only">start with the map</span><span className="zh-only">从地图开始</span></div>
            <div className="font-display text-lg" style={{ color: "var(--ink)" }}>
              <span className="en-only">The five planes →</span>
              <span className="zh-only font-zh">五个位面 →</span>
            </div>
          </Link>
          <Link href="/synthesis" className="card p-4 plane-dao">
            <div className="eyebrow mb-1"><span className="en-only">jump to the synthesis</span><span className="zh-only">跳至综合</span></div>
            <div className="font-display text-lg" style={{ color: "var(--ink)" }}>
              <span className="en-only">Why these planes are one map →</span>
              <span className="zh-only font-zh">为何五位面实为同一张图 →</span>
            </div>
          </Link>
        </div>
      </section>

      <hr className="rule my-16" />

      {/* The five planes grid */}
      <section id="planes" className="py-8">
        <div className="mb-10">
          <div className="eyebrow mb-3"><span className="en-only">section one</span><span className="zh-only">第一部</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">The five planes</span>
            <span className="zh-only font-zh">五位面</span>
          </h2>
          <p className="lead mt-3 max-w-[68ch]">
            <span className="en-only">
              Each plane corresponds to one theory of how reality is organized,
              one concrete in which that theory shows up, and one goal toward which it points.
              The four arrows between them are the transmission chain.
            </span>
            <span className="zh-only font-zh">
              每个位面对应一种关于现实如何组织的理论、一类具体形态，以及一种指向。
              位面之间的四支箭头，便是那条传承之链。
            </span>
          </p>
        </div>
        <PlaneGrid />
      </section>

      <hr className="rule my-20" />

      {/* The four transitions */}
      <section className="py-8">
        <div className="mb-10">
          <div className="eyebrow mb-3"><span className="en-only">section two</span><span className="zh-only">第二部</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">The four transitions</span>
            <span className="zh-only font-zh">四次传承</span>
          </h2>
          <p className="lead mt-3 max-w-[68ch]">
            <span className="en-only">
              The famous sentence is not five claims. It is four arrows. Each one says: the layer
              above is downstream of the layer below.
            </span>
            <span className="zh-only font-zh">
              这句名言不是五条断言，而是四支箭头。每一支都在说：上一层，是下一层的下游。
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TRANSMISSIONS.map((t, i) => {
            const from = PLANES.find((p) => p.id === t.from)!;
            const to = PLANES.find((p) => p.id === t.to)!;
            return (
              <div key={i} className="card p-6">
                <div className="flex items-center gap-4 mb-3">
                  <span className="font-zh" style={{ fontSize: 36, color: from.accent, lineHeight: 1 }}>{from.glyph}</span>
                  <span style={{ color: "var(--ink-mute)" }} className="font-mono text-sm">→</span>
                  <span className="font-zh" style={{ fontSize: 36, color: to.accent, lineHeight: 1 }}>{to.glyph}</span>
                </div>
                <h3 className="h3 mb-2" style={{ color: "var(--ink)" }}>
                  <span className="en-only">{t.phrase.en}</span>
                  <span className="zh-only font-zh">{t.phrase.zh}</span>
                </h3>
                <p className="text-[14px] leading-[1.75]" style={{ color: "var(--ink-dim)" }}>
                  <span className="en-only">{t.gloss.en}</span>
                  <span className="zh-only font-zh">{t.gloss.zh}</span>
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <hr className="rule my-20" />

      {/* Wuxing teaser */}
      <section className="py-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5">
          <div className="eyebrow mb-3"><span className="en-only">section three</span><span className="zh-only">第三部</span></div>
          <h2 className="h2 mb-4" style={{ color: "var(--ink)" }}>
            <span className="en-only">The Five Elements as a force overlay</span>
            <span className="zh-only font-zh">作为力量层的五行</span>
          </h2>
          <p className="lead">
            <span className="en-only">
              The five planes describe what reality is layered into. The five elements describe
              which forces are moving through those layers today.
            </span>
            <span className="zh-only font-zh">
              五位面描述现实被分成什么。五行描述今天有哪些力量正在穿过这些层级。
            </span>
          </p>
          <Link href="/wuxing" className="inline-block mt-6 font-mono text-sm hover-cinnabar" style={{ color: "var(--ink)" }}>
            <span className="en-only">Explore the wheel →</span>
            <span className="zh-only font-zh">查看五行轮 →</span>
          </Link>
        </div>
        <div className="md:col-span-7">
          <ul className="space-y-3">
            {[
              { glyph: "金", color: "#c9a35a", en: "Metal · Communist Party · Industrialism · Finance", zh: "金 · 共产党 · 工业党 · 金融业" },
              { glyph: "木", color: "#6f9c83", en: "Wood · AI · What must grow naturally", zh: "木 · AI · 需要自然生长的东西" },
              { glyph: "水", color: "#3a4b78", en: "Water · Dao De Jing · The Flowing", zh: "水 · 道德经 · 流动的" },
              { glyph: "火", color: "#c83b2a", en: "Fire · Mars · Rockets · Promethean technology", zh: "火 · 火星 · 火箭 · 普罗米修斯式技术" },
              { glyph: "土", color: "#8d6a3e", en: "Earth · Freemasons · Stonemasons · Land", zh: "土 · 共济会 · 石匠组织 · 土地" },
            ].map((row) => (
              <li key={row.glyph} className="flex items-center gap-5 py-3" style={{ borderBottom: "1px solid var(--line-soft)" }}>
                <span className="font-zh" style={{ fontSize: 36, color: row.color, lineHeight: 1, minWidth: 44 }}>
                  {row.glyph}
                </span>
                <span className="text-[14px]" style={{ color: "var(--ink-dim)" }}>
                  <span className="en-only">{row.en}</span>
                  <span className="zh-only font-zh">{row.zh}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <hr className="rule my-20" />

      {/* Timeline teaser */}
      <section className="py-8">
        <div className="mb-8">
          <div className="eyebrow mb-3"><span className="en-only">section four</span><span className="zh-only">第四部</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">Twenty-five centuries, ten thinkers, one map</span>
            <span className="zh-only font-zh">二十五个世纪，十位思想者，一张图</span>
          </h2>
          <p className="lead mt-3 max-w-[68ch]">
            <span className="en-only">
              From Pythagoras and Laozi to Witten and Turing — the same five planes, restated by
              different civilizations in different vocabularies.
            </span>
            <span className="zh-only font-zh">
              从毕达哥拉斯与老子，到威滕与图灵——同样的五个位面，由不同文明以不同词汇反复说出。
            </span>
          </p>
        </div>
        <Link href="/timeline" className="inline-block font-mono text-sm hover-cinnabar" style={{ color: "var(--ink)" }}>
          <span className="en-only">View the timeline →</span>
          <span className="zh-only font-zh">查看时间线 →</span>
        </Link>
      </section>

      <hr className="rule my-20" />

      {/* Closing essay */}
      <section className="py-8 max-w-[68ch]">
        <div className="eyebrow mb-3"><span className="en-only">closing</span><span className="zh-only">结语</span></div>
        <h2 className="h2 mb-6" style={{ color: "var(--ink)" }}>
          <span className="en-only">Why this matters now</span>
          <span className="zh-only font-zh">此时为何重要</span>
        </h2>
        <div className="space-y-5 text-[16px] leading-[1.85]" style={{ color: "var(--ink-dim)" }}>
          <p className="en-only">
            Three things are happening at once. Confucian relationality is being stress-tested at species
            scale by social platforms. Market discovery procedures are being absorbed by AI agents that can
            simulate a million counterfactual trades per second. Mathematical physics, neuroscience, and
            machine learning are converging on a single description of what intelligence is.
          </p>
          <p className="en-only">
            None of the three is intelligible without the other two. You cannot govern AI without an ethics
            of relationship. You cannot allocate compute without a market. You cannot design either without
            a working theory of what reality is made of. The five planes give you the table on which all
            three sit.
          </p>
          <p className="en-only">
            Laozi's sentence is short by design. It compresses to about thirty syllables a model of reality
            that the West has only assembled, in pieces, over the same two and a half millennia. The arrow
            of compression always points back to him.
          </p>

          <p className="zh-only font-zh">
            三件事正在同时发生。儒家关系性正以物种为尺度被社会平台压力测试。
            市场的发现程序正在被每秒可模拟百万次反事实交易的 AI 智能体吸收。
            数理物理、神经科学与机器学习，正在收敛到关于"智能是什么"的同一条描述。
          </p>
          <p className="zh-only font-zh">
            三者中任何一项，若离开另外两项都不可理解。
            离开关系伦理，无法治理 AI；离开市场，无法分配算力；离开关于现实由何构成的工作理论，
            两者都无法被设计。五位面给出的，正是上述三者共同坐落的那张桌子。
          </p>
          <p className="zh-only font-zh">
            老子那句话刻意做得很短。它把一份模型——西方在同样两千五百年间靠零散拼接才组装出来的模型——
            压缩到约三十个音节。压缩之箭，始终指回他。
          </p>
        </div>
      </section>

      <hr className="rule my-16" />

      {/* Sovereign Monetization Funnel */}
      <section className="py-8">
        <div className="card p-6 md:p-8" style={{ borderColor: "var(--cinnabar)" }}>
          <div className="eyebrow mb-2">
            <span className="en-only">sovereign infrastructure · 0% platform fee</span>
            <span className="zh-only font-zh">主权基础设施 · 零中介抽成</span>
          </div>
          <h2 className="h2 mb-3" style={{ color: "var(--ink)" }}>
            <span className="en-only">Own Your Systems, Code &amp; Revenue Rails</span>
            <span className="zh-only font-zh">掌控你的系统、代码与现金流管道</span>
          </h2>
          <p className="text-[14px] leading-[1.75] max-w-[74ch] mb-6" style={{ color: "var(--ink-dim)" }}>
            <span className="en-only">
              Platform fees cost solo founders 10%-30% plus 40 hours of billing glue, so after 180 tests we built the 180,000-word Reality Sovereignty bundle ($29) and 130-tool Sovereign AI Hub ($59 vs $2,632 — save $2,573 across 128 kits) with 0%-fee USDC/USDT, PayPal &amp; WeChat/Alipay checkout.
            </span>
            <span className="zh-only font-zh">
              别再被平台抽走 10%-30% 佣金和浪费数十小时踩坑：经过 180 次以上真实环境验证，18万字《现实主权》典藏版 ($29/¥99) 与 130 工具 Sovereign AI 128件套源码 ($59 对比单买 $2,632 立省 $2,573) 支持 5链 USDC/USDT、PayPal 与微信支付宝 0 抽成秒发，所以独立开发者能直接掌控现金流。
            </span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="https://psyverse.fun/pay?src=daofaziran&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="card p-5 block plane-dao"
            >
              <div className="eyebrow mb-1">
                <span className="en-only">FLAGSHIP TREATISE · $29 / ¥99</span>
                <span className="zh-only font-zh">旗舰著作 · ¥99 / $29</span>
              </div>
              <div className="font-display text-lg mb-1" style={{ color: "var(--ink)" }}>
                <span className="en-only">Reality Sovereignty Digital Edition →</span>
                <span className="zh-only font-zh">《现实主权》五卷本数字自贩机 →</span>
              </div>
              <p className="text-[13px]" style={{ color: "var(--ink-dim)" }}>
                <span className="en-only">94-page vector PDF + offline Web-Book + Obsidian bi-directional vault.</span>
                <span className="zh-only font-zh">94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库。</span>
              </p>
            </a>
            <a
              href="https://psyverse.fun/pay?src=daofaziran&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="card p-5 block plane-ren"
            >
              <div className="eyebrow mb-1">
                <span className="en-only">PRODUCTION BUNDLE · $59 VS $2,632</span>
                <span className="zh-only font-zh">生产源码合辑 · $59 对比 $2,632</span>
              </div>
              <div className="font-display text-lg mb-1" style={{ color: "var(--ink)" }}>
                <span className="en-only">Sovereign AI Hub (130 Tools · 128 Kits) →</span>
                <span className="zh-only font-zh">Sovereign AI Hub（130 工具 · 128 源码包）→</span>
              </div>
              <p className="text-[13px]" style={{ color: "var(--ink-dim)" }}>
                <span className="en-only">130 live Base USDC x402 APIs &amp; MCP endpoints plus 128 self-hosted kits.</span>
                <span className="zh-only font-zh">130 款在线 Base USDC x402 API &amp; MCP 端点 + 128 套自托管源码包。</span>
              </p>
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-6 font-mono text-xs" style={{ color: "var(--ink-mute)" }}>
            <a href="https://sovereign-ai.psyverse.fun/?src=daofaziran&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="hover-cinnabar">
              <span className="en-only">Start Small: $9 Top-5 Starter Pack ↗</span>
              <span className="zh-only font-zh">$9 核心 5 件套体验包 ↗</span>
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=daofaziran" target="_blank" rel="noopener noreferrer" className="hover-cinnabar">
              <span className="en-only">130 Live MCP/x402 Tools ↗</span>
              <span className="zh-only font-zh">130 款在线 MCP/x402 工具 ↗</span>
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=daofaziran" target="_blank" rel="noopener noreferrer" className="hover-cinnabar">
              <span className="en-only">AI for Money Playbooks ↗</span>
              <span className="zh-only font-zh">AI 搞钱实战配方库 ↗</span>
            </a>
            <a href="https://psyverse.fun/payment?src=daofaziran" target="_blank" rel="noopener noreferrer" className="hover-cinnabar">
              <span className="en-only">Official Settlement (WeChat · Alipay · USDC · PayPal) ↗</span>
              <span className="zh-only font-zh">官方收款通道（微信 · 支付宝 · USDC · PayPal）↗</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
