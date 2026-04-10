import React, { useEffect, useRef, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FiArrowRight, FiArrowUpRight, FiCpu, FiWifi, FiCode,
  FiZap, FiShield, FiGlobe, FiCalendar, FiUsers, FiStar,
  FiGithub, FiLinkedin, FiInstagram, FiMail,
} from 'react-icons/fi'
import './Home.css'

/* ═══════════════════════════════════════════════════════════════════
   PARTICLE CANVAS
═══════════════════════════════════════════════════════════════════ */
function ParticleCanvas() {
  const canvasRef = useRef(null)
  const S = useRef({ particles: [], mouse: { x: -9999, y: -9999 }, raf: null })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const s = S.current
    const C = { count: 140, maxDist: 130, speed: 0.4, mouseR: 150 }

    function resize() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight }
    function spawn() {
      s.particles = Array.from({ length: C.count }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        vx: (Math.random() - .5) * C.speed * 2, vy: (Math.random() - .5) * C.speed * 2,
        r: 1.4 + Math.random() * 1.6, ph: Math.random() * Math.PI * 2,
      }))
    }

    function frame() {
      const W = canvas.width, H = canvas.height, { mouse: m, particles: P } = s
      ctx.clearRect(0, 0, W, H)
      P.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.ph += .015
        if (p.x < 0) { p.x = 0; p.vx = Math.abs(p.vx) }
        if (p.x > W) { p.x = W; p.vx = -Math.abs(p.vx) }
        if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy) }
        if (p.y > H) { p.y = H; p.vy = -Math.abs(p.vy) }
        const dx = m.x - p.x, dy = m.y - p.y, d = Math.sqrt(dx*dx+dy*dy)
        if (d < C.mouseR && d > 1) {
          const f = (1 - d/C.mouseR) * .016
          p.vx += dx/d*f; p.vy += dy/d*f
          const spd = Math.sqrt(p.vx*p.vx+p.vy*p.vy), cap = C.speed*4
          if (spd > cap) { p.vx = p.vx/spd*cap; p.vy = p.vy/spd*cap }
        }
        const a = .45 + .35 * Math.sin(p.ph)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r*(0.9+.1*Math.sin(p.ph)), 0, Math.PI*2)
        ctx.fillStyle = `rgba(0,229,255,${a})`; ctx.fill()
      })
      for (let i = 0; i < P.length; i++) {
        const a = P[i]
        for (let j = i+1; j < P.length; j++) {
          const b = P[j], dx = a.x-b.x, dy = a.y-b.y, d = Math.sqrt(dx*dx+dy*dy)
          if (d < C.maxDist) {
            ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y)
            ctx.strokeStyle = `rgba(0,229,255,${(1-d/C.maxDist)*.28})`
            ctx.lineWidth = .6; ctx.stroke()
          }
        }
        const dx = m.x-a.x, dy = m.y-a.y, d = Math.sqrt(dx*dx+dy*dy)
        if (d < C.mouseR) {
          ctx.beginPath(); ctx.moveTo(m.x,m.y); ctx.lineTo(a.x,a.y)
          ctx.strokeStyle = `rgba(0,229,255,${(1-d/C.mouseR)*.72})`
          ctx.lineWidth = .9; ctx.stroke()
        }
      }
      if (m.x > 0) {
        ctx.beginPath(); ctx.arc(m.x,m.y,3.5,0,Math.PI*2)
        ctx.fillStyle = 'rgba(0,229,255,.8)'; ctx.fill()
      }
      s.raf = requestAnimationFrame(frame)
    }

    const onMove = e => { const r = canvas.getBoundingClientRect(); s.mouse.x = e.clientX-r.left; s.mouse.y = e.clientY-r.top }
    const onLeave = () => { s.mouse.x = -9999; s.mouse.y = -9999 }
    const ro = new ResizeObserver(() => { resize(); spawn() })
    ro.observe(canvas)
    canvas.addEventListener('mousemove', onMove, { passive: true })
    canvas.addEventListener('mouseleave', onLeave)
    resize(); spawn(); frame()
    return () => { cancelAnimationFrame(s.raf); ro.disconnect(); canvas.removeEventListener('mousemove', onMove); canvas.removeEventListener('mouseleave', onLeave) }
  }, [])

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />
}

