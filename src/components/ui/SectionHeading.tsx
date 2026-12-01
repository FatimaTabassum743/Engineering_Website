type SectionHeadingProps = {
  eyebrow: string
  title: string
  text?: string
  light?: boolean
}

export function SectionHeading({ eyebrow, title, text, light = false }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-[11px] font-semibold tracking-[0.28em] text-gold uppercase">{eyebrow}</p>
      <h2
        className={`mt-4 font-display text-[2rem] leading-[1.12] font-semibold tracking-[-0.03em] md:text-5xl ${light ? "text-ivory" : "text-navy"}`}
      >
        {title}
      </h2>
      {text ? (
        <p className={`mt-5 text-base leading-relaxed md:text-[17px] ${light ? "text-ivory/75" : "text-ink"}`}>
          {text}
        </p>
      ) : null}
    </div>
  )
}
