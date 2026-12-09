"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import manifest from "@/lib/images.json";
import Pic from "./Pic";
import Icon from "./Icon";
import { slugify, useHashIndex } from "./useHashIndex";

type Album = { title: string; images: string[] };
const dims = manifest as Record<string, { w: number; h: number }>;

const ROWS = 3;

/** Spread an album over three rows, always adding to the shortest row, so the rows end close together. */
function pack(names: string[]) {
  const rows: { items: { name: string; r: number }[]; total: number }[] = Array.from({ length: ROWS }, () => ({ items: [], total: 0 }));
  for (const name of names) {
    const r = dims[name].w / dims[name].h;
    const row = rows.reduce((m, x) => (x.total < m.total ? x : m), rows[0]);
    row.items.push({ name, r });
    row.total += r;
  }
  return rows;
}

export default function Gallery({ albums }: { albums: Album[] }) {
  const [a, setA] = useHashIndex(albums.map((al) => slugify(al.title)));
  const [open, setOpen] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const album = albums[a];
  const rows = useMemo(() => pack(album.images), [album]);
  const order = useMemo(() => rows.flatMap((row) => row.items.map((t) => t.name)), [rows]);
  const maxR = Math.max(...rows.map((row) => row.total));
  const maxN = Math.max(...rows.map((row) => row.items.length));

  // braces: scroll methods may return a Promise, which React would call as a cleanup
  useEffect(() => {
    rail.current?.scrollTo({ left: 0 });
  }, [a]);

  const step = useCallback((d: number) => setOpen((v) => (v === null ? v : (v + d + order.length) % order.length)), [order.length]);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", k);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", k);
    };
  }, [open, step]);

  const scroll = (d: number) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div className="gal">
      <div className="gal__bar">
        <div className="gal__tabs" role="tablist" aria-label="Albums">
          {albums.map((al, n) => (
            <button key={al.title} role="tab" aria-selected={n === a} className={`gal__tab${n === a ? " is-on" : ""}`} onClick={() => setA(n)}>
              {n === a && <motion.span layoutId="gal-pill" className="cx__pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              <span className="cx__tablabel">{al.title}</span>
            </button>
          ))}
        </div>
        <div className="gal__arrows">
          <button className="iconbtn" onClick={() => scroll(-1)} aria-label="Scroll gallery left">
            <Icon name="left" size={22} />
          </button>
          <button className="iconbtn" onClick={() => scroll(1)} aria-label="Scroll gallery right">
            <Icon name="right" size={22} />
          </button>
        </div>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={a} ref={rail} className="gal__rail" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <div className="gal__inner" style={{ ["--maxr" as string]: maxR, ["--maxn" as string]: maxN }}>
            {rows.map((row, ri) => (
              <div key={ri} className="gal__row">
                {row.items.map((t) => (
                  <button key={t.name} className="gal__tile" style={{ flexGrow: t.r }} onClick={() => setOpen(order.indexOf(t.name))} aria-label={`Open photo from ${album.title}`}>
                    <Pic name={t.name} alt={`${album.title} performance`} sizes="(min-width: 1024px) 30vw, 80vw" />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
      <AnimatePresence>
        {open !== null && (
          <motion.div className="lb" role="dialog" aria-modal="true" aria-label={`${album.title} photo viewer`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div key={order[open]} className="lb__img" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} onClick={(e) => e.stopPropagation()}>
              <Pic name={order[open]} alt={`${album.title} performance`} sizes="90vw" priority />
            </motion.div>
            <button className="iconbtn lb__close" onClick={() => setOpen(null)} aria-label="Close" autoFocus>
              <Icon name="close" size={22} />
            </button>
            <button className="iconbtn lb__prev" onClick={(e) => (e.stopPropagation(), step(-1))} aria-label="Previous photo">
              <Icon name="left" size={22} />
            </button>
            <button className="iconbtn lb__next" onClick={(e) => (e.stopPropagation(), step(1))} aria-label="Next photo">
              <Icon name="right" size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
