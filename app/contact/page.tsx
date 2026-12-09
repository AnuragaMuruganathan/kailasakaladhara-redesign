import type { Metadata } from "next";
import Icon from "@/components/Icon";
import Pic from "@/components/Pic";
import EnquiryForm from "@/components/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Call, email or visit Kailasa Kaladhara School of Performing Arts in Jayanagar, Bangalore.",
};

export default function Contact() {
  return (
    <>
      <section className="sec sec--hero kc" aria-labelledby="h-contact">
        <div className="wrap kc__grid">
          <div className="kc__head">
            <h1 id="h-contact" className="h-display h-display--md" data-reveal>
              Contact Us
            </h1>
            <p className="lead" data-reveal>
              Questions about classes, arangetrams or studio rentals? We are happy to help.
            </p>
          </div>
          <div className="kc__cards" data-stagger>
            <div className="kc__card">
              <Icon name="pin" size={26} />
              <h2 className="h-small">Address</h2>
              <p>{site.school}</p>
              <p>{site.address}</p>
            </div>
            <div className="kc__card">
              <Icon name="clock" size={26} />
              <h2 className="h-small">Operating hours</h2>
              <p>{site.hours}</p>
              <p>{site.holiday}</p>
            </div>
            <div className="kc__card">
              <Icon name="phone" size={26} />
              <h2 className="h-small">Phone</h2>
              {[...site.phones, site.landline].map((p) => (
                <p key={p}>
                  <a href={`tel:${p.replace(/\D/g, "")}`}>{p}</a>
                </p>
              ))}
            </div>
            <div className="kc__card">
              <Icon name="mail" size={26} />
              <h2 className="h-small">Email</h2>
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
          </div>
          <div className="kc__form panel" data-reveal>
            <p className="form__title">Send us a message</p>
            <EnquiryForm
              subject="Message from the contact page"
              rows={1}
              fields={[
                { name: "name", label: "Name", required: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "message", label: "Message", type: "textarea", wide: true, required: true },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="sec sec--tone kmap" aria-label="Map">
        <div className="wrap kmap__grid">
          <div className="kmap__map tile">
            <iframe title="Kailasa Kaladhara on Google Maps" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div className="kmap__photo tile" data-clip>
            <Pic name="stage-2268" alt="Kailasa Kaladhara dancers honoured on stage" sizes="(min-width: 1024px) 940px, 160vw" />
            <div className="kmap__bar">
              <p>{site.school}</p>
              <a className="btn btn--gold" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                <Icon name="pin" size={18} /> Get directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
