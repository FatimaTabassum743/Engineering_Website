import type { ReactNode } from "react"
import { Link } from "react-router-dom"

type Variant = "gold" | "ghost" | "line" | "navy"

const variants: Record<Variant, string> = {
  gold: "bg-gold text-midnight hover:bg-[#f2bc5c]",
  ghost: "border border-ivory/35 text-ivory hover:border-gold hover:text-gold",
  line: "border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-ivory",
  navy: "bg-navy text-ivory hover:bg-midnight",
}

type ButtonProps = {
  children: ReactNode
  to?: string
  href?: string
  variant?: Variant
  className?: string
  type?: "button" | "submit"
  onClick?: () => void
  disabled?: boolean
}

export function Button({
  children,
  to,
  href,
  variant = "gold",
  className = "",
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  if (href) {
    const external = href.startsWith("http")
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
