export const projectCategories = [
  "All Projects",
  "HVAC",
  "VRF / VRV",
  "Chillers",
  "MEP",
  "Commercial",
  "Residential",
] as const

export type ProjectCategory = (typeof projectCategories)[number]

export type Project = {
  slug: string
  title: string
  categories: Exclude<ProjectCategory, "All Projects">[]
  location: string | null
  summary: string
  image: string
  imageAlt: string
  /** True until the company replaces this card with a verified project. */
  placeholder: boolean
}

/**
 * Add a real project by appending an object with placeholder: false.
 * Use a verified title, location, category and photograph. Do not add client names
 * that the company has not approved for publication.
 */
export const projects: Project[] = [
  {
    slug: "placeholder-hvac",
    title: "Placeholder — HVAC project",
    categories: ["HVAC", "Commercial"],
    location: null,
    summary:
      "Sample layout only. Replace with a verified project title, location, description and photograph.",
    image: "/images/crane.jpg",
    imageAlt: "City construction cranes. Placeholder image, not an OLOID project.",
    placeholder: true,
  },
  {
    slug: "placeholder-vrf",
    title: "Placeholder — VRF / VRV project",
    categories: ["HVAC", "VRF / VRV", "Commercial"],
    location: null,
    summary:
      "Sample layout only. Replace with a verified VRF or VRV installation once photographs and details are available.",
    image: "/images/office.jpg",
    imageAlt: "Commercial office interior. Placeholder image, not an OLOID project.",
    placeholder: true,
  },
  {
    slug: "placeholder-chillers",
    title: "Placeholder — chiller project",
    categories: ["HVAC", "Chillers"],
    location: null,
    summary:
      "Sample layout only. Replace with a verified chiller installation. No site or client is claimed here.",
    image: "/images/steel-pipes.jpg",
    imageAlt: "Industrial pipes and ventilation. Placeholder image, not an OLOID project.",
    placeholder: true,
  },
  {
    slug: "placeholder-mep",
    title: "Placeholder — MEP project",
    categories: ["MEP", "Commercial"],
    location: null,
    summary:
      "Sample layout only. Replace with a verified mechanical, electrical or plumbing project.",
    image: "/images/construction.jpg",
    imageAlt: "Building under construction. Placeholder image, not an OLOID project.",
    placeholder: true,
  },
  {
    slug: "placeholder-commercial",
    title: "Placeholder — commercial project",
    categories: ["Commercial", "HVAC"],
    location: null,
    summary:
      "Sample layout only. Replace with a verified commercial project and its photograph.",
    image: "/images/facade-detail.jpg",
    imageAlt: "Glass building facade. Placeholder image, not an OLOID project.",
    placeholder: true,
  },
  {
    slug: "placeholder-residential",
    title: "Placeholder — residential project",
    categories: ["Residential"],
    location: null,
    summary:
      "Sample layout only. Replace with a verified residential project and its photograph.",
    image: "/images/house.jpg",
    imageAlt: "Modern house exterior. Placeholder image, not an OLOID project.",
    placeholder: true,
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
