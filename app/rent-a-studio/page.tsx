import type { Metadata } from "next";
import Pic from "@/components/Pic";
import Icon from "@/components/Icon";
import Kinetic from "@/components/Kinetic";
import StudioVideo from "@/components/StudioVideo";
import EnquiryForm from "@/components/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rent a Studio",
  description: "A bright dance studio for rent in Haralur, Bangalore: rehearsals, workshops, auditions, photo shoots, jamming and small cultural events.",
};

const uses = ["Pre-wedding & dance rehearsals", "Workshops", "Auditions", "Photo shoots", "Jamming", "Small cultural events"];

const amenities: [string, string][] = [
  ["sun", "Natural light"],
  ["door", "Changing rooms"],
  ["drop", "Washrooms"],
  ["layers", "Vitrified floor"],
  ["mirror", "Full-length movable mirror"],
  ["speaker", "Audio with wireless mic"],
  ["cctv", "CCTV camera"],
  ["drop", "Drinking water dispenser"],
  ["sofa", "Lounge area"],
  ["wifi", "High-speed internet"],
  ["tv", "Smart TV"],
  ["spot", "Stage focus lighting"],
  ["car", "Roadside parking"],
  ["bolt", "Power backup"],
  ["aperture", "Photoshoot stands"],
  ["fridge", "Refrigerator"],
  ["throne", "Simhasana for Guru"],
  ["expand", "Spacious hall"],
];

const policies = [
  "Book 72 hours ahead. A slot is confirmed once paid in full.",
  "Cancellations within 24 hours are not refunded or carried forward.",
  "Arrive and leave on time. Time is not extended for late arrival.",
  "Extra hours only on request and subject to availability.",
  "Only water inside the studio during rehearsals or auditions.",
  "No hard-sole shoes, heels, boots or street shoes.",
  "Clients pay for any damage during the rental.",
  "No smoking or intoxicants in or around the studio.",
  "The studio is not liable for injuries or lost belongings.",
];

export default function Rent() {
  return (
    <>
      <section className="sec sec--hero rhero" aria-label="Dance studio for rent">
        <div className="rhero__grid">
          <div className="rhero__copy">
            <Kinetic text="Dance studio for rent in *Haralur,* Bangalore" className="h-display h-display--md" />
            <p className="lead" data-reveal>
              Kailasa Kaladhara (Vivarta Academy) rents its spacious, vibrant studio for short-term or regular use at reasonable rates.
            </p>
            <ul className="chips" data-stagger>
              {uses.map((u) => (
                <li key={u} className="chip">
                  {u}
                </li>
              ))}
            </ul>
            <div className="btnrow" data-reveal>
              <a href="#book" className="btn btn--gold">
                Book now
              </a>
              <a href="tel:9900972078" className="btn btn--ghost">
                <Icon name="phone" size={18} /> 99009 72078
              </a>
            </div>
          </div>
          <div className="rhero__media">
            <div className="rhero__video tile" data-clip>
              <StudioVideo />
            </div>
            <div className="tile" data-clip>
              <Pic name="studio-pillar" alt="Painted pillar and mural in the studio" sizes="(min-width: 1024px) 24vw, 50vw" priority />
            </div>
            <div className="tile" data-clip>
              <Pic name="studio-stage" alt="Performance in the studio" sizes="(min-width: 1024px) 24vw, 50vw" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--auto sec--tone amen" aria-labelledby="h-amen">
        <div className="wrap amen__grid">
          <div className="amen__copy">
            <h2 id="h-amen" className="h-section" data-reveal>
              Amenities
            </h2>
            <ul className="amen__list" data-stagger>
              {amenities.map(([icon, label]) => (
                <li key={label}>
                  <Icon name={icon} size={22} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="amen__tour">
            <div className="tile amen__wide" data-clip>
              <Pic name="studio-mural" alt="Studio mural with the Simhasana for the Guru" sizes="(min-width: 1024px) 44vw, 100vw" />
            </div>
            <div className="tile" data-clip>
              <Pic name="studio-room" alt="Changing room" sizes="(min-width: 1024px) 22vw, 50vw" />
            </div>
            <div className="tile" data-clip>
              <Pic name="studio-floor" alt="Room with full-length mirror" sizes="(min-width: 1024px) 22vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--auto pol" aria-labelledby="h-pol">
        <div className="wrap pol__grid">
          <div className="pol__why panel panel--red">
            <h2 className="h-section" data-reveal>
              Why Kailasa Kaladhara & Vivarta Academy
            </h2>
            <p data-reveal>Music and art make a well-rounded human being, yet these programs keep disappearing from schools.</p>
            <p data-reveal>Rent our room and equipment for music, visual and performing arts, and give your students the space to grow.</p>
          </div>
          <div className="pol__list">
            <h2 id="h-pol" className="h-section" data-reveal>
              Studio policies
            </h2>
            <ul className="pol__items" data-stagger>
              {policies.map((p) => (
                <li key={p}>
                  <Icon name="shield" size={20} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec sec--tone book" id="book" aria-labelledby="h-book">
        <div className="wrap book__grid">
          <div className="book__left">
          <div className="book__copy">
            <h2 id="h-book" className="h-section" data-reveal>
              Book now
            </h2>
            <p data-reveal>Tell us the date and duration. We confirm on WhatsApp or by phone.</p>
            <p className="iconline" data-reveal>
              <Icon name="phone" size={20} />
              <a href="tel:9900972078">99009 72078</a>
            </p>
            <p className="iconline" data-reveal>
              <Icon name="pin" size={20} />
              109/2, Haralur Main Rd, Haralur, Bengaluru 560102
            </p>
          </div>
          <div className="tile book__map" data-clip>
            <iframe title="Haralur studio on Google Maps" src={site.studioMapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          </div>
          <EnquiryForm
            className="form--3"
            rows={3}
            subject="Studio booking request"
            submit="Request booking"
            fields={[
              { name: "name", label: "Name", required: true, autoComplete: "name" },
              { name: "email", label: "Email", type: "email", autoComplete: "email" },
              { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
              { name: "place", label: "Place" },
              { name: "date", label: "Requested date", type: "date", required: true },
              { name: "duration", label: "Duration (hours)" },
              { name: "photographer", label: "Photographer or videographer arranged?", type: "choice", options: ["Yes", "No"] },
              { name: "setup", label: "Need additional setup?", type: "choice", options: ["Yes", "No"] },
              { name: "message", label: "Message", type: "textarea", wide: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
