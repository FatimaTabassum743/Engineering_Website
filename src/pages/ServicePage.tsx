import { useParams } from "react-router-dom"
import { Check } from "lucide-react"
import { getService, hvacServices } from "../content/services"
import { EnquiryForm } from "../components/enquiry/EnquiryForm"
import { PageHero } from "../components/ui/PageHero"
import { SectionHeading } from "../components/ui/SectionHeading"
import { Reveal } from "../components/ui/Reveal"
import { FaqList } from "../components/ui/FaqList"
import { CtaBand } from "../components/ui/CtaBand"
import { Seo } from "../components/seo/Seo"

export default function ServicePage() {
  const { slug } = useParams()
  const service = getService(slug ?? "mep") ?? (slug ? undefined : getService("mep"))
  if (!service) return <NotFound />
  return (
    <>
      <Seo title={service.metaTitle} description={service.metaDescription} path={service.path} />
      <PageHero eyebrow={service.group === "mep" ? "MEP services" : "HVAC solution"} title={service.heroTitle} lede={service.lede} image={service.image} imageAlt={service.imageAlt} />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1fr]">
          <Reveal><SectionHeading eyebrow="System overview" title={service.title} /></Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-5 text-[15px] leading-[1.85] text-ink">
              {service.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-mist py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal><SectionHeading eyebrow="Key features" title="Built around the site and its use." /></Reveal>
          <div className="mt-12 grid gap-px bg-navy/10 md:grid-cols-2 lg:grid-cols-4">
            {service.features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.04}>
                <div className="min-h-64 bg-mist p-6">
                  <span className="text-xs font-semibold text-gold">0{index + 1}</span>
                  <h3 className="mt-12 font-display text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink">{feature.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 md:px-8 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal><SectionHeading eyebrow="Suitable applications" title="Where this solution fits." /></Reveal>
          <Reveal delay={0.08}>
            <ul className="divide-y divide-navy/10 border-y border-navy/10">
              {service.applications.map((application) => (
                <li key={application} className="flex gap-4 py-5 text-sm leading-relaxed"><Check size={17} className="mt-0.5 shrink-0 text-gold" />{application}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <section className="bg-navy py-20 text-ivory md:py-28">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal><SectionHeading eyebrow="Our approach" title="Survey, plan, supply and handover." text={service.approach} light /></Reveal>
          <div className="mt-12 grid gap-px bg-ivory/10 md:grid-cols-2 lg:grid-cols-3">
            {service.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.04}>
                <div className="min-h-56 bg-navy p-6">
                  <span className="text-xs text-gold">0{index + 1}</span>
                  <h3 className="mt-8 font-display text-lg font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-[1.75] text-ivory/68">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1fr]">
          <Reveal><SectionHeading eyebrow="Maintenance" title="Support after commissioning." text={service.amc} /></Reveal>
          <Reveal delay={0.08}><FaqList items={service.faqs} /></Reveal>
        </div>
      </section>
      {service.group === "hvac" ? (
        <section className="border-t border-navy/10 bg-mist py-16">
          <div className="mx-auto max-w-[1180px] px-5 md:px-8">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">Related HVAC solutions</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              {hvacServices.filter((item) => item.slug !== service.slug).map((item) => <a key={item.slug} href={item.path} className="text-sm underline decoration-navy/20 underline-offset-4 hover:decoration-gold">{item.title}</a>)}
            </div>
          </div>
        </section>
      ) : null}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal><SectionHeading eyebrow="Get a free quote" title="Tell us about your project." text="Share the site, the service you need and the project requirements. We will help identify the right next step." /></Reveal>
          <Reveal delay={0.08}><EnquiryForm defaultService={service.title === "MEP Services" ? "MEP Works" : service.title} /></Reveal>
        </div>
      </section>
      <CtaBand service={service.title === "MEP Services" ? "MEP Works" : service.title} />
    </>
  )
}

function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center px-5 py-32 text-center">
      <div><p className="text-gold">Service not found</p><h1 className="mt-4 font-display text-4xl">This page is not available.</h1></div>
    </section>
  )
}
