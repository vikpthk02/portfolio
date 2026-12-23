import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { skills, skillCategories, type SkillCategory } from '../../data/profile'
import { CATEGORY_COLORS } from '../../theme/categories'

interface GraphNode extends d3.SimulationNodeDatum {
  id: string
  kind: 'hub' | 'skill'
  label: string
  category: SkillCategory
  core: boolean
  r: number
  phase: number
}

interface GraphLink extends d3.SimulationLinkDatum<GraphNode> {
  source: GraphNode
  target: GraphNode
}

interface SkillGraphProps {
  activeCategory: SkillCategory | null
}

interface Anchor {
  x: number
  y: number
}

interface Layout {
  desktop: boolean
  hubR: number
  coreR: number
  otherR: number
  hubFont: number
  coreFont: number
  otherFont: number
  linkCore: number
  linkOther: number
  radialStrength: number
}

interface LabelPlacement {
  x: number
  y: number
  anchor: 'start' | 'middle' | 'end'
  baseline: 'middle' | 'auto' | 'hanging'
}

const LABEL_COLOR = '#e2e8f0'
const INK = '#05060f'
const MOBILE_BREAKPOINT = 768

/** Splits long category hub names onto two balanced lines. */
function labelLines(node: GraphNode): string[] {
  const words = node.label.split(' ')
  if (node.kind !== 'hub' || words.length < 2 || node.label.length <= 14) return [node.label]
  let best = 1
  let bestDiff = Infinity
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length)
    if (diff < bestDiff) {
      bestDiff = diff
      best = i
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')]
}

/** Wraps a skill label into lines of at most maxChars, breaking at spaces and after hyphens. */
function wrapSkillLabel(label: string, maxChars: number): string[] {
  const tokens = label.split(' ').flatMap((word) => word.split(/(?<=-)/))
  const lines: string[] = []
  let current = ''
  for (const token of tokens) {
    const joiner = current === '' || current.endsWith('-') ? '' : ' '
    if (current !== '' && (current + joiner + token).length > maxChars) {
      lines.push(current)
      current = token
    } else {
      current = current + joiner + token
    }
  }
  if (current !== '') lines.push(current)
  return lines
}

function deriveLayout(width: number): Layout {
  if (width < MOBILE_BREAKPOINT) {
    return {
      desktop: false,
      hubR: 44,
      coreR: 12,
      otherR: 9,
      hubFont: 10,
      coreFont: 10,
      otherFont: 9,
      linkCore: 68,
      linkOther: 58,
      radialStrength: 0.25,
    }
  }
  const cell = Math.min(width / 2, 300)
  const link = Math.max(80, Math.min(150, cell * 0.34))
  return {
    desktop: true,
    hubR: 58,
    coreR: 15,
    otherR: 11,
    hubFont: 13,
    coreFont: 12,
    otherFont: 11,
    linkCore: link + 10,
    linkOther: link,
    radialStrength: 0.6,
  }
}

function layoutAnchors(width: number, height: number, desktop: boolean): Record<SkillCategory, Anchor> {
  const anchors = {} as Record<SkillCategory, Anchor>
  skillCategories.forEach((category, i) => {
    anchors[category] = desktop
      ? { x: width * (i % 2 === 0 ? 0.27 : 0.73), y: height * (i < 2 ? 0.26 : 0.74) }
      : { x: width * 0.5, y: ((i + 0.5) / skillCategories.length) * height }
  })
  return anchors
}

