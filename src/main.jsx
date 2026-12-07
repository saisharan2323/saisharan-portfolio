
import React from "react";
import { createRoot } from "react-dom/client";

import {
  ArrowUpRight,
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
  BookOpen,
  Users,
  Trophy,
} from "lucide-react";

import "./styles.css";

// Profile image must be inside public/profile.png
const profileImage = `${import.meta.env.BASE_URL}profile.png`;

function App() {
  const email = "saisharan65975@gmail.com";
  const phone = "+91 7358592295";
  const linkedIn =
    "https://linkedin.com/in/sai-sharan-72224536";

  const skills = [
    { name: "Java", level: "Programming Language", icon: <Code2 /> },
    { name: "Python", level: "Programming Language", icon: <Terminal /> },
    { name: "C++", level: "Programming Language", icon: <Code2 /> },
    { name: "JavaScript", level: "Programming Language", icon: <Globe /> },
    { name: "Data Structures & Algorithms", level: "Core Concepts", icon: <Database /> },
    { name: "Git", level: "Development Tool", icon: <Code2 /> },
    { name: "VS Code", level: "Development Tool", icon: <Terminal /> },
    { name: "IBM SPSS", level: "Data Tool", icon: <Database /> },
  ];

  const tools = [
    "VS Code",
    "Git",
    "Canva",
    "CapCut",
    "Microsoft Word",
    "Microsoft PowerPoint",
    "Microsoft Excel",
    "IBM SPSS",
  ];

  const projects = [
    {
      number: "01",
      title: "Snake Game – Nokia Mobile Replica",
      category: "Python Development",
      description:
        "Created a replica of the classic Snake Game inspired by Nokia mobile devices. Used Python for development and implemented the core game concept and functionality.",
      technologies: ["Python", "Game Development"],
      date: "January 2025",
    },
  ];

  const certifications = [
    {
      title: "UI/UX Design",
      description: "Learning and understanding user interface and user experience design.",
      icon: <Globe />,
    },
    {
      title: "Powered Cyber Security",
      description: "Cyber security learning and awareness.",
      icon: <Award />,
    },
    {
      title: "Take Your First Step into Open Source with GitHub",
      description: "Introduction to open-source contribution using GitHub.",
      icon: <Code2 />,
    },
    {
      title: "Artificial Intelligence",
      description: "Learning concepts and applications of artificial intelligence.",
      icon: <Database />,
    },
  ];

  const journey = [
    {
      year: "2024 – 2027",
      title: "Bachelor of Computer Applications (BCA)",
      place: "Avichi College of Arts and Science",
      description:
        "Currently pursuing BCA under the University of Madras.",
      icon: <GraduationCap />,
    },
    {
      year: "2023 – 2024",
      title: "Higher Secondary – Class XII",
      place: "Dr. Vimala Convent Matriculation Higher Secondary School",
      description: "Completed Higher Secondary education with 62.3%.",
      icon: <BookOpen />,
    },
    {
      year: "2021 – 2022",
      title: "Secondary School – Class X",
      place: "Bharathidasan Matriculation Higher Secondary School",
      description: "Completed Secondary School education with 49.8%.",
      icon: <BookOpen />,
    },
  ];

  const sportsExperience = [
    "Certified Karate Coach under Shito-Ryu Nippon Karate Do Kai India.",
    "Affiliated with Tamil Nadu Sports Karate-Do Association and Karate India Organization.",
    "Mentored students for national-level tournaments, including the 17th All India Shito-Ryu Open Karate Championship in 2023 and 2024.",
    "Supported event coordination and served as a referee under Hanshi A. Govindhrajan, 8th Dan Black Belt, Japan.",
  ];

  const activities = [
    {
      title: "Youth Red Cross (YRC)",
      description: "Recognised with Best Service.",
      icon: <Award />,
    },
    {
      title: "Khelo India",
      description: "Volunteering experience.",
      icon: <Users />,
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
            <a href="#education">Education</a>
            <a href="#certifications">Certifications</a>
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
                OPEN TO OPPORTUNITIES
              </p>

              <h1>
                Hello, I'm
                <br />
                <span>Sai Sharan R.</span>
              </h1>

              <h2>
                BCA Student
                <br />
                <span>Programmer & Aspiring Developer</span>
              </h2>

              <p className="hero-description">
                I am a Bachelor of Computer Applications student with an
                interest in software development, programming and
                problem-solving. I enjoy learning new technologies and
                building practical applications using Java, Python,
                JavaScript and other technologies.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="primary-button">
                  Explore My Work <ArrowUpRight size={18} />
                </a>

                <a href={`mailto:${email}`} className="secondary-button">
                  Contact Me <Mail size={17} />
                </a>
                <a
  href={`${import.meta.env.BASE_URL}resume.pdf`}
  download
  className="secondary-button"
>
  Download Resume <ArrowUpRight size={18} />
</a>
              </div>

              <div className="social-links">
                <a
                  href={linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin />
                </a>

                <a href={`mailto:${email}`} aria-label="Email">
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
                  alt="Sai Sharan R"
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
                  <strong>Programmer</strong>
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
                  Focused on continuous learning.
                </h3>

                <p>
                  I am Sai Sharan R, currently pursuing a Bachelor of
                  Computer Applications (BCA) at Avichi College of Arts
                  and Science, University of Madras.
                </p>

                <p>
                  I have an interest in Java, Python, C++, JavaScript and
                  Data Structures and Algorithms. I enjoy exploring
                  programming concepts, learning development tools and
                  creating practical applications.
                </p>

                <p>
                  Beyond technology, I am involved in karate coaching,
                  sports and volunteering activities. These experiences
                  have helped me develop communication, teamwork,
                  leadership and discipline.
                </p>

                <p>
                  I am willing to relocate anywhere in India for suitable
                  opportunities.
                </p>

                <a href="#contact" className="text-link">
                  Let's connect <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="about-cards">
                <div className="info-card">
                  <span className="info-number">01</span>
                  <Code2 />
                  <h4>Programming</h4>
                  <p>Java, Python, C++ and JavaScript.</p>
                </div>

                <div className="info-card">
                  <span className="info-number">02</span>
                  <Database />
                  <h4>Problem Solving</h4>
                  <p>Data Structures and Algorithms.</p>
                </div>

                <div className="info-card">
                  <span className="info-number">03</span>
                  <Trophy />
                  <h4>Sports & Coaching</h4>
                  <p>Karate coaching and sports experience.</p>
                </div>

                <div className="info-card">
                  <span className="info-number">04</span>
                  <Users />
                  <h4>Volunteering</h4>
                  <p>Youth Red Cross and Khelo India activities.</p>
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
                Programming languages, core concepts and tools from my
                learning journey.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card" key={skill.name}>
                  <div className="skill-icon">{skill.icon}</div>

                  <div className="skill-details">
                    <span className="skill-number">
                      {String(index + 1).padStart(2, "0")}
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
                {tools.map((tool) => (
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
                Featured <span>Project</span>
              </h2>

              <p>
                A project developed as part of my programming and
                application-building journey.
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
                    <span>{project.date}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="journey section" id="education">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow">ACADEMIC BACKGROUND</p>

              <h2>
                My <span>Education</span>
              </h2>

              <p>
                My academic journey and educational qualifications.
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
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="projects section" id="certifications">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow">CONTINUOUS LEARNING</p>

              <h2>
                Certifications & <span>Learning</span>
              </h2>

              <p>
                Courses and learning experiences that support my
                technical development.
              </p>
            </div>

            <div className="projects-grid">
              {certifications.map((certificate, index) => (
                <article className="project-card" key={certificate.title}>
                  <div className="project-top">
                    <span className="project-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="project-category">Learning</span>
                  </div>

                  <div className="project-content">
                    <div className="skill-icon">{certificate.icon}</div>
                    <h3>{certificate.title}</h3>
                    <p>{certificate.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SPORTS & VOLUNTEERING */}
        <section className="journey section" id="experience">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow">BEYOND TECHNOLOGY</p>

              <h2>
                Sports & <span>Activities</span>
              </h2>

              <p>
                Coaching, volunteering and experiences that helped
                develop my leadership and teamwork.
              </p>
            </div>

            <div className="projects-grid">
              <article className="project-card">
                <div className="project-top">
                  <span className="project-number">01</span>
                  <span className="project-category">Sports Experience</span>
                </div>

                <div className="project-content">
                  <div className="skill-icon">
                    <Trophy />
                  </div>

                  <h3>Certified Karate Coach</h3>

                  <p>
                    All India Shito-Ryu Open Karate Championship
                  </p>

                  <ul>
                    {sportsExperience.map((experience, index) => (
                      <li key={index}>{experience}</li>
                    ))}
                  </ul>
                </div>
              </article>

              {activities.map((activity, index) => (
                <article className="project-card" key={activity.title}>
                  <div className="project-top">
                    <span className="project-number">
                      {String(index + 2).padStart(2, "0")}
                    </span>
                    <span className="project-category">Volunteering</span>
                  </div>

                  <div className="project-content">
                    <div className="skill-icon">{activity.icon}</div>
                    <h3>{activity.title}</h3>
                    <p>{activity.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SOFT SKILLS & LANGUAGES */}
        <section className="skills section" id="additional">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow">PERSONAL STRENGTHS</p>

              <h2>
                Additional <span>Skills</span>
              </h2>
            </div>

            <div className="tools-section">
              <p className="eyebrow">SOFT SKILLS</p>

              <div className="tools-list">
                {[
                  "Communication",
                  "Teamwork",
                  "Collaboration",
                  "Leadership",
                  "Group Discussions",
                  "Volunteering",
                  "Calm Task Handling",
                  "Dependability",
                  "Goal-Oriented Work",
                ].map((skill) => (
                  <span className="tool-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="tools-section">
              <p className="eyebrow">LANGUAGES</p>

              <div className="tools-list">
                {["English", "Tamil", "Hindi"].map((language) => (
                  <span className="tool-tag" key={language}>
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section" id="contact">
          <div className="section-container">
            <div className="contact-box">
              <div className="contact-content">
                <p className="eyebrow">LET'S CONNECT</p>

                <h2>
                  Let's build something
                  <br />
                  <span>great together.</span>
                </h2>

                <p>
                  I am interested in applying my knowledge, gaining
                  practical experience and contributing to meaningful
                  projects. Feel free to contact me.
                </p>

                <a
                  href={`mailto:${email}`}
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
                    <a href={`mailto:${email}`}>{email}</a>
                  </div>
                </div>

                <div className="contact-item">
                  <Phone />

                  <div>
                    <span>Phone</span>
                    <a href="tel:+917358592295">{phone}</a>
                  </div>
                </div>

                <div className="contact-item">
                  <MapPin />

                  <div>
                    <span>Relocation</span>
                    <p>Willing to relocate anywhere in India</p>
                  </div>
                </div>

                <div className="contact-item">
                  <Linkedin />

                  <div>
                    <span>LinkedIn</span>

                    <a
                      href={linkedIn}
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
