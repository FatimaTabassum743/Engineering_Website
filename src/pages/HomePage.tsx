import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Building2, Check, Layers3, ShieldCheck, Wrench } from "lucide-react"
import { Link } from "react-router-dom"
import { additionalServices, cutawayPoints, hvacServices, type CutawayId } from "../content/services"
import {
  amcItems,
  highlights,
  INTRO,
  MISSION,
  processSteps,
  reasons,
  values,
  VISION,
  whatsappUrl,
} from "../content/site"
import { projects } from "../content/projects"
import { Button } from "../components/ui/Button"
import { CtaBand } from "../components/ui/CtaBand"
import { Reveal } from "../components/ui/Reveal"
import { SectionHeading } from "../components/ui/SectionHeading"
import { Seo } from "../components/seo/Seo"

export default function HomePage() {
  const reduce = useReducedMotion()
  return (
    <>
      <Seo
        title="HVAC, MEP & Building Solutions | OLOID TECHNO SOLUTIONS"
        description="OLOID TECHNO SOLUTIONS provides HVAC, VRF, chiller, MEP, building and solar solutions from planning through installation and maintenance."
        path="/"
      />
      <Hero />
      <TrustSection />
      <SolutionsSection />
      <CutawaySection />
      <AdditionalServices />
      <ProjectsSection />
      <ProcessSection />
      <AmcSection />
      <WhySection />
      <VisionMission />
      <CtaBand />
    </>
  )
}

function Hero() {
  const reduce = useReducedMotion()
  return (
    <section className="relative isolate min-h-[760px] overflow-hidden bg-midnight text-ivory lg:min-h-screen">
      <img
        src="/images/glass-tower.jpg"
        alt="Modern glass commercial building"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,24,39,.97)_0%,rgba(9,24,39,.88)_48%,rgba(9,24,39,.28)_100%)]" />
      <div className="absolute right-[5%] bottom-[-7%] hidden h-[58%] w-[38%] border-l border-t border-gold/30 lg:block">
        <div className="absolute right-0 bottom-0 h-[76%] w-[82%] border border-ivory/20 bg-navy/25 backdrop-blur-[2px]">
          <div className="absolute top-[18%] left-[12%] h-24 w-24 border border-gold/60" />
          <div className="absolute right-[14%] bottom-[20%] h-16 w-36 border border-ivory/30" />
        </div>
      </div>
      <div className="relative z-10 mx-auto flex min-h-[760px] max-w-[1180px] items-center px-5 pt-28 pb-16 md:px-8 lg:min-h-screen">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-5 text-[11px] font-semibold tracking-[0.34em] text-gold uppercase">HVAC • MEP • Building Systems</p>
          <h1 className="font-display text-[clamp(3rem,7vw,6.4rem)] leading-[0.94] font-semibold tracking-[-0.055em]">
            Engineering comfort.<br />
            <span className="text-ivory/72">Building better spaces.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/78 md:text-lg">
            Comprehensive HVAC, VRF, VRV, chiller and MEP solutions engineered for commercial, residential and institutional environments.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/solutions">Explore Our Solutions</Button>
            <Button to="/contact" variant="ghost">Get a Free Quote</Button>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-7 left-5 z-10 hidden items-center gap-3 text-[10px] tracking-[0.2em] text-ivory/55 uppercase md:flex md:left-8">
        <span className="h-px w-10 bg-gold" /> Scroll to explore
      </div>
    </section>
  )
}

