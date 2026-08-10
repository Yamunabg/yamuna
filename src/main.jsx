import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const projects = [
  {
    number: "02",
    title: "AI Public Defender",
    type: "AI-Sthetica • Presentation",
    description: "A project explored through presentation and code understanding, focused on communicating a technical solution and understanding how the implementation works.",
    tags: ["Presentation", "Code Understanding", "Problem Solving"],
  },
  {
    number: "03",
    title: "Space Tech Navigation",
    type: "Geospatial • Hackathon",
    description: "Explored navigation and geospatial workflows using QGIS, including connecting map and road-network data for a space-tech themed problem.",
    tags: ["QGIS", "Navigation", "Maps"],
  },
  {
    number: "01",
    title: "ScholarFlow",
    type: "Education • React",
    description:
      "A student-focused academic dashboard designed to organize timetables, assignments and day-to-day study information in one clean interface.",
    tags: ["React", "Vite", "Tailwind", "Framer Motion"],
    status: "Featured",
  },
  {
    number: "02",
    title: "Automated Fake News Detection",
    type: "AI / NLP • Hackathon",
    description:
      "A software solution for detecting potentially misleading news using NLP and verification workflows, with a modern web interface and explainable results.",
    tags: ["NLP", "Transformers", "FastAPI", "React"],
    status: "Hackathon",
  },
  {
    number: "03",
    title: "Smart Expense Tracker",
    type: "Java • Full Stack Learning",
    description:
      "A practical expense-management project built around Java concepts, with a focus on clean data handling, categories and useful financial summaries.",
    tags: ["Java", "OOP", "Database", "Web"],
    status: "Project",
  },
  {
    number: "04",
    title: "Railway Network Expansion",
    type: "Algorithms • Academic",
    description:
      "An algorithm-focused project that models railway connections as a weighted graph and uses Minimum Spanning Tree concepts to plan efficient expansion.",
    tags: ["DSA", "Kruskal", "Graphs", "MST"],
    status: "Academic",
  },
  {
    number: "05",
    title: "Digital Lock",
    type: "Verilog • Hardware",
    description:
      "A digital lock concept implemented in Verilog, focusing on sequential logic, password validation and a practical embedded-system style workflow.",
    tags: ["Verilog", "Digital Logic", "FSM"],
    status: "Hardware",
  },
];

const skills = {
  "Programming": ["C", "C++", "Java", "Python", "JavaScript"],
  "Frontend": ["HTML", "CSS", "React", "Vite", "Tailwind CSS"],
  "Backend & Data": ["Node.js", "Express", "MongoDB", "FastAPI", "SQL"],
  "Tools & Concepts": ["Git", "GitHub", "REST APIs", "DSA", "DBMS", "OOP"],
  "Design & Current Focus": ["UI/UX", "Responsive Design", "Java Full Stack"],
};

function Arrow() {
  return <span className="arrow">↗</span>;
}


const toolIcons = {
  "Figma": "✦",
  "Stitch": "⌁",
  "Lovable": "♡",
  "Antigravity": "✺",
  "Cloud": "☁",
  "VS Code": "⌘",
  "Google Colab": "▣",
  "QGIS": "⌖",
  "Git": "⌁",
  "GitHub": "◉",
  "React": "⚛",
  "Java": "☕",
  "Python": "🐍",
  "JavaScript": "JS",
  "HTML": "</>",
  "CSS": "#",
  "MongoDB": "◌",
  "SQL": "▤",
  "Node.js": "N",
  "Express": "E",
  "FastAPI": "⚡",
  "C": "C",
  "C++": "C+",
};

