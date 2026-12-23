import { useState } from 'react'
import * as d3 from 'd3'
import { motion } from 'motion/react'
import { experiences, profile } from '../../data/profile'
import { formatRange, monthToDate } from '../../lib/format'
import { useInView } from '../../hooks/useInView'

const WIDTH = 920
const ROW_H = 44
const LEFT = 220
const RIGHT = 80
const TOP = 28
const BAR_H = 14

/** "Jaipur Engineering College ... (JECRC) University" -> "JECRC University" */
function shortSchoolName(school: string): string {
  const acronym = school.match(/\(([^)]+)\)/)?.[1]
  return acronym ? `${acronym} University` : school
}

interface Row {
  key: string
  title: string
  axisLabel: string
  url?: string
  subtitle: string
  start: string
  end: string | null
  color: string
  kind: 'education' | 'job'
  current: boolean
}

const EDUCATION_COLOR = '#8b5cf6'
const JOB_COLOR = '#22d3ee'
const CURRENT_COLOR = '#fbbf24'

function AxisLabel({ row, y, linked = false }: { row: Row; y: number; linked?: boolean }) {
  return (
    <text
      x={LEFT - 14}
      y={y + ROW_H / 2 + 4}
      textAnchor="end"
      fill="#e2e8f0"
      fontSize={12}
      fontFamily="Inter, sans-serif"
      className={linked ? 'cursor-pointer transition-colors hover:fill-[#22d3ee] hover:underline' : undefined}
    >
      {row.axisLabel.length > 28 ? `${row.axisLabel.slice(0, 27)}…` : row.axisLabel}
    </text>
  )
}

export default function ExperienceTimeline() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 })
  const [hovered, setHovered] = useState<string | null>(null)

  const now = new Date()
  const rows: Row[] = [
    {
      key: 'education',
      title: profile.education.school,
      axisLabel: shortSchoolName(profile.education.school),
      subtitle: profile.education.degree,
      start: profile.education.start,
      end: profile.education.end,
      color: EDUCATION_COLOR,
      kind: 'education',
      current: false,
    },
    ...[...experiences]
      .reverse()
      .map((exp) => ({
        key: exp.id,
        title: exp.company,
        axisLabel: exp.company,
        url: exp.companyUrl,
        subtitle: exp.role,
        start: exp.start,
        end: exp.end,
        color: exp.end === null ? CURRENT_COLOR : JOB_COLOR,
        kind: 'job' as const,
        current: exp.end === null,
      })),
  ]

  const x = d3
    .scaleTime()
    .domain([monthToDate('2018-07'), now])
    .range([LEFT, WIDTH - RIGHT])

  const ticks = x.ticks(d3.timeYear)
  const height = TOP + rows.length * ROW_H + 16
  const formatYear = d3.timeFormat('%Y')
  const hoveredRow = rows.find((r) => r.key === hovered) ?? null

  return (
    <div ref={ref} className="relative">
      <div className="overflow-x-auto pb-2">
        <svg
          role="figure"
          aria-label={`Timeline of education and experience from 2018 to ${formatYear(now)}`}
          viewBox={`0 0 ${WIDTH} ${height}`}
          className="min-w-[720px] w-full"
        >
          {ticks.map((t) => (
            <g key={t.getTime()} transform={`translate(${x(t)},0)`}>
              <line y1={TOP - 8} y2={height - 12} stroke="#94a3b8" strokeOpacity={0.12} />
              <text y={TOP - 14} textAnchor="middle" fill="#94a3b8" fontSize={11} fontFamily="JetBrains Mono, monospace">
                {formatYear(t)}
              </text>
            </g>
          ))}

          {rows.map((row, i) => {
            const y = TOP + i * ROW_H
            const x0 = x(monthToDate(row.start))
            const endDate = row.end ? monthToDate(row.end) : now
            const x1 = x(endDate)
            const dim = hovered !== null && hovered !== row.key
            return (
              <g
                key={row.key}
                onPointerEnter={() => setHovered(row.key)}
                onPointerLeave={() => setHovered(null)}
                opacity={dim ? 0.35 : 1}
                style={{ transition: 'opacity 0.3s' }}
              >
                {row.url ? (
                  <a href={row.url} target="_blank" rel="noopener noreferrer" aria-label={`${row.title} on LinkedIn (opens in a new tab)`}>
                    <AxisLabel row={row} y={y} linked />
                  </a>
                ) : (
                  <AxisLabel row={row} y={y} />
                )}
                <rect x={LEFT} y={y} width={WIDTH - LEFT - RIGHT} height={ROW_H} fill="transparent" />
                <motion.rect
                  x={x0}
                  y={y + (ROW_H - BAR_H) / 2}
                  width={Math.max(4, x1 - x0)}
                  height={BAR_H}
                  rx={BAR_H / 2}
                  fill={row.color}
                  fillOpacity={0.85}
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 1, delay: 0.15 * i, ease: 'easeOut' }}
                  style={{ transformBox: 'fill-box', transformOrigin: 'left center', filter: `drop-shadow(0 0 6px ${row.color})` }}
                />
                {row.current && (
                  <g transform={`translate(${x1},${y + ROW_H / 2})`}>
                    <motion.circle
                      r={5}
                      fill={CURRENT_COLOR}
                      animate={{ r: [5, 11, 5], opacity: [1, 0.3, 1] }}
                      transition={{ repeat: Infinity, duration: 1.8 }}
                    />
                    <circle r={4} fill={CURRENT_COLOR} />
                    <text x={14} y={4} fill={CURRENT_COLOR} fontSize={11} fontFamily="JetBrains Mono, monospace">
                      Present
                    </text>
                  </g>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      {hoveredRow && (
        <div
          role="tooltip"
          className="glass pointer-events-none absolute top-2 right-4 rounded-xl px-4 py-3 text-sm shadow-[0_0_30px_rgb(34_211_238/0.2)]"
        >
          <p className="font-semibold text-ink">{hoveredRow.subtitle}</p>
          <p className="text-muted">{hoveredRow.title}</p>
          <p className="mt-1 font-mono text-xs text-neon">{formatRange(hoveredRow.start, hoveredRow.end)}</p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
        <span className="inline-flex items-center gap-2"><i className="h-2 w-6 rounded-full" style={{ background: EDUCATION_COLOR }} />Education</span>
        <span className="inline-flex items-center gap-2"><i className="h-2 w-6 rounded-full" style={{ background: JOB_COLOR }} />Experience</span>
        <span className="inline-flex items-center gap-2"><i className="h-2 w-6 rounded-full" style={{ background: CURRENT_COLOR }} />Current role</span>
      </div>
    </div>
  )
}
