export const COMPANY = "OLOID TECHNO SOLUTIONS PVT. LTD."
export const POSITIONING = "Integrated Construction, Building Systems & Technology Solutions."

export const PHONE_DISPLAY = "+91 90633 35337"
export const PHONE_TEL = "+919063335337"
export const EMAIL = "info@oloidtechnosolutions.com"

/**
 * Official public origin, without a trailing slash.
 * Leave empty until the company confirms the domain. The email domain is not treated as confirmed.
 */
export const PUBLIC_SITE_URL = ""

export const WHATSAPP_GREETING =
  "Hello OLOID TECHNO SOLUTIONS, I would like to enquire about your HVAC and engineering services."

export function whatsappUrl(text = WHATSAPP_GREETING) {
  return `https://wa.me/919063335337?text=${encodeURIComponent(text)}`
}

export const INTRO =
  "OLOID TECHNO SOLUTIONS PVT. LTD. provides coordinated solutions for commercial, residential and institutional projects. Our services cover civil works, glass and aluminium, MEP systems, electronics, IT products and solar solutions. We support projects from product supply and planning through installation and handover."

export const VISION =
  "To achieve complete customer satisfaction through the best design, flawless execution and dependable after-sales care, in every project we undertake."

export const MISSION =
  "We begin every project with a detailed site study and a clear plan, present a well-prepared design to the client, execute the work to the highest standard, and stay with the client after handover through AMC and responsive service, delivering the best value at every stage."

export const highlights = [
  {
    title: "Integrated Solutions",
    text: "Building works, systems and equipment coordinated through one team.",
  },
  {
    title: "Technical Expertise",
    text: "Design and installation grounded in the site, the load and how the building is used.",
  },
  {
    title: "Quality Execution",
    text: "Careful workmanship from supply through installation and handover.",
  },
  {
    title: "Reliable After-Sales Support",
    text: "Inspection, servicing and annual maintenance after the system is commissioned.",
  },
] as const

export const reasons = [
  {
    title: "One Coordinated Team",
    text: "Building works, systems, equipment and installation under one roof.",
  },
  {
    title: "Practical Solutions",
    text: "Choices that suit the site and how it is used.",
  },
  {
    title: "Quality Workmanship",
    text: "Careful work at every stage.",
  },
  {
    title: "Dependable Support",
    text: "Assistance from planning through handover and beyond.",
  },
] as const

export const values = [
  "Customer First",
  "Best Design",
  "Best Execution",
  "Preparation",
  "Lifelong Service",
  "Value",
] as const

export const processSteps = [
  {
    n: "01",
    title: "Site Survey",
    text: "Understand the site conditions, requirements and client expectations.",
  },
  {
    n: "02",
    title: "Heat Load Calculation",
    text: "Evaluate cooling requirements and calculate the appropriate system capacity.",
  },
  {
    n: "03",
    title: "Design & Planning",
    text: "Prepare a suitable technical design and project plan.",
  },
  {
    n: "04",
    title: "Supply & Installation",
    text: "Supply equipment and execute the installation.",
  },
  {
    n: "05",
    title: "Testing & Commissioning",
    text: "Inspect, test and commission the installed systems.",
  },
  {
    n: "06",
    title: "AMC & Maintenance",
    text: "Provide ongoing maintenance and after-sales support.",
  },
] as const

export const amcItems = [
  "Preventive Maintenance",
  "Corrective Maintenance",
  "HVAC Inspection",
  "VRF / VRV Maintenance",
  "Chiller Maintenance",
  "Equipment Servicing",
  "Annual Maintenance Contracts",
] as const

export const serviceOptions = [
  "VRF / VRV Systems",
  "Centralised Air Conditioning",
  "Cassette AC",
  "Ducted AC",
  "Tower AC",
  "Chiller Systems",
  "MEP Works",
  "AMC & Maintenance",
  "Other",
] as const

export const projectTypes = [
  "Commercial",
  "Residential",
  "Institutional",
  "Mixed-use",
  "Other",
] as const

export type Enquiry = {
  fullName: string
  phone: string
  email: string
  company: string
  service: string
  location: string
  projectType: string
  requirements: string
}

export function enquiryMessage(data: Enquiry) {
  return [
    "Hello OLOID TECHNO SOLUTIONS, I would like to enquire about your HVAC and engineering services.",
    "",
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    data.company ? `Company: ${data.company}` : null,
    `Service: ${data.service}`,
    `Project location: ${data.location}`,
    `Project type: ${data.projectType}`,
    `Requirements: ${data.requirements}`,
  ]
    .filter(Boolean)
    .join("\n")
}
