
import { useState } from "react";

const projects = [
  {
    title: "Automated Data Pipeline & Analytics",
    category: "DATA ENGINEERING",
    description:
      "Python ETL pipeline with data cleaning, validation, PostgreSQL storage, FastAPI endpoints and Streamlit analytics.",
    tech: "Python · Pandas · PostgreSQL · FastAPI",
    link: "https://github.com/Chandanagoud30/automated-data-pipeline-analytics",
    color: "linear-gradient(135deg,#164e63,#2563eb,#7c3aed)",
    icon: "📊",
  },
  {
    title: "Intelligent Fraud Detection System",
    category: "MACHINE LEARNING",
    description:
      "An XGBoost-based fraud classification application with a prediction API and interactive dashboard.",
    tech: "Python · XGBoost · Scikit-learn · FastAPI",
    link: "https://github.com/Chandanagoud30/intelligent-fraud-detection-system",
    color: "linear-gradient(135deg,#064e3b,#0f766e,#0891b2)",
    icon: "🛡️",
  },
  {
    title: "Business Intelligence & AI Workflow",
    category: "AI & BUSINESS INTELLIGENCE",
    description:
      "Revenue forecasting, churn analysis and a LangGraph-based business analysis workflow.",
    tech: "Python · XGBoost · LangGraph · Plotly",
    link: "https://github.com/Chandanagoud30/autonomous-business-intelligence-ai",
    color: "linear-gradient(135deg,#581c87,#9333ea,#db2777)",
    icon: "🤖",
  },
];

