import Link from "next/link";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--line-soft)",
        marginTop: 96,
        padding: "56px 0 40px",
        color: "var(--ink-mute)",
        fontSize: 13,
      }}
    >
      <div className="max-w-[1280px] mx-auto px-5 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="seal" style={{ width: 28, height: 28, borderRadius: 3, fontSize: 14 }}>道</span>
            <span className="font-display text-[15px]" style={{ color: "var(--ink-dim)" }}>Dao Fa Ziran</span>
          </div>
          <p className="text-[13px] leading-[1.7]" style={{ color: "var(--ink-mute)" }}>
            <span className="en-only">A study in five planes — Man · Earth · Heaven · Tao · Nature.</span>
            <span className="zh-only font-zh">五位面之学——人 · 地 · 天 · 道 · 自然。</span>
          </p>
        </div>
        <div>
          <div className="eyebrow mb-3"><span className="en-only">planes</span><span className="zh-only">位面</span></div>
          <ul className="space-y-1">
            <li><Link href="/ren"   className="hover-cinnabar"><span className="en-only">Man</span><span className="zh-only font-zh">人</span></Link></li>
            <li><Link href="/di"    className="hover-cinnabar"><span className="en-only">Earth</span><span className="zh-only font-zh">地</span></Link></li>
            <li><Link href="/tian"  className="hover-cinnabar"><span className="en-only">Heaven</span><span className="zh-only font-zh">天</span></Link></li>
            <li><Link href="/dao"   className="hover-cinnabar"><span className="en-only">Tao</span><span className="zh-only font-zh">道</span></Link></li>
            <li><Link href="/ziran" className="hover-cinnabar"><span className="en-only">Nature</span><span className="zh-only font-zh">自然</span></Link></li>
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-3"><span className="en-only">apparatus</span><span className="zh-only">辅</span></div>
          <ul className="space-y-1">
            <li><Link href="/wuxing"    className="hover-cinnabar"><span className="en-only">Five Elements</span><span className="zh-only font-zh">五行</span></Link></li>
            <li><Link href="/timeline"  className="hover-cinnabar"><span className="en-only">Timeline</span><span className="zh-only font-zh">时间线</span></Link></li>
            <li><Link href="/synthesis" className="hover-cinnabar"><span className="en-only">Synthesis</span><span className="zh-only font-zh">综合</span></Link></li>
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-3"><span className="en-only">sister sites</span><span className="zh-only">姊妹站点</span></div>
          <ul className="space-y-1">
            <li><a href="https://psyverse.fun" className="hover-cinnabar">psyverse.fun</a></li>
            <li><a href="https://psyverse.fun/pay?src=daofaziran&sku=master" className="hover-cinnabar">《现实主权》数字自贩机 ($29/$49)</a></li>
            <li><a href="https://psyverse.fun/pay?src=daofaziran&sku=sovereign-ai#arsenal" className="hover-cinnabar">130 Tools · 128 AI Kits ($59)</a></li>
            <li><a href="https://sovereign-ai.psyverse.fun/?src=daofaziran" className="hover-cinnabar">sovereign-ai · 130 工具总站</a></li>
            <li><a href="https://five-worlds.psyverse.fun" className="hover-cinnabar">five-worlds · 五世界</a></li>
            <li><a href="https://five-challenges.psyverse.fun" className="hover-cinnabar">five-challenges · 五挑战</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto px-5 mt-12 pt-6" style={{ borderTop: "1px solid var(--line-soft)" }}>
        <div className="flex flex-wrap justify-between gap-3 text-[12px]" style={{ color: "var(--ink-mute)" }}>
          <span>© Gewenbo · part of the <a href="https://psyverse.fun" className="hover-cinnabar">Psyverse</a></span>
          <span className="font-zh">人法地，地法天，天法道，道法自然。</span>
        </div>
      </div>
    </footer>
  );
}