function ToolIcon({ name }) {
  return <span className="tool-icon" aria-hidden="true">{toolIcons[name] || "•"}</span>;
}

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const reveal = () => {
      document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.88) el.classList.add("is-visible");
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    reveal();
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("resize", reveal);
    return () => {
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("resize", reveal);
    };
  }, []);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="site"><div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <nav className="nav">
        <button className="brand" onClick={() => scrollTo("home")}>
          Y<span>.</span>
        </button>
        <div className="nav-links">
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("work")}>Work</button>
          <button onClick={() => scrollTo("skills")}>Skills</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </div>
        <a className="nav-cta" href="https://github.com/Yamunabg" target="_blank" rel="noreferrer">
          GitHub <Arrow />
        </a>
      </nav>

      <main>
        <section id="home" className="hero section">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot" /> CSE Student • Developer • Builder</p>
            <h1>
              I build digital
              <em> experiences</em> that
              <br />
              solve real problems.
            </h1>
            <p className="hero-text">
              I'm Yamuna, a Computer Science student who enjoys turning ideas
              into practical web applications, experimenting with AI, and
              learning full-stack development one project at a time.
            </p>
            <div className="hero-actions">
              <button className="primary" onClick={() => scrollTo("work")}>
                Explore my work <Arrow />
              </button>
              <button className="secondary" onClick={() => scrollTo("contact")}>
                Let's connect
              </button>
            </div>
          </div>

          <div className="profile-wrap">
            <div className="profile-frame">
              <img src="/profile.jpg" alt="Yamuna" className="profile-photo" />
              <div className="profile-badge">CSE<br/><small>STUDENT</small></div>
            </div>
            <p className="photo-caption">Building my skills, one project at a time.</p>
          </div>
        </section>

        <section id="about" className="section split">
          <div>
            <p className="eyebrow">01 — ABOUT</p>
            <h2>Curious by nature.<br /><em>Practical by choice.</em></h2>
          </div>
          <div className="about-copy">
            <p>
              I'm a Computer Science & Engineering student working across
              frontend development, backend fundamentals, databases, DSA and
              AI/NLP. I learn best by building — from academic algorithm
              projects to hackathon prototypes and student-focused products.
            </p>
            <p>
              I care about interfaces that feel simple, useful and intentional,
              while still understanding what happens behind the screen.
            </p>
            <div className="facts">
              <div><span>Education</span><strong>CSE • VTU</strong></div>
              <div><span>Interests</span><strong>Web + AI + DSA</strong></div>
              <div><span>Learning</span><strong>Java Full Stack</strong></div>
            </div>
          </div>
        </section>

        <section id="work" className="section work reveal-on-scroll">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 — SELECTED WORK</p>
              <h2>Things I've <em>built.</em></h2>
            </div>
            <p>Projects that show how I learn: by solving, shipping and iterating.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project" key={project.title}>
                <div className="project-head">
                  <span>{project.number}</span>
                  <span className="project-status">{project.status}</span>
                </div>
                <div className="project-body">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <div>
            <p className="eyebrow">03 — TOOLKIT</p>
            <h2>What I <em>work with.</em></h2>
          </div>
          <div className="skills-list toolkit-large-grid">
            {Object.entries(skills).map(([group, items], index) => (
              <div className={`skill-row toolkit-card toolkit-card-${index + 1}`} key={group}>
                <div className="toolkit-card-head">
                  <span className="toolkit-index">0{index + 1}</span>
                  <h3>{group}</h3>
                </div>
                <div className="skill-pills">
                  {items.map((item) => (
                    <span key={item} className="tool-pill">
                      <ToolIcon name={item} />
                      <b>{item}</b>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section journey reveal-on-scroll">
          <div className="section-heading">
            <div>
              <p className="eyebrow">04 — JOURNEY</p>
              <h2>Learning through <em>building.</em></h2>
            </div>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <span>NOW</span>
              <div><h3>Java Full Stack Development</h3><p>Deepening backend and full-stack skills while continuing to build React-based applications.</p></div>
            </div>
            <div className="timeline-item">
              <span>BUILD</span>
              <div><h3>Hackathons & Prototypes</h3><p>Working under time constraints to turn problem statements into usable software concepts.</p></div>
            </div>
            <div className="timeline-item">
              <span>FOUNDATION</span>
              <div><h3>Computer Science</h3><p>Strengthening DSA, DBMS, OOP, algorithms, programming and software engineering fundamentals.</p></div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <p className="eyebrow">05 — CONTACT</p>
          <h2>Have an idea?<br /><em>Let's build it.</em></h2>
          <p className="contact-text">
            I'm open to learning opportunities, internships, projects and
            conversations around technology.
          </p>
          <div className="contact-actions">
            <a className="primary" href="mailto:your-email@example.com">Email me <Arrow /></a>
            <a className="secondary" href="https://github.com/Yamunabg" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
          </div>
          <p className="edit-note">Replace the email and add your LinkedIn URL before publishing.</p>
        </section>
      </main>

      <footer>
        <span>© 2026 Yamuna</span>
        <span>Built with React • Designed with intention</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
