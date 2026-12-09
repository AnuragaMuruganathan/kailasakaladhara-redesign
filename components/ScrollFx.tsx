"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide scroll choreography. Motion never leaves its section and never pins:
 *  [data-reveal]        rise + fade once on entry
 *  [data-stagger]       children rise in sequence
 *  [data-clip]          image frame wipes open from the bottom
 *  [data-drift]         image settles from scale 1.12 to 1 while its section scrolls (inside a clipped frame)
 */
export default function ScrollFx() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 22,
          opacity: 0,
          duration: 0.45,
          ease: "power3.out",
          // long lists finish as quickly as short ones
          stagger: Math.min(0.06, 0.3 / Math.max(1, el.children.length)),
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.9,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          }
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const section = el.closest("section") ?? el;
        gsap.fromTo(
          el,
          { scale: 1.12 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.6 } }
        );
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
