import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { additionalServices, hvacServices } from "../content/services"
import { PageHero } from "../components/ui/PageHero"
import { Reveal } from "../components/ui/Reveal"
import { SectionHeading } from "../components/ui/SectionHeading"
import { CtaBand } from "../components/ui/CtaBand"
import { Seo } from "../components/seo/Seo"

export default function SolutionsPage() {
  return (
    <>
      <Seo title="HVAC & Building Solutions | OLOID TECHNO SOLUTIONS" description="Explore VRF, centralised, cassette, ducted and tower air conditioning, chiller systems and MEP services." path="/solutions" />
      <PageHero eyebrow="Solutions" title="Integrated systems for complete buildings." lede="Cooling, ventilation, mechanical and electrical services planned for the way a project will be built and used." image="/images/office-ceiling.jpg" imageAlt="Commercial ceiling with coordinated HVAC services" />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal><SectionHeading eyebrow="HVAC solutions" title="A system for every kind of space." /></Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {hvacServices.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.04}>
                <Link to={service.path} className="group block border border-navy/10 bg-ivory">
                  <img src={service.image} alt={service.imageAlt} loading="lazy" className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                  <div className="p-6">
                    <h2 className="font-display text-xl font-semibold">{service.title}</h2>
                    <p className="mt-3 min-h-12 text-sm leading-relaxed text-ink">{service.cardText}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">Explore <ArrowRight size={14} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-mist py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal><SectionHeading eyebrow="Beyond HVAC" title="Complete building solutions." /></Reveal>
          <div className="mt-12 space-y-5">
            {additionalServices.map((service) => (
              <Reveal key={service.id}>
                <article id={service.id} className="grid overflow-hidden bg-ivory md:grid-cols-[0.7fr_1.3fr]">
                  <img src={service.image} alt={service.imageAlt} loading="lazy" className="h-72 w-full object-cover md:h-full" />
                  <div className="p-7 md:p-10">
                    <h2 className="font-display text-2xl font-semibold">{service.title}</h2>
                    <ul className="mt-5 grid gap-3 text-sm text-ink sm:grid-cols-2">
                      {service.points.map((point) => <li key={point} className="border-b border-navy/10 pb-3">{point}</li>)}
                    </ul>
                    <Link to={service.to} className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">Learn more <ArrowRight size={14} /></Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
