import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import './Home.css'

// ─── Interactive Particle Network Canvas ──────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef(null)
  const stateRef  = useRef({ particles: [], mouse: { x: -9999, y: -9999 }, raf: null })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    const S      = stateRef.current

    const CFG = {
      count:       130,
      maxDist:     130,
      speed:       0.42,
      baseRadius:  1.6,
      mouseRadius: 145,
      nodeBase:    'rgba(0,245,255,',
      lineBase:    'rgba(0,245,255,',
      mouseLine:   'rgba(0,245,255,',
      mouseDot:    'rgba(0,245,255,0.75)',
    }

    function resize() {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    function spawn() {
      S.particles = Array.from({ length: CFG.count }, () => ({
        x:     Math.random() * canvas.width,
        y:     Math.random() * canvas.height,
        vx:    (Math.random() - 0.5) * CFG.speed * 2,
        vy:    (Math.random() - 0.5) * CFG.speed * 2,
        r:     CFG.baseRadius + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    function frame() {
      const W = canvas.width
      const H = canvas.height
      const { mouse, particles } = S

      ctx.clearRect(0, 0, W, H)

      /* ── Update positions & draw nodes ── */
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        p.phase += 0.016

        // Bounce
        if (p.x < 0)  { p.x = 0;  p.vx =  Math.abs(p.vx) }
        if (p.x > W)  { p.x = W;  p.vx = -Math.abs(p.vx) }
        if (p.y < 0)  { p.y = 0;  p.vy =  Math.abs(p.vy) }
        if (p.y > H)  { p.y = H;  p.vy = -Math.abs(p.vy) }

        // Mouse influence — gentle attraction
        const mdx = mouse.x - p.x
        const mdy = mouse.y - p.y
        const md  = Math.sqrt(mdx * mdx + mdy * mdy)
        if (md < CFG.mouseRadius && md > 1) {
          const f = (1 - md / CFG.mouseRadius) * 0.016
          p.vx += (mdx / md) * f
          p.vy += (mdy / md) * f
          // Speed cap
          const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
          const cap = CFG.speed * 4.5
          if (spd > cap) { p.vx = (p.vx / spd) * cap; p.vy = (p.vy / spd) * cap }
        }

        // Node
        const alpha = 0.5 + 0.3 * Math.sin(p.phase)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * (0.92 + 0.08 * Math.sin(p.phase)), 0, Math.PI * 2)
        ctx.fillStyle = CFG.nodeBase + alpha + ')'
        ctx.fill()
      })

      /* ── Draw connections between nearby particles ── */
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]

        for (let j = i + 1; j < particles.length; j++) {
          const b  = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d  = Math.sqrt(dx * dx + dy * dy)
          if (d < CFG.maxDist) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = CFG.lineBase + (1 - d / CFG.maxDist) * 0.32 + ')'
            ctx.lineWidth = 0.65
            ctx.stroke()
          }
        }

        /* ── Lines from cursor to nearby nodes ── */
        const mdx = mouse.x - a.x
        const mdy = mouse.y - a.y
        const md  = Math.sqrt(mdx * mdx + mdy * mdy)
        if (md < CFG.mouseRadius) {
          ctx.beginPath()
          ctx.moveTo(mouse.x, mouse.y)
          ctx.lineTo(a.x, a.y)
          ctx.strokeStyle = CFG.mouseLine + (1 - md / CFG.mouseRadius) * 0.75 + ')'
          ctx.lineWidth = 0.85
          ctx.stroke()
        }
      }

      /* ── Cursor glow dot ── */
      if (mouse.x > 0) {
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 3.5, 0, Math.PI * 2)
        ctx.fillStyle = CFG.mouseDot
        ctx.fill()
      }

      S.raf = requestAnimationFrame(frame)
    }

    /* ── Events ── */
    const onMove = e => {
      const r     = canvas.getBoundingClientRect()
      S.mouse.x   = e.clientX - r.left
      S.mouse.y   = e.clientY - r.top
    }
    const onLeave = () => { S.mouse.x = -9999; S.mouse.y = -9999 }

    const ro = new ResizeObserver(() => { resize(); spawn() })
    ro.observe(canvas)
    canvas.addEventListener('mousemove', onMove, { passive: true })
    canvas.addEventListener('mouseleave', onLeave)

    resize()
    spawn()
    frame()

    return () => {
      cancelAnimationFrame(S.raf)
      ro.disconnect()
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const features = [
  { icon: '🔌', title: 'Embedded Systems',  desc: 'Arduino, Raspberry Pi, ESP32 — hands-on PCB design for real-world IoT deployments.' },
  { icon: '📡', title: 'Wireless Protocols', desc: 'MQTT, LoRa, Zigbee, BLE — the full communication stack of connected devices.' },
  { icon: '☁️', title: 'Cloud Integration', desc: 'Stream sensor data to AWS IoT, Azure, Firebase and build live dashboards.' },
  { icon: '🤖', title: 'Edge AI & ML',       desc: 'Deploy TinyML on microcontrollers. Intelligence at the constrained edge.' },
  { icon: '🔒', title: 'IoT Security',       desc: 'Secure boot, TLS for embedded, OWASP IoT Top 10 — defence in depth.' },
  { icon: '🛠️', title: 'Project Labs',       desc: 'Monthly build sprints — concept to working prototype, every time.' },
]



// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="home-page">

      {/* ───────────── HERO ───────────── */}
      <section className="hero">
        {/* Canvas background — interactive particle network */}
        <div className="hero-canvas-wrapper">
          <ParticleCanvas />
        </div>

        {/* Vignette so text stays readable over canvas */}
        <div className="hero-vignette" />

        {/* Subtle ambient CSS grid */}
        <div className="hero-grid" />

        {/* Colour blobs */}
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />

        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <div className="hero-eyebrow-line" />
              <span className="hero-eyebrow-text">CBIT · Hyderabad · Est. 2022</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-title-line1">BUILD THE</span>
              <span className="hero-title-line2">FUTURE<br/>WITH IoT</span>
            </h1>

            <p className="hero-subtitle">
              Next-IoT is CBIT's premier technology club for students passionate
              about embedded systems, connected devices, and the Internet of
              Things. Join&nbsp;200+ innovators shaping tomorrow's tech.
            </p>

            <div className="hero-cta">
              <button className="btn btn-primary" onClick={() => navigate('/register')}>
                Join Next-IoT <FiArrowRight />
              </button>
              <button className="btn btn-secondary" onClick={() => navigate('/events')}>
                View Events
              </button>
            </div>

            <div className="hero-stats">
              {[
                { num: '200+', label: 'Members' },
                { num: '30+',  label: 'Projects' },
                { num: '15+',  label: 'Events / Year' },
                { num: '12+',  label: 'Mentors' },
              ].map(({ num, label }) => (
                <div className="hero-stat" key={label}>
                  <span className="hero-stat-num">{num}</span>
                  <span className="hero-stat-label">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


       
      
      

      {/* ───────────── FEATURES ───────────── */}
      <section className="features-section">
        <div className="container">
          <p className="features-eyebrow">What We Do</p>
          <h2 className="section-title">
            Explore the <span>IoT Ecosystem</span>
          </h2>
          <p className="section-subtitle">
            From hardware hacking to cloud deployments — we cover the full
            stack of connected intelligence.
          </p>

          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card glass-card" key={i}
                style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box">
            <span className="badge badge-cyan" style={{ marginBottom: '24px' }}>
              Applications Open
            </span>
            <h2>
              Ready to Build{' '}
              <span style={{ color: 'var(--cyan)' }}>the Future?</span>
            </h2>
            <p>
              Join hundreds of CBIT students already building smart homes,
              industrial sensors, and AI-powered edge devices.
            </p>
            <button className="btn btn-primary" onClick={() => navigate('/register')}>
              Apply Now — It's Free <FiArrowRight />
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}