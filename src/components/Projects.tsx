import { useState } from 'react'
import { portfolio } from '../data/portfolio'
import type { Project } from '../types'
import Icon from './Icon'
import ImageCarousel from './ImageCarousel'
import LiveDemoButton from './LiveDemoButton'
import ProjectModal from './ProjectModal'
import Reveal from './Reveal'
import Screenshot from './Screenshot'
import SectionHeading from './SectionHeading'

const categoryOrder = [
  'Professional / Real-world',
  'Internship',
  'Academic',
  'Personal Project',
]

const projectGroups = categoryOrder
  .map((category) => ({
    category,
    projects: portfolio.projects.filter((project) => project.category === category),
  }))
  .filter((group) => group.projects.length > 0)

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="projects" className="section-padding">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          description="Client work, internship projects, academic builds, and personal projects — a mix of deployed systems and learning experiences."
        />

        <div className="space-y-16">
          {projectGroups.map((group) => (
            <div key={group.category}>
              <div className="mb-6 flex items-center gap-3">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
                  {group.category}
                </h3>
                <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[10px] font-medium text-muted">
                  {group.projects.length}
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                {group.projects.map((project, index) => (
                  <Reveal key={project.id} delay={index * 80}>
                    <article className="surface-card group flex h-full flex-col overflow-hidden transition-colors hover:border-accent/40">
                      <div className="aspect-[16/9] border-b border-line">
                        {project.screenshots?.length ? (
                          <ImageCarousel images={project.screenshots} title={project.title} />
                        ) : (
                          <Screenshot title={project.title} />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h4 className="text-lg font-semibold leading-snug text-white">
                          {project.title}
                        </h4>
                        {project.video !== undefined && (
                          <span className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-md border border-accent/30 bg-accent/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                            <Icon name="play" size={12} />
                            Demo video
                          </span>
                        )}
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                          {project.summary}
                        </p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {project.technologies.slice(0, 5).map((technology) => (
                            <li
                              key={technology}
                              className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 text-[11px] text-muted"
                            >
                              {technology}
                            </li>
                          ))}
                          {project.technologies.length > 5 && (
                            <li className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 text-[11px] text-muted">
                              +{project.technologies.length - 5} more
                            </li>
                          )}
                        </ul>
                        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                          <button
                            type="button"
                            onClick={() => setSelected(project)}
                            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-white"
                          >
                            View Details
                            <Icon name="arrowUpRight" size={16} />
                          </button>
                          {project.liveUrl !== undefined && <LiveDemoButton url={project.liveUrl} />}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  )
}
