import { useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import {
  enquiryMessage,
  projectTypes,
  serviceOptions,
  whatsappUrl,
  type Enquiry,
} from "../../content/site"

type Status = "idle" | "sending" | "sent" | "whatsapp" | "error"

const empty: Enquiry = {
  fullName: "",
  phone: "",
  email: "",
  company: "",
  service: "",
  location: "",
  projectType: "",
  requirements: "",
}

function validate(values: Enquiry) {
  const errors: Partial<Record<keyof Enquiry, string>> = {}
  if (values.fullName.trim().length < 2) errors.fullName = "Enter your name."
  const digits = values.phone.replace(/\D/g, "")
  if (digits.length < 10) errors.phone = "Enter a phone number we can call."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address."
  if (!values.service) errors.service = "Select a service."
  if (values.location.trim().length < 2) errors.location = "Enter the project location."
  if (!values.projectType) errors.projectType = "Select a project type."
  if (values.requirements.trim().length < 10) errors.requirements = "Add a short note about the project."
  return errors
}

const fieldClass =
  "w-full border-b border-navy/20 bg-transparent py-3 text-sm text-navy outline-none placeholder:text-charcoal/50 focus:border-gold"

export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [params] = useSearchParams()
  const preset = params.get("service") ?? defaultService
  const initial = useMemo(
    () => ({
      ...empty,
      service: serviceOptions.includes(preset as (typeof serviceOptions)[number]) ? preset : "",
    }),
    [preset],
  )
  const [values, setValues] = useState<Enquiry>(initial)
  const [honeypot, setHoneypot] = useState("")
  const [errors, setErrors] = useState<Partial<Record<keyof Enquiry, string>>>({})
  const [status, setStatus] = useState<Status>("idle")

  function update<K extends keyof Enquiry>(key: K, value: Enquiry[K]) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle")
      return
    }
    if (honeypot) return

    const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT
    if (endpoint) {
      setStatus("sending")
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        })
        if (!response.ok) throw new Error("Request failed")
        setStatus("sent")
        setValues(empty)
      } catch {
        setStatus("error")
      }
      return
    }

    window.open(whatsappUrl(enquiryMessage(values)), "_blank", "noopener,noreferrer")
    setStatus("whatsapp")
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Company website
          <input value={honeypot} onChange={(event) => setHoneypot(event.target.value)} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field label="Full name" error={errors.fullName}>
        <input className={fieldClass} value={values.fullName} autoComplete="name" onChange={(event) => update("fullName", event.target.value)} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone number" error={errors.phone}>
          <input className={fieldClass} value={values.phone} inputMode="tel" autoComplete="tel" onChange={(event) => update("phone", event.target.value)} />
        </Field>
        <Field label="Email address" error={errors.email}>
          <input className={fieldClass} type="email" value={values.email} autoComplete="email" onChange={(event) => update("email", event.target.value)} />
        </Field>
      </div>
      <Field label="Company name (optional)">
        <input className={fieldClass} value={values.company} autoComplete="organization" onChange={(event) => update("company", event.target.value)} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Service required" error={errors.service}>
          <select className={fieldClass} value={values.service} onChange={(event) => update("service", event.target.value)}>
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="Project type" error={errors.projectType}>
          <select className={fieldClass} value={values.projectType} onChange={(event) => update("projectType", event.target.value)}>
            <option value="">Select a type</option>
            {projectTypes.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Project location" error={errors.location}>
        <input className={fieldClass} value={values.location} onChange={(event) => update("location", event.target.value)} />
      </Field>
      <Field label="Brief project requirements" error={errors.requirements}>
        <textarea className={`${fieldClass} min-h-28 resize-y`} value={values.requirements} onChange={(event) => update("requirements", event.target.value)} />
      </Field>

      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-gold px-5 py-3.5 text-[12px] font-semibold tracking-[0.16em] text-midnight uppercase disabled:opacity-60"
      >
        {status === "sending" ? "Sending" : "Request a Free Quote"}
      </button>

      {status === "sent" ? (
        <p className="text-sm leading-relaxed text-navy" role="status">
          Thank you. The enquiry has been sent. Our team will use the phone number or email you provided.
        </p>
      ) : null}
      {status === "whatsapp" ? (
        <p className="text-sm leading-relaxed text-navy" role="status">
          Your enquiry is ready in WhatsApp. Send that message to reach the team. If WhatsApp did not open, use the
          WhatsApp button or call +91 90633 35337. A form inbox is not connected on this site yet.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm leading-relaxed text-[#8c3a2f]" role="alert">
          The enquiry could not be sent. Please call +91 90633 35337 or use WhatsApp.
        </p>
      ) : null}
    </form>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[11px] font-semibold tracking-[0.16em] text-charcoal uppercase">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-[#8c3a2f]">{error}</span> : null}
    </label>
  )
}
