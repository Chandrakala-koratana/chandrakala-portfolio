import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, BriefcaseBusiness,
  Check, ChevronDown, Code2, Coffee, Database, Download, ExternalLink, Github, GraduationCap,
  Layers3, Linkedin, Mail, Menu, PanelsTopLeft, Send, Sparkles, X, MapPin, Phone,
} from 'lucide-react'
import { profile, skillGroups, projects, experience, education } from './data'
import './App.css'

const iconMap = { Code2, Coffee, PanelsTopLeft, Database, BrainCircuit }

function Reveal({ children, delay = 0, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: .65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Contact', '#contact']]
  return <header className="header">
    <a className="brand" href="#home" onClick={() => setOpen(false)}><span className="brand-mark">CK</span><span>CHANDRAKALA<span className="brand-dot">.</span></span></a>
    <nav className={open ? 'nav nav-open' : 'nav'}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="/resume.pdf" download>Resume <Download size={14}/></a>
    </nav>
    <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>
}

function Hero() {
  return <section className="hero section-wrap" id="home">
    <div className="hero-grid">
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .2 }}><span className="status-dot"/> OPEN TO OPPORTUNITIES <span className="eyebrow-line"/></motion.div>
        <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>HELLO, WORLD. I'M</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .4 }}>Chandrakala<br/><span>Koratana<span className="hero-period">.</span></span></motion.h1>
        <motion.div className="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65 }}><span className="role-rule"/> FULL STACK DEVELOPER <span className="role-plus">✳</span> AI / ML ENTHUSIAST</motion.div>
        <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .75 }}>{profile.summary}</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9 }}>
          <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
          <a className="button button-quiet" href="/resume.pdf" download>Download CV <Download size={16}/></a>
        </motion.div>
        <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 }}>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17}/></a>
          <span className="social-caption">LET'S CONNECT</span>
        </motion.div>
      </div>
      <motion.div className="hero-art" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .35 }}>
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <div className="art-glow"/>
        <div className="art-card main-art-card">
          <div className="art-card-top"><span>CREATIVE / TECHNICAL</span><span className="live-dot"/></div>
          <div className="code-window">
            <div className="window-dots"><i/><i/><i/></div>
            <div className="code-line"><span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-white">developer</span> = {'{'}</div>
            <div className="code-line indent"><span className="code-cyan">curiosity</span>: <span className="code-green">"always on"</span>,</div>
            <div className="code-line indent"><span className="code-cyan">focus</span>: <span className="code-green">"building"</span>,</div>
            <div className="code-line indent"><span className="code-cyan">mindset</span>: <span className="code-green">"keep learning"</span></div>
            <div className="code-line"><span className="code-muted">06</span> {'}'}</div>
            <div className="code-cursor"/>
          </div>
          <div className="art-card-bottom"><span><Sparkles size={14}/> IDEAS INTO IMPACT</span><span>CK / 2026</span></div>
        </div>
        <div className="float-chip chip-react"><span className="chip-icon">⚛</span><span>React.js<small>Frontend</small></span></div>
        <div className="float-chip chip-java"><span className="chip-icon">☕</span><span>Java<small>Backend</small></span></div>
        <div className="float-chip chip-ai"><BrainCircuit size={17}/><span>AI / ML<small>Exploring</small></span></div>
        <div className="art-coordinate">17°42' N<br/>83°20' E</div>
        <div className="art-stamp">BUILD<br/>WITH<br/>PURPOSE<span>✳</span></div>
      </motion.div>
    </div>
    <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
  </section>
}

function SectionHeading({ index, label, title, accent }) {
  return <div className="section-heading"><div className="section-label"><span>{index}</span><i/> {label}</div><h2>{title} <em>{accent}</em></h2></div>
}

