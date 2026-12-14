import { useEffect, useState } from 'react'
import { Relay } from '@lucasmarkes/hairline/react'
import {
  profile,
  recognition,
  podlingo,
  cornscan,
  hackathons,
  experience,
  teaching,
  education,
  skills,
} from './content'

function Arrow() {
  return (
    <svg className="arrow" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}

function ExtLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

const nav = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'contact', label: 'Contact' },
]

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = ['top', ...nav.map((n) => n.id)].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === 'top' ? '' : e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.documentElement.classList.add('js')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Header() {
  const active = useActiveSection()
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#top" className="wordmark">
          Sarah Khan
        </a>
        <nav aria-label="Primary">
          <ul className="nav">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-primary nav-contact" href={`mailto:${profile.email}`}>
          Email me
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap intro-grid">
        <div className="intro-copy">
          <h1 id="hero-title" className="display-name">
            {profile.name}
          </h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <ExtLink className="btn" href={profile.github}>
              GitHub
            </ExtLink>
          </div>
        </div>
        <figure className="hero-figure">
          <Relay
            className="hairline-figure"
            intensity={0.6}
            play
            aria-label="Diagram of an agent graph: a hub with four branches. The path to the leaf under the pointer lights up hop by hop."
          />
          <figcaption className="caption">Agent graph. Point at a leaf to trace its route.</figcaption>
        </figure>
      </div>
    </section>
  )
}

