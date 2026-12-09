"use client";
import { AnimatePresence, motion } from "motion/react";
import { blog, waLink } from "@/lib/site";
import Pic from "./Pic";
import { slugify, useHashIndex } from "./useHashIndex";

const keys = blog.map((b) => slugify(b.title));

/** Latest articles: choose a title on the right to bring it to the front. */
export default function BlogExplorer() {
  const [i, setI] = useHashIndex(keys);
  const p = blog[i];
  return (
    <div className="bx">
      <div className="bx__feature">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article key={p.img} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="bx__art">
            <div className="bx__img">
              <Pic name={p.img} alt="" sizes="(min-width: 1024px) 52vw, 100vw" className="bx__fill" />
              <Pic name={p.img} alt={p.title} sizes="(min-width: 1024px) 52vw, 100vw" priority={i === 0} className="bx__main" />
            </div>
            <div className="bx__text">
              <h2 className="bx__title">{p.title}</h2>
              <p>{p.excerpt}</p>
              <a className="btn btn--gold" href={waLink(`Hello Kailasa Kaladhara, I read "${p.title}" and would like to know more.`)} target="_blank" rel="noopener noreferrer">
                Ask us about this
              </a>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
      <ul className="bx__list" data-stagger>
        {blog.map((b, n) => (
          <li key={b.img}>
            <button className={`bx__item${n === i ? " is-on" : ""}`} onClick={() => setI(n)} aria-pressed={n === i}>
              <Pic name={b.img} alt="" sizes="96px" className="bx__thumb" />
              <span>{b.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
