import Link from "next/link";
import { PLANES, THINKERS, Plane, thinker } from "@/lib/content";

export function PlanePage({ id }: { id: Plane["id"] }) {
  const p = PLANES.find((x) => x.id === id)!;
  const idx = PLANES.findIndex((x) => x.id === id);
  const prev = idx > 0 ? PLANES[idx - 1] : null;
  const next = idx < PLANES.length - 1 ? PLANES[idx + 1] : null;
  const thinkers = p.thinkerIds.map((tid) => thinker(tid));

  return (
    <div className={"max-w-[1280px] mx-auto px-5 " + p.className}>
      {/* Hero */}
      <section className="pt-20 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <div className="eyebrow mb-4 flex items-center gap-3">
            <span className="font-mono">plane 0{p.index} / 05</span>
            <span className="plane-bar" />
            <span className="en-only">{p.pinyin.toLowerCase()}</span>
            <span className="zh-only font-zh">{p.pinyin}</span>
          </div>
          <h1 className="h1 mb-4" style={{ color: "var(--ink)" }}>
            <span className="en-only">{p.name.en}</span>
            <span className="zh-only font-zh">{p.glyph}</span>
          </h1>
          <div className="font-display text-xl plane-accent mb-6 italic">
            <span className="en-only">{p.subtitle.en}</span>
            <span className="zh-only font-zh">{p.subtitle.zh}</span>
          </div>
          <p className="lead">
            <span className="en-only">{p.oneLiner.en}</span>
            <span className="zh-only font-zh">{p.oneLiner.zh}</span>
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="card p-8" style={{ borderColor: "var(--accent)" }}>
            <div className="font-zh text-center" style={{ fontSize: p.id === "ziran" ? 90 : 140, lineHeight: 1, color: "var(--accent)" }}>
              {p.glyph}
            </div>
            <hr className="rule-soft my-6" />
            <dl className="space-y-4 text-[13px]">
              <Row label_en="theory" label_zh="理论" en={p.theoryName.en} zh={p.theoryName.zh} accent />
              <Row label_en="manifestation" label_zh="具体表现" en={p.manifestation.en} zh={p.manifestation.zh} />
              <Row label_en="goal" label_zh="目标" en={p.goal.en} zh={p.goal.zh} />
              <Row label_en="motto" label_zh="格言" en={p.motto.en} zh={p.motto.zh} italic />
            </dl>
          </div>
        </div>
      </section>

      <hr className="rule my-12" />

      {/* Longform */}
      <section className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3">
          <div className="eyebrow mb-2"><span className="en-only">essay</span><span className="zh-only">论</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">{p.name.en}</span>
            <span className="zh-only font-zh">{p.subtitle.zh}</span>
          </h2>
        </div>
        <div className="lg:col-span-9 max-w-[68ch]">
          <div className="space-y-5 text-[17px] leading-[1.85]" style={{ color: "var(--ink-dim)" }}>
            <Essay text={p.longform.en} lang="en" />
            <Essay text={p.longform.zh} lang="zh" />
          </div>
        </div>
      </section>

      <hr className="rule my-12" />

      {/* Manifestation & explanations */}
      <section className="py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card p-6">
          <div className="eyebrow mb-3"><span className="en-only">five (or more) operational habits</span><span className="zh-only">阐释</span></div>
          <h3 className="h3 mb-4" style={{ color: "var(--ink)" }}>
            <span className="en-only">Habits</span>
            <span className="zh-only font-zh">阐释</span>
          </h3>
          <ol className="space-y-3 text-[15px] leading-[1.6]" style={{ color: "var(--ink-dim)" }}>
            {p.explanations.en.map((line, i) => (
              <li key={i} className="flex gap-3 en-only">
                <span className="font-mono text-[11px] mt-[5px]" style={{ color: "var(--ink-mute)" }}>0{i + 1}</span>
                <span>{line}</span>
              </li>
            ))}
            {p.explanations.zh.map((line, i) => (
              <li key={"zh" + i} className="flex gap-3 zh-only font-zh">
                <span className="font-mono text-[11px] mt-[5px]" style={{ color: "var(--ink-mute)" }}>0{i + 1}</span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="card p-6">
          <div className="eyebrow mb-3"><span className="en-only">future trend</span><span className="zh-only">未来走向</span></div>
          <h3 className="h3 mb-4" style={{ color: "var(--ink)" }}>
            <span className="en-only">Future trend</span>
            <span className="zh-only font-zh">未来走向</span>
          </h3>
          <p className="text-[15px] leading-[1.8] mb-6" style={{ color: "var(--ink-dim)" }}>
            <span className="en-only">{p.futureTrend.en}</span>
            <span className="zh-only font-zh">{p.futureTrend.zh}</span>
          </p>
          <div className="eyebrow mb-3"><span className="en-only">practical use</span><span className="zh-only">实用</span></div>
          <p className="text-[15px] leading-[1.8]" style={{ color: "var(--ink-dim)" }}>
            <span className="en-only">{p.practicalUse.en}</span>
            <span className="zh-only font-zh">{p.practicalUse.zh}</span>
          </p>
        </div>
      </section>

      <hr className="rule my-12" />

      {/* Thinkers */}
      <section className="py-8">
        <div className="mb-8">
          <div className="eyebrow mb-3"><span className="en-only">thinkers</span><span className="zh-only">人物</span></div>
          <h2 className="h2" style={{ color: "var(--ink)" }}>
            <span className="en-only">Thinkers on this plane</span>
            <span className="zh-only font-zh">此位面之思想者</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {thinkers.map((t) => (
            <div key={t.id} className="card p-6">
              <div className="flex items-baseline justify-between mb-2">
                <div>
                  <div className="font-display text-2xl en-only" style={{ color: "var(--ink)" }}>{t.en}</div>
                  <div className="zh-only font-zh text-xl" style={{ color: "var(--ink)" }}>{t.zh}</div>
                </div>
                <div className="font-mono text-[11px]" style={{ color: "var(--ink-mute)" }}>{t.years}</div>
              </div>
              <div className="font-display italic text-[15px] plane-accent mb-3">
                <span className="en-only">{t.tagline.en}</span>
                <span className="zh-only font-zh">{t.tagline.zh}</span>
              </div>
              <p className="text-[14px] leading-[1.75]" style={{ color: "var(--ink-dim)" }}>
                <span className="en-only">{t.bio.en}</span>
                <span className="zh-only font-zh">{t.bio.zh}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <hr className="rule my-12" />

      {/* Prev / Next */}
      <section className="py-8 grid grid-cols-2 gap-4">
        <div>
          {prev && (
            <Link href={"/" + prev.id} className={"card p-4 " + prev.className + " block"}>
              <div className="eyebrow mb-1"><span className="en-only">previous plane</span><span className="zh-only">上一位面</span></div>
              <div className="flex items-center gap-3">
                <span className="font-zh text-3xl plane-accent">{prev.glyph}</span>
                <div>
                  <div className="font-display en-only" style={{ color: "var(--ink)" }}>{prev.name.en}</div>
                  <div className="zh-only font-zh" style={{ color: "var(--ink)" }}>{prev.subtitle.zh}</div>
                </div>
              </div>
            </Link>
          )}
        </div>
        <div>
          {next && (
            <Link href={"/" + next.id} className={"card p-4 " + next.className + " block text-right"}>
              <div className="eyebrow mb-1"><span className="en-only">next plane</span><span className="zh-only">下一位面</span></div>
              <div className="flex items-center justify-end gap-3">
                <div>
                  <div className="font-display en-only" style={{ color: "var(--ink)" }}>{next.name.en}</div>
                  <div className="zh-only font-zh" style={{ color: "var(--ink)" }}>{next.subtitle.zh}</div>
                </div>
                <span className="font-zh text-3xl plane-accent">{next.glyph}</span>
              </div>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}

function Row({ label_en, label_zh, en, zh, accent, italic }: { label_en: string; label_zh: string; en: string; zh: string; accent?: boolean; italic?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="eyebrow"><span className="en-only">{label_en}</span><span className="zh-only">{label_zh}</span></dt>
      <dd
        className={"text-[14px] " + (italic ? "italic " : "") + (accent ? "plane-accent " : "")}
        style={{ color: accent ? undefined : "var(--ink)" }}
      >
        <span className="en-only">{en}</span>
        <span className="zh-only font-zh">{zh}</span>
      </dd>
    </div>
  );
}

function Essay({ text, lang }: { text: string; lang: "en" | "zh" }) {
  const paragraphs = text.split(/\n\n/g).filter(Boolean);
  return (
    <div className={lang === "zh" ? "zh-only font-zh" : "en-only"}>
      {paragraphs.map((para, i) => (
        <p key={i} className="mb-5" dangerouslySetInnerHTML={{ __html: renderInline(para) }} />
      ))}
    </div>
  );
}

// Minimal **bold** inline markdown
function renderInline(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*([^*]+)\*\*/g, '<strong style="color: var(--ink); font-weight: 600">$1</strong>');
}
