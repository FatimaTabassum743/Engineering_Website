import { ChevronDown, Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { hvacServices } from "../../content/services"
import { PHONE_TEL, whatsappUrl } from "../../content/site"
import { Logo } from "./Logo"
import { WhatsAppIcon } from "./WhatsAppIcon"

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/amc", label: "AMC & Services" },
  { to: "/contact", label: "Contact" },
]

function itemClass(active: boolean) {
  return `text-[13px] tracking-[0.08em] uppercase transition-colors ${active ? "text-gold" : "text-ivory/85 hover:text-ivory"}`
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setSolutionsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled || open ? "bg-midnight/95 backdrop-saturate-100" : "bg-transparent"}`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <NavLink to="/" className={({ isActive }) => itemClass(isActive)} end>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => itemClass(isActive)}>
            About
          </NavLink>
          <div className="group relative">
            <NavLink
              to="/solutions"
              className={({ isActive }) => `inline-flex items-center gap-1 ${itemClass(isActive)}`}
            >
              Solutions
              <ChevronDown size={14} aria-hidden="true" />
            </NavLink>
            <div className="invisible absolute top-full left-1/2 z-50 w-[340px] -translate-x-1/2 pt-4 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="border border-navy/10 bg-ivory p-2 text-navy shadow-[0_18px_50px_rgba(9,24,39,0.18)]">
                <Link to="/solutions" className="block px-3 py-2.5 text-[13px] font-semibold tracking-wide hover:bg-mist">
                  All HVAC solutions
                </Link>
                {hvacServices.map((service) => (
                  <Link
                    key={service.slug}
                    to={service.path}
                    className="block px-3 py-2.5 text-[13px] text-ink hover:bg-mist hover:text-navy"
                  >
                    {service.navLabel}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <NavLink to="/projects" className={({ isActive }) => itemClass(isActive)}>
            Projects
          </NavLink>
          <NavLink to="/amc" className={({ isActive }) => itemClass(isActive)}>
            AMC & Services
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => itemClass(isActive)}>
            Contact
          </NavLink>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp OLOID TECHNO SOLUTIONS"
            className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory hover:border-gold hover:text-gold"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <a href={`tel:${PHONE_TEL}`} className="hidden text-[12px] tracking-[0.12em] text-ivory/80 uppercase xl:inline">
            Call
          </a>
          <Link
            to="/contact"
            className="hidden bg-gold px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-midnight uppercase sm:inline-flex"
          >
            Get a Free Quote
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-ivory/10 bg-midnight lg:hidden">
          <nav className="flex max-h-[calc(100vh-76px)] flex-col overflow-y-auto px-5 py-4" aria-label="Mobile">
            {links.slice(0, 2).map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === "/"} className="border-b border-ivory/10 py-4 text-ivory">
                {link.label}
              </NavLink>
            ))}
            <button
              type="button"
              className="flex items-center justify-between border-b border-ivory/10 py-4 text-left text-ivory"
              aria-expanded={solutionsOpen}
              onClick={() => setSolutionsOpen((value) => !value)}
            >
              Solutions
              <ChevronDown size={16} className={solutionsOpen ? "rotate-180" : ""} />
            </button>
            {solutionsOpen ? (
              <div className="border-b border-ivory/10 py-2 pl-3">
                <Link to="/solutions" className="block py-2 text-sm text-ivory/80">
                  All HVAC solutions
                </Link>
                {hvacServices.map((service) => (
                  <Link key={service.slug} to={service.path} className="block py-2 text-sm text-ivory/80">
                    {service.navLabel}
                  </Link>
                ))}
              </div>
            ) : null}
            {links.slice(2).map((link) => (
              <NavLink key={link.to} to={link.to} className="border-b border-ivory/10 py-4 text-ivory">
                {link.label}
              </NavLink>
            ))}
            <Link to="/contact" className="mt-5 bg-gold px-4 py-3 text-center text-[12px] font-semibold tracking-[0.16em] text-midnight uppercase">
              Get a Free Quote
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