function About() {
  return <section className="section section-wrap" id="about">
    <Reveal><SectionHeading index="01" label="A LITTLE ABOUT ME" title="Curious mind." accent="Builder's heart."/></Reveal>
    <div className="about-grid">
      <Reveal className="about-note"><p className="large-copy">I believe good technology should feel <span>thoughtful, useful and human.</span></p><p className="body-copy">{profile.summary}</p><p className="body-copy">My interests span full stack web development and applied machine learning. I like understanding how things work, learning new tools and turning that knowledge into practical projects.</p><a className="text-link" href="#contact">A little more about my journey <ArrowUpRight size={15}/></a></Reveal>
      <Reveal delay={.12} className="about-facts">
        <div className="fact-card"><span className="fact-index">01 / EDUCATION</span><GraduationCap/><strong>9.09</strong><span>CGPA · B.Tech CSE</span></div>
        <div className="fact-card"><span className="fact-index">02 / RESEARCH</span><BrainCircuit/><strong>NIT</strong><span>Warangal · AI Research Internship</span></div>
        <div className="fact-card fact-wide"><span className="fact-index">03 / BASED IN</span><MapPin/><strong>Andhra Pradesh</strong><span>India · Open to opportunities</span></div>
      </Reveal>
    </div>
  </section>
}

function Skills() {
  const [active, setActive] = useState(0)
  return <section className="section section-wrap skills-section" id="skills">
    <Reveal><SectionHeading index="02" label="MY TOOLKIT" title="Tools of the" accent="trade."/></Reveal>
    <div className="skills-layout">
      <Reveal className="skill-tabs">{skillGroups.map((group, i) => { const Icon = iconMap[group.icon]; return <button key={group.title} className={active === i ? 'skill-tab active' : 'skill-tab'} onClick={() => setActive(i)}><Icon size={17}/><span>{group.title}</span><ArrowUpRight size={14}/></button> })}</Reveal>
      <AnimatePresence mode="wait"><motion.div key={active} className="skill-panel" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: .25 }}>
        <div className="panel-top"><span>SKILL SET / 0{active + 1}</span><span>SELECT A CATEGORY</span></div><h3>{skillGroups[active].title}</h3><div className="skill-chips">{skillGroups[active].skills.map((skill, i) => <motion.span key={skill} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .06 }} className="skill-chip">{skill}<span>↗</span></motion.span>)}</div>
        <p className="panel-footnote">A growing toolkit — always learning, always experimenting.</p>
      </motion.div></AnimatePresence>
    </div>
  </section>
}

function Experience() {
  return <section className="section section-wrap" id="experience">
    <Reveal><SectionHeading index="03" label="WHERE I'VE LEARNED" title="Experience &" accent="education."/></Reveal>
    <div className="journey-grid">
      <Reveal className="journey-column"><div className="column-heading"><BriefcaseBusiness size={18}/> EXPERIENCE <span>01</span></div>
        {experience.map((item, i) => <div className="timeline-item" key={item.organisation}><div className="timeline-dot"/><span className="timeline-date">{item.period}</span><h3>{item.role}</h3><p className="timeline-place">{item.organisation}</p><ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div>)}
      </Reveal>
      <Reveal delay={.1} className="journey-column"><div className="column-heading"><GraduationCap size={18}/> EDUCATION <span>03</span></div>
        {education.map((item) => <div className="education-item" key={item.school}><span className="timeline-date">{item.period}</span><h3>{item.degree}</h3><p className="timeline-place">{item.school}</p><span className="result-pill">{item.result}</span></div>)}
      </Reveal>
    </div>
  </section>
}

function ProjectVisual({ type }) {
  return <div className={`project-visual visual-${type}`}>
    {type === 'inventory' && <><div className="mock-top"><span>STOCKROOM / DASHBOARD</span><span>•••</span></div><div className="mock-metrics"><div><small>PRODUCTS</small><b>1,284</b><i>↗ 12.8%</i></div><div><small>IN STOCK</small><b>92.4%</b><i>+ 4.2%</i></div></div><div className="mock-bars">{[42,70,55,86,62,95,73,58,82,68,92,76].map((v,i)=><i key={i} style={{height:`${v}%`}}/>)}</div><div className="mock-caption">INVENTORY OVERVIEW</div></>}
    {type === 'fitness' && <><div className="fitness-head"><span>YOUR WEEKLY RHYTHM</span><span>↗</span></div><div className="fitness-score"><b>76<span>%</span></b><small>GOAL PROGRESS</small></div><div className="fitness-ring"><div><strong>5.2k</strong><small>STEPS</small></div></div><div className="fitness-days">{['M','T','W','T','F','S','S'].map((d,i)=><span key={i} className={i<5?'day-on':''}>{d}</span>)}</div></>}
    {type === 'coffee' && <><div className="leaf-orb"><span>✳</span></div><div className="scan-frame"><i/><i/><i/><i/></div><div className="scan-label">IMAGE ANALYSIS <span>● LIVE</span></div><div className="scan-result"><small>MODEL OUTPUT</small><b>Leaf health insights</b><span>Computer vision · CNN ensemble</span></div></>}
  </div>
}

