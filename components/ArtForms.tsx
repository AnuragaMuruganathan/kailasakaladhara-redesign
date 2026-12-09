"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { courses } from "@/lib/site";
import Pic from "./Pic";
import Icon from "./Icon";

/** Home: list of art forms; hovering or focusing a name brings its photo onto the "stage". */
export default function ArtForms() {
  const [active, setActive] = useState(0);
  const c = courses[active];
  return (
    <div className="art">
      <div className="art__list" role="list" data-stagger>
        {courses.map((k, i) => (
          <Link
            role="listitem"
            key={k.slug}
            href={`/courses#${k.slug}`}
            className={`art__item${i === active ? " is-on" : ""}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <Pic name={k.icon} alt="" sizes="44px" className="art__icon" />
            <span className="art__name">{k.name}</span>
            <span className="art__desc">{k.line}</span>
            <Icon name="arrow" size={20} className="art__arrow" />
          </Link>
        ))}
      </div>
      <div className="art__stage" data-clip>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={c.slug}
            className="art__photo"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Pic name={c.img} alt={`${c.name} at Kailasa Kaladhara`} sizes="(min-width: 1024px) 40vw, 100vw" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="art__info">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={c.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
            <h3 className="art__title">{c.name}</h3>
            <p className="art__line">{c.line}</p>
            <p className="art__text">{c.text[0]}</p>
            <ul className="chips">
              {c.learn.map((l) => (
                <li key={l} className="chip">
                  {l}
                </li>
              ))}
            </ul>
            <Link href={`/courses#${c.slug}`} className="btn btn--ghost">
              View course <Icon name="arrow" size={18} />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
