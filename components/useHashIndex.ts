"use client";
import { useCallback, useEffect, useState } from "react";

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Selected index kept in the URL hash, so a choice can be linked, shared and restored. */
export function useHashIndex(keys: string[]) {
  const [i, setI] = useState(0);
  const joined = keys.join("|");

  useEffect(() => {
    const read = () => {
      const k = keys.indexOf(decodeURIComponent(window.location.hash.slice(1)));
      if (k >= 0) setI(k);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
    // keys are static per page; `joined` tracks them by value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [joined]);

  const pick = useCallback(
    (n: number) => {
      setI(n);
      // replaceState: no history entry per click, and no jump to an element
      history.replaceState(null, "", `#${keys[n]}`);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [joined]
  );

  return [i, pick] as const;
}
