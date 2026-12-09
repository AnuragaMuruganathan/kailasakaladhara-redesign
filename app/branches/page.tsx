import type { Metadata } from "next";
import Link from "next/link";
import Pic from "@/components/Pic";
import Icon from "@/components/Icon";
import Branches from "@/components/Branches";
import { site, timings } from "@/lib/site";

export const metadata: Metadata = {
  title: "Branches",
  description: "Kailasa Kaladhara branches in Jayanagar, Haralur, BTM Layout, Hongasandra and Chandapura, Bangalore.",
};

export default function BranchesPage() {
  return (
    <>
      <section className="sec sec--hero bhero" aria-labelledby="h-branches">
        <div className="wrap bhero__wrap">
          <div className="bhero__head">
            <h1 id="h-branches" className="h-display h-display--md" data-reveal>
              Our Branches
            </h1>
            <p className="lead" data-reveal>
              Five studios across Bangalore. Choose the one closest to you.
            </p>
          </div>
          <Branches />
        </div>
      </section>

      <section className="sec sec--tone bmap" aria-labelledby="h-time">
        <div className="wrap bmap__grid">
          <div className="bmap__time panel">
            <h2 id="h-time" className="h-section" data-reveal>
              Timings
            </h2>
            <ul className="timetable" data-stagger>
              {timings.map((t) => (
                <li key={t.day}>
                  <span>{t.day}</span>
                  <span>{t.time}</span>
                </li>
              ))}
            </ul>
            <p className="iconline" data-reveal>
              <Icon name="clock" size={20} /> Office: {site.hours}
            </p>
          </div>
          <div className="bmap__map tile">
            <iframe title="Kailasa Kaladhara on Google Maps" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div className="bmap__rent tile" data-clip>
            <Pic name="studio-wide" alt="Haralur studio hall" sizes="(min-width: 1024px) 28vw, 100vw" />
            <div className="bmap__rentbox">
              <p>Need space to rehearse? Our Haralur studio is available for rent.</p>
              <p className="iconline">
                <Icon name="pin" size={18} /> 109/2, Haralur Main Rd
              </p>
              <Link href="/rent-a-studio" className="btn btn--gold">
                Rent a studio <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
