import Link from "next/link";
import { nav, site } from "@/lib/site";
import Pic from "./Pic";
import Icon from "./Icon";
import FooterHeight from "./FooterHeight";

export default function Footer() {
  return (
    <footer className="ftr" id="site-footer">
      <FooterHeight />
      <div className="ftr__top">
        <Link href="/" className="ftr__brand" aria-label="Kailasa Kaladhara, home">
          <Pic name="logo" alt="" sizes="64px" className="ftr__logo" />
          <span>
            <span className="ftr__name">Kailasa Kaladhara</span>
            <span className="ftr__addr">{site.address}</span>
          </span>
        </Link>
        <nav className="ftr__nav" aria-label="Footer">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="ftr__bottom">
        <div className="ftr__contact">
          <a href={`tel:${site.phones[0]}`}>
            <Icon name="phone" size={16} /> {site.phones[0]}
          </a>
          <a href={`tel:${site.phones[1]}`}>
            <Icon name="phone" size={16} /> {site.phones[1]}
          </a>
          <a href={`mailto:${site.email}`}>
            <Icon name="mail" size={16} /> {site.email}
          </a>
        </div>
        <div className="ftr__social">
          {site.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <Icon name={s.icon} size={18} />
            </a>
          ))}
        </div>
        <p className="ftr__copy">© {new Date().getFullYear()} {site.school}</p>
      </div>
    </footer>
  );
}
