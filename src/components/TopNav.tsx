"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { setLang, currentLang } from "./LangBootstrap";

const NAV = [
  { href: "/", en: "Overview", zh: "总览" },
  { href: "/ren", en: "Man", zh: "人" },
  { href: "/di", en: "Earth", zh: "地" },
  { href: "/tian", en: "Heaven", zh: "天" },
  { href: "/dao", en: "Tao", zh: "道" },
  { href: "/ziran", en: "Nature", zh: "自然" },
  { href: "/wuxing", en: "Five Elements", zh: "五行" },
  { href: "/timeline", en: "Timeline", zh: "时间线" },
  { href: "/synthesis", en: "Synthesis", zh: "综合" },
];

export function TopNav() {
  const [lang, setLangState] = useState<"en" | "zh">("en");

  useEffect(() => {
    setLangState(currentLang());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail === "en" || detail === "zh") setLangState(detail);
    };
    window.addEventListener("dfz-lang-change", onChange);
    return () => window.removeEventListener("dfz-lang-change", onChange);
  }, []);

  function toggle(next: "en" | "zh") {
    setLang(next);
    setLangState(next);
  }

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "rgba(11, 10, 8, 0.85)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--line-soft)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-5 py-3 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 group">
          <span
            className="seal"
            style={{ width: 30, height: 30, borderRadius: 3, fontSize: 16 }}
          >
            道
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-base" style={{ color: "var(--ink)" }}>
              Dao Fa Ziran
            </span>
            <span className="font-zh text-[11px]" style={{ color: "var(--ink-mute)", letterSpacing: "0.18em" }}>
              道 法 自 然
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-[13px]" style={{ color: "var(--ink-dim)" }}>
          {NAV.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className="hover-cinnabar">
              <span className="en-only">{n.en}</span>
              <span className="zh-only font-zh">{n.zh}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 font-mono text-[12px]">
          <button
            type="button"
            onClick={() => toggle("en")}
            className={lang === "en" ? "" : "opacity-50 hover:opacity-100"}
            style={{
              color: lang === "en" ? "var(--ink)" : "var(--ink-mute)",
              padding: "4px 8px",
              border: "1px solid",
              borderColor: lang === "en" ? "var(--line)" : "transparent",
            }}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => toggle("zh")}
            className={lang === "zh" ? "" : "opacity-50 hover:opacity-100"}
            style={{
              color: lang === "zh" ? "var(--ink)" : "var(--ink-mute)",
              padding: "4px 8px",
              border: "1px solid",
              borderColor: lang === "zh" ? "var(--line)" : "transparent",
            }}
          >
            中文
          </button>
        </div>
      </div>
    </header>
  );
}
