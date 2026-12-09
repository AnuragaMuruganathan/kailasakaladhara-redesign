"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { testimonials } from "@/lib/site";
import Icon from "./Icon";

/** Auto-advancing testimonial slider. No numbers, no play/pause: it simply rests while hovered or focused. */
export default function QuoteSlider() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const hold = useRef(false);
  const [manual, setManual] = useState(false);
  const go = useCallback((d: number) => {
    setDir(d);
    setI((v) => (v + d + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => !hold.current && go(1), 7000);
    return () => clearInterval(t);
  }, [go]);

  const t = testimonials[i];
  return (
    <div
      className="qs"
      onMouseEnter={() => (hold.current = true)}
      onMouseLeave={() => (hold.current = false)}
      onFocus={() => (hold.current = true)}
      onBlur={() => (hold.current = false)}
    >
      <svg className="qs__mark" viewBox="0 0 64 48" aria-hidden="true">
        <path d="M0 48V28C0 12 8 2 24 0v9c-8 2-12 8-12 15h12v24zm38 0V28c0-16 8-26 24-28v9c-8 2-12 8-12 15h12v24z" fill="currentColor" />
      </svg>
      <div className="qs__viewport" aria-live={manual ? "polite" : "off"}>
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.figure
            key={i}
            custom={dir}
            initial={{ opacity: 0, x: 40 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 * dir }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
            className="qs__fig"
          >
            <blockquote className="qs__quote">{t.quote}</blockquote>
            <figcaption>
              <span className="qs__name">{t.name}</span>
              <span className="qs__role">{t.role}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="qs__people" role="tablist" aria-label="Choose a testimonial">
        {testimonials.map((p, n) => (
          <button
            key={p.name}
            role="tab"
            aria-selected={n === i}
            className={`qs__person${n === i ? " is-on" : ""}`}
            onClick={() => {
              setManual(true);
              setDir(n > i ? 1 : -1);
              setI(n);
            }}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div className="qs__nav">
        <button className="iconbtn" onClick={() => (setManual(true), go(-1))} aria-label="Previous testimonial">
          <Icon name="left" size={22} />
        </button>
        <button className="iconbtn" onClick={() => (setManual(true), go(1))} aria-label="Next testimonial">
          <Icon name="right" size={22} />
        </button>
      </div>
    </div>
  );
}
