import Link from "next/link";
import Pic from "@/components/Pic";
import Icon from "@/components/Icon";
import Kinetic from "@/components/Kinetic";
import ArtForms from "@/components/ArtForms";
import QuoteSlider from "@/components/QuoteSlider";
import EnquiryForm from "@/components/EnquiryForm";
import { courses, guru, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero: the logo's stage-lamp halo behind the dancers */}
      <section className="sec sec--hero hero" aria-label="Welcome">
        <div className="hero__grid">
          <div className="hero__copy">
            <Kinetic text="The art of *harmony* of tradition" className="h-display" />
            <p className="lead" data-reveal>
              Bharatanatyam, Kathak, Kuchipudi, music, martial arts and yoga classes in Bangalore, each rooted in our cultural heritage.
            </p>
            <div className="btnrow" data-reveal>
              <Link href="/contact" className="btn btn--gold">
                Book now
              </Link>
              <Link href="/courses" className="btn btn--ghost">
                Our courses <Icon name="arrow" size={18} />
              </Link>
            </div>
            <ul className="hero__icons" data-stagger aria-label="Art forms">
              {courses.map((c) => (
                <li key={c.slug}>
                  <Link href={`/courses#${c.slug}`}>
                    <Pic name={c.icon} alt="" sizes="44px" />
                    <span>{c.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="hero__stage">
            <div className="halo" aria-hidden="true" />
            <svg className="halo-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="49.6" pathLength="360" />
            </svg>
            <Pic name="hero-dancers" alt="Kailasa Kaladhara dancers in Bharatanatyam costume" sizes="(min-width: 1024px) 48vw, 92vw" priority className="hero__img" />
          </div>
        </div>
      </section>

      {/* Courses: art-form switcher */}
      <section className="sec sec--tone" id="courses" aria-labelledby="h-courses">
        <div className="wrap art-wrap">
          <h2 id="h-courses" className="h-section" data-reveal>
            Our Courses
          </h2>
          <ArtForms />
        </div>
      </section>

      {/* Guru */}
      <section className="sec sec--auto guru" id="guru" aria-labelledby="h-guru">
        <div className="wrap guru__grid">
          <div className="guru__copy">
            <h2 id="h-guru" className="h-section" data-reveal>
              Our Guru
            </h2>
            <p className="guru__name" data-reveal>
              {guru.name}
            </p>
            <p className="guru__intro" data-reveal>
              A dancer, choreographer and teacher for two decades, devoted to Bharatanatyam since the age of five.
            </p>
            <ul className="ticks" data-stagger>
              {guru.credentials.map((c) => (
                <li key={c}>
                  <Icon name="check" size={18} />
                  {c}
                </li>
              ))}
            </ul>
            <ul className="chips" data-stagger>
              {guru.accolades.map((a) => (
                <li key={a} className="chip chip--gold">
                  <Icon name="award" size={16} />
                  {a}
                </li>
              ))}
            </ul>
            <Link href="/about#founder" className="btn btn--ghost" data-reveal>
              Meet the Guru <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div className="guru__mosaic">
            <div className="tile tile--arch" data-clip>
              <Pic name="guru-portrait" alt={guru.name} sizes="(min-width: 1024px) 46vw, 100vw" position="50% 30%" />
            </div>
            <div className="tile" data-clip>
              <Pic name="guru-performance" alt="Dr. K. Jayalakshmi Jithendra performing" sizes="(min-width: 1024px) 23vw, 50vw" />
            </div>
            <div className="tile" data-clip>
              <Pic name="award-ceremony" alt="Felicitation of Kailasa Kaladhara dancers" sizes="(min-width: 1024px) 23vw, 50vw" position="50% 35%" />
            </div>
          </div>
        </div>
      </section>

      {/* Legacy bento */}
      <section className="sec sec--tone leg" id="legacy" aria-labelledby="h-legacy">
        <div className="wrap leg__grid">
          <div className="leg__t leg__title">
            <h2 id="h-legacy" className="h-section">
              Snippets of our classical legacy
            </h2>
          </div>
          <div className="leg__p leg__p1 tile" data-clip>
            <Pic name="stage-2269" alt="Dance drama on stage" sizes="(min-width: 1024px) 1000px, 100vw" />
          </div>
          <div className="leg__t leg__a">
            <p className="leg__big">3000+</p>
            <p className="leg__sub">performances before the who’s who of many industries</p>
            <ul className="ticks ticks--sm">
              <li>
                <Icon name="star" size={16} />
                Amrit Mahotsav, before Prime Minister Sri Narendra Modi, Delhi
              </li>
              <li>
                <Icon name="star" size={16} />
                Srinivasa Kalyana: Vishnu and Padmavati across four eons
              </li>
              <li>
                <Icon name="star" size={16} />
                Navarasadurge, a dance drama with film-like stunts
              </li>
            </ul>
          </div>
          <div className="leg__p leg__p2 tile" data-clip>
            <Pic name="stage-2274" alt="Dancer in a dance drama" sizes="(min-width: 1024px) 860px, 100vw" />
          </div>
          <div className="leg__t leg__b">
            <p className="leg__big">200+</p>
            <p className="leg__sub">prestigious international performances</p>
            <ul className="leg__places">
              <li>AKKA Sammelana, Atlanta, USA</li>
              <li>JSS Auditorium, Maryland, USA</li>
              <li>Vishwakannada Sammelana, Melbourne & Sydney</li>
              <li>Radio channel inauguration, Toronto</li>
            </ul>
          </div>
          <div className="leg__p leg__p3 tile" data-clip>
            <Pic name="stage-2281" alt="Dancer in costume on stage" sizes="(min-width: 1024px) 25vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="sec tst" id="testimonials" aria-labelledby="h-tst">
        <div className="wrap tst__grid">
          <div className="tst__panel">
            <h2 id="h-tst" className="h-section" data-reveal>
              Testimonials
            </h2>
            <QuoteSlider />
          </div>
          <div className="tst__photo tile">
            <Pic name="stage-2277" alt="Dancers performing a scene" sizes="(min-width: 1024px) 1440px, 100vw" position="80% 40%" drift />
          </div>
        </div>
      </section>

      {/* Contact: last section, shares the screen with the footer */}
      <section className="sec sec--tone contact" id="contact" aria-labelledby="h-contact">
        <div className="wrap contact__grid">
          <div className="contact__left">
          <div className="contact__info">
            <h2 id="h-contact" className="h-section" data-reveal>
              Contact Us
            </h2>
            <ul className="infolist" data-stagger>
              <li>
                <Icon name="phone" />
                <span>
                  <a href={`tel:${site.phones[0]}`}>{site.phones[0]}</a>, <a href={`tel:${site.phones[1]}`}>{site.phones[1]}</a>
                </span>
              </li>
              <li>
                <Icon name="mail" />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <Icon name="pin" />
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {site.address}
                </a>
              </li>
              <li>
                <Icon name="clock" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
          <div className="contact__map tile">
            <iframe title="Kailasa Kaladhara on Google Maps" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          </div>
          <div className="contact__form" data-reveal>
            <p className="form__title">How can we help you?</p>
            <EnquiryForm
              subject="Enquiry from the website"
              rows={2}
              fields={[
                { name: "name", label: "Your name", required: true, autoComplete: "name" },
                { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
                { name: "email", label: "Email", type: "email", autoComplete: "email", wide: true },
                { name: "message", label: "Message", type: "textarea", wide: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
