"use client";
import { AnimatePresence, motion } from "motion/react";
import { branches } from "@/lib/site";
import Pic from "./Pic";
import Icon from "./Icon";
import { useHashIndex } from "./useHashIndex";

const keys = branches.map((b) => b.slug);

export default function Branches() {
  const [i, setI] = useHashIndex(keys);
  const b = branches[i];
  const dir = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Kailasa Kaladhara ${b.address}`)}`;
  return (
    <div className="br">
      <div className="br__list" role="tablist" aria-label="Branches" data-stagger>
        {branches.map((k, n) => (
          <button key={k.slug} role="tab" aria-selected={n === i} className={`br__item${n === i ? " is-on" : ""}`} onClick={() => setI(n)} onMouseEnter={() => setI(n)}>
            <span className="br__name">{k.name}</span>
            <span className="br__area">{k.area}</span>
            <Icon name="arrow" size={20} className="br__arrow" />
          </button>
        ))}
      </div>
      <div className="br__card" role="tabpanel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={b.slug} className="br__inner" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
            <div className="br__img">
              <Pic name={b.img} alt={`Dancers of ${b.name}`} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <div className="br__meta">
              <h2 className="br__title">{b.name}</h2>
              <p className="iconline">
                <Icon name="pin" size={20} /> {b.address}
              </p>
              <p className="iconline">
                <Icon name="phone" size={20} /> <a href={`tel:${b.phone}`}>{b.phone}</a>
              </p>
              <div className="btnrow">
                <a className="btn btn--gold" href={dir} target="_blank" rel="noopener noreferrer">
                  Get directions
                </a>
                <a className="btn btn--ghost" href={`tel:${b.phone}`}>
                  Call branch
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