function Recognition() {
  return (
    <section className="section wrap recognition" aria-labelledby="recognition-title">
      <h2 id="recognition-title" className="section-title">
        Recognition
      </h2>
      <ul className="rec-grid">
        {recognition.map((r) => (
          <li key={r.title} data-reveal>
            {r.href ? (
              <ExtLink href={r.href} className="rec-title">
                {r.title}
              </ExtLink>
            ) : (
              <span className="rec-title">{r.title}</span>
            )}
            <span className="rec-detail">{r.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Pipeline() {
  const [hover, setHover] = useState<number | null>(null)
  return (
    <figure className="figure" aria-labelledby="pl-cap">
      <ol className="pipeline">
        {podlingo.pipeline.map((s, i) => (
          <li
            key={s.label}
            className={hover === null ? '' : hover === i ? 'is-hot' : 'is-dim'}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            style={{ ['--i' as string]: i }}
          >
            <span className="pl-index mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="pl-label">{s.label}</span>
            <span className="pl-tools mono">{s.tools}</span>
          </li>
        ))}
      </ol>
      <div className="pl-outputs">
        {podlingo.outputs.map((o) => (
          <span key={o} className="tag mono">
            {o}
          </span>
        ))}
      </div>
      <figcaption id="pl-cap" className="caption">
        Processing pipeline: every input passes through four stages and returns four outputs
      </figcaption>
    </figure>
  )
}

function ResNetDiagram() {
  const max = 512
  return (
    <figure className="figure" aria-labelledby="rn-cap">
      <dl className="metrics">
        {cornscan.metrics.map((m) => (
          <div key={m.label}>
            <dt>{m.label}</dt>
            <dd className="mono">{m.value}</dd>
          </div>
        ))}
      </dl>
      <div className="resnet" aria-hidden="true">
        {cornscan.stages.map((s, si) => (
          <div className="rn-stage" key={si}>
            <div className="rn-blocks">
              {Array.from({ length: s.blocks }).map((_, bi) => (
                <span
                  key={bi}
                  className="rn-block"
                  style={{
                    height: `${28 + (s.channels / max) * 52}px`,
                    ['--d' as string]: `${(si * 6 + bi) * 35}ms`,
                  }}
                />
              ))}
            </div>
            <span className="rn-label mono">
              {s.blocks} × {s.channels}
            </span>
          </div>
        ))}
      </div>
      <figcaption id="rn-cap" className="caption">
        ResNet-34 residual stages: blocks per stage × output channels, built without pretrained weights
      </figcaption>
    </figure>
  )
}

function ProjectText({ p }: { p: typeof podlingo | typeof cornscan }) {
  return (
    <div className="project-text">
      <h3 className="project-name">{p.name}</h3>
      <p className="project-tagline">{p.tagline}</p>
      <p className="project-context">{p.context}</p>
      <p className="project-summary">{p.summary}</p>
      <ul className="points">
        {p.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
      <p className="stack mono">{p.stack.join(', ')}</p>
      <ExtLink href={p.link.href} className="text-link">
        {p.link.label}
      </ExtLink>
    </div>
  )
}

function Work() {
  return (
    <section id="work" className="section wrap" aria-labelledby="work-title">
      <h2 id="work-title" className="section-title">
        Selected work
      </h2>

      <article className="project" data-reveal>
        <ProjectText p={podlingo} />
        <Pipeline />
      </article>

      <article className="project" data-reveal>
        <ProjectText p={cornscan} />
        <ResNetDiagram />
      </article>

      <div className="hackathons" data-reveal>
        <div className="sub-head">
          <h3 className="sub-title">Hackathon builds</h3>
          <p className="sub-note">Built on lablab.ai with remote, international teams. I led each one.</p>
        </div>
        <ul className="hk-list">
          {hackathons.map((h) => (
            <li key={h.project}>
              <a href={h.href} target="_blank" rel="noreferrer" className="hk-row">
                <span className="sr-only">View submission (opens in a new tab): </span>
                <span className="hk-name">{h.project}</span>
                <span className="hk-event">{h.event}</span>
                <span className="hk-desc">{h.description}</span>
                <span className="hk-stack mono">{h.stack}</span>
                <span className="hk-go">
                  <Arrow />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section wrap split" aria-labelledby="exp-title">
      <h2 id="exp-title" className="section-title sticky-title">
        Experience
      </h2>
      <ol className="roles">
        {experience.map((r) => (
          <li key={r.company} className="role" data-reveal>
            <div className="role-head">
              <h3>
                {r.title}, <span className="role-co">{r.company}</span>
              </h3>
              <p className="role-period mono">{r.period}</p>
            </div>
            <p className="role-place">{r.place}</p>
            <ul className="points">
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}

function TeachingSection() {
  return (
    <section id="teaching" className="section section-band" aria-labelledby="teach-title">
      <div className="wrap">
        <div className="band-head">
          <h2 id="teach-title" className="section-title">
            Teaching &amp; community
          </h2>
          <p className="band-lead">
            Over 70 students taught across two programmes, plus mentoring and academic review.
          </p>
        </div>
        <ul className="teach-grid">
          {teaching.map((t) => (
            <li key={t.org} className="teach-item" data-reveal>
              <h3 className="teach-org">{t.org}</h3>
              <p className="teach-role">
                {t.role}, <span className="mono">{t.period}</span>
              </p>
              <p className="teach-text">{t.text}</p>
              {t.href && (
                <ExtLink href={t.href} className="text-link">
                  LinkedIn post
                </ExtLink>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Background() {
  return (
    <section className="section wrap split" aria-labelledby="bg-title">
      <h2 id="bg-title" className="section-title sticky-title">
        Education &amp; skills
      </h2>
      <div className="bg-body">
        <div className="edu" data-reveal>
          <div className="role-head">
            <h3>{education.degree}</h3>
            <p className="role-period mono">{education.period}</p>
          </div>
          <p className="role-place">{education.school}</p>
          <p className="edu-standing">{education.standing}</p>
          <p className="edu-course">
            <span className="muted">Coursework:</span> {education.coursework.join(', ')}
          </p>
        </div>
        <dl className="skills" data-reveal>
          {skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied('ok')
    } catch {
      setCopied('fail')
    }
    window.setTimeout(() => setCopied('idle'), 1800)
  }
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="contact-title">
          Contact
        </h2>
        <p className="contact-lead">
          Open to engineering roles, research collaborations and mentoring. Email is the fastest way to reach me.
        </p>
        <div className="contact-row">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button type="button" className="btn btn-small" onClick={copy}>
            {copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Copy failed' : 'Copy'}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied === 'ok' ? 'Email address copied' : copied === 'fail' ? 'Could not copy' : ''}
          </span>
        </div>
        <dl className="contact-details">
          <div>
            <dt>Based in</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt>Works with</dt>
            <dd>Remote teams in the US</dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <ExtLink href={profile.linkedin}>sarah-khan-saeed</ExtLink>
            </dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd>
              <ExtLink href={profile.github}>Sarahkh4</ExtLink>
            </dd>
          </div>
        </dl>
        <div className="footer-bar">
          <p>© 2026 Sarah Khan</p>
          <ul className="footer-links">
            <li>
              <ExtLink href={profile.github}>GitHub</ExtLink>
            </li>
            <li>
              <ExtLink href={profile.linkedin}>LinkedIn</ExtLink>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <a href="#work" className="skip">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Recognition />
        <Work />
        <Experience />
        <TeachingSection />
        <Background />
      </main>
      <Contact />
    </>
  )
}