/* ═══════════════════════════════════════════════════════════════════
   FLOATING 3D SCENE — CSS perspective 3D objects
═══════════════════════════════════════════════════════════════════ */
function FloatingScene() {
  const sceneRef = useRef(null)

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return
    const onMove = e => {
      const rx = (e.clientY / window.innerHeight - .5) * 18
      const ry = (e.clientX / window.innerWidth  - .5) * -22
      el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div className="hero-scene-wrap" aria-hidden="true">
      <div className="hero-scene" ref={sceneRef}>
        {/* ── Circuit cube ── */}
        <div className="float-obj cube-obj" style={{ '--delay': '0s', '--x': '60%', '--y': '18%' }}>
          <div className="cube">
            {['front','back','left','right','top','bottom'].map(f => (
              <div key={f} className={`cube-face face-${f}`} />
            ))}
          </div>
        </div>
        {/* ── Torus ring ── */}
        <div className="float-obj ring-obj" style={{ '--delay': '1.2s', '--x': '78%', '--y': '55%' }}>
          <div className="ring" />
        </div>
        {/* ── Octahedron ── */}
        <div className="float-obj oct-obj" style={{ '--delay': '0.6s', '--x': '70%', '--y': '35%' }}>
          <div className="octahedron" />
        </div>
        {/* ── Glowing nodes on circuit paths ── */}
        {[
          { x:'62%',y:'22%',d:'.2s' }, { x:'75%',y:'30%',d:'.8s' },
          { x:'82%',y:'48%',d:'1.4s' }, { x:'68%',y:'60%',d:'2s' },
          { x:'58%',y:'70%',d:'.5s' }, { x:'88%',y:'65%',d:'1.1s' },
        ].map((n,i) => (
          <div key={i} className="circuit-node" style={{ left:n.x, top:n.y, animationDelay:n.d }} />
        ))}
        {/* ── Floating circuit lines (SVG) ── */}
        <svg className="circuit-svg" viewBox="0 0 400 400" aria-hidden="true">
          <polyline points="80,80 160,80 160,160 240,160" className="circuit-line" style={{ '--d': '0s' }} />
          <polyline points="240,200 300,200 300,280 360,280" className="circuit-line" style={{ '--d': '.5s' }} />
          <polyline points="60,240 120,240 120,320 200,320" className="circuit-line" style={{ '--d': '1s' }} />
          <circle cx="160" cy="80" r="4" className="circuit-dot" />
          <circle cx="300" cy="200" r="4" className="circuit-dot" style={{ animationDelay: '.5s' }} />
          <circle cx="120" cy="240" r="4" className="circuit-dot" style={{ animationDelay: '1s' }} />
        </svg>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════
   SCROLL REVEAL HOOK
═══════════════════════════════════════════════════════════════════ */
function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect() } }, { threshold })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [threshold])
  return [ref, visible]
}

/* ═══════════════════════════════════════════════════════════════════
   ANIMATED COUNTER
═══════════════════════════════════════════════════════════════════ */
function Counter({ target, suffix = '', duration = 2000 }) {
  const [val, setVal] = useState(0)
  const [ref, visible] = useReveal(0.3)
  useEffect(() => {
    if (!visible) return
    const step = target / (duration / 16)
    let cur = 0
    const id = setInterval(() => {
      cur = Math.min(cur + step, target)
      setVal(Math.floor(cur))
      if (cur >= target) clearInterval(id)
    }, 16)
    return () => clearInterval(id)
  }, [visible, target, duration])
  return <span ref={ref}>{val}{suffix}</span>
}

/* ═══════════════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════════════ */
const DOMAINS = [
  { icon: <FiCpu />, label: 'IoT & Embedded',   color: '#00E5FF', desc: 'ESP32, Arduino, Raspberry Pi — sensors to systems.' },
  { icon: <FiZap />, label: 'AI & Edge ML',      color: '#6C63FF', desc: 'TinyML, neural nets on microcontrollers.' },
  { icon: <FiGlobe/>, label: 'Robotics',          color: '#00FFB3', desc: 'ROS2, autonomous navigation, actuator control.' },
  { icon: <FiWifi />, label: 'Wireless & RF',    color: '#FF6584', desc: 'LoRaWAN, BLE, Zigbee, MQTT protocols.' },
  { icon: <FiCode />, label: 'Web & Cloud',       color: '#FFD166', desc: 'React dashboards, AWS IoT, Firebase streams.' },
  { icon: <FiShield/>, label: 'IoT Security',    color: '#06D6A0', desc: 'Secure boot, TLS, OWASP IoT Top 10.' },
]

