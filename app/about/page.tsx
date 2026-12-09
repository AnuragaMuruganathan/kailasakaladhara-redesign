import type { Metadata } from "next";
import Link from "next/link";
import Pic from "@/components/Pic";
import Icon from "@/components/Icon";
import Kinetic from "@/components/Kinetic";
import { guru } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "KKD School of Performing Arts: a 20-year legacy of classical dance, founded by Guru Dr. K. Jayalakshmi Jithendra Bhagavat.",
};

const pillars = [
  { title: "Wellness through dance", text: "Harmony of mind, body and spirit through Bharatanatyam.", img: "stage-2276", icon: "heart" },
  { title: "A dance community for all", text: "An inclusive space where every background is welcome.", img: "stage-2270", icon: "users" },
  { title: "Therapeutic impact", text: "Easing pain and stress through movement and expression.", img: "stage-2280", icon: "leaf" },
  { title: "Spiritual connection", text: "Inner harmony through mindful movement and culture.", img: "stage-2275", icon: "lotus" },
  { title: "Artistic excellence", text: "The highest standards of technique and expression.", img: "stage-2282", icon: "star" },
];

const workshops = [
  "Dance for healing",
  "Dance, meditation & yoga",
  "Yoga dance therapy",
  "Programs for the physically challenged",
  "Karanas & hasta mudras",
  "Dance examination preparation",
  "Programs for people with disabilities",
  "Choreography for national & international events",
];

