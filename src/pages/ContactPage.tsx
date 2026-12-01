import { Mail, MapPin, Phone } from "lucide-react"
import { EnquiryForm } from "../components/enquiry/EnquiryForm"
import { Reveal } from "../components/ui/Reveal"
import { SectionHeading } from "../components/ui/SectionHeading"
import { Seo } from "../components/seo/Seo"
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "../content/site"
import { WhatsAppIcon } from "../components/layout/WhatsAppIcon"

export default function ContactPage() {
  return (
    <>
      <Seo title="Contact & Free Quote | OLOID TECHNO SOLUTIONS" description="Contact OLOID TECHNO SOLUTIONS for HVAC, MEP and building system enquiries by phone, WhatsApp or our project quote form." path="/contact" />
      <section className="bg-midnight pb-16 pt-36 text-ivory">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal><p className="text-[11px] font-semibold tracking-[0.28em] text-gold uppercase">Contact us</p><h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.04] font-semibold tracking-[-0.04em] md:text-7xl">Let’s discuss your project.</h1></Reveal>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 md:px-8 lg:grid-cols-[0.72fr_1.28fr]">
          <Reveal>
            <SectionHeading eyebrow="Project enquiries" title="Speak directly with our team." />
            <div className="mt-8 space-y-px bg-navy/10">
              <a href={`tel:${PHONE_TEL}`} className="flex min-h-24 items-center gap-4 bg-ivory p-5"><Phone size={20} className="text-gold" /><span><span className="block text-[10px] tracking-[0.16em] text-charcoal uppercase">Call</span><span className="mt-1 block font-semibold">{PHONE_DISPLAY}</span></span></a>
              <a href={`mailto:${EMAIL}`} className="flex min-h-24 items-center gap-4 bg-ivory p-5"><Mail size={20} className="text-gold" /><span><span className="block text-[10px] tracking-[0.16em] text-charcoal uppercase">Email</span><span className="mt-1 block font-semibold">{EMAIL}</span></span></a>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="flex min-h-24 items-center gap-4 bg-ivory p-5"><WhatsAppIcon className="h-5 w-5 text-gold" /><span><span className="block text-[10px] tracking-[0.16em] text-charcoal uppercase">WhatsApp</span><span className="mt-1 block font-semibold">Send an enquiry</span></span></a>
              <div className="flex min-h-24 items-center gap-4 bg-ivory p-5"><MapPin size={20} className="shrink-0 text-gold" /><span><span className="block text-[10px] tracking-[0.16em] text-charcoal uppercase">Project location</span><span className="mt-1 block text-sm">Add the site location in your enquiry.</span></span></div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="border border-navy/10 bg-mist p-6 md:p-10">
              <h2 className="font-display text-2xl font-semibold">Request a free quote</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink">Complete the form. On this release, confirmed enquiries open in WhatsApp unless an enquiry endpoint is configured.</p>
              <div className="mt-8"><EnquiryForm /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
