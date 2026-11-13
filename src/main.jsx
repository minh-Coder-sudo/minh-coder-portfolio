import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import emailjs from "@emailjs/browser";
import "./styles.css";

const projects = [
  {
    number: "01",
    name: "TeaMongo",
    type: "Full-stack web app",
    period: "Feb 2026 - May 2026",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    description:
      "Tea sales management platform with authentication, payments, email support, and static file serving.",
    url: "https://tea-mongo.onrender.com",
    repo: "https://github.com/minh-Coder-sudo/QuanLyQuanTraSua.git",
    accent: "lime",
    images: [
      "/projects/tea-mango.png",
      "/projects/tea-mango-story.png",
      "/projects/tea-mango-news.png",
    ],
  },
  {
    number: "02",
    name: "StarGuardian System",
    type: "Desktop application",
    period: "Feb 2026 - May 2026",
    stack: ["Java Swing", "Hibernate", "MariaDB", "TCP/UDP"],
    description:
      "Multi-layered restaurant reservation and payment system built around a client-server architecture.",
    repo: "https://github.com/quochuybt/QuanLyDatBanNhaHang.git",
    accent: "violet",
    images: [
      "/projects/starguardian.png",
      "/projects/starguardian-menu.png",
      "/projects/starguardian-tables.png",
    ],
  },
  {
    number: "03",
    name: "Louis Hotel",
    type: "Desktop application",
    period: "Aug 2025 - Dec 2025",
    stack: ["JavaFX", "FXML", "SQL Server", "JDBC"],
    description:
      "Hotel room and service management application, with CRUD stored procedures and an MVC architecture.",
    repo: "https://github.com/nvhbmt/louis-hotel-management.git",
    accent: "sky",
    images: [
      "/projects/louis-hotel.png",
      "/projects/louis-rooms.png",
      "/projects/louis-services.png",
    ],
  },
];

const skills = [
  ["Frontend", "React, JavaScript, HTML5, CSS3"],
  ["Backend", "Node.js, ExpressJS, REST API, Java"],
  ["Data", "MongoDB, MySQL, MariaDB, PostgreSQL"],
  ["Tools", "Git, GitHub, Maven, Postman, VS Code"],
];

const emailService = {
  serviceId: "primary_service",
  templateId: "template_vf462uw",
  publicKey: "RBAMasf54yLBqRsrE",
};

function ArrowUpRight() {
  return (
    <span aria-hidden="true" className="arrow">
      ↗
    </span>
  );
}