export default function About() {
  return (
    <>
      <section className="sec sec--hero ahero" aria-label="About KKD">
        <div className="ahero__grid">
          <div className="ahero__copy">
            <Kinetic text="KKD School of *Performing* Arts" className="h-display" />
            <p className="lead" data-reveal>
              A culmination of divinity and tradition, with a deep-rooted legacy of 20 years.
            </p>
            <p className="ahero__facts" data-reveal>
              <span>
                <b>150+</b> disciples
              </span>
              <span>
                <b>20+</b> faculty
              </span>
              <span>
                <b>5</b> locations in Bangalore
              </span>
            </p>
            <p className="ahero__founder" data-reveal>
              <Icon name="award" size={22} /> Founded by Guru Smt. Dr. K. Jayalakshmi Jithendra Bhagavat
            </p>
            <div className="btnrow" data-reveal>
              <Link href="/courses" className="btn btn--gold">
                Explore courses
              </Link>
              <Link href="#founder" className="btn btn--ghost">
                About the founder <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
          <div className="ahero__photo tile" data-clip>
            <Pic name="stage-2271" alt="Kailasa Kaladhara ensemble on stage" sizes="(min-width: 1024px) 1240px, 100vw" priority drift />
          </div>
        </div>
      </section>

      <section className="sec sec--auto sec--tone amv" aria-labelledby="h-about">
        <div className="wrap amv__grid">
          <div className="amv__about panel">
            <h2 id="h-about" className="h-section" data-reveal>
              About Us
            </h2>
            <p data-reveal>
              Bharatanatyam is one of India’s oldest classical dances, rooted in the temples of Karnataka and Tamil Nadu and celebrated for its grace, purity and storytelling.
            </p>
            <p data-reveal>
              Our students train in physical rigour, intricate footwork and expression, to narrate epics, spiritual themes and history.
            </p>
          </div>
          <div className="amv__photo tile" data-clip>
            <Pic name="kuchipudi-festival" alt="Students at the annual celebration" sizes="(min-width: 1024px) 680px, 100vw" drift />
          </div>
          <div className="amv__mission panel panel--red">
            <h2 className="h-section" data-reveal>
              Our Mission & Vision
            </h2>
            <ul className="ticks" data-stagger>
              <li>
                <Icon name="check" size={18} />
                Raise awareness of India’s rich culture and heritage.
              </li>
              <li>
                <Icon name="check" size={18} />
                Foster teamwork, creativity, grace, agility and rhythm.
              </li>
              <li>
                <Icon name="check" size={18} />
                Instil respect for ancient knowledge and a drive to preserve it.
              </li>
              <li>
                <Icon name="check" size={18} />
                Empower people with disabilities to realise their potential.
              </li>
              <li>
                <Icon name="check" size={18} />A world of equal opportunity, led by love, respect and kindness.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec vals" aria-labelledby="h-values">
        <div className="wrap vals__wrap">
          <div className="vals__head">
            <h2 id="h-values" className="h-section" data-reveal>
              Our Values
            </h2>
            <ul className="vals__chips" data-stagger>
              {["Family spirit", "Trust", "Quality", "Teamwork"].map((v) => (
                <li key={v}>
                  <Icon name="lotus" size={20} />
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <div className="vals__grid" data-stagger>
            {pillars.map((p) => (
              <article key={p.title} className="pillar">
                <div className="pillar__img">
                  <Pic name={p.img} alt="" sizes="(min-width: 1024px) 980px, 100vw" />
                </div>
                <div className="pillar__body">
                  <Icon name={p.icon} size={26} className="pillar__icon" />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--auto sec--tone founder" id="founder" aria-labelledby="h-founder">
        <div className="wrap founder__grid">
          <div className="founder__art">
            <Pic name="guru-legacy" alt={guru.name} sizes="(min-width: 1024px) 34vw, 80vw" className="founder__img" />
          </div>
          <div className="founder__copy">
            <h2 id="h-founder" className="h-section" data-reveal>
              {guru.short}
            </h2>
            <ul className="ticks" data-stagger>
              <li>
                <Icon name="check" size={18} />
                Began Bharatanatyam at the age of 5, trained under Gurus and Acharyas of stellar backgrounds.
              </li>
              <li>
                <Icon name="check" size={18} />
                Two decades across many dance styles, in a supportive learning environment.
              </li>
              <li>
                <Icon name="check" size={18} />A motivational speaker with a deep spiritual outlook.
              </li>
            </ul>
            <div className="founder__cols">
              <div className="panel panel--line">
                <h3 className="h-small">Academics</h3>
                <ul className="dots">
                  <li>Pursuing PhD, Florida University</li>
                  <li>MPA, Bangalore University</li>
                  <li>BA in Dance, Akhil Bharatiya Gandharva Mahavidyalaya Mandal</li>
                  <li>BAL LLB, Bachelor of Academic Law & Legislative Law</li>
                </ul>
              </div>
              <div className="panel panel--line">
                <h3 className="h-small">Mastery</h3>
                <ul className="chips">
                  {["Bharatanatyam", "Kathak", "Kuchipudi", "Yoga", "Karate black belt", "Fusion & folk choreography", "Singing, acting, direction", "Teaching the differently abled"].map((a) => (
                    <li key={a} className="chip">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--auto offer" aria-labelledby="h-offer">
        <div className="wrap offer__grid">
          <div className="offer__photo tile" data-clip>
            <Pic name="ranga-vedarchane" alt="Ranga Vedarchane recital in a temple" sizes="(min-width: 1024px) 28vw, 100vw" position="50% 30%" drift />
          </div>
          <div className="offer__copy panel">
            <h2 id="h-offer" className="h-section" data-reveal>
              Ranga Vedarchane
            </h2>
            <p className="lead" data-reveal>
              &ldquo;A journey of offering Vedic flowers.&rdquo;
            </p>
            <p data-reveal>The dancer’s stage debut: the completion of training and the beginning of a career as a professional artist.</p>
            <Link href="/contact" className="btn btn--gold" data-reveal>
              Plan an arangetram
            </Link>
          </div>
          <div className="offer__list">
            <h2 className="h-section" data-reveal>
              Dance Workshops
            </h2>
            <ul className="offer__tiles" data-stagger>
              {workshops.map((w) => (
                <li key={w}>
                  <Icon name="lotus" size={22} />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec sec--auto sec--tone apart" aria-labelledby="h-sparshya">
        <div className="wrap apart__grid">
          <div className="apart__sangha panel panel--red">
            <h2 id="h-sparshya" className="h-section" data-reveal>
              Sparshya Sangha
            </h2>
            <p data-reveal>Our division for integrating people with disabilities into society through the arts.</p>
            <ul className="ticks" data-stagger>
              <li>
                <Icon name="check" size={18} />
                Teaching methods for the blind, slow learners and the differently abled.
              </li>
              <li>
                <Icon name="check" size={18} />
                Free coaching, exam sponsorship, scribes and financial help.
              </li>
              <li>
                <Icon name="check" size={18} />
                Help with resumes and careers in the arts, for self-reliance.
              </li>
              <li>
                <Icon name="check" size={18} />
                Dance dramas in India and abroad that share their journeys.
              </li>
            </ul>
          </div>
          <div className="apart__keys panel">
            <h2 className="h-section" data-reveal>
              What sets us apart
            </h2>
            <ul className="keys" data-stagger>
              <li>
                <Icon name="award" size={26} />
                <span>
                  <b>100% results with distinction</b> in the Praveshika and Madhyama exams of Akhil Bharatiya Gandharva Mahavidyalaya.
                </span>
              </li>
              <li>
                <Icon name="hand" size={26} />
                <span>
                  <b>Workshops</b> on mudras, yoga dance therapy and meditation with martial arts.
                </span>
              </li>
              <li>
                <Icon name="temple" size={26} />
                <span>
                  <b>Temple research</b>: field trips into the architecture of ancient temples.
                </span>
              </li>
            </ul>
          </div>
          <div className="apart__photo tile" data-clip>
            <Pic name="stage-2265" alt="Guests watching a Kailasa Kaladhara performance" sizes="(min-width: 1024px) 760px, 100vw" />
          </div>
        </div>
      </section>

      <section className="sec acc" aria-labelledby="h-acc">
        <div className="wrap acc__grid">
          <div className="acc__copy">
            <h2 id="h-acc" className="h-section" data-reveal>
              Accolades
            </h2>
            <p className="lead" data-reveal>
              Dr. K. Jayalakshmi Jithendra Bhagavat has received 26 national and international awards.
            </p>
            <ul className="acc__list" data-stagger>
              <li>
                <Icon name="award" size={22} /> Best Dancer among 16 states of India, 2003
              </li>
              <li>
                <Icon name="award" size={22} /> Kempegowda Award, 2019
              </li>
              <li>
                <Icon name="award" size={22} /> Swarashree Award, 2019
              </li>
              <li>
                <Icon name="award" size={22} /> The Arya Bhatta Award
              </li>
            </ul>
          </div>
          <div className="acc__photo acc__photo--cta tile" data-clip>
            <Pic name="award-ceremony" alt="Award ceremony with Kailasa Kaladhara dancers" sizes="(min-width: 1024px) 30vw, 100vw" />
            <div className="learn__ctabox">
              <Link href="/contact" className="btn btn--gold">
                Learn with the Guru <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
          <div className="acc__photo tile" data-clip>
            <Pic name="stage-2267" alt="Dancers honoured on stage" sizes="(min-width: 1024px) 1060px, 100vw" />
          </div>
        </div>
      </section>
    </>
  );
}
