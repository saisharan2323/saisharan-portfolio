import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Github, Linkedin,
  Mail, Phone, MapPin, Code2, GraduationCap, Award, Trophy, BriefcaseBusiness,
  ExternalLink, Sparkles, Download, CheckCircle2, Terminal, Globe2, Heart
} from "lucide-react";
import "./styles.css";

const skills = [
  { name: "Java", group: "Programming" },
  { name: "Python", group: "Programming" },
  { name: "C++", group: "Programming" },
  { name: "JavaScript", group: "Programming" },
  { name: "Data Structures & Algorithms", group: "Core concepts" },
  { name: "VS Code", group: "Tools" },
  { name: "Git & GitHub", group: "Tools" },
  { name: "Canva", group: "Creative tools" },
  { name: "CapCut", group: "Creative tools" },
  { name: "Microsoft Office", group: "Productivity" },
  { name: "IBM SPSS", group: "Data tools" },
  { name: "UI/UX Design", group: "Learning" }
];

const education = [
  { year: "2024 — 2027", title: "Bachelor of Computer Applications", place: "Avichi College of Arts and Science · University of Madras", note: "Currently pursuing" },
  { year: "2023 — 2024", title: "Higher Secondary (XII)", place: "Dr. Vimala Convent Matriculation Higher Secondary School", note: "62.3%" },
  { year: "2021 — 2022", title: "Secondary School (X)", place: "Bharathidasan Matriculation Higher Secondary School", note: "49.8%" }
];

