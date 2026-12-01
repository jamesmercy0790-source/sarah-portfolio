"use client";

import { useState } from "react";

const projects = [
  { n: "01", type: "Brand strategy · Digital", title: "A clearer story for a growing brand", desc: "Bringing positioning, voice and visual direction together to make a brand easier to understand and remember.", year: "2025", tone: "peach", label: "STRATEGY / IDENTITY" },
  { n: "02", type: "Creative direction · Campaign", title: "Making meaningful ideas move", desc: "A campaign concept designed to turn a thoughtful message into a confident, cohesive experience across touchpoints.", year: "2024", tone: "sage", label: "CAMPAIGN / CREATIVE" },
  { n: "03", type: "Experience · Content", title: "An experience built around people", desc: "A more human digital journey, shaped around what an audience needs to know, feel and do next.", year: "2024", tone: "blue", label: "EXPERIENCE / CONTENT" },
];

const services = ["Strategy & positioning", "Creative direction", "Digital experiences", "Content & storytelling", "Project collaboration", "Research & insight"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText("hello@example.com"); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { window.location.href = "mailto:hello@example.com"; }
  };

  return (
    <main>
      <div className="announcement"><span className="status-dot" /> OPEN TO SELECT PROJECTS <span className="announcement-divider">/</span> LET&apos;S MAKE SOMETHING MATTER</div>
      <header className="site-header wrap">
        <a className="wordmark" href="#top" aria-label="Sarah home">sarah<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a><a href="#work" onClick={closeMenu}>Selected work</a><a href="#approach" onClick={closeMenu}>What I do</a><a href="#contact" className="nav-cta" onClick={closeMenu}>Let&apos;s talk <span>↗</span></a>
        </nav>
      </header>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT CREATIVE PROFESSIONAL</div>
          <h1>Good work starts<br/>with <em>good thinking.</em></h1>
          <p className="hero-intro">I&apos;m Sarah — a thoughtful, curious professional who brings ideas, people and possibility together to create work that makes a difference.</p>
          <div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <span>↗</span></a><a className="text-link" href="#about">A little about me <span>↓</span></a></div>
          <div className="hero-footnote"><span>01 — 03</span><span>THOUGHTFUL BY DESIGN. PURPOSEFUL BY NATURE.</span></div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame"><div className="portrait-image" role="img" aria-label="Editorial portrait placeholder"/><div className="portrait-stamp"><span>CURIOUS</span><b>✳</b><span>ALWAYS</span></div></div>
          <div className="visual-note"><span className="note-star">✳</span><span>Ideas with intention.<br/>Work with meaning.</span></div>
          <span className="vertical-caption">A PORTFOLIO OF THOUGHT & WORK — 2025/26</span>
        </div>
      </section>

      <section className="intro-band"><div className="wrap intro-band-inner"><span className="section-kicker">A SIMPLE BELIEF</span><p>The best outcomes happen when <em>clarity meets creativity</em> — and when the people behind the work matter just as much as the work itself.</p><span className="intro-mark">✳</span></div></section>

      <section className="section wrap about-section" id="about">
        <div className="section-heading"><span className="section-kicker">01 / A LITTLE ABOUT ME</span><span className="heading-aside">THE PERSON BEHIND THE WORK</span></div>
        <div className="about-grid"><h2>Not just what<br/>I do. <em>Why I do it.</em></h2><div className="about-copy"><p className="lead">I believe thoughtful work can shift perspectives, open doors and bring people closer to the things that matter.</p><p>My approach is grounded in curiosity, collaboration and a genuine interest in people. I enjoy finding the thread that connects a challenge to an opportunity — then shaping that thinking into something clear, useful and memorable.</p><p>This space is a snapshot of how I think, what I value and the kind of work I love being part of.</p><a className="underlined-link" href="#contact">A little more about working together <span>↗</span></a></div></div>
        <div className="principles"><div><span>01</span><b>Stay curious</b><small>Ask better questions. Look closer.</small></div><div><span>02</span><b>Make it meaningful</b><small>Purpose before polish, always.</small></div><div><span>03</span><b>Build together</b><small>The best ideas welcome other voices.</small></div></div>
      </section>

      <section className="work-section" id="work"><div className="wrap"><div className="section-heading"><span className="section-kicker">02 / SELECTED WORK</span><span className="heading-aside">A FEW THINGS I&apos;VE BEEN THINKING ABOUT</span></div><div className="work-title-row"><h2>Ideas, in <em>action.</em></h2><p>A selection of projects and possibilities.<br/>Each one begins with a question.</p></div>
        <div className="project-list">{projects.map((project) => <article className="project-card" key={project.n}><div className={`project-art ${project.tone}`}><span className="art-label">{project.label}</span><div className="art-composition"><span className="art-orbit orbit-one"/><span className="art-orbit orbit-two"/><span className="art-shape">✳</span><span className="art-number">{project.n}</span></div><span className="art-bottom">SELECTED STUDY / {project.year}</span></div><div className="project-info"><div className="project-meta"><span>{project.type}</span><span>{project.year}</span></div><h3>{project.title}</h3><p>{project.desc}</p><span className="project-arrow">↗</span></div></article>)}</div>
        <p className="project-disclaimer">Project descriptions shown are illustrative placeholders for this concept and will be replaced with Sarah&apos;s approved work.</p>
      </div></section>

      <section className="section wrap approach-section" id="approach"><div className="section-heading"><span className="section-kicker">03 / WHAT I BRING</span><span className="heading-aside">THOUGHTFUL FROM FIRST QUESTION TO FINAL DETAIL</span></div><div className="approach-grid"><div><h2>Different pieces.<br/><em>One clear picture.</em></h2><p className="approach-lead">A flexible mix of thinking, making and bringing people along — shaped around what each project actually needs.</p><a className="button button-outline" href="#contact">Start a conversation <span>↗</span></a></div><div className="service-list">{services.map((service, i) => <div className="service-row" key={service}><span>0{i+1}</span><b>{service}</b><span className="service-plus">↗</span></div>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="wrap contact-inner"><div className="section-kicker">A GOOD PLACE TO START</div><h2>Have something<br/>good in <em>mind?</em></h2><p>I&apos;d love to hear what you&apos;re working on, what you&apos;re figuring out or what you&apos;d like to make possible.</p><a className="contact-email" href="mailto:hello@example.com">hello@example.com <span>↗</span></a><div className="contact-bottom"><button className="copy-button" onClick={copyEmail}>{copied ? "Email copied ✓" : "Copy email address +"}</button><span>GOOD CONVERSATIONS START SOMEWHERE.</span></div></div></section>

      <footer className="site-footer wrap"><a className="wordmark" href="#top">sarah<span>.</span></a><span>© 2025 SARAH — ALL RIGHTS RESERVED</span><a href="#top">BACK TO TOP ↑</a></footer>
      <div className="concept-note">CONCEPT PREVIEW · PERSONAL DETAILS & PROJECTS TO BE CONFIRMED</div>
    </main>
  );
}
