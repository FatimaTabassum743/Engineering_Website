import { Wrench } from "lucide-react"
import { amcItems, processSteps } from "../content/site"
import { PageHero } from "../components/ui/PageHero"
import { Reveal } from "../components/ui/Reveal"
import { SectionHeading } from "../components/ui/SectionHeading"
import { EnquiryForm } from "../components/enquiry/EnquiryForm"
import { CtaBand } from "../components/ui/CtaBand"
import { Seo } from "../components/seo/Seo"

export default function AmcPage() {
  return (
    <>
      <Seo title="HVAC AMC & Maintenance Services | OLOID TECHNO SOLUTIONS" description="Preventive and corrective HVAC maintenance, VRF and chiller servicing, inspections and annual maintenance contracts." path="/amc" />
      <PageHero eyebrow="AMC & services" title="Keep the system performing through every season." lede="Scheduled inspections, servicing and practical corrective support for the HVAC systems covered in the maintenance agreement." image="/images/rooftop-ac.jpg" imageAlt="Commercial outdoor HVAC equipment" />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal><SectionHeading eyebrow="Maintenance support" title="Reliable care after commissioning." text="Preventive maintenance helps identify wear and operating issues early. Scope and visit frequency are agreed for the equipment installed." /></Reveal>
          <Reveal delay={0.08}>
            <div className="grid gap-px bg-navy/10 sm:grid-cols-2">
              {amcItems.map((item) => (
                <div key={item} className="flex min-h-28 items-center gap-4 bg-ivory p-5"><Wrench size={18} className="shrink-0 text-gold" /><span className="text-sm font-semibold">{item}</span></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-navy py-20 text-ivory md:py-28">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal><SectionHeading eyebrow="How maintenance begins" title="Survey, agree scope, attend and document." light /></Reveal>
          <div className="mt-12 grid gap-px bg-ivory/10 md:grid-cols-3">
            {processSteps.slice(0, 3).map((step) => (
              <Reveal key={step.n}>
                <div className="min-h-64 p-6"><span className="text-xs text-gold">{step.n}</span><h3 className="mt-10 font-display text-xl">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-ivory/68">{step.text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal><SectionHeading eyebrow="Maintenance enquiry" title="Tell us about the system." text="Include the building, the system type and the service required. We do not assume a response time or an AMC coverage level until the agreement is confirmed." /></Reveal>
          <Reveal delay={0.08}><EnquiryForm defaultService="AMC & Maintenance" /></Reveal>
        </div>
      </section>
      <CtaBand service="AMC & Maintenance" />
    </>
  )
}
