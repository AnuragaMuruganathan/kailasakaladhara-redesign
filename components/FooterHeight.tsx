"use client";
import { useEffect } from "react";

/** Writes the real footer height into --footer-h so the last section + footer fill one screen. */
export default function FooterHeight() {
  useEffect(() => {
    const el = document.getElementById("site-footer");
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${Math.ceil(el.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return null;
}
