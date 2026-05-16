"use client";

import { useEffect } from "react";

export function LangBootstrap() {
  useEffect(() => {
    const saved = (typeof window !== "undefined" && window.localStorage.getItem("dfz-lang")) || null;
    const lang = saved === "zh" || saved === "en" ? saved : "en";
    const html = document.documentElement;
    html.classList.remove("lang-en", "lang-zh");
    html.classList.add("lang-" + lang);
  }, []);
  return null;
}

export function setLang(lang: "en" | "zh") {
  if (typeof window === "undefined") return;
  window.localStorage.setItem("dfz-lang", lang);
  const html = document.documentElement;
  html.classList.remove("lang-en", "lang-zh");
  html.classList.add("lang-" + lang);
  // Force a re-render-ish; we listen via a custom event
  window.dispatchEvent(new CustomEvent("dfz-lang-change", { detail: lang }));
}

export function currentLang(): "en" | "zh" {
  if (typeof window === "undefined" || typeof document === "undefined") return "en";
  return document.documentElement.classList.contains("lang-zh") ? "zh" : "en";
}
