
import React from "react";
import { createRoot } from "react-dom/client";

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Code2,
  Database,
  Globe,
  Terminal,
  ExternalLink,
  GraduationCap,
  Award,
  Briefcase,
  ChevronDown,
} from "lucide-react";

import "./styles.css";

// Profile image must be inside public/profile.png
const profileImage = `${import.meta.env.BASE_URL}profile.png`;

function App() {
  const skills = [
    { name: "Java", level: "Advanced", icon: <Code2 /> },
    { name: "JavaScript", level: "Intermediate", icon: <Code2 /> },
    { name: "React.js", level: "Intermediate", icon: <Globe /> },
    { name: "HTML & CSS", level: "Advanced", icon: <Globe /> },
    { name: "Python", level: "Intermediate", icon: <Terminal /> },
    { name: "SQL", level: "Intermediate", icon: <Database /> },
  ];

  const projects = [
    {
      number: "01",
      title: "Portfolio Website",
      category: "Web Development",
      description:
        "A responsive personal portfolio website showcasing my skills, projects, achievements and professional journey.",
      technologies: ["React", "JavaScript", "CSS"],
      github: "https://github.com/",
      demo: "#",
    },
    {
      number: "02",
      title: "Payroll Management System",
      category: "Java Development",
      description:
        "An employee payroll management application designed to manage employee information, salary calculations and payroll reports.",
      technologies: ["Java", "OOP", "Collections", "SQL"],
      github: "https://github.com/",
      demo: "#",
    },
    {
      number: "03",
      title: "VK Karate Academy",
      category: "Web Development",
      description:
        "A website concept for a karate academy featuring a login system, protected pages and sports-related information.",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/",
      demo: "#",
    },
  ];

  const journey = [
    {
      year: "2023 – 2027",
      title: "Bachelor of Computer Science Engineering",
      place: "Panimalar Engineering College",
      description:
        "Building a strong foundation in computer science, programming, software development and problem-solving.",
      icon: <GraduationCap />,
    },
    {
      year: "2026",
      title: "Full-Stack Development Learning",
      place: "Technical Skill Development",
      description:
        "Learning Java, JavaScript, React.js, TypeScript, web development and database technologies.",
      icon: <Briefcase />,
    },
    {
      year: "2026",
      title: "Sports & Karate Achievements",
      place: "Karate and Sports",
      description:
        "Participating in sports and karate activities while developing discipline, leadership and teamwork.",
      icon: <Award />,
    },
  ];

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo">
            S<span>.</span>
          </a>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#journey">Journey</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="nav-button">
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section" id="home">
          <div className="hero-container">
            <div className="hero-content">
              <p className="eyebrow">
                <span className="status-dot"></span>
                AVAILABLE FOR OPPORTUNITIES
              </p>

              <h1>
                Hello, I'm
                <br />
                <span>Sai Sharan R.</span>
              </h1>

              <h2>
                Aspiring Software Developer
                <br />
                <span>& Full-Stack Developer</span>
              </h2>

              <p className="hero-description">
                I am a Computer Science Engineering student passionate about
                building meaningful digital experiences, solving problems and
                developing efficient software applications.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="primary-button">
                  Explore My Work <ArrowUpRight size={18} />
                </a>

                <a href="#contact" className="secondary-button">
                  Contact Me <Mail size={17} />
                </a>
              </div>

              <div className="social-links">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github />
                </a>

                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin />
                </a>

                <a
                  href="mailto:yourmail@example.com"
                  aria-label="Email"
                >
                  <Mail />
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="portrait-decoration decoration-one"></div>
              <div className="portrait-decoration decoration-two"></div>

              <div className="portrait-frame">
                <img
                  src={profileImage}
                  alt="Sai Sharan"
                  className="portrait"
                  onError={(event) => {
                    console.error(
                      "Profile image could not be loaded:",
                      event.currentTarget.src
                    );
                  }}
                />
              </div>

              <div className="floating-card">
                <div className="floating-icon">
                  <Code2 size={21} />
                </div>

                <div>
                  <strong>Developer</strong>
                  <p>Always learning</p>
                </div>
              </div>

              <div className="hero-scroll">
                <ChevronDown size={18} />
                <span>SCROLL TO EXPLORE</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about section" id="about">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow">GET TO KNOW ME</p>

              <h2>
                About <span>Me</span>
              </h2>

              <p>
                A little introduction about who I am and what drives me.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-text">
                <h3>
                  Passionate about technology.
                  <br />
                  Focused on building the future.
                </h3>

                <p>
                  I am Sai Sharan R, a Computer Science Engineering student
                  with a strong interest in software development and modern
                  web technologies.
                </p>

                <p>
                  I enjoy exploring new technologies, developing practical
                  applications and solving programming challenges. I believe
                  continuous learning and consistency are important for
                  becoming a better developer.
                </p>

                <p>
                  Along with technology, my involvement in karate and sports
                  has helped me develop discipline, confidence, teamwork and
                  leadership skills.
                </p>

                <a href="#contact" className="text-link">
                  Let's connect <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="about-cards">
                <div className="info-card">
                  <span className="info-number">01</span>
                  <Code2 />
                  <h4>Development</h4>
                  <p>Building practical software and web applications.</p>
                </div>

                <div className="info-card">
                  <span className="info-number">02</span>
                  <Database />
                  <h4>Problem Solving</h4>
                  <p>Improving logical thinking through programming.</p>
                </div>

                <div className="info-card">
                  <span className="info-number">03</span>
                  <Award />
                  <h4>Discipline</h4>
                  <p>Learning consistency through sports and karate.</p>
                </div>

                <div className="info-card">
                  <span className="info-number">04</span>
                  <GraduationCap />
                  <h4>Continuous Learning</h4>
                  <p>Exploring technologies and improving my skills.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills section" id="skills">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow">WHAT I WORK WITH</p>

              <h2>
                Technical <span>Skills</span>
              </h2>

              <p>
                Technologies and tools I use and continue to explore.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card" key={skill.name}>
                  <div className="skill-icon">{skill.icon}</div>

                  <div className="skill-details">
                    <span className="skill-number">
                      0{index + 1}
                    </span>

                    <h3>{skill.name}</h3>
                    <p>{skill.level}</p>
                  </div>

                  <ArrowUpRight className="skill-arrow" />
                </div>
              ))}
            </div>

            <div className="tools-section">
              <p className="eyebrow">TOOLS & TECHNOLOGIES</p>

              <div className="tools-list">
                {[
                  "VS Code",
                  "Git",
                  "GitHub",
                  "Firebase",
                  "Node.js",
                  "TypeScript",
                  "MySQL",
                  "Figma",
                ].map((tool) => (
                  <span className="tool-tag" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects section" id="projects">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow">SELECTED WORK</p>

              <h2>
                Featured <span>Projects</span>
              </h2>

              <p>
                A collection of projects that demonstrate my learning and
                development journey.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-top">
                    <span className="project-number">
                      {project.number}
                    </span>

                    <span className="project-category">
                      {project.category}
                    </span>
                  </div>

                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>

                  <div className="project-tech">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={17} /> GitHub
                    </a>

                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo <ExternalLink size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* JOURNEY */}
        <section className="journey section" id="journey">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow">MY EXPERIENCE SO FAR</p>

              <h2>
                My <span>Journey</span>
              </h2>

              <p>
                Education, learning and experiences that shape my growth.
              </p>
            </div>

            <div className="timeline">
              {journey.map((item, index) => (
                <div className="timeline-item" key={item.title}>
                  <div className="timeline-marker">
                    {item.icon}
                  </div>

                  <div className="timeline-content">
                    <span className="timeline-year">{item.year}</span>

                    <h3>{item.title}</h3>
                    <h4>{item.place}</h4>
                    <p>{item.description}</p>
                  </div>

                  <span className="timeline-number">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section" id="contact">
          <div className="section-container">
            <div className="contact-box">
              <div className="contact-content">
                <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

                <h2>
                  Let's build something
                  <br />
                  <span>great together.</span>
                </h2>

                <p>
                  I am interested in learning, collaborating and exploring
                  opportunities in software development. Feel free to reach
                  out.
                </p>

                <a
                  href="mailto:yourmail@example.com"
                  className="primary-button"
                >
                  Get In Touch <ArrowUpRight size={18} />
                </a>
              </div>

              <div className="contact-details">
                <div className="contact-item">
                  <Mail />

                  <div>
                    <span>Email</span>
                    <a href="mailto:yourmail@example.com">
                      yourmail@example.com
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <Phone />

                  <div>
                    <span>Phone</span>
                    <p>+91 XXXXX XXXXX</p>
                  </div>
                </div>

                <div className="contact-item">
                  <MapPin />

                  <div>
                    <span>Location</span>
                    <p>India</p>
                  </div>
                </div>

                <div className="contact-item">
                  <Linkedin />

                  <div>
                    <span>LinkedIn</span>

                    <a
                      href="https://linkedin.com/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Connect with me
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <a href="#home" className="logo">
            S<span>.</span>
          </a>

          <p>
            Designed & built by <strong>Sai Sharan R</strong>
          </p>

          <p className="copyright">
            © {new Date().getFullYear()} All rights reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}

// Mount React application into index.html
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
