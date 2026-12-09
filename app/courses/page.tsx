import type { Metadata } from "next";
import Link from "next/link";
import Pic from "@/components/Pic";
import Icon from "@/components/Icon";
import Kinetic from "@/components/Kinetic";
import CourseExplorer from "@/components/CourseExplorer";
import { courses, timings } from "@/lib/site";

export const metadata: Metadata = {
  title: "Courses",
  description: "Bharatanatyam, Kathak, Kuchipudi, Contemporary, Carnatic music, Samanvaya Yoga, Martial Arts and Arts & Crafts courses in Bangalore.",
};

export default function Courses() {
  return (
    <>
      <section className="sec sec--hero chero" aria-label="Courses">
        <div className="chero__grid">
          <div className="chero__copy">
            <Kinetic text="Performing Arts, *Music* & Yoga Courses" className="h-display" />
            <p className="lead" data-reveal>
              Classical and contemporary dance, Carnatic music, yoga, arts & crafts and martial arts, taught in Bangalore.
            </p>
            <ul className="chero__icons" data-stagger aria-label="Choose a course">
              {courses.map((c) => (
                <li key={c.slug}>
                  <Link href={`#${c.slug}`}>
                    <Pic name={c.icon} alt="" sizes="64px" />
                    <span>{c.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="chero__mosaic">
            <div className="tile chero__m1" data-clip>
              <Pic name="course-overview" alt="Dancers in a temple courtyard" sizes="(min-width: 1024px) 26vw, 50vw" priority />
            </div>
            <div className="tile chero__m2" data-clip>
              <Pic name="course-kathak" alt="Kathak dancers" sizes="(min-width: 1024px) 26vw, 50vw" priority />
            </div>
            <div className="tile chero__m3" data-clip>
              <Pic name="course-instrumental" alt="Dancer performing with musicians" sizes="(min-width: 1024px) 26vw, 50vw" />
            </div>
            <div className="tile chero__m4" data-clip>
              <Pic name="course-kuchipudi" alt="Kuchipudi duet" sizes="(min-width: 1024px) 26vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--auto sec--tone" id="explore" aria-label="Course details">
        <div className="wrap">
          <CourseExplorer />
        </div>
      </section>

      <section className="sec learn" aria-labelledby="h-learn">
        <div className="wrap learn__grid">
          <div className="learn__time panel">
            <h2 id="h-learn" className="h-section" data-reveal>
              Class timings
            </h2>
            <ul className="timetable" data-stagger>
              {timings.map((t) => (
                <li key={t.day}>
                  <span>{t.day}</span>
                  <span>{t.time}</span>
                </li>
              ))}
            </ul>
            <p className="note" data-reveal>
              Batch timings vary by branch. Call us to find the right batch.
            </p>
          </div>
          <div className="learn__mid">
          <div className="learn__exam panel panel--red">
            <h2 className="h-section" data-reveal>
              Exam preparation
            </h2>
            <p data-reveal>Praveshika and Madhyama dance exams of the Akhil Bharatiya Gandharva Mahavidyalaya board.</p>
            <p className="learn__result" data-reveal>
              <Icon name="award" size={28} /> 100% results with distinction
            </p>
          </div>
          <div className="tile" data-clip>
            <Pic name="temple-trio" alt="Three dancers in a temple" sizes="(min-width: 1024px) 30vw, 100vw" />
          </div>
          </div>
          <div className="learn__cta tile" data-clip>
            <Pic name="stage-2280" alt="Students performing on stage" sizes="(min-width: 1024px) 1060px, 150vw" drift />
            <div className="learn__ctabox">
              <Link href="/contact" className="btn btn--gold">
                Join now
              </Link>
              <Link href="/branches" className="btn btn--dark">
                Our branches <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
