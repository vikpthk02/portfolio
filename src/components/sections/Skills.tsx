import { lazy, Suspense, useState } from 'react'
import { skillCategories, skills, type SkillCategory } from '../../data/profile'
import { CATEGORY_COLORS } from '../../theme/categories'
import SectionHeading from '../ui/SectionHeading'

const SkillGraph = lazy(() => import('../d3/SkillGraph'))

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | null>(null)

  const toggle = (category: SkillCategory) => {
    setActiveCategory((current) => (current === category ? null : category))
  }

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20">
      <SectionHeading id="skills-title" index="05" label="skills" title="Tools of the trade" />

      <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Filter skills by category">
        {skillCategories.map((category) => {
          const pressed = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              aria-pressed={pressed}
              onClick={() => toggle(category)}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition hover:text-ink aria-pressed:text-ink aria-pressed:ring-1"
              style={{
                color: pressed ? CATEGORY_COLORS[category] : undefined,
                boxShadow: pressed ? `0 0 24px ${CATEGORY_COLORS[category]}55` : undefined,
              }}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: CATEGORY_COLORS[category] }} aria-hidden="true" />
              {category}
            </button>
          )
        })}
      </div>

      <div className="glass gradient-border mt-8 rounded-3xl p-3 sm:p-5">
        <Suspense fallback={<div className="h-[760px] md:h-[560px]" aria-hidden="true" />}>
          <SkillGraph activeCategory={activeCategory} />
        </Suspense>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map((category) => (
          <div key={category}>
            <h3 className="font-mono text-xs tracking-wider uppercase" style={{ color: CATEGORY_COLORS[category] }}>
              {category}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {skills
                .filter((s) => s.category === category)
                .map((s) => (
                  <li
                    key={s.name}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                      s.core ? 'text-ink' : 'text-muted'
                    }`}
                    style={{ borderColor: `${CATEGORY_COLORS[category]}55` }}
                  >
                    {s.name}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
