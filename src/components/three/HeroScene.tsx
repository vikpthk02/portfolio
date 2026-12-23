import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useMediaQuery'

const POINT_COUNT = 2600
const CYAN = new THREE.Color('#22d3ee')
const VIOLET = new THREE.Color('#8b5cf6')

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [webgl] = useState(supportsWebGL)

  useEffect(() => {
    const container = containerRef.current
    if (!webgl || !container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100)
    camera.position.z = 9

    const base = new Float32Array(POINT_COUNT * 3)
    const colors = new Float32Array(POINT_COUNT * 3)
    const color = new THREE.Color()
    for (let i = 0; i < POINT_COUNT; i++) {
      const y = 1 - (i / (POINT_COUNT - 1)) * 2
      const radius = Math.sqrt(1 - y * y)
      const theta = i * Math.PI * (3 - Math.sqrt(5))
      base[i * 3] = Math.cos(theta) * radius * 3
      base[i * 3 + 1] = y * 3
      base[i * 3 + 2] = Math.sin(theta) * radius * 3
      color.copy(CYAN).lerp(VIOLET, (y + 1) / 2)
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(base.slice(), 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const material = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const points = new THREE.Points(geometry, material)
    const group = new THREE.Group()
    group.add(points)
    scene.add(group)

    const grid = new THREE.GridHelper(40, 40, 0x22d3ee, 0x6d28d9)
    grid.position.y = -3.4
    const gridMaterial = grid.material as THREE.LineBasicMaterial
    gridMaterial.transparent = true
    gridMaterial.opacity = 0.18
    scene.add(grid)

    const pointer = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onPointer)

    const resize = () => {
      const width = container.clientWidth
      const height = container.clientHeight
      if (width === 0 || height === 0) return
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      const narrow = width / height < 0.9
      group.position.set(narrow ? 1.4 : 0, narrow ? 2.6 : 0, 0)
      group.scale.setScalar(narrow ? 0.7 : 1)
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    let visible = true
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    intersection.observe(container)

    const draw = (time: number) => {
      const positions = geometry.getAttribute('position') as THREE.BufferAttribute
      const arr = positions.array as Float32Array
      for (let i = 0; i < POINT_COUNT; i++) {
        const bx = base[i * 3]
        const by = base[i * 3 + 1]
        const bz = base[i * 3 + 2]
        const n = Math.sin(bx * 1.4 + time * 0.9) * Math.cos(by * 1.6 - time * 0.7) + 0.5 * Math.sin(bz * 2.2 + time * 1.3)
        const s = 1 + 0.09 * n
        arr[i * 3] = bx * s
        arr[i * 3 + 1] = by * s
        arr[i * 3 + 2] = bz * s
      }
      positions.needsUpdate = true

      current.x += (pointer.x - current.x) * 0.04
      current.y += (pointer.y - current.y) * 0.04
      group.rotation.y = time * 0.08 + current.x * 0.25
      group.rotation.x = current.y * 0.15
      camera.position.x = current.x * 0.8
      camera.position.y = -current.y * 0.6
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
    }

    let frameId = 0
    const loop = (t: number) => {
      frameId = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      draw(t * 0.001)
    }

    if (reduced) {
      draw(0)
    } else {
      frameId = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onPointer)
      resizeObserver.disconnect()
      intersection.disconnect()
      geometry.dispose()
      material.dispose()
      grid.geometry.dispose()
      gridMaterial.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [webgl, reduced])

  return <div ref={containerRef} className="h-full w-full" />
}
