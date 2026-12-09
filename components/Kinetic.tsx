"use client";
import { motion, useReducedMotion } from "motion/react";
import { Fragment, type ElementType } from "react";

/**
 * Kinetic heading: each word rises out of its own line box, letters follow with a short stagger.
 * Words wrapped in *asterisks* are set in gold.
 */
export default function Kinetic({ text, as = "h1", className, delay = 0 }: { text: string; as?: ElementType; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const Tag = as;
  const words = text.split(" ");
  let i = 0;
  return (
    <Tag className={className} aria-label={text.replace(/\*/g, "")}>
      {words.map((raw, w) => {
        const gold = raw.startsWith("*") && raw.endsWith("*");
        const word = raw.replace(/\*/g, "");
        return (
          <Fragment key={w}>
          <span className={`kin__word${gold ? " kin__gold" : ""}`} aria-hidden="true">
            {[...word].map((ch, c) => {
              const d = delay + 0.022 * i++;
              return (
                <motion.span
                  key={c}
                  className="kin__ch"
                  initial={reduce ? false : { y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
          {w < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}