const EVENTS = [
  { tag: 'Workshop', status: 'open',      icon: '🔌', title: 'IoT Bootcamp 2025',        date: 'Aug 15',  desc: '2-day intensive: ESP32, MQTT, Cloud dashboards. Seats limited.', seats: 15 },
  { tag: 'Hackathon', status: 'upcoming', icon: '⚡', title: 'Hack-IoT 2025',             date: 'Sep 20',  desc: '24-hour build sprint. ₹50K in prizes. Teams of 3–4.', seats: 72 },
  { tag: 'Talk',     status: 'upcoming',  icon: '🤖', title: 'Edge AI with TinyML',       date: 'Sep 5',   desc: 'Industry expert on deploying models on microcontrollers.', seats: 133 },
  { tag: 'Past',     status: 'completed', icon: '🛠️', title: 'PCB Design Masterclass',    date: 'Jul 10',  desc: 'KiCad from schematic to fabricated board. All 35 seats filled.', seats: 0 },
]

const TEAM = [
  { initials: 'SG', name: 'Sujatha Gupta',  role: 'Club Organizer',  dept: 'CET', color: '#00E5FF' },
  { initials: 'JR', name: 'Jeevan Reddy',   role: ' Precident',  dept: 'CET', color: '#6C63FF' },
  { initials: 'A', name: 'A.Ananth',  role: 'Vice Prrecident ',   dept: 'CET', color: '#FF6584' },
  { initials: 'KM', name: 'K Manideep',   role: 'Technical Head',   dept: 'CET', color: '#FFD166' },
  { initials: 'SH', name: 'Sri Harsha',    role: 'Events Head',     dept: 'IT',  color: '#06D6A0' },
  { initials: 'JC', name: 'J Charan',   role: 'co-president ',   dept: 'CET', color: '#00FFB3' },
]


const STATS = [
  { target: 200, suffix: '+', label: 'Active Members',  icon: <FiUsers />  },
  { target: 30,  suffix: '+', label: 'Projects Built',  icon: <FiCpu />    },
  { target: 15,  suffix: '+', label: 'Events / Year',   icon: <FiCalendar />},
  { target: 12,  suffix: '+', label: 'Industry Mentors',icon: <FiStar />   },
]

