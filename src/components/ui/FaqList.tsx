import { useState } from "react"
import type { Faq } from "../../content/services"

export function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="divide-y divide-navy/10 border-y border-navy/10">
      {items.map((item, index) => {
        const expanded = open === index
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-start justify-between gap-6 py-5 text-left"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span className="font-display text-lg font-semibold tracking-[-0.02em] text-navy">{item.q}</span>
              <span className="mt-1 text-gold" aria-hidden="true">
                {expanded ? "–" : "+"}
              </span>
            </button>
            {expanded ? <p className="max-w-3xl pb-5 text-sm leading-relaxed text-ink">{item.a}</p> : null}
          </div>
        )
      })}
    </div>
  )
}
