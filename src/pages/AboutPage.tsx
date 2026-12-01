import { PageHero } from "../components/ui/PageHero"
import { Reveal } from "../components/ui/Reveal"
import { SectionHeading } from "../components/ui/SectionHeading"
import { CtaBand } from "../components/ui/CtaBand"
import { Seo } from "../components/seo/Seo"
import { INTRO, MISSION, POSITIONING, reasons, values, VISION } from "../content/site"

export default function AboutPage() {
  return (
    <>
      <Seo title="About OLOID TECHNO SOLUTIONS | Company Profile" description="Learn about OLOID TECHNO SOLUTIONS and its integrated approach to construction, building systems and technology solutions." path="/about" />
      <PageHero eyebrow="About us" title="One team for coordinated building solutions." lede={POSITIONING} image="/images/site-crew.jpg" imageAlt="Construction and engineering team on site" />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1fr]">
          <Reveal><SectionHeading eyebrow="Company overview" title="A practical partner across the project." /></Reveal>
          <Reveal delay={0.08}><p className="text-base leading-[1.9] text-ink">{INTRO}</p></Reveal>
        </div>
      </section>
      <section className="relative overflow-hidden bg-navy py-20 text-ivory md:py-28">
        <img src="/images/plans.jpg" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-navy/75" />
        <div className="relative mx-auto grid max-w-[1180px] gap-px px-5 md:grid-cols-2 md:px-8">
          <Reveal className="border border-ivory/10 p-8 md:p-12"><p className="text-[11px] tracking-[0.24em] text-gold uppercase">Vision</p><p className="mt-6 font-display text-2xl leading-relaxed">{VISION}</p></Reveal>
          <Reveal className="border border-ivory/10 p-8 md:p-12" delay={0.08}><p className="text-[11px] tracking-[0.24em] text-gold uppercase">Mission</p><p className="mt-6 font-display text-2xl leading-relaxed">{MISSION}</p></Reveal>
        </div>
      </section>
      <section className="bg-mist py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal><SectionHeading eyebrow="Core values" title="Standards that guide every stage." /></Reveal>
          <div className="mt-12 grid gap-px bg-navy/10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value} delay={index * 0.04}><div className="min-h-44 bg-mist p-7"><span className="text-xs text-gold">0{index + 1}</span><h3 className="mt-10 font-display text-xl font-semibold">{value}</h3></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal><SectionHeading eyebrow="Our services" title="From site study to handover." /></Reveal>
          <div className="mt-12 grid gap-px bg-navy/10 md:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 0.04}><div className="min-h-72 p-7"><span className="text-xs text-gold">0{index + 1}</span><h3 className="mt-10 font-display text-lg font-semibold">{reason.title}</h3><p className="mt-3 text-sm leading-relaxed text-ink">{reason.text}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
