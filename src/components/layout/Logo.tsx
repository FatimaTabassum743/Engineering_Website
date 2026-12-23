import { Link } from "react-router-dom"
import logoUrl from "../../../logo.jpeg"

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className="block w-[118px] shrink-0 leading-none"
      aria-label="OLOID TECHNO SOLUTIONS home"
    >
      <img
        src={logoUrl}
        alt="OLOID Techno Solutions Private Limited"
        className={`h-12 w-full object-contain ${light ? "" : "mix-blend-multiply"}`}
      />
    </Link>
  )
}
