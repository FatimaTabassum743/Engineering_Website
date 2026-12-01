import { whatsappUrl } from "../../content/site"
import { WhatsAppIcon } from "./WhatsAppIcon"

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp enquiry"
      className="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center bg-gold text-midnight shadow-[0_10px_30px_rgba(9,24,39,0.25)] hover:bg-[#f2bc5c] sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  )
}