function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formMessage, setFormMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const updateContactForm = (event) => {
    const { name, value } = event.target;
    setContactForm((current) => ({ ...current, [name]: value }));
  };

  const sendEmail = async (event) => {
    event.preventDefault();
    const { name, email, message } = contactForm;
    setIsSending(true);
    setFormMessage("");

    try {
      await emailjs.send(
        emailService.serviceId,
        emailService.templateId,
        {
          name,
          email,
          message,
          title: `Portfolio message from ${name}`,
        },
        { publicKey: emailService.publicKey },
      );
      setContactForm({ name: "", email: "", message: "" });
      setFormMessage("Message sent. Thanks - Minh will get back to you soon!");
    } catch (error) {
      console.error("EmailJS error:", error);
      const reason = error?.text || error?.message || "Unknown EmailJS error";
      setFormMessage(`Message could not be sent: ${reason}`);
    } finally {
      setIsSending(false);
    }
  };

  const scrollToSection = (event) => {
    event.preventDefault();
    const target = document.querySelector(
      event.currentTarget.getAttribute("href"),
    );
    if (!target) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      target.scrollIntoView();
      return;
    }

    const start = window.scrollY;
    const destination = target.getBoundingClientRect().top + start - 18;
    const distance = destination - start;
    const duration = Math.min(1050, Math.max(580, Math.abs(distance) * 0.42));
    const startedAt = performance.now();
    const easeOutQuint = (progress) => 1 - Math.pow(1 - progress, 5);

    const animate = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      window.scrollTo(0, start + distance * easeOutQuint(progress));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  };

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.14, rootMargin: "0px 0px -55px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <nav className="nav shell hero-enter">
        <a className="brand" href="#top" aria-label="Go to top">
          MQ<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#about" onClick={scrollToSection}>
            About
          </a>
          <a href="#work" onClick={scrollToSection}>
            Work
          </a>
          <a href="#contact" onClick={scrollToSection}>
            Contact
          </a>
        </div>
        <a
          className="nav-cta"
          href="mailto:quangminh.softwareengineer@gmail.com"
        >
          Let's talk <ArrowUpRight />
        </a>
      </nav>

      <section className="hero shell" id="top">
        <div className="availability hero-enter delay-1">
          <span></span> Available for internship & fresher roles
        </div>
        <p className="eyebrow hero-enter delay-1">
          Software developer · Ho Chi Minh City
        </p>
        <h1 className="hero-enter delay-2">
          Building useful
          <br />
          <em>digital things.</em>
        </h1>
        <div className="hero-bottom hero-enter delay-3">
          <p>
            I’m Dang Quang Minh, a software engineering student who enjoys
            taking products from an early idea to a working experience.
          </p>
        </div>
        <div className="hero-orbit orbit-one"></div>
        <div className="hero-orbit orbit-two"></div>
        <figure className="hero-profile hero-enter delay-4">
          <img src="/minh-profile.png" alt="Dang Quang Minh" />
          <span className="tech-bubble java">Java</span>
          <span className="tech-bubble react">React</span>
          <span className="tech-bubble node">Node.js</span>
          <span className="tech-bubble sql">SQL</span>
          <span className="tech-bubble mongo">MongoDB</span>
        </figure>
      </section>

      <section className="about shell section" id="about">
        <div className="section-label reveal">01 / ABOUT</div>
        <div className="about-content">
          <h2 className="reveal">
            A developer who values <i>clarity</i> and collaboration.
          </h2>
          <div className="about-copy reveal reveal-delay-1">
            <p>
              I study Software Engineering at Industrial University of Ho Chi
              Minh City and build desktop and web applications with Java and
              JavaScript.
            </p>
            <p>
              I’m comfortable with layered architectures, relational databases,
              client-server communication, and turning requirements into
              reliable features.
            </p>
            <div className="stats">
              <div>
                <strong>3.46</strong>
                <span>GPA / 4.0</span>
              </div>
              <div>
                <strong>845</strong>
                <span>TOEIC score</span>
              </div>
              <div>
                <strong>2023</strong>
                <span>Started at IUH</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="work section" id="work">
        <div className="shell">
          <div className="section-label reveal">02 / SELECTED WORK</div>
          <div className="work-head">
            <h2 className="reveal">
              Projects I’ve helped
              <br />
              bring to life.
            </h2>
            <p className="reveal reveal-delay-1">
              Coursework, team leadership, and practical full-stack development.
            </p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article
                className={`project-card ${project.accent} reveal`}
                style={{ "--delay": `${index * 110}ms` }}
                key={project.name}
              >
                <div className="project-top">
                  <span>{project.number}</span>
                  <span>{project.period}</span>
                </div>
                <button
                  className="project-art project-preview-trigger"
                  type="button"
                  onClick={() => {
                    setActiveProject(project);
                    setActiveImageIndex(0);
                  }}
                  aria-label={`View ${project.name} screenshots`}
                >
                  <div className="window">
                    <i></i>
                    <i></i>
                    <i></i>
                    <b></b>
                    <b></b>
                    <b></b>
                  </div>
                  <div className="shape"></div>
                  <span>View project screens ↗</span>
                </button>
                <div className="project-info">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noreferrer">
                        View live <ArrowUpRight />
                      </a>
                    )}
                    <a href={project.repo} target="_blank" rel="noreferrer">
                      Source code <ArrowUpRight />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeProject && (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onClick={() => setActiveProject(null)}
        >
          <section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-modal-head">
              <div>
                <p>PROJECT PREVIEW</p>
                <h2 id="project-modal-title">{activeProject.name}</h2>
              </div>
            </div>
            <div className="project-carousel">
              <img
                src={activeProject.images[activeImageIndex]}
                alt={`${activeProject.name} screen ${activeImageIndex + 1}`}
              />
              <button
                type="button"
                className="carousel-control previous"
                onClick={() =>
                  setActiveImageIndex(
                    (current) =>
                      (current - 1 + activeProject.images.length) %
                      activeProject.images.length,
                  )
                }
                aria-label="Previous project screen"
              >
                ←
              </button>
              <button
                type="button"
                className="carousel-control next"
                onClick={() =>
                  setActiveImageIndex(
                    (current) => (current + 1) % activeProject.images.length,
                  )
                }
                aria-label="Next project screen"
              >
                →
              </button>
              <p className="carousel-count">
                {activeImageIndex + 1} / {activeProject.images.length}
              </p>
            </div>
          </section>
        </div>
      )}

      <section className="skills shell section">
        <div className="section-label reveal">03 / TOOLKIT</div>
        <div className="skills-content">
          <h2 className="reveal">
            Always learning
            <br />
            the next <i>useful tool.</i>
          </h2>
          <div className="skill-list">
            {skills.map(([name, tools], index) => (
              <div
                className="skill-row reveal"
                style={{ "--delay": `${index * 90 + 120}ms` }}
                key={name}
              >
                <span>0{index + 1}</span>
                <strong>{name}</strong>
                <p>{tools}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="shell footer-inner">
          <p className="eyebrow reveal">04 / CONTACT</p>
          <div className="contact-grid">
            <div className="contact-intro reveal">
              <h2>
                Let’s build something
                <br />
                <i>thoughtful.</i>
              </h2>
              <p>
                Open to Software Developer Intern and Junior Developer
                opportunities in Ho Chi Minh City and remote teams.
              </p>
              <a
                className="email"
                href="mailto:quangminh.softwareengineer@gmail.com"
              >
                quangminh.softwareengineer@gmail.com <ArrowUpRight />
              </a>
              <div className="contact-links">
                <a
                  href="https://github.com/minh-Coder-sudo"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <ArrowUpRight />
                </a>
                <a
                  href="https://www.linkedin.com/in/quang-minh-dang-754644387/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn <ArrowUpRight />
                </a>
                <a href="tel:+84919224071">Call +84 919 224 071</a>
                <a
                  href="https://zalo.me/84919224071"
                  target="_blank"
                  rel="noreferrer"
                >
                  Zalo <ArrowUpRight />
                </a>
              </div>
            </div>
            <form
              className="contact-form reveal reveal-delay-1"
              onSubmit={sendEmail}
            >
              <label htmlFor="name">Your name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={contactForm.name}
                onChange={updateContactForm}
                placeholder="Nguyen Van A"
                required
              />
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={contactForm.email}
                onChange={updateContactForm}
                placeholder="you@company.com"
                required
              />
              <label htmlFor="message">How can I help?</label>
              <textarea
                id="message"
                name="message"
                value={contactForm.message}
                onChange={updateContactForm}
                placeholder="Tell me a little about your project or opportunity..."
                rows="4"
                required
              />
              <button type="submit" disabled={isSending}>
                {isSending ? (
                  "Sending..."
                ) : (
                  <>
                    Send message <ArrowUpRight />
                  </>
                )}
              </button>
              {formMessage && (
                <p className="form-message" role="status">
                  {formMessage}
                </p>
              )}
            </form>
          </div>
          <div className="footer-bottom reveal reveal-delay-2">
            <span>© 2026 Dang Quang Minh · Ho Chi Minh City, GMT+7</span>
            <div>
              <a
                href="https://github.com/minh-Coder-sudo"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a href="tel:+84919224071">+84 919 224 071</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