function TrustSection() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal className="relative">
          <img src="/images/engineer.jpg" alt="Engineer reviewing a project" loading="lazy" className="h-[520px] w-full object-cover" />
          <div className="absolute right-[-12px] bottom-[-12px] h-32 w-32 border-r border-b border-gold" />
        </Reveal>
        <Reveal delay={0.12}>
          <SectionHeading eyebrow="The OLOID approach" title="Engineering Solutions. One Trusted Partner." />
          <p className="mt-6 max-w-xl text-base leading-[1.8] text-ink">{INTRO}</p>
          <div className="mt-9 grid grid-cols-2 gap-px bg-navy/10">
            {highlights.map((item, index) => (
              <div key={item.title} className="min-h-40 bg-ivory p-5 md:p-6">
                <span className="text-xs font-semibold text-gold">0{index + 1}</span>
                <h3 className="mt-5 font-display text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function SolutionsSection() {
  return (
    <section className="bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <Reveal><SectionHeading eyebrow="Core HVAC solutions" title="Complete HVAC Solutions for Every Space." /></Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {hvacServices.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.05}>
              <Link to={service.path} className="group block bg-ivory">
                <div className="overflow-hidden">
                  <img src={service.image} alt={service.imageAlt} loading="lazy" className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="p-6">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-gold uppercase">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-relaxed text-ink">{service.cardText}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase">
                    Explore solution <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function CutawaySection() {
  const [active, setActive] = useState<CutawayId>("outdoor")
  const selected = cutawayPoints.find((point) => point.id === active)!
  return (
    <section className="overflow-hidden bg-navy py-20 text-ivory md:py-28">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <Reveal><SectionHeading eyebrow="Interactive system view" title="Explore the Engineering Behind Comfort." light /></Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-center">
          <div className="cutaway relative h-[420px] overflow-hidden border border-ivory/10 bg-midnight md:h-[520px]" role="img" aria-label="Technical HVAC system cutaway">
            <div className="absolute inset-[10%] border border-ivory/15">
              <div className="absolute top-0 left-0 h-full w-[10%] border-r border-ivory/10" />
              <div className="absolute bottom-0 left-[10%] h-[14%] w-[90%] border-t border-ivory/10" />
              <div className="absolute top-[22%] left-[18%] h-[32%] w-[46%] border border-gold/25" />
              <div className="airflow absolute top-[34%] left-[25%] h-px w-[58%]" />
            </div>
            <div className="absolute bottom-[14%] left-[9%] h-24 w-32 border border-gold/50 bg-navy" />
            <div className="absolute right-[14%] bottom-[12%] h-28 w-40 border border-ivory/25 bg-navy" />
            <div className="absolute top-[17%] right-[26%] h-14 w-44 border border-ivory/25 bg-navy" />
            {cutawayPoints.map((point, index) => (
              <button
                key={point.id}
                type="button"
                onClick={() => setActive(point.id)}
                className={`absolute flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition ${active === point.id ? "border-gold bg-gold text-midnight" : "border-ivory/40 bg-midnight text-ivory"}`}
                style={{ left: `${20 + index * 15}%`, top: `${38 + (index % 3) * 14}%` }}
                aria-label={`Show ${point.title}`}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <Reveal>
            <div className="border-l border-gold pl-6">
              <p className="text-[10px] tracking-[0.2em] text-gold uppercase">Selected component</p>
              <h3 className="mt-3 font-display text-2xl font-semibold">{selected.title}</h3>
              <p className="mt-4 text-sm leading-[1.8] text-ivory/72">{selected.text}</p>
              <div className="mt-8 space-y-2">
                {cutawayPoints.map((point) => (
                  <button key={point.id} type="button" onClick={() => setActive(point.id)} className={`block w-full border-b py-3 text-left text-xs uppercase tracking-[0.12em] ${active === point.id ? "border-gold text-gold" : "border-ivory/10 text-ivory/55"}`}>
                    {point.title}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function AdditionalServices() {
  return (
    <section className="bg-ivory py-20 md:py-28" id="additional-services">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <Reveal><SectionHeading eyebrow="Integrated building solutions" title="Beyond Cooling. Complete Building Solutions." /></Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {additionalServices.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05}>
              <Link to={service.to} className="group grid min-h-[300px] overflow-hidden bg-navy text-ivory md:grid-cols-[0.85fr_1.15fr]">
                <img src={service.image} alt={service.imageAlt} loading="lazy" className="h-full min-h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="p-7">
                  <h3 className="font-display text-xl font-semibold">{service.title}</h3>
                  <ul className="mt-5 space-y-3">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm text-ivory/72"><Check size={14} className="mt-1 shrink-0 text-gold" />{point}</li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-gold uppercase">Explore <ArrowRight size={14} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <section className="bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal><SectionHeading eyebrow="Project portfolio" title="Delivering Projects That Make a Difference." /></Reveal>
          <Link to="/projects" className="text-[11px] font-semibold tracking-[0.16em] uppercase">View all projects <ArrowRight size={14} className="inline" /></Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <Reveal key={project.slug}>
              <article className="group">
                <div className="overflow-hidden"><img src={project.image} alt={project.imageAlt} loading="lazy" className="h-[360px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></div>
                <div className="mt-5">
                  {project.placeholder && <p className="text-[10px] font-semibold tracking-[0.16em] text-gold uppercase">Editable project placeholder</p>}
                  <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
                  <p className="mt-2 text-sm text-ink">{project.summary}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessSection() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <Reveal><SectionHeading eyebrow="Our work process" title="From Site Survey to Complete Commissioning." /></Reveal>
        <div className="mt-14 grid gap-px bg-navy/10 md:grid-cols-2 lg:grid-cols-6">
          {processSteps.map((step) => (
            <Reveal key={step.n}>
              <div className="min-h-64 bg-ivory p-5">
                <span className="font-display text-3xl font-semibold text-gold/75">{step.n}</span>
                <h3 className="mt-10 font-display text-base font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function AmcSection() {
  return (
    <section className="bg-navy py-20 text-ivory md:py-28">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <SectionHeading eyebrow="AMC & maintenance" title="Your Comfort Doesn't End at Installation." text="Reliable maintenance and service support to help keep your HVAC systems operating efficiently." light />
          <Button to="/amc" className="mt-8" variant="gold">Request Maintenance Support</Button>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid gap-px bg-ivory/10 sm:grid-cols-2">
            {amcItems.map((item) => (
              <div key={item} className="flex min-h-24 items-center gap-4 bg-navy p-5 text-sm">
                <Wrench size={18} className="shrink-0 text-gold" /> {item}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function WhySection() {
  const icons = [Layers3, Building2, ShieldCheck, Wrench]
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <Reveal><SectionHeading eyebrow="Why OLOID" title="Why OLOID TECHNO SOLUTIONS?" /></Reveal>
        <div className="mt-12 grid gap-px bg-navy/10 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = icons[index]
            return (
              <Reveal key={reason.title} delay={index * 0.05}>
                <div className="min-h-72 bg-ivory p-7">
                  <Icon size={24} className="text-gold" />
                  <h3 className="mt-10 font-display text-lg font-semibold">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink">{reason.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-navy/10 pt-6">
          {values.map((value) => <span key={value} className="text-[11px] font-semibold tracking-[0.14em] uppercase">{value}</span>)}
        </div>
      </div>
    </section>
  )
}

function VisionMission() {
  return (
    <section className="relative overflow-hidden bg-midnight py-20 text-ivory md:py-28">
      <img src="/images/architecture.jpg" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,24,39,.98),rgba(9,24,39,.72))]" />
      <div className="relative mx-auto grid max-w-[1180px] gap-px px-5 md:grid-cols-2 md:px-8">
        <Reveal className="border border-ivory/10 p-8 md:p-12"><p className="text-[11px] tracking-[0.24em] text-gold uppercase">Vision</p><p className="mt-6 font-display text-2xl leading-relaxed">{VISION}</p></Reveal>
        <Reveal className="border border-ivory/10 p-8 md:p-12" delay={0.1}><p className="text-[11px] tracking-[0.24em] text-gold uppercase">Mission</p><p className="mt-6 font-display text-2xl leading-relaxed">{MISSION}</p></Reveal>
      </div>
    </section>
  )
}
