import { createElement, useRef, useState } from 'react'
import {
  ArrowDownRight, ArrowUpRight, Check, CodeXml, Copy, Download, Mail,
  MapPin, Menu, Server, Smartphone, X,
} from 'lucide-react'
import { FaAws, FaLinkedin } from 'react-icons/fa6'
import Character from './Character'
import {
  SiAndroidstudio, SiApacheairflow, SiCss, SiDart, SiDocker, SiFirebase,
  SiFlutter, SiGithub, SiHtml5, SiJavascript, SiMysql, SiPandas, SiPython,
  SiReact, SiSnowflake, SiVite,
} from 'react-icons/si'
import './App.css'

const github = 'https://github.com/7xpro'
const email = 'arshadk.dev@gmail.com'
const linkedin = 'https://www.linkedin.com/in/arshad-khan-a702a9222/'

const stack = [
  {
    name: 'Mobile', icon: Smartphone,
    description: 'Cross-platform apps with native controls and shared state.',
    tools: [
      ['Flutter', SiFlutter, '#008ed0'], ['Dart', SiDart, '#066cac'],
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
      ['Docker', SiDocker, '#2184d8'], ['AWS', FaAws, '#a65c00'],
      ['Apache Airflow', SiApacheairflow, '#058d86'], ['pandas', SiPandas, '#25135b'],
      ['Snowflake', SiSnowflake, '#0c90bc'],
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

function Header() {
  const [open, setOpen] = useState(false)
  const about = useRef(null)
  const menu = useRef(null)

  return (
    <header className="sticky z-10 flex items-center justify-between" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menu.current.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <a className="brand leading-tight" href="#home" onClick={() => setOpen(false)}>
        Arshad Khan <span className="block">Full-Stack Developer</span>
      </a>
      <button className="menu" ref={menu} aria-expanded={open} aria-controls="nav"
        aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="nav" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        <a href="#home">Home</a>
        <button onClick={() => about.current.showModal()}>About</button>
        <a href="#stack">Tech Stack</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="button" href="#contact" onClick={() => setOpen(false)}>Let’s Work Together <ArrowUpRight /></a>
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
      <section className="hero flex flex-col justify-center" aria-labelledby="name">
        <div className="intro">
          <div className="eyebrow">Hello, I’m</div>
          <h1 id="name">Arshad Khan</h1>
          <p className="role">Mobile. Web. Backend.<br />Full-Stack Developer.</p>
          <p className="bio">I build Flutter apps, web interfaces, and the Python APIs that connect them.</p>
          <div className="actions flex items-center">
            <a className="button" href="#projects">View My Work <ArrowUpRight /></a>
            <a className="text-link" href="/Arshad-Khan-CV.pdf" download>Download CV <Download /></a>
          </div>
          <div className="status flex items-center">
            <span className="available">Available for work</span>
            <span><MapPin />Based in India</span>
          </div>
        </div>
      </section>
      <div className="platforms text-center">
        <p>Tools and platforms I work with</p>
        <div className="flex flex-wrap items-center justify-center">
          <span><SiFlutter />Flutter</span>
          <span><SiGithub />GitHub</span>
          <FaAws aria-label="AWS" className="aws" />
          <span><SiDocker />docker</span>
          <span><SiSnowflake />snowflake</span>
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
      <div className="mt-6 grid gap-3" aria-live="polite" key={filter}>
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
                <li className="flex items-center gap-2 text-sm font-medium" key={tool}>{createElement(Logo, { color })}{tool}</li>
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
      <div className="mt-6 grid gap-4">
        {projects.map(({ name, repo, description, cover, tools }) => (
          <a className="card group overflow-hidden" key={repo} href={github + '/' + repo}>
            <div className="overflow-hidden">
              <img className="w-full transition-transform duration-500 group-hover:scale-105" src={cover} loading="lazy" width="640" height="326" alt="" />
            </div>
            <div className="px-5 pt-5 pb-3 sm:px-6">
              <h3>{name}</h3>
              <p>{description}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-2">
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
        <a className="button" href={'mailto:' + email}>Get in Touch <ArrowUpRight /></a>
      </div>
      <div className="details mt-7 grid gap-4">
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
      <Header />
      <main className="relative isolate grid items-start min-[901px]:grid-cols-[54%_46%]">
        <Character />
        <div className="content min-w-0 min-[901px]:col-start-1 min-[901px]:row-start-1">
          <Hero />
          <TechStack />
          <Projects />
          <Experience />
          <Contact />
        </div>
      </main>
    </div>
  )
}
