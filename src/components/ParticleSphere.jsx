import { useEffect, useRef } from 'react'

// Esfera de partículas 3D com um poliedro em wireframe no centro.
// As partículas fogem do mouse e voltam suavemente para o lugar.
// Canvas 2D puro: sem dependências extras.

const readRgb = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).join(',')

// Icosaedro subdividido uma vez (geodésica simples)
function buildGeodesic() {
  const t = (1 + Math.sqrt(5)) / 2
  let verts = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map(normalize)
  let faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ]
  const cache = new Map()
  const mid = (a, b) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`
    if (!cache.has(key)) {
      const [x1, y1, z1] = verts[a]
      const [x2, y2, z2] = verts[b]
      verts.push(normalize([(x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2]))
      cache.set(key, verts.length - 1)
    }
    return cache.get(key)
  }
  faces = faces.flatMap(([a, b, c]) => {
    const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a)
    return [[a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]]
  })
  const edges = new Set()
  faces.forEach(([a, b, c]) => {
    ;[[a, b], [b, c], [c, a]].forEach(([i, j]) => edges.add(i < j ? `${i}-${j}` : `${j}-${i}`))
  })
  return { verts, edges: [...edges].map((e) => e.split('-').map(Number)) }
}

function normalize([x, y, z]) {
  const l = Math.hypot(x, y, z)
  return [x / l, y / l, z / l]
}

function buildParticles(count) {
  const ps = []
  for (let i = 0; i < count; i++) {
    // Distribuição uniforme na esfera, concentrada perto da casca
    const u = Math.random() * 2 - 1
    const th = Math.random() * Math.PI * 2
    const s = Math.sqrt(1 - u * u)
    const r = 0.72 + Math.pow(Math.random(), 0.45) * 0.28
    const roll = Math.random()
    ps.push({
      x: s * Math.cos(th) * r,
      y: u * r,
      z: s * Math.sin(th) * r,
      // 0 = comum, 1 = destaque (azul), 2 = faísca rara
      kind: roll < 0.1 ? 1 : roll < 0.12 ? 2 : 0,
      size: 0.8 + Math.random() * 1.4,
      ox: 0, oy: 0, vx: 0, vy: 0,
    })
  }
  return ps
}

export default function ParticleSphere({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isSmall = window.innerWidth < 768
    const particles = buildParticles(isSmall ? 1400 : 3400)
    const geo = buildGeodesic()

    let w = 0, h = 0, dpr = 1
    let raf = 0
    let visible = true
    let frame = 0
    let colors = {}
    const mouse = { x: -9999, y: -9999, active: false }

    const readColors = () => {
      colors = {
        fg: readRgb('--fg'),
        accent: readRgb('--accent'),
        accentText: readRgb('--accent-text'),
        dark: document.documentElement.classList.contains('dark'),
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active = true
    }
    const onLeave = () => {
      mouse.active = false
      mouse.x = mouse.y = -9999
    }

    const draw = (time) => {
      if (frame++ % 30 === 0) readColors()
      const t = reduce ? 0 : time * 0.001
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = h / 2
      const R = Math.min(w, h) * 0.42
      const fov = 2.6

      const rotY = t * 0.12
      const rotX = 0.35 + Math.sin(t * 0.2) * 0.08
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY)
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX)

      const project = (x, y, z, scale = 1) => {
        // rotação Y, depois X
        let x1 = x * cosY - z * sinY
        let z1 = x * sinY + z * cosY
        let y1 = y * cosX - z1 * sinX
        let z2 = y * sinX + z1 * cosX
        const p = fov / (fov + z2 * scale)
        return [cx + x1 * R * scale * p, cy + y1 * R * scale * p, z2, p]
      }

      ctx.globalCompositeOperation = colors.dark ? 'lighter' : 'source-over'

      // Partículas
      const repelR = Math.min(w, h) * 0.2
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i]
        const [sx, sy, z, p] = project(pt.x, pt.y, pt.z)

        // Mouse empurra a partícula para longe (em coordenadas de tela)
        if (mouse.active && !reduce) {
          const dx = sx + pt.ox - mouse.x
          const dy = sy + pt.oy - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < repelR * repelR) {
            const d = Math.sqrt(d2) || 1
            const f = Math.pow(1 - d / repelR, 2) * 6
            pt.vx += (dx / d) * f
            pt.vy += (dy / d) * f
          }
        }
        // Mola de volta + amortecimento
        pt.vx += -pt.ox * 0.035
        pt.vy += -pt.oy * 0.035
        pt.vx *= 0.88
        pt.vy *= 0.88
        pt.ox += pt.vx
        pt.oy += pt.vy

        const depth = (1 - z) / 2 // 0 (fundo) a 1 (frente)
        const x = sx + pt.ox
        const y = sy + pt.oy
        const scatter = Math.min(Math.hypot(pt.ox, pt.oy) / 40, 1)

        if (pt.kind === 1) {
          const a = 0.25 + depth * 0.65
          const s = pt.size * p * (1.4 + scatter)
          ctx.fillStyle = `rgba(${colors.accent},${a * 0.18})`
          ctx.beginPath()
          ctx.arc(x, y, s * 2, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = `rgba(${colors.accentText},${a})`
          ctx.fillRect(x - s / 2, y - s / 2, s, s)
        } else if (pt.kind === 2) {
          const a = 0.4 + depth * 0.6
          const s = pt.size * p * 1.6
          ctx.fillStyle = `rgba(147,197,253,${a})`
          ctx.fillRect(x - s / 2, y - s / 2, s, s)
        } else {
          const a = (0.18 + depth * 0.7) * (colors.dark ? 1 : 0.85)
          const s = pt.size * p * (1 + scatter * 0.6)
          ctx.fillStyle = `rgba(${colors.fg},${a})`
          ctx.fillRect(x - s / 2, y - s / 2, s, s)
        }
      }

      // Wireframe central (gira no sentido oposto e "respira")
      ctx.globalCompositeOperation = 'source-over'
      const breathe = 0.42 + Math.sin(t * 0.8) * 0.015
      const saveY = rotY
      const projected = geo.verts.map(([x, y, z]) => {
        const a = -saveY * 2.2
        const ca = Math.cos(a), sa = Math.sin(a)
        return project(x * ca - z * sa, y, x * sa + z * ca, breathe)
      })
      ctx.lineWidth = 1
      ctx.strokeStyle = `rgba(${colors.accentText},${colors.dark ? 0.55 : 0.7})`
      ctx.beginPath()
      for (const [a, b] of geo.edges) {
        ctx.moveTo(projected[a][0], projected[a][1])
        ctx.lineTo(projected[b][0], projected[b][1])
      }
      ctx.stroke()
      ctx.fillStyle = `rgba(${colors.accentText},0.9)`
      for (const [x, y] of projected) ctx.fillRect(x - 1.2, y - 1.2, 2.4, 2.4)

      if (!reduce && visible) raf = requestAnimationFrame(draw)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(draw)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })

    readColors()
    resize()
    io.observe(canvas)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    // Re-render ao trocar de tema quando a animação está parada
    const mo = new MutationObserver(() => {
      readColors()
      if (reduce) start()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    start()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      mo.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${className}`} />
}