export default function SkillGraph({ activeCategory }: SkillGraphProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const applyFilterRef = useRef<((category: SkillCategory | null) => void) | null>(null)
  const filterRef = useRef<SkillCategory | null>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const svgEl = svgRef.current
    if (!wrap || !svgEl) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const build = (): (() => void) => {
      const width = wrap.clientWidth
      const height = wrap.clientHeight
      if (width === 0 || height === 0) return () => {}

      const layout = deriveLayout(width)
      const anchors = layoutAnchors(width, height, layout.desktop)
      const anchorOf = (d: GraphNode) => anchors[d.category]
      const insideLabel = (d: GraphNode) => d.kind === 'hub'

      const hubs: GraphNode[] = skillCategories.map((category, i) => ({
        id: `hub-${category}`,
        kind: 'hub',
        label: category,
        category,
        core: true,
        r: layout.hubR,
        phase: i,
      }))
      const hubByCategory = new Map(hubs.map((h) => [h.category, h]))
      const skillNodes: GraphNode[] = skills.map((skill, i) => ({
        id: `skill-${skill.name}`,
        kind: 'skill',
        label: skill.name,
        category: skill.category,
        core: Boolean(skill.core),
        r: skill.core ? layout.coreR : layout.otherR,
        phase: i * 0.7,
      }))
      const nodes: GraphNode[] = [...hubs, ...skillNodes]
      const skillLines = new Map(skillNodes.map((n) => [n.id, wrapSkillLabel(n.label, layout.desktop ? 99 : 9)]))
      const longestLine = (n: GraphNode) => Math.max(...(skillLines.get(n.id) ?? [n.label]).map((l) => l.length))
      const home = new Map<string, Anchor>()
      const perCategory = new Map(skillCategories.map((c) => [c, skills.filter((s) => s.category === c).length]))
      const seenInCategory = new Map<SkillCategory, number>()
      for (const node of nodes) {
        const anchor = anchorOf(node)
        let target = anchor
        if (node.kind === 'skill') {
          const k = seenInCategory.get(node.category) ?? 0
          seenInCategory.set(node.category, k + 1)
          const total = perCategory.get(node.category) ?? 1
          const angle = -Math.PI / 2 + (2 * Math.PI * k) / total
          const ring = node.core ? layout.linkCore : layout.linkOther
          target = { x: anchor.x + Math.cos(angle) * ring, y: anchor.y + Math.sin(angle) * ring }
        }
        home.set(node.id, target)
        node.x = target.x
        node.y = target.y
        node.fx = target.x
        node.fy = target.y
      }
      const links: GraphLink[] = skillNodes.map((node) => {
        const hub = hubByCategory.get(node.category)
        if (!hub) throw new Error(`Missing hub for ${node.category}`)
        return { source: hub, target: node }
      })

      const neighbours = new Map<string, Set<string>>()
      for (const node of nodes) neighbours.set(node.id, new Set([node.id]))
      for (const link of links) {
        neighbours.get(link.source.id)?.add(link.target.id)
        neighbours.get(link.target.id)?.add(link.source.id)
      }

      const svg = d3.select(svgEl)
      svg.selectAll('*').remove()
      svg.attr('width', width).attr('height', height)
      svg.classed('skill-anim', !reducedMotion)

      const defs = svg.append('defs')
      const makeGlow = (id: string, deviation: number) => {
        const filter = defs
          .append('filter')
          .attr('id', id)
          .attr('x', '-50%')
          .attr('y', '-50%')
          .attr('width', '200%')
          .attr('height', '200%')
        filter.append('feGaussianBlur').attr('stdDeviation', deviation).attr('result', 'blur')
        const merge = filter.append('feMerge')
        merge.append('feMergeNode').attr('in', 'blur')
        merge.append('feMergeNode').attr('in', 'SourceGraphic')
      }
      makeGlow('skill-glow', 3)
      makeGlow('skill-glow-strong', 7)

      const orbitLayer = svg.append('g')
      const linkLayer = svg.append('g').attr('stroke-width', 1)
      const nodeLayer = svg.append('g')

      hubs.forEach((hub, i) => {
          const orbit = orbitLayer
            .append('g')
            .attr('class', i % 2 === 0 ? 'orbit-spin' : 'orbit-spin-reverse')
            .style('transform-box', 'view-box')
            .style('transform-origin', `${hub.x ?? 0}px ${hub.y ?? 0}px`)
          orbit
            .append('circle')
            .attr('cx', hub.x ?? 0)
            .attr('cy', hub.y ?? 0)
            .attr('r', layout.linkOther)
            .attr('fill', 'none')
            .attr('stroke', CATEGORY_COLORS[hub.category])
            .attr('opacity', 0.18)
            .attr('stroke-dasharray', '2 6')
      })

      const linkSel = linkLayer
        .selectAll<SVGLineElement, GraphLink>('line')
        .data(links)
        .join('line')
        .attr('class', 'flow-link')
        .attr('stroke', (d) => CATEGORY_COLORS[d.target.category])
        .attr('stroke-opacity', 0.45)
        .attr('stroke-dasharray', '4 6')

      const nodeSel = nodeLayer
        .selectAll<SVGGElement, GraphNode>('g')
        .data(nodes)
        .join('g')
        .attr('class', 'cursor-pointer')
        .attr('tabindex', 0)
        .attr('role', 'img')
        .attr('aria-label', (d) => (d.kind === 'hub' ? `${d.label} category` : `${d.label}, ${d.category}`))

      const inner = nodeSel
        .append('g')
        .attr('class', (d) => (d.kind === 'skill' ? 'node-inner skill-inner' : 'node-inner'))
        .style('--d', (d) => `${Math.max(0, nodes.indexOf(d) - hubs.length) * 30}ms`)

      if (!reducedMotion) {
        inner
          .filter((d) => d.kind === 'hub')
          .append('circle')
          .attr('class', 'hub-pulse')
          .attr('r', (d) => d.r)
          .attr('fill', (d) => CATEGORY_COLORS[d.category])
          .style('animation-delay', (d) => `${d.phase * 0.8}s`)
      }

      const circleSel = inner
        .append('circle')
        .attr('class', 'node-circle')
        .attr('r', (d) => d.r)
        .attr('fill', (d) => CATEGORY_COLORS[d.category])
        .attr('fill-opacity', (d) => (d.kind === 'hub' ? 0.85 : 0.25))
        .attr('stroke', (d) => CATEGORY_COLORS[d.category])
        .attr('stroke-width', (d) => (d.kind === 'hub' ? 2 : 1.5))
        .attr('filter', (d) => (d.core ? 'url(#skill-glow)' : null))
        .style('transform-box', 'fill-box')
        .style('transform-origin', 'center')
        .style('transition', 'transform 0.25s ease')

      const baseLabelOpacity = (d: GraphNode) => (d.kind === 'hub' || d.core ? 0.95 : 0.75)
      const fontSize = (d: GraphNode) => (d.kind === 'hub' ? layout.hubFont : d.core ? layout.coreFont : layout.otherFont)

      const labelSel = inner
        .append('text')
        .attr('text-anchor', 'middle')
        .attr('fill', (d) => (insideLabel(d) ? INK : LABEL_COLOR))
        .attr('stroke', (d) => (insideLabel(d) ? 'none' : INK))
        .attr('stroke-width', 3)
        .attr('stroke-linejoin', 'round')
        .attr('paint-order', 'stroke')
        .attr('font-family', 'JetBrains Mono, monospace')
        .attr('font-weight', (d) => (d.kind === 'hub' ? 700 : 400))
        .attr('font-size', fontSize)
        .attr('pointer-events', 'none')
        .attr('opacity', baseLabelOpacity)

      labelSel.each(function (d) {
        if (d.kind === 'skill') {
          skillLines.get(d.id)?.forEach((line, i) => {
            d3.select(this)
              .append('tspan')
              .attr('x', 0)
              .attr('dy', i === 0 ? 0 : '1.1em')
              .text(line)
          })
          return
        }
        const lines = labelLines(d)
        const inside = insideLabel(d)
        lines.forEach((line, i) => {
          const firstDy = inside ? `${-(lines.length - 1) * 0.6 + 0.35}em` : d.r + 13
          d3.select(this)
            .append('tspan')
            .attr('x', 0)
            .attr('dy', i === 0 ? firstDy : '1.2em')
            .text(line)
        })
      })

      const skillLabelSel = labelSel.filter((d) => d.kind === 'skill')

      const placeSkillLabel = (d: GraphNode): LabelPlacement => {
        const hub = hubByCategory.get(d.category)
        const angle = Math.atan2((d.y ?? 0) - (hub?.y ?? 0), (d.x ?? 0) - (hub?.x ?? 0))
        const c = Math.cos(angle)
        const s = Math.sin(angle)
        const offset = d.r + 7
        if (c > 0.35) return { x: c * offset, y: s * offset, anchor: 'start', baseline: 'middle' }
        if (c < -0.35) return { x: c * offset, y: s * offset, anchor: 'end', baseline: 'middle' }
        return s < 0
          ? { x: 0, y: -(d.r + 6), anchor: 'middle', baseline: 'auto' }
          : { x: 0, y: d.r + 6, anchor: 'middle', baseline: 'hanging' }
      }

      const placeSkillLabels = () => {
        skillLabelSel.each(function (d) {
          const p = placeSkillLabel(d)
          const count = skillLines.get(d.id)?.length ?? 1
          const firstDy =
            p.baseline === 'hanging' ? 0 : p.baseline === 'auto' ? -(count - 1) * 1.1 : -(count - 1) * 0.55
          d3.select(this)
            .attr('x', p.x)
            .attr('y', p.y)
            .attr('text-anchor', p.anchor)
            .attr('dominant-baseline', p.baseline)
          d3.select(this)
            .selectAll('tspan')
            .attr('x', p.x)
            .attr('dy', (_, i) => (i === 0 ? `${firstDy}em` : '1.1em'))
        })
      }
      placeSkillLabels()

      let currentFilter: SkillCategory | null = filterRef.current
      let hovered: string | null = null

      const paint = () => {
        const focus = hovered ? neighbours.get(hovered) : null
        nodeSel.attr('opacity', (d) => {
          if (focus) return focus.has(d.id) ? 1 : 0.12
          if (currentFilter) return d.category === currentFilter ? 1 : 0.15
          return 1
        })
        circleSel
          .style('transform', (d) => (hovered === d.id ? 'scale(1.25)' : null))
          .attr('filter', (d) => {
            if (hovered === d.id) return 'url(#skill-glow-strong)'
            return d.core ? 'url(#skill-glow)' : null
          })
        labelSel.attr('opacity', (d) => {
          if (focus) return focus.has(d.id) ? 0.95 : 0.06
          if (currentFilter) return d.category === currentFilter ? baseLabelOpacity(d) : 0.15
          return baseLabelOpacity(d)
        })
        linkSel.attr('stroke-opacity', (d) => {
          if (focus) return focus.has(d.source.id) && focus.has(d.target.id) ? 0.8 : 0.04
          if (currentFilter) return d.target.category === currentFilter ? 0.5 : 0.06
          return 0.45
        })
      }

      applyFilterRef.current = (category) => {
        currentFilter = category
        paint()
      }

      const sim = d3
        .forceSimulation<GraphNode>(nodes)
        .force(
          'link',
          d3
            .forceLink<GraphNode, GraphLink>(links)
            .distance((d) => (d.target.core ? layout.linkCore : layout.linkOther))
            .strength(0.6),
        )
        .force(
          'radial',
          d3
            .forceRadial<GraphNode>(
              (d) => (d.core ? layout.linkCore : layout.linkOther),
              (d) => anchorOf(d).x,
              (d) => anchorOf(d).y,
            )
            .strength((d) => (d.kind === 'skill' ? layout.radialStrength : 0)),
        )
        .force(
          'charge',
          d3.forceManyBody<GraphNode>().strength((d) => (d.kind === 'hub' ? -420 : layout.desktop ? -120 : -230)),
        )
        .force(
          'collide',
          d3
            .forceCollide<GraphNode>()
            .radius((d) => (d.kind === 'hub' ? d.r + (layout.desktop ? 20 : 30) : Math.max(d.r + 18, d.label.length * 2))),
        )
        .force('x', d3.forceX<GraphNode>((d) => anchorOf(d).x).strength(0.1))
        .force('y', d3.forceY<GraphNode>((d) => anchorOf(d).y).strength(0.1))
        .force('float', () => {
          const t = performance.now() / 1000
          for (const n of nodes) {
            if (n.fx != null) continue
            n.vx = (n.vx ?? 0) + Math.sin(t * 0.8 + n.phase) * 0.012
            n.vy = (n.vy ?? 0) + Math.cos(t * 0.6 + n.phase) * 0.012
          }
        })
        .alphaTarget(0.03)
        .on('tick', () => {
          for (const n of nodes) {
            const padX = insideLabel(n)
              ? n.r + 6
              : n.kind === 'skill'
                ? n.r + 8 + 6 * longestLine(n)
                : Math.max(n.r + 6, n.label.length * 4.2)
            const lineCount = n.kind === 'skill' ? (skillLines.get(n.id)?.length ?? 1) : 1
            const padTop = n.kind === 'skill' ? n.r + 8 + 12 * lineCount : n.r + 6
            const padBottom = insideLabel(n)
              ? n.r + 6
              : n.kind === 'skill'
                ? n.r + 8 + 12 * lineCount
                : n.r + 46
            n.x = Math.max(padX, Math.min(width - padX, n.x ?? width / 2))
            n.y = Math.max(padTop, Math.min(height - padBottom, n.y ?? height / 2))
          }
          linkSel
            .attr('x1', (d) => d.source.x ?? 0)
            .attr('y1', (d) => d.source.y ?? 0)
            .attr('x2', (d) => d.target.x ?? 0)
            .attr('y2', (d) => d.target.y ?? 0)
          nodeSel.attr('transform', (d) => `translate(${d.x ?? 0},${d.y ?? 0})`)
          placeSkillLabels()
        })

      const drag = d3
        .drag<SVGGElement, GraphNode>()
        .on('start', (event, d) => {
          if (!event.active) sim.alphaTarget(0.3).restart()
          d.fx = d.x
          d.fy = d.y
        })
        .on('drag', (event, d) => {
          d.fx = Math.max(d.r, Math.min(width - d.r, event.x))
          d.fy = Math.max(d.r, Math.min(height - d.r, event.y))
        })
        .on('end', (event, d) => {
          if (!event.active) sim.alphaTarget(0.03)
          const pinned = home.get(d.id)
          d.fx = pinned?.x ?? null
          d.fy = pinned?.y ?? null
        })
      nodeSel.call(drag)

      nodeSel
        .on('pointerenter', (_event, d) => {
          hovered = d.id
          paint()
        })
        .on('pointerleave', () => {
          hovered = null
          paint()
        })
        .on('focus', (_event, d) => {
          hovered = d.id
          paint()
        })
        .on('blur', () => {
          hovered = null
          paint()
        })

      paint()

      return () => {
        sim.stop()
        applyFilterRef.current = null
        svg.selectAll('*').remove()
      }
    }

    let teardown = build()
    let lastWidth = wrap.clientWidth
    let lastHeight = wrap.clientHeight
    const resizeObserver = new ResizeObserver(() => {
      const width = wrap.clientWidth
      const height = wrap.clientHeight
      if (width === 0 || height === 0 || (width === lastWidth && height === lastHeight)) return
      lastWidth = width
      lastHeight = height
      teardown()
      teardown = build()
    })
    resizeObserver.observe(wrap)

    const entrance = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        svgEl.classList.add('is-visible')
        entrance.disconnect()
      },
      { threshold: 0.25 },
    )
    entrance.observe(wrap)

    return () => {
      resizeObserver.disconnect()
      entrance.disconnect()
      teardown()
    }
  }, [])

  useEffect(() => {
    filterRef.current = activeCategory
    applyFilterRef.current?.(activeCategory)
  }, [activeCategory])

  return (
    <div ref={wrapRef} className="relative h-[880px] w-full overflow-hidden md:h-[670px]">
      <svg
        ref={svgRef}
        role="img"
        aria-label="Interactive skill graph: categories linked to skills. Skills are also listed below."
        className="block h-full w-full"
      />
    </div>
  )
}
