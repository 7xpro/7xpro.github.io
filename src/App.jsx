import { createElement, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  ArrowDownRight, ArrowUpRight, Check, CodeXml, Copy, Download, Mail,
  MapPin, Moon, Server, Smartphone, Sun, X,
} from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa6'
import {
  SiAndroidstudio, SiApacheairflow, SiCss, SiDart, SiDocker, SiFirebase,
  SiGithub, SiHtml5, SiJavascript, SiMysql, SiPandas, SiPython,
  SiReact, SiSnowflake, SiVite,
} from 'react-icons/si'
import PortraitEyes from './PortraitEyes'
import './App.css'

const github = 'https://github.com/7xpro'
const email = 'arshadk.dev@gmail.com'
const linkedin = 'https://www.linkedin.com/in/arshad-khan-a702a9222/'

const platforms = ['Flutter', 'GitHub', 'AWS', 'Docker', 'Snowflake']

function BrandLogo({ name, icon = false }) {
  const id = name.toLowerCase()
  return (
    <svg className={`brand-logo ${id}`} role="img" aria-label={name} aria-hidden={icon}>
      <use href={`/platforms.svg#${id}${icon && id === 'flutter' ? '-icon' : ''}`} />
    </svg>
  )
}

const stack = [
  {
    name: 'Mobile', icon: Smartphone,
    description: 'Cross-platform apps with native controls and shared state.',
    tools: [
      ['Flutter'], ['Dart', SiDart, '#066cac'],
      ['Firebase', SiFirebase, '#ed8900'], ['Android Studio', SiAndroidstudio, '#288554'],
    ],
  },
  {
    name: 'Frontend', icon: CodeXml,
    description: 'Responsive interfaces with accessible, reusable components.',
    tools: [
      ['React', SiReact, '#048cb4'], ['JavaScript', SiJavascript, '#dcaa09'],
      ['HTML5', SiHtml5, '#de5528'], ['CSS', SiCss, '#6853b2'], ['Vite', SiVite, '#8358d4'],
    ],
  },
  {
    name: 'Backend', icon: Server,
    description: 'Python APIs, relational databases, and scheduled data pipelines.',
    tools: [
      ['Python', SiPython, '#3873a0'], ['MySQL', SiMysql, '#096684'],
      ['Docker', SiDocker, '#2396ed'], ['AWS'],
      ['Apache Airflow', SiApacheairflow, '#058d86'], ['pandas', SiPandas, '#25135b'],
      ['Snowflake', SiSnowflake, '#29b5e8'],
    ],
  },
]

const projects = [
  {
    name: 'Chalo', repo: 'chalo', cover: '/chalo.svg',
    description: 'A ride-booking prototype with pickup selection, car options, and a trip progress screen.',
    tools: 'Flutter · Dart · Python',
  },
  {
    name: 'EasyCertificate', repo: 'easycertificate', cover: '/certificate.svg',
    description: 'A batch editor that maps spreadsheet columns to fields on a certificate template.',
    tools: 'Flutter · Firebase · Python',
  },
  {
    name: 'DockAir', repo: 'dockair-etl-pipeline', cover: '/dockair.svg',
    description: 'A scheduled pipeline that moves API data into Amazon S3 for queries in Athena.',
    tools: 'Airflow · Docker · AWS',
  },
]

const experience = [
  ['Aug – Oct 2026', 'Full-stack development', 'EasyCertificate', 'Built the certificate editor and connected file uploads, spreadsheet mapping, and email delivery.'],
  ['Jul – Aug 2026', 'Mobile development', 'Chalo & Expense Manager', 'Designed ride-booking screens and a personal finance app with spending history and insights.'],
  ['Jul – Aug 2025', 'Data engineering', 'DockAir & Snowflake', 'Automated data imports with Airflow and organized raw and processed data in Snowflake.'],
]

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'

  function applyTheme() {
    const nextDark = document.documentElement.dataset.theme !== 'dark'
    const theme = nextDark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.querySelector('[name="theme-color"]').content = nextDark ? '#151918' : '#e8e8dd'
    setDark(nextDark)
    try {
      localStorage.setItem('theme', theme)
    } catch { /* Keep the selection for this page if storage is disabled. */ }
  }

  function toggleTheme(event) {
    if (!document.startViewTransition || !CSS.supports('mask-composite', 'exclude') ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme()
      return
    }

    const button = event.currentTarget.getBoundingClientRect()
    const x = button.left + button.width / 2
    const y = button.top + button.height / 2

    document.startViewTransition(() => {
      const { style } = document.documentElement
      style.setProperty('--wipe-x', x + 'px')
      style.setProperty('--wipe-y', y + 'px')
      // Include the new sun or moon icon in the same frame as the theme.
      flushSync(applyTheme)
    })
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={label} title={label}>
      {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </button>
  )
}

