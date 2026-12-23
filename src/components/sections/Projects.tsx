import { motion } from 'motion/react'
import { Code2, Zap } from 'lucide-react'
import { projects, type Project } from '../../data/profile'
import { assetUrl } from '../../lib/assets'
import SectionHeading from '../ui/SectionHeading'
import TiltCard from '../ui/TiltCard'
import { GithubIcon } from '../ui/Icons'

function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <img
        src={assetUrl(project.image)}
        alt={`${project.name} screenshot`}
        width={1280}
        height={720}
        loading="lazy"
        className="aspect-video w-full object-cover object-top transition duration-700 group-hover:scale-105"
      />
    )
  }
  return (
    <div aria-hidden="true" className="relative aspect-video w-full overflow-hidden bg-panel">
      <div className="conic-spin absolute -inset-1/2 opacity-30 blur-2xl" />
      <div className="code-pattern absolute inset-0" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="glass flex h-16 w-16 items-center justify-center rounded-2xl text-neon">
          <Code2 size={28} />
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <TiltCard className="h-full">
      <article className="glass gradient-border group sweep flex h-full flex-col overflow-hidden rounded-3xl">
        <div className="relative overflow-hidden border-b border-white/5">
          <ProjectVisual project={project} />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl font-bold text-ink">{project.name}</h3>
          </div>
          <p className="mt-1 text-sm text-violet-300">{project.tagline}</p>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

          {project.impact && (
            <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-300">
              <Zap size={12} aria-hidden="true" />
              {project.impact}
            </p>
          )}

          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-md border border-neon/20 px-2 py-0.5 font-mono text-[11px] text-neon">
                {tech}
              </li>
            ))}
          </ul>

          {project.code && (
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink transition hover:text-neon"
              >
                <GithubIcon className="h-4 w-4" />
                Code
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          )}
        </div>
      </article>
    </TiltCard>
  )
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
      <SectionHeading id="projects-title" index="04" label="projects" title="Selected work" />
      <motion.ul
        className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
      >
        {projects.map((project) => (
          <motion.li
            key={project.id}
            variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          >
            <ProjectCard project={project} />
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