const skills = [
  { title: "Programming", items: ["Python", "Java", "JavaScript", "TypeScript", "SQL"] },
  { title: "Backend", items: ["FastAPI", "Django", "Spring Boot", "REST APIs", "Microservices"] },
  { title: "Frontend", items: ["React", "Angular", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "AI & Machine Learning", items: ["XGBoost", "Scikit-learn", "Pandas", "NumPy", "LangGraph"] },
  { title: "Database & Cloud", items: ["PostgreSQL", "MySQL", "Redis", "AWS", "Kafka"] },
  { title: "DevOps & Testing", items: ["Docker", "Kubernetes", "Jenkins", "Git", "Pytest"] },
];

function App() {
  const [photoMoved, setPhotoMoved] = useState(false);

  const togglePhoto = () => {
    setPhotoMoved((previous) => !previous);
  };

  return (
    <div className="portfolio">
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          background: #101323;
          color: #f8fafc;
          font-family: Inter, Arial, sans-serif;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        .portfolio {
          min-height: 100vh;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: #101323;
        }

        /* Animated color glow behind the entire portfolio */
        .portfolio::before {
          content: "";
          position: fixed;
          inset: -35%;
          z-index: 0;
          pointer-events: none;
          background:
            radial-gradient(ellipse at 18% 25%, rgba(65, 105, 225, 0.42), transparent 34%),
            radial-gradient(ellipse at 82% 28%, rgba(147, 51, 234, 0.38), transparent 35%),
            radial-gradient(ellipse at 58% 82%, rgba(14, 165, 233, 0.30), transparent 36%);
          filter: blur(65px);
          transform: translate3d(-5%, -3%, 0) scale(0.95);
          animation: portfolioGlow 12s ease-in-out infinite alternate;
          will-change: transform;
        }

        .portfolio > * {
          position: relative;
          z-index: 1;
        }

        @keyframes portfolioGlow {
          0% {
            transform: translate3d(-8%, -5%, 0) scale(0.9) rotate(0deg);
          }
          50% {
            transform: translate3d(4%, 6%, 0) scale(1.08) rotate(5deg);
          }
          100% {
            transform: translate3d(9%, -3%, 0) scale(1.02) rotate(-5deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .portfolio::before {
            animation: none;
          }
        }

        .container {
          width: min(1200px, 88%);
          margin: auto;
        }

        .navbar {
          min-height: 80px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          border-bottom: 1px solid #343b55;
        }

        .logo {
          font-size: 25px;
          font-weight: 800;
          white-space: nowrap;
          letter-spacing: -1px;
        }

        .logo span {
          color: #a78bfa;
        }

        .navlinks {
          display: flex;
          gap: 25px;
          color: #cbd5e1;
          font-size: 14px;
        }

        .navlinks a:hover {
          color: #a78bfa;
        }

        .hero {
          min-height: 700px;
          display: grid;
          grid-template-columns: 1.3fr .7fr;
          align-items: center;
          gap: 55px;
          padding: 75px 0;
        }

        .eyebrow {
          color: #60a5fa;
          font-size: 13px;
          letter-spacing: 4px;
          font-weight: 800;
          margin-bottom: 25px;
        }

        .hero h1 {
          font-size: clamp(48px, 6vw, 78px);
          letter-spacing: -3px;
          line-height: 1.1;
          margin-bottom: 25px;
        }

        .gradient {
          background: linear-gradient(90deg,#60c5fa,#9b8afc,#e879d9);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .role {
          font-size: 23px;
          color: #dbeafe;
          margin-bottom: 22px;
        }

        .intro {
          color: #bfc9dd;
          font-size: 17px;
          line-height: 1.9;
          max-width: 680px;
        }

        .socials {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 30px;
        }

        .socials a {
          border: 1px solid #64748b;
          padding: 11px 16px;
          border-radius: 9px;
          color: #e2e8f0;
          font-size: 14px;
          transition: .2s;
        }

        .socials a:hover {
          background: #3730a3;
          border-color: #a78bfa;
        }

        .buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 28px;
        }

        .button {
          display: inline-block;
          padding: 15px 23px;
          border-radius: 10px;
          font-weight: 700;
          font-size: 14px;
          transition: .2s;
        }

        .button:hover {
          transform: translateY(-3px);
        }

        .primary {
          background: linear-gradient(100deg,#2563eb,#9333ea);
          color: white;
        }

        .outline {
          border: 1px solid #8993b0;
          color: white;
        }

        .portrait {
          width: 100%;
          max-width: 390px;
          aspect-ratio: 1;
          padding: 7px;
          margin: auto;
          border-radius: 50%;
          background: linear-gradient(135deg,#38bdf8,#8b5cf6,#ec4899);
          box-shadow: 0 0 55px #8b5cf655;
          cursor: pointer;
          transition:
            transform 0.7s ease,
            box-shadow 0.7s ease;
          outline: none;
        }

        .portrait:hover {
          box-shadow: 0 0 65px #8b5cf688;
        }

        .portrait.photo-moved {
          transform: translateX(25px) rotate(8deg) scale(1.06);
          box-shadow:
            0 0 70px #a855f7,
            0 0 100px #38bdf8;
        }

        .portrait img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          object-position: center 35%;
          border: 5px solid #15182b;
          display: block;
          transition: transform 0.7s ease;
        }

        .portrait.photo-moved img {
          transform: rotate(-8deg);
        }

        .section {
          padding: 90px 0;
          border-top: 1px solid #30364d;
        }

        .section-label {
          color: #a78bfa;
          font-size: 12px;
          letter-spacing: 4px;
          margin-bottom: 14px;
          font-weight: 800;
        }

        .section-title {
          font-size: clamp(32px,4vw,46px);
          margin-bottom: 25px;
        }

        .section-text {
          color: #bdc7d8;
          line-height: 1.9;
          max-width: 850px;
        }

        .about-card {
          padding: 32px;
          background: #1c2238;
          border: 1px solid #394260;
          border-radius: 18px;
          color: #d0d8e7;
          line-height: 2;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 18px;
          margin-top: 35px;
        }

        .skill-card {
          background: #1c2238;
          border: 1px solid #394260;
          border-radius: 15px;
          padding: 25px;
        }

        .skill-card h3 {
          color: #a78bfa;
          margin-bottom: 18px;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .tag {
          background: #303653;
          border: 1px solid #4b5478;
          border-radius: 7px;
          padding: 8px 10px;
          color: #e2e8f0;
          font-size: 12px;
        }

        .project-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 22px;
          margin-top: 35px;
        }

        .project {
          overflow: hidden;
          background: #1c2238;
          border: 1px solid #394260;
          border-radius: 17px;
          transition: .25s;
        }

        .project:hover {
          transform: translateY(-6px);
          border-color: #a78bfa;
        }

        .project-image {
          height: 190px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 75px;
        }

        .project-content {
          padding: 24px;
        }

        .project-category {
          color: #a78bfa;
          font-size: 11px;
          letter-spacing: 2px;
          margin-bottom: 13px;
          font-weight: 800;
        }

        .project h3 {
          font-size: 19px;
          margin-bottom: 13px;
          line-height: 1.4;
        }

        .project p {
          color: #bdc7d8;
          font-size: 14px;
          line-height: 1.8;
          margin-bottom: 18px;
        }

        .project-tech {
          color: #93c5fd;
          font-size: 12px;
          margin-bottom: 22px;
        }

        .project-link {
          color: #67e8f9;
          font-weight: 700;
          font-size: 14px;
        }

        .contact {
          text-align: center;
          padding: 60px 25px;
          border: 1px solid #51477a;
          border-radius: 22px;
          background: linear-gradient(130deg,#202e58,#34205b,#47214e);
        }

        .contact p {
          max-width: 700px;
          margin: 0 auto 28px;
          color: #dbeafe;
          line-height: 1.9;
        }

        .contact-buttons {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 14px;
        }

        footer {
          padding: 28px;
          text-align: center;
          color: #94a3b8;
          border-top: 1px solid #30364d;
        }

        @media(max-width:850px) {
          .hero {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .portrait {
            max-width: 300px;
            grid-row: 1;
          }

          .socials,.buttons {
            justify-content: center;
          }

          .skills-grid {
            grid-template-columns: repeat(2,1fr);
          }

          .project-grid {
            grid-template-columns: 1fr 1fr;
          }

          .portrait.photo-moved {
            transform: translateX(0) rotate(8deg) scale(1.06);
          }
        }

        @media(max-width:600px) {
          .navbar {
            height: auto;
            padding: 20px 0;
            flex-wrap: wrap;
          }

          .navlinks {
            flex-wrap: wrap;
            gap: 14px;
          }

          .hero {
            padding: 55px 0;
          }

          .hero h1 {
            font-size: 47px;
          }

          .role {
            font-size: 19px;
          }

          .skills-grid,.project-grid {
            grid-template-columns: 1fr;
          }

          .section {
            padding: 65px 0;
          }

          .portrait.photo-moved {
            transform: rotate(8deg) scale(1.04);
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .portrait, .portrait img {
            transition: none;
          }
        }
      `}</style>

      <header className="container navbar">
        <a href="#home" className="logo">
          Chandana Gurram<span>.</span>
        </a>

        <nav className="navlinks">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="container hero" id="home">
          <div>
            <div className="eyebrow">HELLO, I'M CHANDANA GURRAM</div>

            <h1>
              Building with <span className="gradient">Python & AI.</span>
            </h1>

            <div className="role">
              Python Software Engineer | AI/ML Engineer
            </div>

            <p className="intro">
              I'm a software engineer with 5+ years of experience in
              software development, backend engineering and building
              data-driven applications. I enjoy transforming complex
              problems into practical and reliable software using
              modern technologies.
            </p>

            <div className="socials">
              <a
                href="https://www.linkedin.com/in/chandana-gurram-533997425/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a href="mailto:chandanag9515@gmail.com">
                ✉ Gmail
              </a>

              <a
                href="https://github.com/Chandanagoud30"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>

            <div className="buttons">
              <a
                className="button primary"
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                📄 View Resume
              </a>

              <a className="button outline" href="#projects">
                Explore Projects →
              </a>
            </div>
          </div>

          <div
            className={`portrait ${photoMoved ? "photo-moved" : ""}`}
            onClick={togglePhoto}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                togglePhoto();
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="Toggle profile photo animation"
            aria-pressed={photoMoved}
            title="Click to move photo"
          >
            <img src="/profile.jpg" alt="Chandana Gurram" />
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="section-label">GET TO KNOW ME</div>
            <h2 className="section-title">About Me</h2>

            <div className="about-card">
              I'm Chandana Gurram, a software engineer focused on
              Python development, backend systems, full-stack applications
              and AI/ML solutions. My technical experience includes
              Python, Django, FastAPI, Java, Spring Boot, React, Angular,
              PostgreSQL, MySQL, Redis, Kafka and AWS.

              <br /><br />

              I enjoy developing reliable APIs, working with databases,
              improving application performance and building practical
              machine learning projects. I'm passionate about continuous
              learning and creating software that solves real problems.
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <div className="section-label">MY TECHNOLOGY STACK</div>
            <h2 className="section-title">Technical Skills</h2>

            <div className="skills-grid">
              {skills.map((group) => (
                <div className="skill-card" key={group.title}>
                  <h3>{group.title}</h3>

                  <div className="tags">
                    {group.items.map((item) => (
                      <span className="tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <div className="section-label">MY WORK</div>
            <h2 className="section-title">Featured Projects</h2>

            <p className="section-text">
              Explore selected projects in data engineering, machine
              learning and business intelligence.
            </p>

            <div className="project-grid">
              {projects.map((project) => (
                <article className="project" key={project.title}>
                  <div
                    className="project-image"
                    style={{ background: project.color }}
                  >
                    {project.icon}
                  </div>

                  <div className="project-content">
                    <div className="project-category">
                      {project.category}
                    </div>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="project-tech">
                      {project.tech}
                    </div>

                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Project on GitHub ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container">
            <div className="contact">
              <h2 className="section-title">Let's Connect</h2>

              <p>
                Open to opportunities in Python Software Engineering,
                Backend Development, Full-Stack Engineering and AI/ML.
                Feel free to connect with me.
              </p>

              <div className="contact-buttons">
                <a
                  className="button primary"
                  href="mailto:chandanag9515@gmail.com"
                >
                  ✉ Email Me
                </a>

                <a
                  className="button outline"
                  href="https://www.linkedin.com/in/chandana-gurram-533997425/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>

                <a
                  className="button outline"
                  href="https://github.com/Chandanagoud30"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        © {new Date().getFullYear()} Chandana Gurram. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
