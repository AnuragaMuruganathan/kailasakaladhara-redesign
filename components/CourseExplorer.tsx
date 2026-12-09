"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { courses, waLink } from "@/lib/site";
import Pic from "./Pic";
import Icon from "./Icon";

/** Tabbed course explorer. Deep links (/courses#kathak) open the matching tab. */
export default function CourseExplorer() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const sync = () => {
      const k = courses.findIndex((c) => `#${c.slug}` === window.location.hash);
      if (k >= 0) {
        setI(k);
        document.getElementById("explore")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const pick = (k: number) => {
    setI(k);
    history.replaceState(null, "", `#${courses[k].slug}`);
  };
  const c = courses[i];

  return (
    <div className="cx">
      <div className="cx__tabs" role="tablist" aria-label="Courses">
        {courses.map((k, n) => (
          <button
            key={k.slug}
            id={`tab-${k.slug}`}
            role="tab"
            aria-selected={n === i}
            aria-controls="cx-panel"
            className={`cx__tab${n === i ? " is-on" : ""}`}
            onClick={() => pick(n)}
          >
            {n === i && <motion.span layoutId="cx-pill" className="cx__pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
            <span className="cx__tablabel">{k.name}</span>
          </button>
        ))}
      </div>
      <div id="cx-panel" role="tabpanel" aria-labelledby={`tab-${c.slug}`} className="cx__panel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={c.slug} className="cx__grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <motion.div className="cx__img" initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              <Pic name={c.img} alt={`${c.name} class`} sizes="(min-width: 1024px) 48vw, 100vw" />
            </motion.div>
            <div className="cx__body">
              <div className="cx__head">
                <Pic name={c.icon} alt="" sizes="64px" className="cx__icon" />
                <h3 className="cx__name">{c.name}</h3>
              </div>
              <p className="cx__line">{c.line}</p>
              {c.text.map((t) => (
                <p key={t} className="cx__text">
                  {t}
                </p>
              ))}
              <ul className="chips">
                {c.learn.map((l) => (
                  <li key={l} className="chip">
                    {l}
                  </li>
                ))}
              </ul>
              <div className="btnrow">
                <a className="btn btn--gold" href={waLink(`Hello Kailasa Kaladhara, I would like to join ${c.name} classes.`)} target="_blank" rel="noopener noreferrer">
                  Enquire now
                </a>
                <Link className="btn btn--ghost" href="/branches">
                  Find a branch <Icon name="arrow" size={18} />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
