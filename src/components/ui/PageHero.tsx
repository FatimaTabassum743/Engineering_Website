type PageHeroProps = {
  eyebrow: string
  title: string
  lede: string
  image: string
  imageAlt: string
}

export function PageHero({ eyebrow, title, lede, image, imageAlt }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[72vh] items-end bg-midnight text-ivory">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/80 to-midnight/45" />
      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-5 pt-36 pb-16 md:px-8">
        <p className="text-[11px] font-semibold tracking-[0.28em] text-gold uppercase">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] font-semibold tracking-[-0.035em] md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/78 md:text-lg">{lede}</p>
      </div>
    </section>
  )
}
