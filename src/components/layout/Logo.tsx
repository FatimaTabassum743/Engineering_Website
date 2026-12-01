import { Link } from "react-router-dom"

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link to="/" className="flex flex-col leading-none" aria-label="OLOID TECHNO SOLUTIONS home">
      <span className={`font-display text-[15px] font-semibold tracking-[0.22em] ${light ? "text-ivory" : "text-navy"}`}>
        OLOID
      </span>
      <span className="mt-1 text-[9px] tracking-[0.18em] text-gold">TECHNO SOLUTIONS</span>
    </Link>
  )
}