function Projects() {
  const [selected, setSelected] = useState(null)
  return <section className="section section-wrap projects-section" id="projects">
    <Reveal><SectionHeading index="04" label="SELECTED WORK" title="Things I've" accent="built."/></Reveal>
    <Reveal className="projects-intro"><p>Experiments, applications and ideas brought to life. A few projects that reflect what I enjoy building.</p><span>03 PROJECTS <ArrowDownRight size={15}/></span></Reveal>
    <div className="project-list">{projects.map((project, i) => <Reveal key={project.number} delay={i * .06}><button className="project-card" onClick={() => setSelected(project)}><div className="project-card-top"><span>{project.number} / {project.category}</span><span className="project-open"><ArrowUpRight size={19}/></span></div><ProjectVisual type={project.visual}/><div className="project-card-info"><div><h3>{project.title}</h3><p>{project.subtitle}</p><div className="project-stack">{project.stack.slice(0,5).map(tag => <span key={tag}>{tag}</span>)}</div></div><span className="view-project">VIEW PROJECT <ArrowUpRight size={14}/></span></div></button></Reveal>)}</div>
    <AnimatePresence>{selected && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><motion.div className="project-modal" initial={{ opacity: 0, y: 30, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><X/></button><span className="modal-kicker">{selected.number} / {selected.category}</span><h3>{selected.title}</h3><p>{selected.description}</p><h4>WHAT I WORKED ON</h4><ul>{selected.highlights.map(h => <li key={h}>{h}</li>)}</ul><div className="project-stack modal-stack">{selected.stack.map(s => <span key={s}>{s}</span>)}</div><div className="modal-note">Project links can be added once your GitHub repositories or live demos are ready.</div></motion.div></motion.div>}</AnimatePresence>
  </section>
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = e => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }
  return <section className="section section-wrap contact-section" id="contact">
    <Reveal><SectionHeading index="05" label="HAVE A PROJECT IN MIND?" title="Let's make" accent="something matter."/></Reveal>
    <div className="contact-grid"><Reveal className="contact-copy"><p className="large-copy">Good things start with a <span>conversation.</span></p><p className="body-copy">Whether it's an opportunity, a collaboration or just a hello — my inbox is open.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={17}/></a><div className="contact-details"><span><MapPin size={15}/> {profile.location}</span><span><Phone size={15}/> {profile.phone}</span></div></Reveal>
      <Reveal delay={.1}><form className="contact-form" onSubmit={submit}><label>Your name<input name="name" value={form.name} onChange={update} placeholder="How should I call you?" required/></label><label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label><label>Message<textarea name="message" value={form.message} onChange={update} placeholder="Tell me what you're thinking..." rows="4" required/></label><button className="button button-primary form-button" type="submit">{sent ? 'Open your email app' : 'Send a message'} <Send size={16}/></button><small>The form opens your default email application with your message ready to send.</small></form></Reveal>
    </div>
  </section>
}

function Footer() {
  return <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">CK</span><span>CHANDRAKALA<span className="brand-dot">.</span></span></a><span>DESIGNED WITH INTENTION · BUILT WITH REACT</span><a href="#home" className="back-top">BACK TO TOP ↑</a><span className="copyright">© {new Date().getFullYear()} CHANDRAKALA KORATANA</span></footer>
}

export default function App() {
  return <><div className="ambient ambient-one"/><div className="ambient ambient-two"/><Header/><main><Hero/><div className="marquee"><div className="marquee-track">{Array.from({length: 4}).map((_,i)=><span key={i}>THINK <b>✳</b> BUILD <b>✳</b> LEARN <b>✳</b> REPEAT <b>✳</b> </span>)}</div></div><About/><Skills/><Experience/><Projects/><Contact/></main><Footer/></>
}