/* ═══════════════════════════════════════════════════════════════════
   SECTION HEADER helper
═══════════════════════════════════════════════════════════════════ */
function SectionHeader({ eyebrow, title, highlight, sub, light }) {
  return (
    <div className="section-header">
      <p className={`section-eyebrow${light ? ' light' : ''}`}>{eyebrow}</p>
      <h2 className={`section-title${light ? ' light' : ''}`}>
        {title} <span className="hl">{highlight}</span>
      </h2>
      {sub && <p className="section-subtitle">{sub}</p>}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════════════════════════════ */
export default function Home() {
  const navigate = useNavigate()

  /* ── Sections ─────────────────────────────────────────────────── */
  const [aboutRef,   aboutVis]   = useReveal()
  const [domainRef,  domainVis]  = useReveal()
  const [eventsRef,  eventsVis]  = useReveal()
  const [teamRef,    teamVis]    = useReveal()
  const [statsRef,   statsVis]   = useReveal()
  const [joinRef,    joinVis]    = useReveal()

  return (
    <div className="home-page">

      {/* ════════════════════════════════════════════════════════════
          § 1 — HERO
      ════════════════════════════════════════════════════════════ */}
      <section className="hero">
        <div className="hero-canvas-wrapper"><ParticleCanvas /></div>
        <div className="hero-vignette" />
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <FloatingScene />

        <div className="container hero-container">
          <div className="hero-content">
            {/* Logo chip */}
            <div className="hero-chip">
              <div className="hero-chip-dot" />
              <span>CBIT · Hyderabad · Est. 2022</span>
            </div>

            <h1 className="hero-title">
              <span className="ht-1">Next-IoT</span>
              <span className="ht-2">CBIT</span>
            </h1>

            <p className="hero-tagline">Innovating the Future with<br/><em>Internet of Things</em></p>

            <p className="hero-sub">
              CBIT's premier IoT & embedded systems club — where hardware meets
              software, and students build real-world connected products.
            </p>

            <div className="hero-actions">
              <button className="hbtn hbtn-primary" onClick={() => navigate('/register')}>
                <span>Join Us</span>
                <div className="hbtn-glow" />
              </button>
              <button className="hbtn hbtn-outline" onClick={() => navigate('/events')}>
                Explore Events <FiArrowRight />
              </button>
              <button className="hbtn hbtn-ghost" onClick={() => navigate('/about')}>
                Learn More
              </button>
            </div>

            <div className="hero-stats">
              {STATS.map(({ target, suffix, label }) => (
                <div className="hs-item" key={label}>
                  <strong><Counter target={target} suffix={suffix} /></strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator" aria-hidden="true">
          <div className="scroll-mouse"><div className="scroll-wheel" /></div>
          <span>Scroll</span>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          § 2 — ABOUT
      ════════════════════════════════════════════════════════════ */}
      <section className="about-section" ref={aboutRef}>
        <div className={`container reveal-container${aboutVis ? ' revealed' : ''}`}>
          <SectionHeader
            eyebrow="Who We Are"
            title="About"
            highlight="Next-IoT"
            sub="A student-led innovation lab at CBIT — building the engineers who bridge the physical and digital worlds."
          />
          <div className="about-grid">
            {[
              { icon: '🎯', title: 'Mission', body: 'Provide practical, industry-aligned IoT education — from embedded fundamentals to cloud-connected deployments — fostering a culture of collaborative building.' },
              { icon: '🔭', title: 'Vision',  body: 'Become South India\'s leading student IoT community, producing engineers who design smart, scalable, and secure connected systems.' },
              { icon: '🏆', title: 'Impact',  body: '200+ members, 30+ deployed projects, 3 startup-funded teams, and partnerships with 12 industry mentors since 2022.' },
            ].map((c, i) => (
              <div className="about-card glass-card" key={i} style={{ animationDelay: `${i * .15}s` }}>
                <div className="about-card-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          § 3 — DOMAINS
      ════════════════════════════════════════════════════════════ */}
      <section className="domains-section" ref={domainRef}>
        <div className="domains-bg-grid" />
        <div className={`container reveal-container${domainVis ? ' revealed' : ''}`}>
          <SectionHeader
            eyebrow="Focus Areas"
            title="Our"
            highlight="Domains"
            sub="Six technical pillars that define what Next-IoT members learn, build, and ship."
          />
          <div className="domains-grid">
            {DOMAINS.map((d, i) => (
              <div
                className="domain-card"
                key={i}
                style={{ '--accent': d.color, animationDelay: `${i * .1}s` }}
              >
                <div className="domain-card-inner">
                  <div className="domain-icon" style={{ color: d.color, borderColor: d.color + '33', background: d.color + '11' }}>
                    {d.icon}
                  </div>
                  <h4 className="domain-label">{d.label}</h4>
                  <p className="domain-desc">{d.desc}</p>
                  <div className="domain-glow" style={{ background: d.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          § 4 — EVENTS
      ════════════════════════════════════════════════════════════ */}
      <section className="events-section" ref={eventsRef}>
        <div className={`container reveal-container${eventsVis ? ' revealed' : ''}`}>
          <div className="events-header-row">
            <SectionHeader eyebrow="What's Happening" title="Club" highlight="Events" />
            <button className="btn-all" onClick={() => navigate('/events')}>
              All Events <FiArrowUpRight />
            </button>
          </div>
          <div className="events-grid">
            {EVENTS.map((ev, i) => (
              <div className={`event-card-new ec-${ev.status}`} key={i} style={{ animationDelay: `${i * .1}s` }}>
                <div className="ecn-top">
                  <span className={`ev-tag tag-${ev.status}`}>{ev.status === 'completed' ? 'Past' : ev.status}</span>
                  <span className="ev-date"><FiCalendar size={12} />{ev.date}</span>
                </div>
                <div className="ev-icon-big">{ev.icon}</div>
                <h4 className="ev-title">{ev.title}</h4>
                <p className="ev-desc">{ev.desc}</p>
                {ev.status !== 'completed' && (
                  <div className="ev-seats">
                    <div className="ev-seats-bar">
                      <div className="ev-seats-fill" style={{ width: `${(ev.seats / 200) * 100}%` }} />
                    </div>
                    <span>{ev.seats} spots left</span>
                  </div>
                )}
                <button
                  className="ev-cta"
                  onClick={() => navigate(ev.status !== 'completed' ? '/register' : '/events')}
                  disabled={ev.status === 'completed'}
                >
                  {ev.status === 'completed' ? 'View Recap' : 'Register Now'}
                  <FiArrowRight size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          § 5 — TEAM
      ════════════════════════════════════════════════════════════ */}
      <section className="team-section" ref={teamRef}>
        <div className="team-bg" />
        <div className={`container reveal-container${teamVis ? ' revealed' : ''}`}>
          <SectionHeader
            eyebrow="The People"
            title="Meet the"
            highlight="Team"
            sub="Passionate students driving Next-IoT forward, one project at a time."
          />
          <div className="team-grid">
            {TEAM.map((m, i) => (
              <div className="team-card-new" key={i} style={{ animationDelay: `${i * .08}s` }}>
                <div className="tcn-avatar" style={{ '--c': m.color, background: m.color + '18', borderColor: m.color + '55' }}>
                  <span style={{ color: m.color }}>{m.initials}</span>
                  <div className="tcn-ring" style={{ borderColor: m.color }} />
                </div>
                <h4 className="tcn-name">{m.name}</h4>
                <p className="tcn-role">{m.role}</p>
                <span className="tcn-dept" style={{ color: m.color, background: m.color + '15', borderColor: m.color + '40' }}>
                  {m.dept}
                </span>
                <div className="tcn-socials">
                  <a href="#" aria-label="GitHub"><FiGithub /></a>
                  <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
                </div>
              </div>
            ))}
          </div>
          {/* Faculty advisor */}
          <div className="advisor-banner glass-card">
            <div className="advisor-left">
              <div className="advisor-avatar">FA</div>
              <div>
                <p className="advisor-tag">Faculty Advisor</p>
                <h4>Prof. Ms.Sujata Gupta</h4>
                <p className="advisor-dept">Dept. of CET, CBIT · Expert in Embedded Systems & Wireless</p>
              </div>
            </div>
            <FiStar className="advisor-star" />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          § 6 — ACHIEVEMENTS / STATS
      ════════════════════════════════════════════════════════════ */}
      <section className="stats-section" ref={statsRef}>
        <div className="stats-bg-glow" />
        <div className={`container reveal-container${statsVis ? ' revealed' : ''}`}>
          <SectionHeader
            eyebrow="By the Numbers"
            title="Our"
            highlight="Achievements"
          />
          <div className="stats-grid">
            {STATS.map(({ target, suffix, label, icon }, i) => (
              <div className="stat-block" key={i} style={{ animationDelay: `${i * .12}s` }}>
                <div className="stat-block-icon">{icon}</div>
                <div className="stat-block-num">
                  <Counter target={target} suffix={suffix} duration={1800} />
                </div>
                <p className="stat-block-label">{label}</p>
                <div className="stat-block-line" />
              </div>
            ))}
          </div>
          <div className="achiev-pills">
            {['3 Startup-Funded Projects','₹1L+ in Hackathon Prizes','National Recognition 2024','12 Industry Mentors'].map(a => (
              <span className="achiev-pill" key={a}>{a}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          § 7 — JOIN US CTA
      ════════════════════════════════════════════════════════════ */}
      <section className="join-section" ref={joinRef}>
        <div className="join-canvas-wrap"><ParticleCanvas /></div>
        <div className="join-overlay" />
        <div className={`container join-container reveal-container${joinVis ? ' revealed' : ''}`}>
          <div className="join-badge">Applications Open · 2025 Cohort</div>
          <h2 className="join-title">
            Ready to Build<br/>
            <span className="join-hl">Tomorrow's Tech?</span>
          </h2>
          <p className="join-sub">
            Join 200+ CBIT students already building smart homes, industrial
            sensors, and AI-powered edge devices. Free membership, real projects,
            industry connections.
          </p>
          <div className="join-actions">
            <button className="hbtn hbtn-primary large" onClick={() => navigate('/register')}>
              <span>Apply Now — It's Free</span>
              <div className="hbtn-glow" />
            </button>
            <button className="hbtn hbtn-outline large" onClick={() => navigate('/contact')}>
              <FiMail /> Get in Touch
            </button>
          </div>
          <div className="join-perks">
            {['IoT Lab Access','Industry Mentors','Real Projects','Certification','Club ID Kit'].map(p => (
              <span key={p} className="join-perk">✦ {p}</span>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}