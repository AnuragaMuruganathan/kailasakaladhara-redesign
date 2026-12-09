import type { Metadata } from "next";
import Link from "next/link";
import Pic from "@/components/Pic";
import Icon from "@/components/Icon";
import Gallery from "@/components/Gallery";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Stage productions, temple performances and recitals by Kailasa Kaladhara: Navarasadurge, Hejje Nadha Utsava, Alaya Adhayana and more.",
};

const albums = [
  {
    title: "Stage productions",
    images: [2269, 2273, 2270, 2274, 2275, 2276, 2271, 2277, 2280, 2281, 2282, 2264, 2265, 2267, 2268].map((n) => `stage-${n}`),
  },
  {
    title: "Hejje Nadha Utsava 2023",
    images: Array.from({ length: 18 }, (_, i) => `hejje-${i + 1}`).filter((n) => !["hejje-9", "hejje-11"].includes(n)),
  },
  {
    title: "Alaya Adhayana",
    images: ["temple-1", "g-pillars", "temple-2", "temple-3", "g-abhinaya", "g-kuchipudi", "g-ranga", "g-mudras", "g-group", "g-utsav", "g-arangetram", "temple-kathak", "kuchipudi-festival", "temple-trio"],
  },
  {
    title: "Recitals & portraits",
    images: ["g-felicitation", "guru-performance", "g-students", "course-carnatic", "g-cultural-fest", "course-bharatanatyam", "g-costume", "guru-portrait", "award-ceremony", "course-instrumental", "course-overview"],
  },
];

const events = ["Navarasadurge 2023", "Hejje Nadha Utsava 2023", "Divyanga Antharshaktihi 2023", "Alaya Adhayana 2023", "Alaya Adhayana 2021"];

export default function GalleryPage() {
  return (
    <>
      <section className="sec sec--hero ghero" aria-labelledby="h-gallery">
        <div className="wrap ghero__wrap">
          <div className="ghero__head">
            <h1 id="h-gallery" className="h-display h-display--md" data-reveal>
              Our Gallery
            </h1>
            <p className="lead" data-reveal>
              Poses, expressions and stories from our stages and temples.
            </p>
          </div>
          <Gallery albums={albums} />
        </div>
      </section>

      <section className="sec sec--tone gev" aria-labelledby="h-events">
        <div className="wrap gev__grid">
          <div className="gev__photo tile" data-clip>
            <Pic name="stage-2269" alt="Navarasadurge dance drama" sizes="(min-width: 1024px) 1400px, 150vw" drift />
          </div>
          <div className="gev__copy panel">
            <h2 id="h-events" className="h-section" data-reveal>
              Events
            </h2>
            <ul className="gev__list" data-stagger>
              {events.map((e) => (
                <li key={e}>
                  <Icon name="star" size={18} />
                  {e}
                </li>
              ))}
            </ul>
            <div className="btnrow" data-reveal>
              <a className="btn btn--gold" href={site.social[2].href} target="_blank" rel="noopener noreferrer">
                <Icon name="youtube" size={18} /> Watch on YouTube
              </a>
              <Link className="btn btn--ghost" href="/contact">
                Invite us to perform
              </Link>
            </div>
          </div>
          <div className="gev__photo tile" data-clip>
            <Pic name="stage-2282" alt="Dancer with flowing silk on stage" sizes="(min-width: 1024px) 1200px, 100vw" drift />
          </div>
        </div>
      </section>
    </>
  );
}