const learning = [
  "UI/UX Design",
  "Powered Cyber Security",
  "Take Your First Step into Open Source with GitHub",
  "Artificial Intelligence"
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = ["home", "about", "skills", "projects", "journey", "contact"];
      const current = ids
        .map(id => ({ id, el: document.getElementById(id) }))
        .filter(x => x.el && x.el.getBoundingClientRect().top <= 150)
        .pop();
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const navItems = ["Home", "About", "Skills", "Projects", "Journey", "Contact"];

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">S<span>.</span></span>
          <span>SAI SHARAN <small>PORTFOLIO</small></span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav-open" : ""}>
          {navItems.map(item => {
            const id = item.toLowerCase();
            return <a key={id} className={active === id ? "active" : ""} href={`#${id}`} onClick={closeMenu}>{item}</a>;
          })}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse-dot" /> AVAILABLE FOR IT INTERNSHIPS</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Sai Sharan <span>R.</span></h1>
            <div className="role-line"><span className="role-dash" /> BCA STUDENT <i>·</i> ASPIRING DEVELOPER</div>
            <p className="hero-description">
              I enjoy turning ideas into practical digital experiences. I’m building my skills in
              programming, problem-solving and design — one project at a time.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Get in touch <ArrowRight size={17} /></a>
            </div>
            <div className="hero-socials">
              <a href="https://linkedin.com/in/sai-sharan-72224536" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href="mailto:saisharan65975@gmail.com" aria-label="Email"><Mail size={18} /></a>
              <span className="social-line" />
              <span className="social-caption">CHENNAI, INDIA</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-orbit orbit-a" />
            <div className="portrait-orbit orbit-b" />
            <div className="portrait-glow" />
            <div className="portrait-frame">
              <img src="/profile.png" alt="Sai Sharan wearing a black suit and glasses" className="portrait" />
            </div>
            <div className="float-card card-code">
              <span className="mini-icon"><Code2 size={17} /></span>
              <span><b>Code. Learn. Build.</b><small>Always improving</small></span>
            </div>
            <div className="float-card card-student">
              <span className="mini-icon violet"><GraduationCap size={18} /></span>
              <span><b>BCA · 2024–27</b><small>University of Madras</small></span>
            </div>
            <div className="visual-index">01 <span>/</span> 06</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading">
            <span className="section-number">01 / ABOUT</span>
            <h2>A curious mind.<br /><em>A builder's mindset.</em></h2>
          </div>
          <div className="about-grid">
            <div className="about-intro">
              <p className="lead">I’m a BCA student with a strong interest in software development and technology.</p>
              <p>My learning journey spans Java, Python, C++, JavaScript and data structures. I like exploring how things work, learning new tools and applying what I learn through hands-on projects.</p>
              <p>Beyond technology, volunteering and coaching have helped me develop communication, teamwork, leadership and calm decision-making.</p>
              <div className="about-tags"><span>Problem solving</span><span>Teamwork</span><span>Continuous learning</span></div>
            </div>
            <div className="stats-grid">
              <div className="stat-card"><span className="stat-icon"><Code2 size={19} /></span><strong>4+</strong><small>Programming languages</small></div>
              <div className="stat-card"><span className="stat-icon"><Trophy size={19} /></span><strong>2</strong><small>Years mentoring at tournaments</small></div>
              <div className="stat-card"><span className="stat-icon"><Globe2 size={19} /></span><strong>3</strong><small>Languages spoken</small></div>
              <div className="stat-card"><span className="stat-icon"><Sparkles size={19} /></span><strong>∞</strong><small>Curiosity to learn</small></div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading heading-row">
            <div><span className="section-number">02 / TOOLKIT</span><h2>Skills & <em>technologies.</em></h2></div>
            <p className="heading-note">Tools I use and concepts I’m<br />continuously strengthening.</p>
          </div>
          <div className="skills-layout">
            <div className="skills-feature">
              <div className="feature-top"><Terminal size={21} /><span>MY TECH STACK</span></div>
              <h3>Learning by<br /><em>building.</em></h3>
              <p>A growing toolkit for creating, understanding and improving digital solutions.</p>
              <div className="feature-lines"><span /><span /><span /><span /><span /></div>
            </div>
            <div className="skills-list">
              {["Programming", "Core concepts", "Tools", "Creative & productivity"].map(group => (
                <div className="skill-group" key={group}>
                  <h4>{group}</h4>
                  <div className="skill-chips">
                    {skills.filter(s => group === "Creative & productivity" ? ["Creative tools","Productivity","Data tools","Learning"].includes(s.group) : s.group === group)
                      .map(skill => <span className="skill-chip" key={skill.name}><CheckCircle2 size={14} />{skill.name}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading heading-row">
            <div><span className="section-number">03 / SELECTED WORK</span><h2>Things I’ve <em>created.</em></h2></div>
            <p className="heading-note">A first step into turning<br />concepts into working projects.</p>
          </div>
          <article className="project-card">
            <div className="project-art">
              <div className="game-window">
                <div className="game-top"><span /><span /><span /><b>SNAKE.EXE</b></div>
                <div className="game-grid">
                  <div className="snake snake-one" /><div className="snake snake-two" /><div className="snake snake-three" /><div className="snake snake-four" />
                  <div className="food-dot" />
                </div>
                <div className="game-score">SCORE <b>008</b></div>
              </div>
              <div className="art-caption">PYTHON / 2025</div>
            </div>
            <div className="project-info">
              <span className="project-label">01 — PYTHON PROJECT</span>
              <h3>Snake Game <em>— Nokia Mobile Replica</em></h3>
              <p>Created a replica of the classic Snake Game inspired by Nokia mobile devices. Used Python to develop the game and implement its core concept and functionality.</p>
              <div className="project-meta"><span>Python</span><span>Game development</span><span>January 2025</span></div>
              <div className="project-foot"><span><Code2 size={16} /> PERSONAL PROJECT</span><span className="project-arrow"><ArrowUpRight size={20} /></span></div>
            </div>
          </article>
        </section>

        <section className="section-wrap journey-section" id="journey">
          <div className="section-heading">
            <span className="section-number">04 / THE JOURNEY</span>
            <h2>Learning, leading<br />& <em>giving back.</em></h2>
          </div>
          <div className="journey-grid">
            <div className="timeline-column">
              <h3><GraduationCap size={19} /> Education</h3>
              <div className="timeline">
                {education.map((item, i) => <div className="timeline-item" key={item.year}>
                  <span className="timeline-dot" />
                  <small>{item.year}</small><h4>{item.title}</h4><p>{item.place}</p><b>{item.note}</b>
                </div>)}
              </div>
            </div>
            <div className="journey-side">
              <div className="journey-panel">
                <h3><Award size={19} /> Certifications & learning</h3>
                <ul>{learning.map(item => <li key={item}><span className="list-check">↗</span>{item}</li>)}</ul>
              </div>
              <div className="journey-panel">
                <h3><Heart size={19} /> Volunteering & leadership</h3>
                <ul>
                  <li><span className="list-check">↗</span>Youth Red Cross (YRC) — Best Service</li>
                  <li><span className="list-check">↗</span>Khelo India Volunteering</li>
                </ul>
              </div>
              <div className="journey-panel karate-panel">
                <h3><Trophy size={19} /> Coaching & sports</h3>
                <p className="karate-title">Certified Karate Coach</p>
                <p>All India Shito-Ryu Open Karate Championship. Mentored students for national-level tournaments, including the 17th championship (2023 and 2024), and supported event coordination as a referee.</p>
                <span className="affiliation">Shito-Ryu Nippon Karate Do Kai India</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-card">
            <div className="contact-orb" />
            <span className="section-number">05 / CONTACT</span>
            <h2>Have an opportunity<br />in mind? <em>Let’s connect.</em></h2>
            <p>I’m seeking opportunities to apply my technical knowledge, gain practical experience and contribute to real-world projects.</p>
            <a className="button button-primary contact-button" href="mailto:saisharan65975@gmail.com">Send me an email <ArrowUpRight size={17} /></a>
            <div className="contact-details">
              <a href="mailto:saisharan65975@gmail.com"><Mail size={17} /><span>saisharan65975@gmail.com</span></a>
              <a href="tel:+917358592295"><Phone size={17} /><span>+91 73585 92295</span></a>
              <a href="https://linkedin.com/in/sai-sharan-72224536" target="_blank" rel="noreferrer"><Linkedin size={17} /><span>LinkedIn profile</span><ExternalLink size={13} /></a>
              <div><MapPin size={17} /><span>Chennai, India · Open to relocate within India</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SAI SHARAN <small>PORTFOLIO</small></span></a>
        <span>Designed with purpose. Built with curiosity.</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <small className="copyright">© {new Date().getFullYear()} Sai Sharan R</small>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
