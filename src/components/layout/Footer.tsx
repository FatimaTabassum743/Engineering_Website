import { Link } from "react-router-dom"
import { hvacServices } from "../../content/services"
import { COMPANY, EMAIL, PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "../../content/site"
import { Logo } from "./Logo"

export function Footer() {
  return (
    <footer className="bg-navy text-ivory">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/70">
            Integrated construction, building systems and technology solutions for commercial, residential and
            institutional projects.
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">Quick links</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li><Link to="/" className="hover:text-ivory">Home</Link></li>
            <li><Link to="/about" className="hover:text-ivory">About</Link></li>
            <li><Link to="/solutions" className="hover:text-ivory">HVAC Solutions</Link></li>
            <li><Link to="/mep" className="hover:text-ivory">MEP Services</Link></li>
            <li><Link to="/projects" className="hover:text-ivory">Projects</Link></li>
            <li><Link to="/amc" className="hover:text-ivory">AMC & Maintenance</Link></li>
            <li><Link to="/contact" className="hover:text-ivory">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">HVAC solutions</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            {hvacServices.map((service) => (
              <li key={service.slug}>
                <Link to={service.path} className="hover:text-ivory">{service.navLabel}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li><a href={`tel:${PHONE_TEL}`} className="hover:text-ivory">{PHONE_DISPLAY}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-ivory">{EMAIL}</a></li>
            <li><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="hover:text-ivory">WhatsApp</a></li>
            <li>Website address to be confirmed</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <p className="mx-auto max-w-[1180px] px-5 py-5 text-xs text-ivory/55 md:px-8">
          © 2026 {COMPANY} All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}
