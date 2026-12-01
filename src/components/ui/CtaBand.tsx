import { whatsappUrl } from "../../content/site"
import { Button } from "./Button"

type CtaBandProps = {
  title?: string
  text?: string
  service?: string
}

export function CtaBand({
  title = "Let's Build Something Better Together.",
  text = "Looking for reliable HVAC, MEP or building system solutions? Let's discuss your project.",
  service,
}: CtaBandProps) {
  const quote = service ? `/contact?service=${encodeURIComponent(service)}` : "/contact"
  return (
    <section className="bg-midnight text-ivory">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.28em] text-gold uppercase">Start a project</p>
          <h2 className="mt-4 max-w-xl font-display text-4xl leading-[1.08] font-semibold tracking-[-0.035em] md:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory/75">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
          <Button to={quote}>Get a Free Quote</Button>
          <Button href={whatsappUrl()} variant="ghost">
            Talk to Our Team on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}
