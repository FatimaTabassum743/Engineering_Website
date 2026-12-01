import { useState } from "react"
import { X } from "lucide-react"
import { projectCategories, projects, type ProjectCategory } from "../content/projects"
import { PageHero } from "../components/ui/PageHero"
import { Reveal } from "../components/ui/Reveal"
import { CtaBand } from "../components/ui/CtaBand"
import { Seo } from "../components/seo/Seo"

export default function ProjectsPage() {
  const [category, setCategory] = useState<ProjectCategory>("All Projects")
  const [lightbox, setLightbox] = useState<(typeof projects)[number] | null>(null)
  const visible = category === "All Projects" ? projects : projects.filter((project) => project.categories.includes(category as never))
  return (
    <>
      <Seo title="Project Portfolio | OLOID TECHNO SOLUTIONS" description="Explore the OLOID project portfolio. Project cards are clearly marked as placeholders until verified project information is supplied." path="/projects" />
      <PageHero eyebrow="Projects" title="A portfolio shaped by project execution." lede="Verified project content can be added here. The current gallery is clearly identified and contains no claimed clients or completed projects." image="/images/construction.jpg" imageAlt="Construction project under development" />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-navy/10 pb-5">
            {projectCategories.map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} className={`text-[11px] font-semibold tracking-[0.12em] uppercase ${category === item ? "text-gold" : "text-ink hover:text-navy"}`}>{item}</button>
            ))}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, index) => (
              <Reveal key={project.slug} delay={(index % 3) * 0.04}>
                <button type="button" onClick={() => setLightbox(project)} className="group block w-full text-left" aria-label={`Open details for ${project.title}`}>
                  <div className="overflow-hidden">
                    <img src={project.image} alt={project.imageAlt} loading="lazy" className="h-[380px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div className="pt-5">
                    {project.placeholder ? <p className="text-[10px] font-semibold tracking-[0.16em] text-gold uppercase">Editable placeholder</p> : null}
                    <h2 className="mt-2 font-display text-xl font-semibold">{project.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{project.summary}</p>
                    {project.location ? <p className="mt-2 text-xs text-charcoal">{project.location}</p> : null}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {lightbox ? (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-midnight/95 p-4" role="dialog" aria-modal="true" aria-label={lightbox.title}>
          <button type="button" onClick={() => setLightbox(null)} className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center border border-ivory/30 text-ivory" aria-label="Close project details"><X size={18} /></button>
          <div className="grid max-h-[90vh] max-w-5xl overflow-auto bg-ivory md:grid-cols-[1.2fr_0.8fr]">
            <img src={lightbox.image} alt={lightbox.imageAlt} className="h-full max-h-[75vh] w-full object-cover" />
            <div className="p-7 md:p-10">
              {lightbox.placeholder ? <p className="text-[10px] font-semibold tracking-[0.16em] text-gold uppercase">Editable project placeholder</p> : null}
              <h2 className="mt-3 font-display text-3xl font-semibold">{lightbox.title}</h2>
              <p className="mt-5 text-sm leading-[1.8] text-ink">{lightbox.summary}</p>
              <p className="mt-6 text-xs font-semibold tracking-[0.12em] uppercase">{lightbox.categories.join(" • ")}</p>
            </div>
          </div>
        </div>
      ) : null}
      <CtaBand />
    </>
  )
}