function MagneticLink({ children, ...props }) {
  function followPointer(event) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Measure the stationary link so the moving surface never shifts its own target.
    const link = event.currentTarget
    const box = link.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - .5
    const y = (event.clientY - box.top) / box.height - .5
    link.style.setProperty('--pull', `${x * 20}px ${y * 12}px`)
  }

  function release(event) {
    event.currentTarget.style.removeProperty('--pull')
  }

  return (
    <a {...props} className="magnetic" onPointerMove={followPointer}
      onPointerLeave={release} onPointerCancel={release} onBlur={release}>
      <span className="button">{children} <ArrowUpRight /></span>
    </a>
  )
}

function LoadingImage({ className, children, ...props }) {
  const [status, setStatus] = useState('loading')
  return (
    <div className={`image-frame ${className}`} data-status={status}>
      <img {...props} alt="" onLoad={() => setStatus('ready')} onError={() => setStatus('error')} />
      {status === 'ready' && children}
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const about = useRef(null)
  const menu = useRef(null)
  const nav = useRef(null)

  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!nav.current.contains(event.target) && !menu.current.contains(event.target)) setOpen(false)
    }
    function escape(event) {
      if (event.key !== 'Escape') return
      setOpen(false)
      menu.current.focus({ preventScroll: true })
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  useEffect(() => {
    const bar = nav.current
    const trigger = menu.current
    const links = [...bar.querySelectorAll('a')]
    const sections = links.map(link => document.querySelector(link.hash))
    let stops, active, resumeTimer

    function positionPill(link) {
      bar.style.setProperty('--pill-x', link.offsetLeft + 'px')
      bar.style.setProperty('--pill-y', link.offsetTop + 'px')
      bar.style.setProperty('--pill-width', link.offsetWidth + 'px')
      bar.style.setProperty('--pill-height', link.offsetHeight + 'px')
    }

    function select(link) {
      if (link === active) return
      active?.removeAttribute('aria-current')
      active = link
      active.setAttribute('aria-current', 'location')
      positionPill(link)
    }

    function update() {
      select(links[stops.findLastIndex(stop => window.scrollY >= stop)] ?? links[0])
    }

    // Glide directly to a tapped destination while smooth scrolling passes other sections.
    function resumeAfterScroll() {
      clearTimeout(resumeTimer)
      resumeTimer = setTimeout(() => {
        resumeTimer = null
        update()
      }, 150)
    }

    function onScroll() {
      if (resumeTimer) resumeAfterScroll()
      else update()
    }

    function onSelect(event) {
      const link = event.target.closest('a')
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return
      select(link)
      resumeAfterScroll()
    }

    function measure() {
      const root = document.documentElement
      const inset = parseFloat(getComputedStyle(root).scrollPaddingTop)
      const bottom = root.scrollHeight - innerHeight - 1
      stops = sections.map(section => Math.min(bottom,
        section.getBoundingClientRect().top + scrollY - inset - innerHeight * .15))
      if (trigger.offsetWidth) {
        const x = trigger.offsetLeft + trigger.offsetWidth / 2 - bar.offsetLeft
        const y = trigger.offsetTop + trigger.offsetHeight / 2 - bar.offsetTop
        bar.style.transformOrigin = `${x}px ${y}px`
      }
      if (!resumeTimer) update()
      positionPill(active)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    observer.observe(bar)
    bar.addEventListener('click', onSelect)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    measure()
    return () => {
      observer.disconnect()
      clearTimeout(resumeTimer)
      bar.removeEventListener('click', onSelect)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <header className="sticky z-10 flex items-center justify-between" onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className="flex items-center gap-3">
        <a className="brand leading-tight" href="#home" onClick={() => setOpen(false)}>
          Arshad Khan <span className="block">Full-Stack Developer</span>
        </a>
        <ThemeToggle />
      </div>
      <button className="menu" ref={menu} aria-expanded={open} aria-controls="nav"
        aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav ref={nav} id="nav" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        <a href="#home">Home</a>
        <button onClick={() => about.current.showModal()}>About</button>
        <a href="#stack">Tech Stack</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav>
      <MagneticLink href="#contact" onClick={() => setOpen(false)}>
        <span className="max-[451px]:hidden">Let’s Work Together</span>
        <span className="min-[451px]:hidden">Contact</span>
      </MagneticLink>
      <dialog ref={about} aria-labelledby="about-title" onClick={event => {
        if (event.target === about.current) about.current.close()
      }}>
        <article>
          <button aria-label="Close about" onClick={() => about.current.close()}><X /></button>
          <h2 id="about-title">About me</h2>
          <p>I’m Arshad, a full-stack developer and MCA student based in India. I work across the stack, from Python scripts and SQL queries to the Flutter screens people use to explore their data.</p>
          <p>I like projects where I can follow a task from the first tap to the last database query. In EasyCertificate, that meant building both the visual editor and the services that turn a spreadsheet into a batch of certificates.</p>
          <a className="button" href="#projects" onClick={() => about.current.close()}>See my work <ArrowDownRight /></a>
        </article>
      </dialog>
    </header>
  )
}

function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="name">
        <div className="intro">
          <div className="eyebrow">Hello, I’m</div>
          <h1 id="name">Arshad Khan</h1>
          <p className="role">Mobile. Web. Backend.<br />Full-Stack Developer.</p>
          <p className="bio">I build Flutter apps, web interfaces, and the Python APIs that connect them.</p>
          <div className="actions flex items-center">
            <MagneticLink href="#projects">View My Work</MagneticLink>
            <a className="text-link" href="/Arshad-Khan-CV.pdf" download>Download CV <Download /></a>
          </div>
          <div className="status flex items-center">
            <span className="available">Available for work</span>
            <span><MapPin />Based in India</span>
          </div>
        </div>
        <LoadingImage className="portrait" src="/character.png" width="1254" height="1254" fetchPriority="high">
          <PortraitEyes />
        </LoadingImage>
      </section>
      <div className="platforms text-center">
        <p>Tools and platforms I work with</p>
        <div className="flex flex-wrap items-center justify-center">
          {platforms.map(name => <BrandLogo name={name} key={name} />)}
        </div>
      </div>
    </>
  )
}

function TechStack() {
  const [filter, setFilter] = useState(0)
  const [expanded, setExpanded] = useState(false)

  return (
    <section className="stack" id="stack">
      <h2>Tech Stack</h2>
      <p>The tools I use for mobile, web, and backend development.</p>
      <div className="filters relative isolate mt-5 flex w-full max-w-96" role="group" aria-label="Filter technologies" style={{ '--active': filter }}>
        {['All', ...stack.map(item => item.name)].map((name, i) => (
          <button key={name} aria-pressed={filter === i} onClick={() => setFilter(i)}>{name}</button>
        ))}
      </div>
      <div className="cards mt-6 grid gap-4" aria-live="polite" key={filter}>
        {stack.map(({ name, icon: Icon, description, tools }, i) => (
          (!filter || filter === i + 1) &&
          <article key={name} className="card p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="disc grid size-10 shrink-0 place-items-center rounded-full">{createElement(Icon)}</div>
              <h3>{name} Development</h3>
            </div>
            <p className="mt-3">{description}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
              {tools.slice(0, expanded || filter ? tools.length : 4).map(([tool, Logo, color]) => (
                <li className="flex items-center gap-2 text-sm font-medium" key={tool}>
                  {Logo ? createElement(Logo, { color, 'aria-hidden': true }) : <BrandLogo name={tool} icon />}
                  {tool}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {!filter && <button className="text-link expand" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Show Less' : 'View Full Tech Stack'} <ArrowDownRight />
      </button>}
    </section>
  )
}

function Projects() {
  return (
    <section className="projects flex flex-col" id="projects">
      <h2>Featured Projects</h2>
      <p>A few of my recent apps and data projects.</p>
      <div className="cards mt-6 grid gap-4">
        {projects.map(({ name, repo, description, cover, tools }) => (
          <a className="card group flex flex-col overflow-hidden" key={repo} href={github + '/' + repo}>
            <LoadingImage className="cover" src={cover} loading="lazy" width="640" height="326" />
            <div className="flex flex-1 flex-col px-5 pt-5 pb-3 sm:px-6">
              <h3>{name}</h3>
              <p>{description}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 pt-3">
                <small className="font-medium">{tools}</small>
                <span className="text-link">View on GitHub <ArrowUpRight /></span>
              </div>
            </div>
          </a>
        ))}
      </div>
      <a className="text-link mt-4 self-center" href={github + '?tab=repositories'}>View All Projects <ArrowUpRight /></a>
    </section>
  )
}

function Experience() {
  return (
    <section className="experience" id="experience">
      <h2>Experience</h2>
      <p>My development work through independent projects.</p>
      <ol className="mt-7 ml-1">
        {experience.map(([date, role, project, detail]) => (
          <li className="relative border-l border-black/15 pl-6 pb-7 last:pb-0" key={date}>
            <span>{date}</span>
            <h3 className="mt-2">{role}</h3>
            <p className="font-medium">{project}</p>
            <p className="mt-1 text-sm">{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Contact() {
  const [copyLabel, setCopyLabel] = useState('Copy email')
  const reset = useRef()

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyLabel('Copied')
    } catch {
      setCopyLabel('Select the address to copy')
    }
    clearTimeout(reset.current)
    reset.current = setTimeout(() => setCopyLabel('Copy email'), 2400)
  }

  return (
    <footer id="contact">
      <div>
        <h2>Let’s Build Something<br />Together</h2>
        <p>Have a project in mind or an open role?<br />I’d love to hear from you.</p>
        <MagneticLink href={'mailto:' + email}>Get in Touch</MagneticLink>
      </div>
      <div className="details grid gap-4">
        <div>
          <a href={'mailto:' + email}><Mail />{email}</a>
          <button onClick={copyEmail} aria-label="Copy email" title="Copy email">
            {copyLabel === 'Copied' ? <Check /> : <Copy />}
            <span role="status">{copyLabel !== 'Copy email' && copyLabel}</span>
          </button>
        </div>
        <span><MapPin />India</span>
        <span className="available">Open to new opportunities</span>
        <div className="socials">
          <a href={github} aria-label="GitHub"><SiGithub /></a>
          <a href={linkedin} aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div id="home" className="mx-auto w-[94%] max-w-[1340px] lg:w-[92%]">
      <div className="scenery" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <TechStack />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  )
}
