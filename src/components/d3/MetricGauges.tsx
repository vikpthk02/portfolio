import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { metrics, type Metric } from '../../data/profile'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import CountUp from '../ui/CountUp'

const SIZE = 150
const STROKE = 12
const SWEEP = 1.5 * Math.PI
const START = -SWEEP / 2

const KIND_STYLE: Record<Metric['kind'], { color: string; badge: string }> = {
  increase: { color: '#22d3ee', badge: '↑ improved' },
  decrease: { color: '#8b5cf6', badge: '↓ reduced' },
  count: { color: '#fbbf24', badge: '# total' },
}

const INNER_RADIUS = SIZE / 2 - STROKE - 2
const OUTER_RADIUS = SIZE / 2 - 2
const arc = d3.arc<d3.DefaultArcObject>().cornerRadius(STROKE / 2)

const sector = (endAngle: number) =>
  arc({ innerRadius: INNER_RADIUS, outerRadius: OUTER_RADIUS, startAngle: START, endAngle }) ?? ''

function Gauge({ metric }: { metric: Metric }) {
  const reduced = useReducedMotion()
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 })
  const pathRef = useRef<SVGPathElement>(null)
  const style = KIND_STYLE[metric.kind]
  const fraction = metric.kind === 'count' ? 1 : Math.min(100, Math.max(0, metric.value)) / 100

  useEffect(() => {
    const el = pathRef.current
    if (!el || !inView) return
    const end = START + SWEEP * fraction
    if (reduced) {
      el.setAttribute('d', sector(end))
      return
    }
    const timer = d3.timer((elapsed) => {
      const t = Math.min(1, elapsed / 1400)
      el.setAttribute('d', sector(START + (end - START) * d3.easeCubicOut(t)))
      if (t >= 1) timer.stop()
    })
    return () => timer.stop()
  }, [inView, fraction, reduced])

  return (
    <div ref={ref} className="glass gradient-border flex flex-col items-center rounded-3xl p-6 text-center">
      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
          <g transform={`translate(${SIZE / 2},${SIZE / 2})`}>
            <path d={sector(START + SWEEP)} fill="rgb(148 163 184 / 0.12)" />
            <path
              ref={pathRef}
              fill={style.color}
              style={{ filter: `drop-shadow(0 0 8px ${style.color})` }}
              d={sector(START)}
            />
          </g>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-3xl font-bold" style={{ color: style.color }}>
            <CountUp to={metric.value} suffix={metric.suffix} />
          </span>
        </div>
      </div>
      <p className="mt-4 font-semibold text-ink">{metric.label}</p>
      <p className="mt-1 font-mono text-xs" style={{ color: style.color }}>
        {style.badge}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-muted">{metric.context}</p>
    </div>
  )
}

export default function MetricGauges() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Gauge key={metric.label} metric={metric} />
      ))}
    </div>
  )
}
