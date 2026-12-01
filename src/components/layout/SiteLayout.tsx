import { useScroll, useSpring } from "framer-motion"
import { useReducedMotion, motion } from "framer-motion"
import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { COMPANY, EMAIL, PHONE_TEL } from "../../content/site"
import { Footer } from "./Footer"
import { Navbar } from "./Navbar"
import { WhatsAppButton } from "./WhatsAppButton"

function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  if (reduce) return null
  return <motion.div className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gold" style={{ scaleX }} />
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY,
  telephone: PHONE_TEL,
  email: EMAIL,
  description:
    "Integrated construction, building systems and technology solutions, including HVAC, VRF, chiller and MEP services.",
}

export function SiteLayout() {
  return (
    <div className="min-h-screen bg-ivory text-navy">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[70] focus:bg-gold focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
